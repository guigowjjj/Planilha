# Planilha — tratamento de ocorrências

Página HTML que transforma a exportação bruta de ocorrências na planilha final:

| Data publicação | Nome Completo Publicador | TEMA | Link ocorrência | Serviço |
|---|---|---|---|---|

- Enxuga (tira o "Filtro:", linhas vazias e as colunas que não interessam)
- Ordena da data mais antiga para a mais nova
- **Serviço** vira o tipo de canal: Site, Instagram, X, Facebook, Threads…
- **Nome Completo Publicador** vira o nome do veículo (ex.: `jovempannews` → Jovem Pan News)
- **TEMA** é classificado por IA (Claude), juntando matérias do mesmo assunto no mesmo tema
- TEMA deduzido sem texto fica em amarelo para conferir

As regras completas, fixas e da IA, estão em [REGRAS.md](REGRAS.md). São as mesmas em toda planilha, para os resultados serem constantes.

## Como usar

1. Abra o `index.html` no navegador (ou pelo GitHub Pages).
2. Cole a sua chave da API da Anthropic (fica só no seu navegador). Pelo artefato no Claude não precisa de chave.
3. Arraste uma ou várias exportações e clique em **Baixar**. O arquivo sai como `Tratada - <nome>.xlsx`.

Sem chave, desmarque "Usar IA": todo o resto é feito igual e o TEMA sai em branco.

A planilha é processada no navegador. Com a IA ligada, título, descrição, link e publicador de cada ocorrência são enviados ao Claude para classificar.

## Para ajustar

- Regras da IA: constante `REGRAS` no `index.html` (e atualize o `REGRAS.md`).
- Tipos de canal: lista `REDES` no `index.html`.
- Tamanho do lote: parâmetro `TAM` (padrão 80) em `classificarComIA`.
