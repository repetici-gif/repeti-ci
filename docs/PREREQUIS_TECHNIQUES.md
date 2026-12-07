# Répéti CI — prérequis techniques et opérationnels

**État vérifié : 7 décembre 2026.** Ce document traite du produit et de sa mise en ligne technique. Il ne couvre pas les formalités ARTCI.

## Où en est le projet

- Le site de prévisualisation est à la version 6 et reste privé au propriétaire; aucun domaine public n'y est rattaché.
- La page actuelle est une démonstration statique : les profils sont fictifs, les formulaires restent dans le `localStorage` du navigateur et aucun compte réel, paiement ou traitement partagé n'est actif.
- L'archive LWS disponible est un paquet de prévisualisation seulement. Elle ne peut pas recevoir de demandes réelles.

## Modèle déjà décidé

| Public | Modèle de lancement |
|---|---|
| Parent | Gratuit pour chercher, publier une demande et choisir un répétiteur. |
| Répétiteur | 2 000 FCFA par mois pour un profil vérifié et actif. Pas de frais d'activation ni de commission sur le cours. Renouvellement mensuel initié par le répétiteur; ne pas promettre de prélèvement automatique sans confirmation du prestataire. |

## Architecture recommandée

Pour garder un parcours de développement simple et laisser l'hébergement du domaine chez LWS :

| Besoin | Choix recommandé | À obtenir |
|---|---|---|
| Code source | Dépôt GitHub privé | Compte GitHub du porteur, authentification à deux facteurs, dépôt `repeti-ci`. |
| Site et déploiements | Vercel connecté au dépôt GitHub | Compte Vercel, accès au dépôt, URL de prévisualisation. Les mises à jour du dépôt peuvent déclencher des déploiements automatiques. |
| Comptes et données | Supabase Auth + PostgreSQL | Compte Supabase, projet de production, URL de projet, clé publique, schéma des tables et politiques RLS. |
| Fonctions serveur | Supabase Edge Functions | Fonctions pour créer le paiement, recevoir la notification du prestataire et activer l'abonnement côté serveur. |
| Adresse web | Domaine déjà détenu ou domaine à acheter, géré sur LWS | Accès au compte client et à la zone DNS. On pourra relier ensuite les enregistrements DNS au projet Vercel. |
| Paiement répétiteur | PayDunya à vérifier en premier; Flutterwave comme comparaison | Compte marchand, validation, moyens activés pour la Côte d'Ivoire, tarif net, environnement de test, délais de reversement et clés API. Les secrets restent dans les réglages serveur. |
| Contact et assistance | WhatsApp Business et adresse e-mail dédiés | Numéro officiel, adresse de support et personne responsable des demandes et signalements. Gestion manuelle possible au début. |

Vercel sait relier un dépôt GitHub et publier les changements par branche; Supabase fournit authentification, base de données et fonctions serveur; LWS peut conserver le domaine et gérer les DNS. Cette séparation évite d'utiliser le paquet statique LWS comme s'il était déjà une application sécurisée. Voir les guides officiels ci-dessous.

## Comptes à créer dans cet ordre

1. **GitHub** — créer le compte au nom du porteur et activer l'authentification à deux facteurs. Je pourrai ensuite organiser le dépôt privé et le code.
2. **Supabase** — créer un compte et un projet « Répéti CI ». Ne pas envoyer de mot de passe ni de clé secrète dans le chat.
3. **Vercel** — créer le compte et le relier à GitHub; le dépôt du projet sera importé ensuite.
4. **PayDunya, puis Flutterwave si nécessaire** — demander l'ouverture/validation du compte marchand, les accès de test et un devis détaillé pour Orange Money, Wave, MTN et Moov en Côte d'Ivoire. PayDunya annonce l'absence de frais d'installation ou d'abonnement, mais le tarif transactionnel exact doit être confirmé. Flutterwave affiche 2,5 % pour les portefeuilles/mobile money locaux, hors taxes.
5. **LWS** — retrouver le compte et vérifier si un domaine a déjà été acheté. Ne rien acheter avant d'avoir vérifié les noms disponibles et les frais de renouvellement.
6. **Contact Répéti CI** — choisir le numéro WhatsApp Business, l'adresse e-mail et le nom à afficher aux parents.

