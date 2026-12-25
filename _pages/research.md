---
layout: archive
title: "Research"
permalink: /res.interests/
translation: /pt/pesquisa/
author_profile: true
---

## Coro Pantaneiro: listening to the Pantanal's biodiversity

I co-coordinate [Coro Pantaneiro](https://coropantanal.org/), a biome-wide sensor-based biodiversity monitoring network in the Pantanal, the largest wetland on Earth. About 95% of the biome is private land, where native habitat persists alongside centuries-old extensive cattle ranching. Yet systematic, biome-wide data on its animal communities is still lacking.

Working with landowners, we are building a biome-wide network of acoustic recorders and camera traps across the Pantanal. Artificial intelligence models, refined with expert annotations, identify species in the sounds and images, and each landowner receives the species list, sounds, and images from their property.

With these data, we aim to show the role of ranchers as stewards of biodiversity, understand how species are distributed across space, time, and the flood cycle, and provide biodiversity indicators for payments for ecosystem services, sustainable-ranching programs, and conservation policy.

## Software

I am interested in expanding the toolkit for using acoustic monitoring data in robust ecological inference. Some of my efforts in this direction include co-authoring two R packages, developed with [Diogo B. Provete](https://provetelab.org/software.html) and Liliana Piatti.

**[sheepdog](https://provetelab.org/sheepdog/)** checks whether BirdNET detections are real. It builds sets of clips for manual review, converts confidence scores into probabilities of true detection, and turns the calibrated detections into community matrices. I also contributed to the design of its validation protocol. Available on [CRAN](https://CRAN.R-project.org/package=sheepdog).

**[crywolf](https://provetelab.org/crywolf/)** fits Bayesian occupancy models that account for false positives from automated detectors, with tools to simulate data and run calibration checks. Available on [GitHub](https://github.com/diogoprov/crywolf).
