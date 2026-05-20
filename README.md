# 🛡️ Aegis AI Auditor

<p align="center">
  <em>Auditoria de Smart Contracts impulsionada por IA para o ecossistema Portaldot.</em>
</p>

## 🚀 Sobre o Projeto

O **Aegis AI Auditor** é um MVP (Minimum Viable Product) desenvolvido para a **Hackathon Portaldot**. Trata-se de uma ferramenta avançada de auditoria automatizada para Smart Contracts (com foco em **Rust/Ink!** e **Solidity**) alimentada pelo modelo de Inteligência Artificial **Google Gemini 3.1 Pro**.

A ferramenta permite que desenvolvedores Web3 analisem o seu código fonte antes do deploy na rede prinicpal, identificando vulnerabilidades críticas. Para garantir a transparência da segurança de longo prazo, a ferramenta não só analisa as falhas, como também cria um Hash único da auditoria e do código auditado, registrando esses metadados matematicamente na blockchain **Portaldot**.

## ✨ Funcionalidades Principais

- 🧠 **Análise Heurística Avançada:** Utiliza o modelo Gemini para inspecionar códigos de contratos em busca de ataques de reentrância, manipulação indevida de estado, falhas de autorização e checagem de limites.
- 🔗 **Prova de Auditoria On-Chain:** O resultado da auditoria gera um *Security Score* de 0 a 100 e um Hash Único (`code_hash`). O desenvolvedor pode assinar com a carteira (Web3) para registrar permanentemente este relatório em um Smart Contract base (Aegis Guard).
- 💾 **Cache & Performance Off-Chain:** Para economizar taxas na rede (gas), os relatórios extensos ficam salvos no Supabase (PostgreSQL) enquanto a prova de autenticidade (Hash e Score) flui de modo descentralizado.
- 🎨 **Experiência Limpa e Focada:** Nova interface seguindo a linguagem visual *Geometric Balance*, com estética Cyberpunk/Dev clean.

## 🏗️ Arquitetura do Sistema

A stack do Aegis AI funciona da seguinte forma:

1. **Frontend (React/Vite + TailwindCSS):** Portal de submissão do desenvolvedor.
2. **API Gateway (FastAPI - Python):** Recebe o código, garante saneamento de dados e abstrai o middleware com o Supabase e a IA.
3. **Módulo de Inteligência (Google Gemini API):** Fornece análise de alta capacidade para contratos inteligentes. Emite relatórios estruturados em JSON contendo descrição da falha, grau de risco e snippet de mitigação recomendada.
4. **Relatórios (Supabase):** Permite construir visualizadores block-explorers sobre relatórios Aegis emitidos no passado sem interagir com nós (nodes) RPC ocioso.
5. **Blockchain (Rust / Ink!):** O arquivo `/contracts/aegis_guard.rs` representa a âncora de segurança dentro da rede Substrate/Portaldot.

## 💡 Como testar

Para propósitos de teste (MVP), toda a pipeline de design e prototipagem pode ser acessada em tempo real na aba de "Auditor (Demo)". Basta inserir um contrato inteligente e solicitar a revisão da IA, prosseguindo virtualmente para o registro com a assinatura de uma carteira on-chain gerida visualmente. 

---
Feito com 🩵 pela equipe Aegis para a Hackathon Portaldot.
