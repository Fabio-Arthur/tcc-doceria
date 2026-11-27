"""Configurações lidas do arquivo .env (ou das variáveis de ambiente, quando publicado).

Por que assim? Senha do banco e segredo do JWT NUNCA ficam no código: o .env não vai pro Git
(está no .gitignore). No servidor, as mesmas variáveis são configuradas no painel da hospedagem.
"""

from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", env_file_encoding="utf-8")

    # Ex.: postgresql+psycopg://doceria:doceria@localhost:5432/doceria
    database_url: str
    # Segredo usado pra assinar o token de login. Gere um com:
    #   python -c "import secrets; print(secrets.token_urlsafe(32))"
    jwt_secret: str
    jwt_minutos: int = 60 * 24 * 7  # o login da confeiteira dura 7 dias
    # Endereços do front que podem chamar a API (CORS). Separe por vírgula.
    cors_origens: str = "http://localhost:4200"


settings = Settings()
