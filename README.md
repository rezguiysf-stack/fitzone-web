# FITZONE — Projet web HTML, CSS et JavaScript

## Thème
Site vitrine d'un club de fitness et de sport : présentation du club, services et abonnements, galerie, formulaire d'inscription et FAQ.

## Technologies
- HTML5
- CSS3 (Grid, Flexbox, variables CSS, animations et responsive design)
- JavaScript natif (DOM, événements et validation)
- Aucune bibliothèque ou framework JavaScript utilisé.

## Membres de l'équipe et répartition des tâches
| Membre | Rôle | Réalisation |
|---|---|---|
| Labed Lmaya | Chef de projet / intégration | Page Accueil (`index.html`), coordination et vérification des liens |
| Rayen Fatfouta | Intégrateur HTML | Page À propos (`apropos.html`) et structure sémantique |
| Youssef Rezgui | Développeur JavaScript | Page Contact (`contact.html`), validation du formulaire et tableau des inscriptions |
| Mohamed Yassine Marzougi | Designer CSS | Feuille `css/style.css`, charte graphique, responsive et animations |
| Ahmed Mbaziabad | Contenu / intégration | Pages Services, Galerie et FAQ, médias et tableau des horaires |

> Remarque : le cahier des charges prévoit une équipe de 3 à 4 membres. Le groupe indiqué ici comporte 5 membres ; confirmez avec l'enseignante que cette composition est acceptée.

## Pages du site
1. `index.html` — Accueil
2. `apropos.html` — À propos
3. `services.html` — Services, tarifs et horaires
4. `galerie.html` — Galerie photos et vidéo
5. `contact.html` — Formulaire et tableau des demandes
6. `faq.html` — Questions fréquentes (bonus)

## Fonctionnalités JavaScript
- `verifierNom()` : nom et prénom non vides, lettres uniquement, au moins 3 caractères.
- `verifierEmail()` : vérifie la présence de `@` et d'un point après `@`.
- `verifierTelephone()` : exactement 8 chiffres.
- `verifierDate()` : date obligatoire et non située dans le futur.
- `verifierGenre()` : au moins un bouton radio sélectionné.
- `verifierInterets()` : au moins une case cochée.
- `verifierMessage()` : entre 10 et 300 caractères.
- `validerFormulaire(event)` : exécute toutes les validations et bloque l'envoi si un champ est invalide.
- `afficherDansTableau()` : ajoute les données valides au tableau HTML.
- `viderFormulaire()` : réinitialise le formulaire.
- `supprimerLigne(ligne)` : supprime une inscription du tableau.
- Menu responsive et indication de la page active.

## Bonus réalisés
- Sixième page FAQ.
- Animations CSS d'apparition (`@keyframes`) et effets `transform` au survol.
- Mise en page responsive pour tablette et mobile.
- Intégration d'une vidéo YouTube et de liens externes.

## Lancer le projet en local
Ouvrir `index.html` dans un navigateur. Pour un meilleur résultat, utiliser l'extension Live Server de Visual Studio Code (facultatif).

## Déploiement
Le site peut être publié gratuitement avec GitHub Pages ou Netlify. Après publication, remplacer la ligne ci-dessous par l'URL réelle du site.

**Lien du site en ligne :** À compléter après le déploiement.

## Vérifications avant remise
- [ ] Tester les 6 pages et tous les liens du menu.
- [ ] Tester le formulaire avec des données valides et invalides.
- [ ] Vérifier la suppression d'une ligne du tableau.
- [ ] Tester sur ordinateur et téléphone.
- [ ] Vérifier les images et la vidéo avec une connexion Internet.
- [ ] Ajouter l'URL publiée dans ce README.
- [ ] Chaque membre doit être capable d'expliquer sa page et sa partie du code.
