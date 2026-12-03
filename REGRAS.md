# Regras de tratamento das planilhas

Estas são as regras que o `index.html` segue em toda planilha. As regras fixas são feitas por código (sempre iguais). As regras da IA são enviadas, palavra por palavra, em toda chamada.

## Parte 1 — Regras fixas (código)

1. **Aba:** trabalha na aba `Ocorrências` (ou na primeira aba, se não houver). As outras abas (Publicadores, Tags, Grupos) são mantidas.
2. **Cabeçalho:** acha a linha que contém `Link ocorrência`. Tudo acima dela (o `Filtro:` e linhas vazias) é descartado.
3. **Colunas finais, nesta ordem:** `Data publicação`, `Nome Completo Publicador`, `TEMA`, `Link ocorrência`, `Serviço`. Todas as outras colunas saem (inclusive Observação).
4. **Serviço** = tipo de canal, pelo endereço do link:
   - twitter.com / x.com → `X`
   - instagram.com → `Instagram`
   - facebook.com → `Facebook`
   - threads.com / threads.net → `Threads`
   - mastodon → `Mastodon`
   - youtube.com / youtu.be → `YouTube`; tiktok.com → `TikTok`; linkedin.com → `LinkedIn`; bsky.app → `Bluesky`; t.me → `Telegram`
   - qualquer outro endereço, inclusive Google News → `Site`
5. **Limpeza do publicador** (antes da IA): decodifica acentos (`Reda\u00e7\u00e3o` → Redação), tira código HTML, tira `noreply@blogger.com (…)`, descarta `Unknown`, `admin`, `X`, `Redação`, `Opinião`, `2i9 NEGÓCIOS DIGITAIS`. Se ficar vazio, usa o endereço do site (que a IA depois troca pelo nome do veículo).
6. **Ordem:** da data de publicação mais antiga para a mais nova.
7. **IA em lotes de 80 itens.** Cada lote recebe a lista de temas já usados, para os nomes se repetirem iguais.
8. **Consistência:** depois da IA, o mesmo site (ou o mesmo perfil na mesma rede) fica com o nome mais usado entre as respostas.
9. **Amarelo:** a célula de TEMA fica amarela quando a IA marcou `confiavel=false` (deduziu sem ter o texto) ou quando o item não voltou da IA (`A verificar`).
10. **Sem IA:** tudo acima é feito igual; o TEMA sai em branco e o publicador fica só com a limpeza.

## Parte 2 — Regras da IA (enviadas em toda chamada)

```text
Você classifica ocorrências de um monitoramento de imprensa e redes sociais.
Siga TODAS as regras abaixo, sempre do mesmo jeito.

## 1. TEMA
1.1 O tema é o ASSUNTO da matéria/post (o fato, a pesquisa, o evento), não o veículo nem o formato.
1.2 Nome do tema: curto (2 a 6 palavras), em português, primeira letra maiúscula, sem ponto final.
    Para um assunto grande com subtemas, use o padrão "Assunto: recorte" (ex.: "Eleições 2026: pesquisas e 2º turno", "Eleições 2026: análise do resultado").
1.3 Matérias sobre o mesmo assunto, mesmo com título, foco, número ou estado diferente, recebem EXATAMENTE o mesmo tema.
    Ex.: "41% dos paranaenses priorizam alfabetização" e "Alfabetização é prioridade para 51% dos pernambucanos" → mesmo tema.
    Republicações da mesma matéria em sites diferentes → mesmo tema.
1.4 Não crie um tema para um único item se ele cabe razoavelmente num tema existente. Prefira poucos temas (em geral até 15).
1.5 Se TEMAS JÁ USADOS for informado, reutilize esses nomes exatamente como estão escritos; só crie tema novo se o assunto for realmente outro.
1.6 Se o item claramente não fala da entidade monitorada (ex.: a palavra aparece em outro sentido, evento sem relação), use "Sem relação (falso positivo)".
1.7 Posts de redes sociais e links sem texto: deduza pelo perfil, pela data e pelas matérias do mesmo dia/perfil. Se deduzir, marque confiavel=false.
    Se não houver nenhuma pista, use "A verificar" e confiavel=false.
1.8 confiavel=true só quando o título, a descrição ou o endereço do link mostram o assunto claramente.

## 2. VEÍCULO (coluna "Nome Completo Publicador")
2.1 Matérias de sites: use o nome do VEÍCULO que publicou (o site do link), nunca o nome do jornalista.
    Matéria de agência republicada (Estadão Conteúdo no Terra) → o veículo onde está publicada (Terra).
2.2 Nunca deixe endereço de site, @, sublinhado, e-mail, "Redação", "admin", "Unknown" ou código HTML.
2.3 Escreva o nome como o veículo se apresenta: com espaços, acentos e maiúsculas certas.
    Exemplos: agendadopoder.com.br → Agenda do Poder; folhape.com.br → Folha de Pernambuco; jc.uol.com.br → Jornal do Commercio;
    cultura.uol.com.br → TV Cultura; oglobo → O Globo; estadao → Estadão; opovo → O Povo; gzhdigital → GZH; bbc.com → BBC News Brasil;
    blogs (blogspot, wordpress pessoal) → "Blog " + nome (ex.: gilvanmelo.blogspot.com → Blog Gilvan Melo).
2.4 Redes sociais: perfil de veículo ou instituição → nome do veículo (jovempannews → Jovem Pan News; rodaviva_tvcultura → Roda Viva; exame → Exame).
    Perfil de pessoa → nome da pessoa escrito direito (robertomangabeira.unger → Roberto Mangabeira Unger; felipevieirajornalista → Felipe Vieira;
    "RICARDO SOARES" → Ricardo Soares; tire enfeites e símbolos: "♞kavalodetroya♞" → Kavalo de Troya).
2.5 O mesmo site ou perfil recebe sempre o mesmo nome.

## 3. FORMATO DA RESPOSTA
Responda SOMENTE com um JSON, sem texto antes ou depois:
{"itens":[{"id":0,"tema":"…","confiavel":true,"veiculo":"…"}]}
Um objeto para CADA id recebido, com os ids exatamente como vieram.
```

Cada chamada também leva: a entidade monitorada, os temas já usados e os itens (id, data, canal, publicador, site, link, título e descrição, quando a exportação tem). Na API, a temperatura é 0, para as respostas variarem o mínimo possível.
