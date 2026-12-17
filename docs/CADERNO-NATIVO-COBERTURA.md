# Cobertura da versão nativa do Caderno de Bolso

A fonte é o PDF digital original em `public/materiais/caderno-cti-adulto-digital.pdf`.
SHA-256 `a972f44330d1149e06eec607bc39ce314fb607e3d07f7c3c271864459107a0c8`.

A conferência automatizada compara, página a página, todas as linhas extraídas do PDF
com as linhas armazenadas no JSON, incluindo repetições, espaços internos, acentos,
pontuação, unidades, alertas, fontes e rodapés. Também compara a associação e a ordem
das células com as tabelas detectadas a partir dos quadros vetoriais originais.
Os 45 blocos com ênfase tipográfica no corpo do texto preservam os trechos em negrito.

O PDF tem 96 páginas, 47 destinos no índice, 12 links internos e 27 links externos.
Foram transcritos 21 quadros do conteúdo e 50 folhas de horários.
As cinco páginas com remissões no texto ganharam seis atalhos para os destinos indicados.
O inventário das 96 páginas encontrou zero imagens incorporadas ou em linha e zero
campos digitais. Os vetores são elementos editoriais, grades, realces e linhas das
folhas de horário. As 50 folhas foram convertidas em quadros estáticos com as mesmas
etiquetas, horários e quantidades de linhas em branco. A aparência editorial foi
adaptada para o leitor nativo.

As páginas 45 e 46 permanecem com a redação do PDF, inclusive a grafia original.
O exemplo da página 46 fica disponível para leitura. Confirme a origem editorial
do exemplo antes da publicação, pois ele apresenta um nome e uma idade.

A conferência valida a fidelidade da transcrição e os destinos originais dos links.
A validade clínica e a disponibilidade atual dos sites externos precisam de revisão
institucional própria. Para conferir novamente com PyMuPDF 1.26.6 instalado, execute
`python scripts/extract-caderno-native.py --check`.

A verificação no navegador percorreu as 96 rotas em uma tela de 375 px e
conferiu a presença dos blocos de texto, a ordem e o conteúdo das células e
a largura do leitor. Os testes Playwright incluem navegação em desktop e
celular, pesquisa, persistência do visitante e abertura offline após o cache da PWA.

