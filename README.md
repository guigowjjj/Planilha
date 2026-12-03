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

Abra a página (pelo GitHub Pages ou o `index.html` no navegador), arraste uma ou várias exportações e clique em **Baixar**. O arquivo sai como `Tratada - <nome>.xlsx`.

A IA pode funcionar de três jeitos (a página escolhe sozinha):

1. **Servidor da equipe** (recomendado para todo mundo usar): a chave da API fica guardada no servidor; quem usa só digita o código de acesso.
2. **Chave própria**: se o servidor não estiver configurado, a página pede uma chave da API da Anthropic (fica só no navegador de quem usa).
3. **Pelo Claude**: aberta como artefato no claude.ai, usa a conta Claude de quem abre, sem chave.

Sem IA, desmarque "Usar IA": todo o resto é feito igual e o TEMA sai em branco.

## Montar o servidor da equipe (uma vez, ~10 min, gratuito)

A chave da API **nunca** deve ir dentro do `index.html`: qualquer pessoa com o arquivo conseguiria copiá-la e gastar na sua conta. Por isso ela fica num servidor pequeno (Cloudflare Worker, plano gratuito).

1. Crie uma chave em [console.anthropic.com](https://console.anthropic.com) → *API Keys*. Coloque crédito e, se quiser, um limite de gasto mensal.
2. Crie uma conta em [dash.cloudflare.com](https://dash.cloudflare.com).
3. Vá em **Workers & Pages → Create → Create Worker**, dê o nome `tratar-planilha` e clique em **Deploy**.
4. Clique em **Edit code**, apague o que estiver lá, cole todo o conteúdo de [`servidor/worker.js`](servidor/worker.js) e clique em **Deploy**.
5. No Worker, vá em **Settings → Variables and Secrets** e adicione:
   - `ANTHROPIC_API_KEY` (tipo *Secret*): a chave do passo 1
   - `CODIGO_ACESSO` (tipo *Secret*): uma senha para a equipe
   - opcional `ORIGEM` (texto): `https://guigowjjj.github.io`, para só a sua página poder usar
6. Copie o endereço do Worker (algo como `https://tratar-planilha.SEU-USUARIO.workers.dev`). Abrindo esse endereço no navegador deve aparecer `{"ok":true,...}`.
7. No `index.html`, procure `const SERVIDOR = "";` e coloque o endereço entre as aspas. Salve e suba no GitHub.
8. Ative o GitHub Pages (**Settings → Pages → Branch: main / root**). A página fica em `https://guigowjjj.github.io/planilha/`.

Pronto: mande o link e o código de acesso para quem for usar.

O uso da API é cobrado na conta da chave (uma planilha de ~250 linhas manda por volta de 80 mil tokens; o custo depende do modelo e da tabela de preços da Anthropic). Para trocar o código ou a chave, mude a variável no Cloudflare; a página não precisa mudar.

## Privacidade

A planilha é processada no navegador. Com a IA ligada, título, descrição, link e publicador de cada ocorrência são enviados ao Claude (direto ou pelo servidor da equipe) para classificar.

## Para ajustar

- Endereço do servidor: constante `SERVIDOR` no `index.html`.

- Regras da IA: constante `REGRAS` no `index.html` (e atualize o `REGRAS.md`).
- Tipos de canal: lista `REDES` no `index.html`.
- Tamanho do lote: parâmetro `TAM` (padrão 80) em `classificarComIA`.
