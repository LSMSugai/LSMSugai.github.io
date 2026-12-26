---
layout: archive
title: "Pesquisa"
permalink: /pt/pesquisa/
translation: /res.interests/
lang: pt
author_profile: true
---

## Coro Pantaneiro: escutando a biodiversidade do Pantanal

Faço parte da coordenação do [Coro Pantaneiro](https://coropantanal.org/), uma rede de monitoramento da biodiversidade baseada em sensores que abrange todo o Pantanal, a maior área úmida do planeta. Cerca de 95% do bioma está em terras privadas, onde a vegetação nativa persiste ao lado de uma pecuária extensiva centenária. Mesmo assim, ainda faltam dados sistemáticos sobre as comunidades animais em todo o bioma.

Em parceria com propriedades rurais, estamos construindo uma rede de gravadores acústicos e armadilhas fotográficas em todo o Pantanal. Modelos de inteligência artificial, refinados com anotações de especialistas, identificam as espécies nos sons e nas imagens, e cada propriedade recebe a lista de espécies, os sons e as imagens registrados em sua área.

Com esses dados, queremos mostrar o papel de quem trabalha com a pecuária no cuidado com a biodiversidade, entender como as espécies se distribuem no espaço, no tempo e ao longo do ciclo de cheias, e fornecer indicadores de biodiversidade para pagamentos por serviços ambientais, programas de pecuária sustentável e políticas de conservação.

## Software

Tenho interesse em ampliar as ferramentas para usar dados de monitoramento acústico em inferências ecológicas robustas. Parte desse esforço é a coautoria de dois pacotes de R, desenvolvidos com [Diogo B. Provete](https://provetelab.org/software.html) e Liliana Piatti.

**[sheepdog](https://provetelab.org/sheepdog/)** verifica se as detecções do BirdNET são reais. O pacote monta conjuntos de trechos de áudio para revisão manual, converte escores de confiança em probabilidades de detecção verdadeira e transforma as detecções calibradas em matrizes de comunidade. Também contribuí para o desenho do protocolo de validação. Disponível no [CRAN](https://CRAN.R-project.org/package=sheepdog).

**[crywolf](https://provetelab.org/crywolf/)** ajusta modelos bayesianos de ocupação que consideram os falsos positivos de detectores automáticos, com ferramentas para simular dados e verificar a calibração. Disponível no [GitHub](https://github.com/diogoprov/crywolf).
