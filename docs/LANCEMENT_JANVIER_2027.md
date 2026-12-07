# Répéti CI — reprise et préparation du lancement

Version de travail : 7 décembre 2026. Objectif annoncé : lancement en janvier 2027.

## État du produit retrouvé

- Le Site Répéti CI existe; son état actuel indique la version publiée 6.
- L’accès est privé et limité au propriétaire. Il n’y a aucun domaine personnalisé relié.
- L’application est un prototype statique : les trois profils sont fictifs et les formulaires s’enregistrent dans le `localStorage` du navigateur.
- Il n’y a pas de base de données partagée, de comptes Répéti CI, de paiement, de documents réels ni de portail administrateur sécurisé.
- Les profils de démonstration ne doivent pas être utilisés pour traiter une vraie demande. La version publique ne doit pas être activée en l’état.
- La page d’accueil a été retravaillée pour expliquer la vision, le prix choisi, le périmètre envisagé et les limites du prototype. Le benchmark est dans `docs/BENCHMARK_CONCURRENCE_ET_SEO.md`.

## Modèle retenu

| Public | Tarif au lancement | Règle |
|---|---:|---|
| Parent | 0 FCFA | Recherche, publication d’une demande et mise en relation gratuites. Pas de frais de vérification ni d’accès aux profils. |
| Répétiteur | 2 000 FCFA par mois et par profil actif | Un profil n’est facturé qu’après vérification et activation. Aucun frais d’activation en plus. La mise en pause empêche le renouvellement. |

Pas de commission sur le salaire ou les cours dans la première offre. Il faut expliquer clairement à quoi l’abonnement donne accès et prévenir avant chaque échéance. Ne pas vendre un accès à des annonces ou au suivi qui ne sont pas encore réellement disponibles.

100 abonnements payés à 2 000 FCFA représentent 200 000 FCFA de chiffre d’affaires brut mensuel, et non 200 000 FCFA de bénéfice. La cible de 100 en cinq jours est un objectif commercial à valider, pas une prévision garantie. Le résultat doit déduire les frais de paiement, de publicité, d’hébergement, de communication, de support, les remboursements et les autres charges.

## Parcours pilote recommandé

1. Le répétiteur crée une demande de profil avec son nom professionnel, ses matières, niveaux, zones, tarifs et disponibilités.
2. L’équipe vérifie l’identité et les éléments professionnels avant de publier. Aucun scan de CNI, numéro de CNI ou document d’enfant ne doit être ajouté au prototype actuel.
3. Une fois le profil accepté, le répétiteur paie 2 000 FCFA pour le mois d’activité. La plateforme active la visibilité après confirmation serveur du paiement. Il peut demander la mise en pause.
4. Le parent dépose gratuitement une demande en ne donnant que le niveau, les matières, une zone approximative, le budget et les horaires utiles.
5. L’équipe propose les profils qui correspondent. Les coordonnées ne sont communiquées qu’avec information et accord explicites des personnes concernées.
6. Parent et répétiteur conviennent du tarif des cours et des conditions; le contrat ou le compte rendu doit pouvoir être retrouvé. Le calendrier, rappels et pointage peuvent suivre dans une phase suivante si le pilote les valide.

Pour le premier pilote, limiter la collecte : pas de nom complet d’enfant, d’école, d’adresse précise, de géolocalisation, de données médicales ni de pièce d’identité stockée. Contrôler les documents en personne si une procédure légale et sûre est validée, et enregistrer seulement le résultat de la vérification quand cela suffit.

## Paiements et économie unitaire

Le prestataire de paiement reste à sélectionner. PayDunya annonce l'absence de frais d'installation ou d'abonnement et documente Orange Money CI, Wave CI, MTN CI, Moov CI et une notification IPN; son tarif transactionnel exact doit être demandé au service marchand. Flutterwave prend en charge MTN, Orange, Moov et Wave en Côte d'Ivoire et affiche 2,5 % pour les portefeuilles/mobile money locaux, hors taxes. À 2 000 FCFA, 2,5 % représente 50 FCFA par paiement, avant taxes et autres dépenses. Demander à PayDunya un devis écrit et comparer frais, reversements et délais avant choix.

Le flux technique doit créer une transaction unique côté serveur, rediriger vers le paiement hébergé, puis activer l’abonnement seulement après authentification et vérification serveur de la notification de paiement. La page de retour du navigateur ne suffit pas. Rendre le traitement idempotent, car le prestataire peut renvoyer une notification. Au lancement, prévoir un paiement mensuel initié par le répétiteur; ne pas promettre un prélèvement automatique récurrent Mobile Money.

Formule de pilotage :

- Revenu encaissé = abonnements payés × 2 000 FCFA.
- Marge avant charges = revenu encaissé − frais de paiement.
- Résultat pilote = marge avant charges − publicité − hébergement − messages − support − remboursements − autres charges.
- CAC payé = dépenses publicitaires / nouveaux répétiteurs payants.

À comparer chaque semaine : répétiteurs vérifiés, répétiteurs payants et actifs, demandes parent qualifiées, délai avant première proposition, part de répétiteurs recevant un contact, renouvellements, pauses et CAC. Une cohorte de 100 enseignants sans demandes parents peut produire du chiffre d’affaires au premier mois et quand même perdre son audience au renouvellement.

## Prérequis bloquants avant ouverture publique

### Réglementation et confiance

