"""Rotas da API, um arquivo por assunto. 👉 PARTE SUA (eu ajudo nas repetitivas).

Divisão combinada:
- `/publico/...`: o cliente acessa sem login (cardápio, enviar pedido, acompanhar pedido).
- o resto: só a confeiteira, com o token do login.

Depois de criar um router, inclua no main.py: `app.include_router(clientes.router)`.
"""