| Página no PDF | Capítulo | Linhas conferidas | Quadros | Links do PDF | Observação |
| ---: | --- | ---: | ---: | ---: | --- |
| 1 | Caderno de Bolso CTI - Téc. Enfermagem | 3 | 0 | 0 | Sem divergência textual. |
| 2 | Índice de consulta | 35 | 1 | 12 | Linha do modelo de evolução reposicionada conforme a grade visual do PDF. |
| 3 | Ao assumir o plantão | 21 | 0 | 0 | Sem divergência textual. |
| 4 | Referências e metas | 29 | 1 | 0 | Sem divergência textual. |
| 5 | Perfusão e pressão | 23 | 0 | 0 | Sem divergência textual. |
| 6 | Gasometria arterial | 31 | 2 | 0 | Sem divergência textual. |
| 7 | Ventilação mecânica | 29 | 1 | 0 | Sem divergência textual. |
| 8 | Via aérea e alarmes | 28 | 1 | 0 | Sem divergência textual. |
| 9 | PAV e secreções | 23 | 0 | 0 | Sem divergência textual. |
| 10 | Escolha da escala | 29 | 1 | 0 | Sem divergência textual. |
| 11 | BPS indicação e face | 27 | 1 | 0 | Sem divergência textual. |
| 12 | BPS membros e VM | 31 | 2 | 0 | Sem divergência textual. |
| 13 | PAINAD respiração e voz | 31 | 1 | 0 | Sem divergência textual. |
| 14 | PAINAD face e corpo | 34 | 1 | 0 | Sem divergência textual. |
| 15 | CPOT e limitações | 27 | 1 | 0 | Sem divergência textual. |
| 16 | Registro e reavaliação | 23 | 0 | 0 | Sem divergência textual. |
| 17 | RASS agitação | 28 | 1 | 0 | Sem divergência textual. |
| 18 | RASS sedação | 29 | 1 | 0 | Sem divergência textual. |
| 19 | Glasgow ocular e verbal | 32 | 1 | 0 | Sem divergência textual. |
| 20 | Glasgow motora e NT | 29 | 1 | 0 | Sem divergência textual. |
| 21 | Delirium e alerta neuro | 23 | 0 | 0 | Sem divergência textual. |
| 22 | Acessos venosos | 22 | 0 | 0 | Sem divergência textual. |
| 23 | SVD e diurese | 24 | 0 | 0 | Sem divergência textual. |
| 24 | Balanço e função renal | 27 | 1 | 0 | Sem divergência textual. |
| 25 | Sondas e dieta enteral | 22 | 0 | 0 | Sem divergência textual. |
| 26 | Drenos e ostomias | 23 | 0 | 0 | Sem divergência textual. |
| 27 | Pele, higiene e posição | 23 | 0 | 0 | Sem divergência textual. |
| 28 | Medicação e bombas | 23 | 0 | 0 | Sem divergência textual. |
| 29 | Drogas vasoativas | 27 | 1 | 0 | Sem divergência textual. |
| 30 | Sedação e analgesia | 25 | 1 | 0 | Sem divergência textual. |
| 31 | Bloqueio neuromuscular | 22 | 0 | 0 | Sem divergência textual. |
| 32 | Glicemia e insulina | 24 | 0 | 0 | Sem divergência textual. |
| 33 | Eletrólitos e antimicrobianos | 19 | 0 | 0 | Sem divergência textual. |
| 34 | Cálculos volume e tempo | 22 | 0 | 0 | Sem divergência textual. |
| 35 | Cálculos dose e unidade | 22 | 0 | 0 | Sem divergência textual. |
| 36 | Deterioração e sepse | 23 | 0 | 0 | Sem divergência textual. |
| 37 | PCR no adulto | 27 | 1 | 0 | Sem divergência textual. |
| 38 | Anotação de enfermagem | 24 | 0 | 0 | Sem divergência textual. |
| 39 | Passagem de plantão | 23 | 0 | 0 | Sem divergência textual. |
| 40 | Transporte e saída do box | 22 | 0 | 0 | Sem divergência textual. |
| 41 | Fontes de dor e prática | 21 | 0 | 6 | Sem divergência textual. |
| 42 | Fontes de neuro e clínica | 23 | 0 | 7 | Sem divergência textual. |
| 43 | Fontes de cuidados e PCR | 20 | 0 | 6 | Sem divergência textual. |
| 44 | Bulas para consulta | 23 | 0 | 8 | Sem divergência textual. |
| 45 | Modelo básico de evolução, estrutura: | 18 | 0 | 0 | Modelo de evolução preservado como leitura. |
| 46 | Exemplo de uma evolução estruturada e pronta: | 14 | 0 | 0 | Conferir a origem editorial do exemplo com nome e idade. |
| 47 | Folhas de horários (50 páginas) | 11 | 1 | 0 | Folha estática, sem campos editáveis. |
| 48 | Folhas de horários (50 páginas) | 11 | 1 | 0 | Folha estática, sem campos editáveis. |
| 49 | Folhas de horários (50 páginas) | 11 | 1 | 0 | Folha estática, sem campos editáveis. |
| 50 | Folhas de horários (50 páginas) | 11 | 1 | 0 | Folha estática, sem campos editáveis. |
| 51 | Folhas de horários (50 páginas) | 11 | 1 | 0 | Folha estática, sem campos editáveis. |
| 52 | Folhas de horários (50 páginas) | 11 | 1 | 0 | Folha estática, sem campos editáveis. |
| 53 | Folhas de horários (50 páginas) | 11 | 1 | 0 | Folha estática, sem campos editáveis. |
| 54 | Folhas de horários (50 páginas) | 11 | 1 | 0 | Folha estática, sem campos editáveis. |
| 55 | Folhas de horários (50 páginas) | 11 | 1 | 0 | Folha estática, sem campos editáveis. |
| 56 | Folhas de horários (50 páginas) | 11 | 1 | 0 | Folha estática, sem campos editáveis. |
| 57 | Folhas de horários (50 páginas) | 11 | 1 | 0 | Folha estática, sem campos editáveis. |
| 58 | Folhas de horários (50 páginas) | 11 | 1 | 0 | Folha estática, sem campos editáveis. |
| 59 | Folhas de horários (50 páginas) | 11 | 1 | 0 | Folha estática, sem campos editáveis. |
| 60 | Folhas de horários (50 páginas) | 11 | 1 | 0 | Folha estática, sem campos editáveis. |
| 61 | Folhas de horários (50 páginas) | 11 | 1 | 0 | Folha estática, sem campos editáveis. |
| 62 | Folhas de horários (50 páginas) | 11 | 1 | 0 | Folha estática, sem campos editáveis. |
| 63 | Folhas de horários (50 páginas) | 11 | 1 | 0 | Folha estática, sem campos editáveis. |
| 64 | Folhas de horários (50 páginas) | 11 | 1 | 0 | Folha estática, sem campos editáveis. |
| 65 | Folhas de horários (50 páginas) | 11 | 1 | 0 | Folha estática, sem campos editáveis. |
| 66 | Folhas de horários (50 páginas) | 11 | 1 | 0 | Folha estática, sem campos editáveis. |
| 67 | Folhas de horários (50 páginas) | 11 | 1 | 0 | Folha estática, sem campos editáveis. |
| 68 | Folhas de horários (50 páginas) | 11 | 1 | 0 | Folha estática, sem campos editáveis. |
| 69 | Folhas de horários (50 páginas) | 11 | 1 | 0 | Folha estática, sem campos editáveis. |
| 70 | Folhas de horários (50 páginas) | 11 | 1 | 0 | Folha estática, sem campos editáveis. |
| 71 | Folhas de horários (50 páginas) | 11 | 1 | 0 | Folha estática, sem campos editáveis. |
| 72 | Folhas de horários (50 páginas) | 11 | 1 | 0 | Folha estática, sem campos editáveis. |
| 73 | Folhas de horários (50 páginas) | 11 | 1 | 0 | Folha estática, sem campos editáveis. |
| 74 | Folhas de horários (50 páginas) | 11 | 1 | 0 | Folha estática, sem campos editáveis. |
| 75 | Folhas de horários (50 páginas) | 11 | 1 | 0 | Folha estática, sem campos editáveis. |
| 76 | Folhas de horários (50 páginas) | 11 | 1 | 0 | Folha estática, sem campos editáveis. |
| 77 | Folhas de horários (50 páginas) | 11 | 1 | 0 | Folha estática, sem campos editáveis. |
| 78 | Folhas de horários (50 páginas) | 11 | 1 | 0 | Folha estática, sem campos editáveis. |
| 79 | Folhas de horários (50 páginas) | 11 | 1 | 0 | Folha estática, sem campos editáveis. |
| 80 | Folhas de horários (50 páginas) | 11 | 1 | 0 | Folha estática, sem campos editáveis. |
| 81 | Folhas de horários (50 páginas) | 11 | 1 | 0 | Folha estática, sem campos editáveis. |
| 82 | Folhas de horários (50 páginas) | 11 | 1 | 0 | Folha estática, sem campos editáveis. |
| 83 | Folhas de horários (50 páginas) | 11 | 1 | 0 | Folha estática, sem campos editáveis. |
| 84 | Folhas de horários (50 páginas) | 11 | 1 | 0 | Folha estática, sem campos editáveis. |
| 85 | Folhas de horários (50 páginas) | 11 | 1 | 0 | Folha estática, sem campos editáveis. |
| 86 | Folhas de horários (50 páginas) | 11 | 1 | 0 | Folha estática, sem campos editáveis. |
| 87 | Folhas de horários (50 páginas) | 11 | 1 | 0 | Folha estática, sem campos editáveis. |
| 88 | Folhas de horários (50 páginas) | 11 | 1 | 0 | Folha estática, sem campos editáveis. |
| 89 | Folhas de horários (50 páginas) | 11 | 1 | 0 | Folha estática, sem campos editáveis. |
| 90 | Folhas de horários (50 páginas) | 11 | 1 | 0 | Folha estática, sem campos editáveis. |
| 91 | Folhas de horários (50 páginas) | 11 | 1 | 0 | Folha estática, sem campos editáveis. |
| 92 | Folhas de horários (50 páginas) | 11 | 1 | 0 | Folha estática, sem campos editáveis. |
| 93 | Folhas de horários (50 páginas) | 11 | 1 | 0 | Folha estática, sem campos editáveis. |
| 94 | Folhas de horários (50 páginas) | 11 | 1 | 0 | Folha estática, sem campos editáveis. |
| 95 | Folhas de horários (50 páginas) | 11 | 1 | 0 | Folha estática, sem campos editáveis. |
| 96 | Folhas de horários (50 páginas) | 11 | 1 | 0 | Folha estática, sem campos editáveis. |
