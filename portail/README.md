# Le portail

Ce que Shinkiro montre de lui-même : la suite composant par composant, et le
catalogue avec ses livrables.

**Il n'est pas écrit à la main.** Il est généré depuis `fleet.yml`,
`fleet.lock.yml`, `docs/` et `docs/adr/` — parce qu'un portail rédigé à la main
serait faux la semaine suivante, ce qui est exactement la maladie que ce dépôt
combat. Il aurait été absurde de l'introduire par sa propre vitrine.

```bash
node portail/construire.mjs          # régénère site/
node portail/extraire-livrables.mjs  # régénère donnees/livrables.json (nécessite gh)
```

## Ce qui vient d'où

| Page | Source |
|---|---|
| Accueil, Les outils, fiches composants | `fleet.yml` + `fleet.lock.yml` |
| Parcours La Barre | `docs/LA-BARRE.md` |
| Topologie, Anti-dérive, Maturité, Interfaces | `docs/*.md`, rendus tels quels |
| Décisions | `docs/adr/SHK-*.md` |
| Les contrôles | extraits de `scripts/signaux-flotte.mjs` |
| Catalogue, produits | `docs/PORTFOLIO.md` + `produits_portefeuille` de `fleet.yml` |
| Livrables | `portail/donnees/livrables.json`, extrait de trois dépôts |

Tout ce qui est affiché porte son chemin de fichier. Ce qui serait déduit est
marqué comme tel — rien n'est présenté comme établi sans l'être.

## Fraîcheur

`site/` est committé, et `site/source.json` porte l'empreinte SHA-256 des deux
manifestes dont il est issu. Le signal `portail-perime` la recalcule : si elle
diffère, le portail montre un programme qui n'existe plus, et l'audit le dit.

Comparer des dates n'aurait pas suffi — le manifeste peut changer deux fois le
même jour.

## Déploiement

nginx alpine servant `site/`, piloté par Coolify depuis ce sous-dossier. Le site
étant déjà généré, l'image n'a pas besoin du dépôt entier en contexte.

## Lecture et interactions

`atelier.mjs` compose les écrans à partir des données du générateur. Les noms courts et intentions des 17 composants y complètent les descriptions du manifeste. Les décisions renvoient aux ADR et les données techniques restent accessibles par les volets dépliables. Le relevé est celui de la clôture du programme.

Le parcours de `couverture.mjs` suit la marque fictive Orvelle. Les dix fichiers JPEG de `visuels/orvelle` reprennent les planches de démonstration d’Alexandre Djengue Mbangue / UPgraders SARL, publiées dans [La Barre](https://github.com/xtincell/la-barre/tree/b600a72b079f6c155c2ff39e2914dabfdccb283a/vitrine/demo/visuels). La revue dans `revue.mjs` distingue le choix du visuel maître, les adaptations et le bon à tirer. Aucune décision réelle n’est enregistrée.

`offres.mjs` présente le catalogue et les livrables. Les tarifs correspondent aux indications du programme lors de sa clôture. Les modèles CSV reprennent les en-têtes des gabarits. La liste des pièces interprète les tableaux JSON des règles extraites sans exécuter leur code.

Les illustrations de couverture et du robot ont été générées avec ImageGen à partir des portraits d’Alexandre et des recherches de l’atelier. L’affiche en ville est une simulation. Les captures des applications sont identifiées dans les fiches. Les caractères et leurs licences se trouvent dans `visuels/`.