- Confirmer auprès de l’ARTCI le récépissé de déclaration requis pour l’exploitation de cette plateforme et l’entité qui la portera.
- Faire qualifier auprès de l’ARTCI les formalités de traitement de données avant toute collecte réelle. Définir le responsable du traitement, les finalités, les données minimales, les accès internes, la conservation et la suppression, les droits des personnes, les prestataires et tout transfert de données hors de Côte d’Ivoire.
- Préparer la notice de confidentialité, les conditions d’utilisation, la procédure de plainte/signalement, les règles de vérification, le consentement de partage de coordonnées et le contrat type parent–répétiteur. Faire relire les documents localement.
- Nommer une personne responsable des demandes d’accès, de correction et d’effacement; limiter les comptes internes et tenir une trace des accès aux pièces si leur collecte est approuvée.

### Domaine et hébergement

- Vérifier si le domaine ou l’hébergement LWS du porteur existe, son titulaire, sa date d’expiration et l’accès au DNS. Aucun domaine LWS n’est relié au Site actuellement.
- Choisir le domaine public et raccorder le DNS après vérification du nom. Activer HTTPS, une adresse de support, les sauvegardes et un canal de signalement.
- Remplacer `localStorage` par une base de données serveur avec séparation stricte entre demandes parents, profils enseignants, paiements et administration.
- Ajouter authentification et rôles adaptés aux familles et répétiteurs. L’accès administrateur doit être protégé côté serveur; aucun secret de paiement ne doit apparaître dans le navigateur ou le dépôt Git.
- Prévoir la suppression des données, les sauvegardes/restaurations, les journaux d’incident, les limites anti-spam et une durée de conservation explicite.

### Encaissement et exploitation

- Ouvrir et faire valider le compte marchand auprès de PayDunya ou Flutterwave; obtenir les clés de test, puis de production, et confirmer les tarifs, moyens de paiement, délais de reversement, remboursements et gestion des réclamations.
- Ajouter un webhook serveur et un registre interne des paiements, échéances, activations, pauses, échecs et remboursements.
- Préparer le service client, le processus d’entretien/vérification des répétiteurs, le traitement des plaintes et le support en cas de cours manqué ou d’incident.
- Fixer le budget publicitaire et son plafond de coût par répétiteur payant. Les 200 000 FCFA visés sont du brut mensuel; le budget pub n’est pas encore renseigné.

## Calendrier de travail proposé

| Période | Livrable |
|---|---|
| 6–12 décembre | Confirmer le porteur, le domaine/LWS, les formalités ARTCI pour les données, le prestataire de paiement, le mode de connexion et les règles de vérification. |
| 13–20 décembre | Concevoir le MVP serveur : comptes, profils, demandes, validation manuelle, abonnement mensuel initié, confirmation de paiement et panneau administrateur protégé. |
| 21–27 décembre | Pilote fermé avec quelques familles et répétiteurs; essais de paiement réel et remboursements; correction des parcours et du support. |
| 28 décembre–4 janvier | Lancement progressif dans les zones et matières qui ont assez d’offre et de demandes; publicité par étapes, suivi quotidien. |
| Janvier | Étendre seulement selon les demandes réelles, le taux de mise en relation, la satisfaction, les renouvellements et le CAC. |

La date publique dépend de l’avancement des formalités, du domaine, de l’ouverture du compte marchand et du choix du système d’authentification. Si un point bloque, faire un pilote fermé avec traitement manuel et données minimales, sans faire croire que l’application gère déjà les paiements ou le suivi des cours.

## Site web, SEO et conversion — 7 décembre

- Le titre et la description de la page sont orientés vers la recherche locale « répétiteur à domicile à Abidjan »; la page présente aussi la vision, les tarifs et une FAQ parent.
- Le Site de prévisualisation reste privé au propriétaire et aucun domaine public n’est relié. Ces changements ne rendent pas la page indexable et ne peuvent pas produire un classement Google tant qu’elle n’est pas publique.
- `release/repeti-ci-demo-lws.zip` est un paquet de prévisualisation statique. Il ne doit pas servir à accepter de vraies demandes ni à recueillir des données de familles.
- Avant une campagne de conversion, connecter un formulaire serveur ou un canal officiel de contact, afficher une politique de confidentialité complète et remplacer les profils de démo par des données authentiques soumises à vérification.
- Aucun référencement ne garantit la première position. La progression dépendra aussi du domaine, de l'indexation, de l'offre réellement disponible, des contenus utiles et des retours authentiques.

## Sources officielles consultées

- ARTCI, déclaration préalable pour l’exploitation d’une plateforme numérique : https://artci.ci/lactivite-detablissement-et-dexploitation-de-plateformes-de-services-numeriques-en-cote-divoire/
- ARTCI, FAQ données personnelles et droits des personnes : https://artci.ci/faq/
- PayDunya, documentation API et IPN : https://developers.paydunya.com/index.php/doc/FR/introduction
- PayDunya, tarification : https://paydunya.com/service-fees
- Flutterwave, Mobile Money CI et tarifs : https://developer.flutterwave.com/docs/collections-inflow/mobile-money · https://flutterwave.com/ci/pricing
- Flutterwave, notifications serveur : https://developer.flutterwave.com/docs/webhooks

Sources vérifiées le 7 décembre 2026. Les formalités, tarifs et règles opérationnelles doivent être confirmés directement auprès des organismes et prestataires avant le lancement.
