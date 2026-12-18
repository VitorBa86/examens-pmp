# Les Pièges du PMP — Examens blancs

Application statique en français pour le bonus du Pack Complet. Quatre examens de 180 questions, 26 tâches et trois domaines. Aucun compte, serveur de données ou service tiers nécessaire.

## Lancer

Ouvrir `index.html` dans un navigateur récent. Pour tester la persistance dans les mêmes conditions que sur un hébergement, lancer `npm start` (Python 3 requis) puis ouvrir http://127.0.0.1:8080. Le stockage des pages locales en `file://` dépend du navigateur.

## Publier

Le site fonctionne à la racine ou dans un sous-dossier. Copier `index.html`, `styles.css`, `app.js`, `engine.js`, `art.js`, `bank.js` et le répertoire `assets/` sur un hébergement statique. Aucune compilation. Pour produire une archive à partir du dernier commit :

```sh
git archive --format=zip --output=../examens-pmp.zip HEAD index.html styles.css app.js engine.js art.js bank.js assets
```

Le contenu et le corrigé sont livrés au navigateur. Pour un bonus payant, conserver le dépôt privé et protéger tous les fichiers sur l’hébergement via l’espace membre. La directive noindex ne contrôle pas les accès.

## Fonctionnement

- Une tentative en cours par examen, sauvegardée avec l’historique dans le stockage local du navigateur. Pas de synchronisation entre appareils. La suppression des données du site efface les tentatives.
- Quatre heures de travail en mode chronométré. Le temps continue quand on quitte la page. Après validation des questions 60 et 120, la pause dure au maximum dix minutes hors chronomètre. En mode libre, aucune limite. Les parties validées sont verrouillées.
- Un point pour une réponse exacte, zéro sinon. Une association ou une réponse multiple doit être complète et correcte. Le score est un indicateur pédagogique, sans seuil de réussite officiel.
- Les priorités sont classées par nombre de réponses incorrectes. Les omissions sont comptées séparément. Le bilan imprimable et le corrigé renvoient aux codes de « L’essentiel » et aux numéros des fiches du livre. Les révisions des erreurs sont enregistrées séparément.
- Les questions sont des créations indépendantes du PMI. Les graphiques illustrent les énoncés. Quand les valeurs ne sont pas fournies, les tracés sont schématiques.

## Maintenance

- `engine.js` gère le temps, les parties et le calcul du score. `app.js` gère les écrans et le stockage. `art.js` contient les illustrations SVG et les graphiques.
- `bank.js` est livré prêt à l’emploi. Pour le régénérer depuis le dossier de production d’origine, exécuter `python3 scripts/import.py "/chemin/vers/Bonus 1 - Examen Blanc"`. Par défaut le script lit le dossier parent. Les quatre fichiers Markdown, les cartes JSON et les parties sources sous `_partes` sont nécessaires uniquement pour cette opération. Utiliser des sources éditoriales de confiance.
- L’import vérifie les numéros, les choix, les associations, les corrigés et les 26 codes. Pour les questions 2/102, 3/39, 4/42 et 4/43, il reprend les explications avant permutation des lettres pour préserver les noms des activités. Les études de cas suivent les plages indiquées dans les examens.
- Maintenir les numéros et l’ordre des options pour conserver la compatibilité avec les anciennes tentatives. Pour une nouvelle banque incompatible, changer la clé de stockage dans `app.js`.
- Les polices Mulish et Montserrat sont embarquées avec leurs licences dans `assets/`.

## Tests automatisés

Prérequis : Node.js 20 ou plus récent, npm et Chromium via Playwright.

```sh
npm ci
npx playwright install chromium
npm test
```

La variable facultative `CHROME` permet de sélectionner un exécutable Chromium existant. Les tests vérifient le parcours complet avec le corrigé, les trois types de saisie, la reprise, la navigation mobile, le classement et les échéances. Ils ne constituent pas une validation pédagogique indépendante du contenu.
