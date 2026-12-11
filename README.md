# Economia Prateada — Coleta do projeto de Envelhecimento Fisiológico

App offline de coleta do projeto **"Termografia Infravermelha como Ferramenta de Estudo do
Envelhecimento Fisiológico"** (PEB/COPPE/UFRJ). Pesquisadora responsável: Márcia Ramos da Silva
do Nascimento. Orientador: Prof. Dr. Maurício Cagy.

**Endereço:** https://rachelingrid.github.io/ECONOMIA_PRATEADA/

App independente: banco próprio no aparelho, exportação própria, códigos `EF-AAMM-XXXX`.
Funciona offline e não depende de nenhum outro repositório. Em `lib/` estão o conversor
JPG→matriz da UTi320E (validado em 09/10/2026: 0,00 °C de diferença em 384.000 pixels), o leitor
do PDF da Avanutri e o pdf.js (licença Apache-2.0, `lib/vendor/LICENSE`).

## Fluxo

1. **Início:** avaliador e, se a pessoa já participou, o código anterior.
2. **Ambiente e aclimatação:** temperatura e UR da sala; botão que inicia o contador de aclimatação,
   visível no topo de todas as telas. O tempo até as imagens térmicas vai para o CSV.
3. **Voluntário:** dados do Questionário de Saúde e confirmação do TCLE.
4. **Histórico de saúde:** hospitalização, marca-passo, quedas, cirurgias, gravidez e DUM, vacina
   nos últimos 2 meses, medicamentos, sintomas (intestinais, metabólicos, sono, dor) e 44 doenças.
5. **Orientações de preparo:** checklist do que o voluntário cumpriu (48 h, 24 h, no dia, 4 h).
6. **Exames:** SpO₂, PA, pulso, temperatura (têmpora), altura por ultrassom, preensão palmar em
   3 tentativas (máximo e média calculados) e bioimpedância Avanutri lida do PDF.
7. **MEEM:** item a item; ao concluir, uma caixa de diálogo mostra o escore total /30 e por domínio.
8. **Imagens térmicas:** carregar os JPG da UTi320E de cada série; ROIs automáticas e métricas.
9. **Resumo** com alertas.

## Imagens térmicas e ROIs automáticas

Todas as ROIs são calculadas na matriz de temperaturas (°C), sem toque na tela (pasta `termo/`).
Pele × fundo por limiar de Otsu; referências = limites com o fundo e linhas articulares estimadas.
Métricas de cada ROI: máxima, mínima, média, mediana, desvio padrão, variância e amplitude.

| Série | Imagens | ROI automática |
|---|---|---|
| MMSS e tronco AP / PA | 3 + 3 | braço entre axila e cotovelo, terço médio (bíceps em AP, tríceps em PA) |
| MMII AP / PA | 3 + 3 | coxa, terço médio entre períneo e joelho (quadríceps, AP); perna, metade superior entre joelho e tornozelo (tríceps sural / gastrocnêmio, PA) |
| Mãos AP / PA | 3 + 3 | ponta do dedo, metacarpofalangeana e radial do carpo, nas duas mãos |
| Face | 3 | quadrante superior medial periorbital, janela 3x3 mais quente |
| Reatividade vascular | 25 | as três ROIs das mãos, em cada imagem |

**Mãos.** Ponta do dedo: 3x3 no terço médio entre as bordas do dedo médio, 2 px abaixo da transição
fundo/dedo. Metacarpofalangeana: 3x3 no eixo do dedo médio, abaixo da linha dos espaços entre os
dedos. Radial do carpo: 3x3 a 2 px acima da linha do carpo (linha mais estreita entre palma e
antebraço), do lado do polegar.

**Face.** Córneas = mínimos frios arredondados (a sobrancelha, também fria, é uma faixa e é
descartada pela forma); linha das córneas e linha média definem os quadrantes; no quadrante superior
medial de cada olho, a janela 3x3 de maior média. Exige olhos abertos.

**Reatividade vascular (POP).** Repouso → manguito no braço esquerdo a 200 mmHg → imagens a cada 30 s
por 2 min → abertura → imagens a cada 30 s. O JPG não grava a hora: o tempo de cada imagem sai do
protocolo (ordem dos arquivos, intervalo, imagens em repouso e duração da oclusão, editáveis).
Gráfico de linhas: temperatura média de cada ROI × tempo; linha cheia = braço comprimido (esquerdo),
tracejada = braço livre (direito, resposta autonômica). Índices por ROI e braço: basal, fim da oclusão,
Δ oclusão, pico pós, tempo até o pico, rebote, ultrapassagem, final, recuperação final e área pós.

**Exportação.** CSV geral (uma linha por sessão, médias das séries e índices); CSV de ROIs por imagem
(todas as sessões); ZIP por sessão com cada matriz em CSV (320 × 240, °C), as ROIs e a série da reatividade.

## Alertas

| Situação | Efeito |
|---|---|
| Marca-passo ou implante eletrônico | bioimpedância **não** deve ser feita (`impede_bia = 1`) |
| Gravidez ou suspeita | bioimpedância **não** deve ser feita |
| Vacina nos últimos 2 meses | `flag_analise = 1` |
| Hospitalização no último ano | `flag_analise = 1` |
| Orientação de preparo não cumprida | `flag_analise = 1`, com os itens em `motivos_flag` |

Coleta-se tudo; a exclusão é decidida na análise.

## Dados

- Ficam **somente no aparelho**. Backup JSON ao fim de cada dia; restaurar em outro aparelho se preciso.
- O **CSV** não contém nome, endereço, telefones, e-mail nem data de nascimento (só idade).
- Nunca enviar CSV ou JSON de participantes ao GitHub (repositório público).

## Pendências

1. **Calibrar as ROIs com imagens reais** (testadas só em imagens sintéticas): proporções de cotovelo,
   joelho e tornozelo, posição da metacarpofalangeana e detecção das córneas. Conferir o desenho de cada série.
2. **Reatividade:** 1 imagem de repouso + 4 na oclusão + 20 na recuperação = 25 imagens cobre 10 min
   após a abertura a cada 30 s; 15 min a cada 30 s seriam 35 imagens (1 + 4 + 30). Confirmar o POP.
3. Intervalo de "banho e amamentação" antes do exame (o texto das orientações está sem o número de horas).
4. Confirmar a mão avaliada na preensão palmar e se vale o maior valor ou a média.
5. Lista completa das imagens de pés e mãos em pé e sentado citadas no TCLE, se forem além da folha de coleta.

## Pastas

```
index.html, app.js, formulario.js     o app e os formulários do projeto
estilo.css, estilo_base.css           aparência
sw.js                                 cópia offline do app no aparelho
termo/                                processamento térmico: segmentação, ROIs automáticas, reatividade
lib/                                  conversor UTi320E, leitor Avanutri, pdf.js
.github/workflows/pagina.yml          publicação no GitHub Pages
```

© 2026 Rachel Ingrid Pereira da Rocha Jannuzzi (app). Projeto de pesquisa sob responsabilidade de
Márcia Ramos da Silva do Nascimento e Prof. Dr. Maurício Cagy, PEB/COPPE/UFRJ.
