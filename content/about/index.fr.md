---
title: À propos
cover: cover.jpg
aliases:
- /apropos/
---

{{< row >}}

{{% col w="8" %}}

#### À propos du LAIR

LAIR, le Laboratoire en architecture, informatique et robotique, est une unité de recherche de l’École d’architecture de la Faculté de l’aménagement à l’Université de Montréal.

Comme son nom l’indique, le laboratoire travaille à améliorer les processus de création et de production de la forme architecturale par le biais de l’informatique et de la fabrication robotique.

L’unité mène des recherches dans plusieurs directions d’intérêt liées à la recherche de formes architecturales et structurelles, à la fabrication numérique, à l’artisanat low-tech amélioré par des algorithmes, aux processus de construction circulaire, à la construction assistée par la réalité étendue, à la performance environnementale et à l’intelligence artificielle. Le développement typique de la recherche au LAIR s’articule autour de processus numériques tels que le développement d’algorithmes et les études géométriques, et de processus matériels tels que le prototypage et les techniques d’assemblage.

La principale production de recherche du LAIR consiste en des outils logiciels gratuits pour l’industrie AEC sous la forme d’extensions pour des plateformes CAO bien connues comme Rhino3d. Les démonstrateurs de recherche produits par le laboratoire sont utilisés pour tester les hypothèses et les outils de recherche et comme véhicule de diffusion de la recherche.

Du point de vue de la fabrication, le LAIR représente une infrastructure de prototypage robotique avec deux bras robotiques (ABB IRB 4600-60), un positionneur robotique (ABB IRBP A250) et plusieurs effecteurs (découpe, fraisage, manipulation, etc.).

{{% /col %}}

{{% col w="4" %}}

![](digital-fab-researchfr.drawio.png)

Flux de recherche du LAIR

{{% /col %}}

{{< /row >}}

{{% details title="Structures architecturales en feuilles minces." %}}

Les matériaux en feuilles minces, et en particulier les feuilles métalliques minces, sont généralement considérés comme des matériaux de finition qui contrôlent l’esthétique et protègent les structures architecturales. Ce volet de la recherche vise à créer des peaux structurelles autoportantes qui n’utilisent que des tôles très fines à des fins structurelles et esthétiques (fermeture), comme dans les pavillons [A(fin)ne]({{< ref "/projects/afinne" >}}), [NœudAL]({{< ref "/projects/noeudal" >}}) et [Cnidaria]({{< ref "/projects/cnidaria-pavilion" >}}).

{{% /details %}}
{{% details title="Méthodes géométriques pour la conception de structures." %}}

Ce volet de recherche poursuit le travail entamé par le directeur du LAIR, Andrei Nejur, à la Weitzman School of Design de l’Université de Pennsylvanie. Le travail vise à étendre le paradigme actuel de recherche de formes structurelles à l’aide de méthodes graphiques et plus précisément de la statique graphique en 3 dimensions par le biais de systèmes polyédriques réciproques. La recherche est développée en collaboration avec le Polyhedral Structures Laboratory de l’université de Pennsylvanie, et ses méthodes sont disponibles dans le module [PolyFrame]({{< ref "/tools/polyframe" >}}).

{{% /details %}}
{{% details title="Recherche de formes structurelles sensible à la fabrication." %}}

Ce projet de recherche vise à étendre les méthodes actuelles de recherche de formes structurelles (comme la statique graphique 3d) avec des contraintes de fabrication et d’assemblage. L’idée est que l’exploration de l’espace de conception effectuée avec une intention architecturale et structurelle devrait pouvoir inclure une logique de fabrication et d’assemblage. La recherche vise à traduire les limitations induites par les processus physiques de production en contraintes numériques pour les processus de recherche de formes, assurant ainsi la production de formes architecturales et structurelles fabricables. Des outils comme [Ivy]({{< ref "/tools/ivy" >}}) et [Tetra]({{< ref "/tools/tetra" >}}) sont issus de ces travaux.

{{% /details %}}
{{% details title="Méthodes de conception circulaire pour la fabrication de formes non standard." %}}

Pour rendre l’architecture plus durable, l’intégration de principes d’économie circulaire comme la réutilisation des matériaux est primordiale. Ce projet de recherche étudie la réutilisation des matériaux pour les formes architecturales complexes et non standard. Comment les kits contraints de matériaux de construction récupérés peuvent-ils façonner les processus de recherche et d’optimisation de formes architecturales non standard ? Le [pavillon Dual·R]({{< ref "/projects/dualr-pavilion" >}}) a été conçu pour être construit avec du bois récupéré et des bâches réutilisées.

{{% /details %}}
{{% details title="Augmentation humaine pour la construction (XR)." %}}

La fabrication numérique signifie généralement remplacer la main par la machine. Ce volet explore l’inverse : utiliser la réalité augmentée et mixte pour donner aux constructeurs la précision d’un modèle numérique tout en conservant l’artisanat manuel, des outils peu coûteux et l’improvisation sur le chantier. Le guidage holographique, la rétroaction en temps réel et la collaboration humain–robot permettent à des non-experts d’assembler à la main des structures complexes et non standard, comme le [pavillon Dual·R]({{< ref "/projects/dualr-pavilion" >}}).

{{% /details %}}
{{% details title="Conception guidée par la performance environnementale." %}}

La forme architecturale détermine la façon dont un bâtiment utilise la lumière, la chaleur et la matière. Ce volet intègre la simulation environnementale dès les premières étapes de conception et de recherche de forme : distribution et uniformité de la lumière naturelle, performance de l’enveloppe du bâtiment et comportement des matériaux biosourcés et en terre, comme le pisé en climat froid. Le but est de créer des outils de conception où la performance environnementale guide la forme, plutôt que de la vérifier après coup.

{{% /details %}}
{{% details title="IA pour la conception et la fabrication robotique." %}}

L’apprentissage automatique ouvre de nouvelles façons d’explorer et de construire des espaces de conception complexes. Le LAIR développe des méthodes d’IA qui soutiennent les architectes plutôt que de les remplacer : modèles génératifs pour naviguer parmi des familles de coques structurales, modèles de langage multiagents qui traduisent l’intention écrite du concepteur en décompositions prêtes à fabriquer, et jumeaux numériques assistés par l’IA qui permettent aux robots d’anticiper les écarts et d’adapter leurs trajectoires en cours de production.

{{% /details %}}
{{% details title="Conception computationnelle pour la santé et la réadaptation." %}}

Les flux de travail de la conception à la fabrication du laboratoire s’appliquent aussi à l’échelle du corps. Avec des chercheurs en réadaptation, le LAIR développe des outils paramétriques qui transforment le scan d’un patient en un dispositif sur mesure imprimable en 3D, comme l’[orthèse A1]({{< ref "/projects/a1-orthosis" >}}), afin de produire des dispositifs personnalisés plus rapidement et à moindre coût.

{{% /details %}}