Ne transmets pas de mot de passe, clé privée, `service_role`, clé secrète du prestataire de paiement ou code de validation. Pour Supabase, la clé `secret` contourne les politiques d'accès et doit rester côté serveur; seule une clé publique conçue pour le navigateur peut être exposée, avec des règles RLS actives.

## Prérequis produit avant les vraies demandes

### Version de lancement minimale

- Création de comptes séparés parent et répétiteur, réinitialisation d'accès et vérification de contact.
- Profil répétiteur structuré par classe, matière, commune/zone, tarif et disponibilité.
- Statuts `en attente`, `vérifié`, `actif`, `suspendu` et `en pause`, modifiables uniquement par les rôles autorisés.
- Demande parent gratuite et minimisée : classe, matières, zone approximative, budget, disponibilités et moyen de contact du parent. Aucun nom complet, école ou adresse précise d'enfant.
- Outil d'administration protégé pour vérifier les profils, rapprocher une demande des offres correspondantes, traiter les plaintes et suspendre un profil.
- Paiement de l'abonnement côté serveur : créer une référence unique, envoyer le parent/tuteur vers le checkout, recevoir la notification, vérifier le statut auprès du prestataire, puis activer une seule fois le mois payé.
- Canal de support et procédure manuelle en cas d'échec de paiement, absence, litige ou demande de suppression de compte.

### Fonctions à garder pour une phase suivante

Appels intégrés, signature en ligne, calendrier complet, rappels automatiques, pointage géolocalisé, rapports pédagogiques et récompenses demandent des API, des règles et du support supplémentaires. Pour viser janvier 2027, lancer d'abord la mise en relation sécurisée et le paiement du profil répétiteur; ajouter ces fonctions après les retours du pilote. Si les appels ou signatures sont obligatoires dès le premier jour, il faut choisir et financer leurs prestataires avant de figer le périmètre.

## Paiement : règle technique impérative

Ne jamais activer un profil uniquement parce que le navigateur revient sur la page « succès ». Le serveur doit recevoir et authentifier la notification du prestataire, confirmer le paiement selon son API et ignorer les notifications déjà traitées. PayDunya documente l'IPN et les opérateurs Orange Money CI, Wave CI, MTN CI et Moov CI; Flutterwave documente les webhooks signés et ces moyens de paiement. Pour l'abonnement à 2 000 FCFA, Flutterwave publie un tarif mobile money local de 2,5 %, soit environ 50 FCFA par paiement avant taxes si Répéti CI absorbe les frais. PayDunya n'affiche pas clairement le taux ivoirien dans sa page publique : obtenir son tarif écrit avant de choisir.

## Informations dont l'équipe a besoin du porteur

- Confirmation du nom public et du domaine (ou accès LWS si le domaine existe déjà).
- Numéro et e-mail officiels de support.
- Zones du pilote réellement desservies et matières/classes prioritaires.
- Personne qui examine et accepte les profils, et délai de réponse cible.
- Montant et règle d'abonnement confirmés : 2 000 FCFA/mois, renouvellement initié, pause possible.
- Budget de publicité, seuil de coût par répétiteur payant et nombre de familles nécessaires au pilote.
- Choix de périmètre : lancement minimal (recommandé) ou appels, contrat et pointage dès la première version.

## Sources techniques officielles

- Supabase, [Row Level Security](https://supabase.com/docs/guides/database/postgres/row-level-security), [secrets de fonctions](https://supabase.com/docs/guides/functions/secrets), [Edge Functions](https://supabase.com/docs/guides/functions).
- Vercel, [déploiement depuis GitHub](https://vercel.com/docs/git/vercel-for-github), [variables d'environnement](https://vercel.com/docs/environment-variables), [domaine personnalisé](https://vercel.com/docs/domains/set-up-custom-domain).
- LWS, [gestion de zone DNS](https://aide.lws.fr/base/Noms-de-domaine/Gerer-un-nom-de-domaine/Gestion-des-zones-DNS).
- PayDunya, [opérateurs disponibles et IPN](https://developers.paydunya.com/index.php/doc/FR/introduction), [API SoftPay](https://developers.paydunya.com/doc/FR/softpay), [tarifs](https://paydunya.com/service-fees).
- Flutterwave, [Mobile Money en Côte d'Ivoire](https://developer.flutterwave.com/docs/collections-inflow/mobile-money), [webhooks](https://developer.flutterwave.com/docs/webhooks), [tarifs locaux](https://flutterwave.com/ci/pricing).
