"""Schemas (Pydantic): o formato dos dados que ENTRAM e SAEM da API. 👉 PARTE SUA.

Por que separado dos models? O model é a tabela inteira; o schema é só o que a tela pode mandar
ou ver. Ex.: `ClienteCriar` (sem id, o banco gera) e `ClienteResposta` (com id).
Se um dado vier errado (texto onde era número), o FastAPI devolve erro 422 sozinho.
"""
