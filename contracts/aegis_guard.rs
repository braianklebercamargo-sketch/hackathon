#![cfg_attr(not(feature = "std"), no_std)]

#[ink::contract]
mod aegis_guard {
    use ink::storage::Mapping;

    /// Representa o relatório de uma auditoria salva na Blockchain para imutabilidade.
    #[derive(scale::Decode, scale::Encode, Debug, Clone)]
    #[cfg_attr(
        feature = "std",
        derive(scale_info::TypeInfo, ink::storage::traits::StorageLayout)
    )]
    pub struct AuditRecord {
        pub report_id: String,
        pub auditor: AccountId,
        pub developer: AccountId,
        pub code_hash: String,
        pub security_score: u8,
        pub timestamp: u64,
    }

    #[ink(storage)]
    pub struct AegisGuard {
        /// Endereço oficial do oráculo/backend que tem permissão de registrar auditorias
        official_auditor: AccountId,
        /// Mapeia o Hash do código para o respectivo registro de Auditoria
        audits: Mapping<String, AuditRecord>,
        /// Quantidade total de auditorias realizadas
        total_audits: u64,
    }

    /// Evento emitido quando uma nova auditoria é registrada com sucesso
    #[ink(event)]
    pub struct AuditRecorded {
        #[ink(topic)]
        code_hash: String,
        report_id: String,
        developer: AccountId,
        security_score: u8,
    }

    impl AegisGuard {
        /// Construtor que inicializa o contrato com o endereço do auditor oficial (backend da Aegis AI)
        #[ink(constructor)]
        pub fn new(auditor: AccountId) -> Self {
            Self {
                official_auditor: auditor,
                audits: Mapping::default(),
                total_audits: 0,
            }
        }

        /// Registra o resultado de uma auditoria na rede Portaldot
        /// Apenas o backend oficial da Aegis AI (official_auditor) pode chamar essa função para evitar fraudes.
        #[ink(message)]
        pub fn record_audit(
            &mut self,
            report_id: String,
            developer: AccountId,
            code_hash: String,
            security_score: u8,
        ) -> bool {
            let caller = self.env().caller();
            
            // Garantir que a chamada partiu do backend com as credenciais do auditor
            assert!(caller == self.official_auditor, "Apenas o backend oficial pode registrar auditorias");
            
            // Garantir que esse hash de código já não foi auditado (evitar spam)
            assert!(!self.audits.contains(&code_hash), "Este codigo ja possui uma auditoria registrada");

            let record = AuditRecord {
                report_id: report_id.clone(),
                auditor: caller,
                developer,
                code_hash: code_hash.clone(),
                security_score,
                timestamp: self.env().block_timestamp(),
            };

            self.audits.insert(&code_hash, &record);
            self.total_audits += 1;

            // Emite o evento na rede para indexadores e DApps Frontends escutarem
            self.env().emit_event(AuditRecorded {
                code_hash,
                report_id,
                developer,
                security_score,
            });

            true
        }

        /// Busca um registro de auditoria pelo Hash do código fonte
        #[ink(message)]
        pub fn get_audit_by_hash(&self, code_hash: String) -> Option<AuditRecord> {
            self.audits.get(&code_hash)
        }

        /// Retorna a contagem total de auditorias efetuadas pela Aegis
        #[ink(message)]
        pub fn get_total_audits(&self) -> u64 {
            self.total_audits
        }
    }
}
