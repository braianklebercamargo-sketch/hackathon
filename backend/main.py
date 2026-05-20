import os
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from supabase import create_client, Client
from google import genai
from google.genai import types
import hashlib
import json

app = FastAPI(title="Aegis AI Auditor API", version="1.0.0")

# Setup Supabase
SUPABASE_URL = os.getenv("SUPABASE_URL", "https://your-supabase-url.supabase.co")
SUPABASE_KEY = os.getenv("SUPABASE_KEY", "your-supabase-key")
supabase: Client = create_client(SUPABASE_URL, SUPABASE_KEY)

# Setup Gemini AI
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")
ai = genai.Client(api_key=GEMINI_API_KEY)

class AuditRequest(BaseModel):
    code: str
    caller_address: str

class AuditResponse(BaseModel):
    id: str
    score: int
    findings: list
    code_hash: str
    summary: str

@app.post("/audit", response_model=AuditResponse)
async def perform_audit(request: AuditRequest):
    if not request.code:
        raise HTTPException(status_code=400, detail="O código não pode estar vazio")

    # Calcula o hash do código fonte para registro no Blockchain
    code_hash = hashlib.sha256(request.code.encode('utf-8')).hexdigest()

    # Prompt para o Gemini atuar como Auditor de Smart Contracts
    prompt = f"""
Você é um Auditor Sênior de Smart Contracts (Rust/Ink! e Solidity).
Analise o seguinte código e retorne um JSON com a seguinte estrutura estrita:
{{
  "score": <número inteiro de 0 a 100 indicando quão seguro é>,
  "findings": [
    {{"severity": "High|Medium|Low", "description": "descrição da falha", "recommendation": "como corrigir"}}
  ],
  "summary": "Resumo executivo da auditoria em um parágrafo."
}}

Código a ser auditado:
```
{request.code}
```
"""

    try:
        # Chama a API do Gemini
        response = ai.models.generate_content(
            model='gemini-3.1-pro-preview',
            contents=prompt,
            config=types.GenerateContentConfig(
                response_mime_type="application/json",
                temperature=0.2
            )
        )
        
        audit_result = json.loads(response.text)
        
        # Prepara objeto de retorno
        result = AuditResponse(
            id=code_hash[:16],
            score=audit_result.get("score", 0),
            findings=audit_result.get("findings", []),
            code_hash=code_hash,
            summary=audit_result.get("summary", "")
        )

        # Salva o relatório no Supabase para cache e histórico
        supabase_data = {
            "report_id": result.id,
            "caller_address": request.caller_address,
            "code_hash": result.code_hash,
            "score": result.score,
            "report_json": audit_result
        }
        
        supabase.table("audits").insert(supabase_data).execute()

        return result

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
