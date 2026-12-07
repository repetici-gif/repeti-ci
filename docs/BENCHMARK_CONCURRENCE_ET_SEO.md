# Répéti CI — benchmark concurrentiel et plan de visibilité

**Recherche des sites publics : 7 décembre 2026.** Les fonctions et tarifs ci-dessous reprennent ce que les sites annoncent publiquement; ils n'ont pas tous été testés depuis un compte utilisateur.

## Comparaison des cinq références

| Site | Atouts observés | Ce que Répéti CI doit retenir | Écart actuel de Répéti CI |
|---|---|---|---|
| [MonRépétiteur](https://monrepetiteurperso.com/) | Recherche détaillée par ville, commune, quartier, classe, matière et budget; profils avec expérience par niveau et avis; coordonnées cachées jusqu'à l'acceptation. Les familles ne paient rien. Le répétiteur paie 5 000 FCFA une fois, puis 1 000 FCFA/mois, sans commission. | Montrer les critères d'un bon profil, protéger les coordonnées, publier les avis seulement après une vraie mise en relation et expliquer précisément le prix. Notre formule évite les 5 000 FCFA d'activation, mais son abonnement mensuel de 2 000 FCFA est plus élevé : il faudra démontrer sa valeur par les demandes réellement accessibles. | La démo a des profils fictifs, aucun avis réel, aucun compte et aucun échange sécurisé. La recherche n'est pas alimentée par une base réelle. |
| [CADAS Education](https://cadas-education.com/) | Présente une expérience intégrée : recherche, messagerie, réservation, paiements, pointage des séances et suivi pédagogique. Son guide répétiteur annonce une commission de 30 % sur les cours. | À terme, le calendrier, la confirmation de séance et un compte rendu aux parents peuvent renforcer le suivi. Notre modèle choisi est un forfait mensuel répétiteur sans commission; ne pas ajouter de paiement des cours ni de commission sans décision nouvelle. | Aucun backend, chat, réservation, paiement, agenda, pointage ou suivi réel dans la version actuelle. |
| [Edunex](https://edunexci.com/about) | Recherche simple par matière, niveau, quartier et tarif; inscription gratuite des répétiteurs; contact direct par WhatsApp ou téléphone. | Réduire le nombre d'étapes et permettre au parent d'exprimer vite son besoin. Préserver la confidentialité des numéros jusqu'à une étape d'accord claire. | Aucun contact, WhatsApp ou notification réellement connecté; les formulaires restent dans le navigateur. |
| [EDUFORCI](https://eduforci.com/index.html) | Positionnement national, cours à domicile et en ligne, pages destinées aux parents et enseignants; le site annonce l'examen des dossiers et un test avant l'approbation. | Expliquer la vérification et les étapes, tout en démarrant dans les communes où l'équipe peut effectivement répondre. Étendre la couverture quand l'offre et la demande sont présentes. | Pas encore de profils réels, processus opérationnel de contrôle, présence nationale ni capacité de cours en ligne. Le périmètre de départ reste à confirmer à Abidjan. |
| [AbiCours](https://abicours.com/) | Site très orienté parents : offres et prix structurés, distinctions entre programmes ivoirien/français/international, diagnostic, suivi, garanties et nombreux contenus d'aide. | Répondre aux questions avant le formulaire, expliquer ce que le parent obtient et publier des ressources utiles (par exemple choisir un répétiteur, préparer le CEPE/BEPC/BAC). N'annoncer ni garanties ni résultats sans capacité opérationnelle réelle. | Répéti CI n'a pas encore de guide parent, de résultats vérifiables, de retours de familles, de programme de suivi ni d'offre de cours supervisée. |

## Positionnement retenu

Répéti CI peut se distinguer par un parcours de mise en relation simple, ciblé par classe, matière et zone, avec le parent qui garde le choix. Le modèle déjà décidé est :

- Parents : gratuit au lancement.
- Répétiteurs : 2 000 FCFA par mois pour un profil vérifié et actif, sans frais d'activation séparés et sans commission sur les cours.
- Démarrage : pilote à Abidjan, dans les zones qui disposent réellement de répétiteurs et d'une capacité de réponse.

Ce prix n'est pas automatiquement le plus bas : MonRépétiteur annonce un coût mensuel de 1 000 FCFA après son frais initial de 5 000 FCFA. Répéti CI supprime le paiement de départ, mais doit prouver que les demandes, l'assistance et l'accès aux familles valent 2 000 FCFA chaque mois. Mesurer le renouvellement et le nombre de mises en relation par répétiteur avant d'étendre la publicité.

## Ce qui est intégré à la page

- Titre, description et partage social orientés sur « répétiteur à domicile à Abidjan ».
- Un message d'accueil adressé aux parents, le prix parent/répétiteur et la vision du projet.
- Le périmètre du pilote et les classes sont expliqués sans promettre une couverture non confirmée.
- Un bloc de principes sur la correspondance classe/matière, le choix du parent et la vérification humaine prévue.
- Une FAQ répondant aux questions sur la disponibilité, le tarif, les profils fictifs et les renseignements sur les enfants.
- L'administration a été retirée de la navigation visible; le site ne présente plus sa démo locale comme un espace de travail prêt à l'emploi.
- Le bandeau et les textes précisent que les profils sont fictifs, les formulaires locaux et le paiement absent.

## Améliorations à terminer avant une vraie campagne d'acquisition

### Avant l'ouverture publique

1. Ajouter une base de données et une authentification serveur; remplacer le `localStorage` de démonstration.
2. Ajouter un canal réel de demande parent et un contact de support officiel (formulaire protégé ou numéro WhatsApp de l'organisation, à choisir par le porteur).
3. Protéger l'administration côté serveur avec des rôles. Ne pas collecter de CNI, dossiers d'enfant ou justificatifs réels depuis le prototype.
4. Mettre en place la revue des profils, les statuts vérifié/en attente, le signalement et les avis après une expérience réelle.
5. Connecter les paiements répétiteurs avec confirmation côté serveur, échéances, pauses et reçus; la page de retour seule ne suffit pas.
6. Terminer les règles d'utilisation, la confidentialité, les procédures de support et le contrôle du contenu.

### Après le pilote

Ajouter progressivement la messagerie protégée, le calendrier, les rappels, les confirmations de séances et les bilans parent. CADAS montre l'intérêt possible d'un suivi intégré, mais ces fonctions supposent de vrais comptes et des données protégées.

## Référencement : condition de mise en ligne

Le Site Répéti CI de prévisualisation est actuellement en accès propriétaire uniquement et aucun domaine personnalisé n'y est relié. Il ne peut donc pas attirer le public depuis Google. Le travail de titre et de contenu prépare le référencement, mais ne rend pas un site privé indexable.

Pour viser les premières positions sans promesse artificielle :

- publier sur le domaine choisi après avoir achevé le parcours réel et le canal de contact;
- créer des pages utiles autour des recherches locales réellement servies, sans créer de pages de communes où le service n'est pas disponible;
- fournir des profils authentiques et suffisamment détaillés seulement avec l'accord des enseignants;
- produire des guides parentaux originaux et recueillir des avis après de vraies prestations;
- suivre les impressions, clics, demandes commencées/terminées et mises en relation; la première place Google ne peut pas être garantie.

Ne pas basculer le Site privé en public avant le remplacement de la démo et la validation opérationnelle du traitement des demandes.

## Sources publiques

- [MonRépétiteur — tarifs](https://monrepetiteurperso.com/tarifs), [devenir répétiteur](https://monrepetiteurperso.com/devenir-repetiteur), [comment ça marche](https://monrepetiteurperso.com/comment-ca-marche).
- [CADAS — conditions d'utilisation](https://cadas-education.com/conditions-utilisation), [guide répétiteur](https://cadas-education.com/guide-pro/repetiteur), [à propos](https://cadas-education.com/cadas).
- [Edunex — à propos](https://edunexci.com/about).
- [EDUFORCI — accueil](https://eduforci.com/index.html).
- [AbiCours — accueil](https://abicours.com/), [cours à domicile à Abidjan](https://abicours.com/cours-a-domicile-abidjan/).
