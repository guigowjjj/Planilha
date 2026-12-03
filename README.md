# Planilha — enxugar exportação de ocorrências

Página HTML que transforma a exportação bruta de ocorrências no formato final enxuto. Não usa IA nem servidor: tudo roda no navegador e a planilha não sai do computador.

## O que ela faz

Na aba **Ocorrências**:

1. Apaga tudo acima da linha de cabeçalho (a linha "Filtro: …" e as linhas vazias).
2. Monta a planilha só com estas 5 colunas, nesta ordem:
   - Data publicação
   - Nome Completo Publicador
   - TEMA (sai em branco, para preencher depois)
   - Link ocorrência
   - Serviço
   
   A coluna Observação da exportação é descartada.
3. (Opção ligada por padrão) Troca o Serviço pelo nome da fonte tirado do link, com a mesma regra do script `preencherFonteNoticias`: sites da lista de exceções ganham o nome formatado (ex.: `OGLOBO` → `O GLOBO`, `ESTADAO` → `ESTADÃO`); os demais saem em maiúsculas com dois-pontos (ex.: `VALOR:`). Para acrescentar exceções, edite o objeto `EXCECOES` no `index.html`.

As colunas são encontradas pelo nome, então funciona mesmo se a exportação mudar a ordem delas. Nenhuma linha de dados é removida nem reordenada. As abas Publicadores, Tags e Grupos ficam como estão.

O arquivo de saída sai como `Cópia de <nome original>.xlsx`.

## Como usar

1. Baixe o `index.html` e abra no navegador (Chrome, Edge, Safari…).
2. Arraste uma ou várias planilhas (.xlsx, .xls ou .csv) para a área indicada.
3. Clique em **Baixar** em cada uma, ou em **Baixar todas**.

É preciso internet ao abrir a página, para carregar a biblioteca [SheetJS](https://sheetjs.com/) que lê arquivos Excel.

Se o GitHub Pages estiver ativado, dá para usar direto pelo link do site, sem baixar nada.
