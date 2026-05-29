# Guide & Checklist de Configuration pour la Production — Explique-moi 👑

Ce guide rassemble toutes les étapes nécessaires à la configuration et au déploiement en production d'**Explique-moi** pour son offre Premium. Le respect rigoureux de cette checklist préviendra les anomalies de paiement, les fuites de clés privées et les dysfonctionnements de quotas.

---

## 1. Configuration Supabase — Projet et Variables d'Environnement

* [ ] **Projet Supabase Actif** : Créez un projet Supabase dédié à la production depuis votre console Supabase.
* [ ] **Variables d'environnement récupérées** :
  * `NEXT_PUBLIC_SUPABASE_URL` : URL de votre projet API (ex. `https://xxxxxxxxxxxxxx.supabase.co`).
  * `NEXT_PUBLIC_SUPABASE_ANON_KEY` : Clé anonyme publique pour l'accès client standard.
  * `SUPABASE_SERVICE_ROLE_KEY` : Clé de rôle d'administration permettant de contourner les politiques RLS.
* [ ] **Audit de Sécurité Critique** :
  * **ATTENTION** : La clé `SUPABASE_SERVICE_ROLE_KEY` ne doit **jamais** commencer par `NEXT_PUBLIC_`. 
  * Assurez-vous qu'elle n'est référencée que dans les fichiers serveurs (ex. `src/lib/supabase/admin.ts`). Elle ne doit jamais apparaître dans le code client ou être loggée publiquement.

---

## 2. Configuration Supabase — URLs d'Authentification

Pour que Supabase Auth puisse rediriger correctement l'utilisateur vers votre application après la connexion Magic Link / OTP :

* [ ] **Configuration de l'authentification (Supabase > Authentication > URL Configuration)** :
  * **Site URL** :
    * Local : `http://localhost:3000`
    * Production : `https://ton-domaine.com`
  * **Redirect URLs** (Ajouter obligatoirement ces entrées) :
    * **Local** :
      * `http://localhost:3000/auth/callback`
      * `http://localhost:3000/parent`
    * **Production** :
      * `https://ton-domaine.com/auth/callback`
      * `https://ton-domaine.com/parent`
* [ ] **Paramétrage des Emails** : configurez votre fournisseur SMTP (ex. Resend, SendGrid) dans Supabase Auth pour assurer la réception fiable des Magic Links en production (les quotas d'emails gratuits par défaut de Supabase sont très stricts).

---

## 3. Configuration Supabase — SQL & Sécurité RLS

* [ ] **Exécuter le script SQL** : exécutez le contenu de [supabase/schema.sql](file:///C:/Users/Xavier/.gemini/antigravity/scratch/explique-moi/supabase/schema.sql) dans l'éditeur SQL de votre projet Supabase.
* [ ] **Vérifier l'existence de la table** : vérifiez que la table `public.subscriptions` existe bel et bien.
* [ ] **Vérifier l'activation de la RLS** : assurez-vous que la Row Level Security (RLS) est activée sur la table `subscriptions`.
* [ ] **Vérifier la policy SELECT uniquement** : vérifiez que la seule politique (policy) active est celle permettant aux utilisateurs authentifiés de lire uniquement leur propre abonnement (`SELECT`).
* [ ] **Vérifier l'absence de policies en écriture** : assurez-vous qu'aucune policy `INSERT`, `UPDATE` ou `DELETE` n'existe pour le client.

---

## 4. Configuration Stripe — Produit et Prix

* [ ] **Créer le Produit** :
  * Créez un nouveau produit dans votre Dashboard Stripe (mode test et mode live) nommé :
    * **Explique-moi Premium**
* [ ] **Créer deux prix récurrents** :
  1. **Abonnement Mensuel (monthly)** :
     - Montant : `3,99 € / mois`
     - Fréquence : Récurrente, Facturation mensuelle
  2. **Abonnement Annuel (yearly)** :
     - Montant : `30 € / an`
     - Fréquence : Récurrente, Facturation annuelle
* [ ] **Renseigner les Price IDs** :
  - Renseignez l'identifiant du prix mensuel dans la variable : `STRIPE_MONTHLY_PRICE_ID`.
  - Renseignez l'identifiant du prix annuel dans la variable : `STRIPE_YEARLY_PRICE_ID`.

---

## 5. Configuration Stripe — Tunnel de Paiement (Checkout)

* [ ] **Validation d'environnement** :
  - **Mode Test** : utilisez les clés Stripe `pk_test_...` et `sk_test_...` pour valider l'ensemble du flux.
  - **Mode Live** : basculez sur vos clés de production `pk_live_...` et `sk_live_...` lors de la mise en production réelle.
* [ ] **Validation des redirections** :
  - Assurez-vous que la variable `NEXT_PUBLIC_SITE_URL` pointe bien vers votre URL de production finale (ex. `https://ton-domaine.com`).
  - Stripe Checkout utilisera cette variable pour renvoyer le parent vers `https://ton-domaine.com/parent?checkout=success` en cas de succès, ou vers `https://ton-domaine.com/premium?checkout=cancel` en cas d'annulation.

---

## 6. Configuration Stripe — Synchronisation par Webhooks

Pour que votre base de données Supabase se synchronise en temps réel avec les abonnements des utilisateurs :

* [ ] **Créer le Endpoint de Webhook (Stripe Dashboard > Developers > Webhooks)** :
  * Renseignez l'URL de votre application déployée : `https://ton-domaine.com/api/stripe/webhook`
* [ ] **Configurer les événements à écouter** (strictement limités aux 3 ci-dessous) :
  * `checkout.session.completed` : Déclenche l'attribution initiale du rôle Premium.
  * `customer.subscription.updated` : Met à jour la date de fin de période ou le statut de l'abonnement.
  * `customer.subscription.deleted` : Marque l'abonnement en `'canceled'` et révoque le rôle Premium de l'utilisateur.
* [ ] **Variable de signature Stripe** :
  * Récupérez la clé secrète de signature de webhook (ex. `whsec_xxxxxxxx...`).
  * Renseignez-la dans la variable d'environnement : `STRIPE_WEBHOOK_SECRET`.

---

## 7. Configuration Stripe — Portail Client (Customer Portal)

Pour permettre à vos parents abonnés de gérer leur abonnement (résiliation, facturation) en autonomie :

* [ ] **Activer le Stripe Billing Portal (Stripe > Settings > Customer Portal)** :
  * Activez la gestion des abonnements par les clients.
* [ ] **Configurer les autorisations de l'utilisateur** :
  * **Annulations** : Autorisez les clients à annuler leurs abonnements (résiliation immédiate ou en fin de période de facturation).
  * **Moyens de paiement** : Autorisez les clients à ajouter/modifier/supprimer leurs cartes de crédit.
  * **Facturation** : Activez l'affichage de l'historique des factures et le téléchargement des reçus.
* [ ] **Configurer l'URL de retour** :
  - Renseignez l'URL par défaut de redirection après sortie du portail : `https://ton-domaine.com/parent`. (Géré dynamiquement par l'API via la variable `NEXT_PUBLIC_SITE_URL`).

---

## 8. Configuration Vercel — Saisie des Variables d'Environnement

Dans les réglages de votre projet Vercel (ou autre hébergeur de production), vous devez renseigner de façon stricte les clés d'environnement serveurs et publiques suivantes :

| Clé de Variable | Portée (Client/Serveur) | Rôle / Description |
| :--- | :--- | :--- |
| `NEXT_PUBLIC_SITE_URL` | Publique | URL racine de l'application (ex. `https://ton-domaine.com`). |
| `NEXT_PUBLIC_SUPABASE_URL` | Publique | URL de connexion publique de votre projet Supabase. |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Publique | Clé anonyme pour interroger Supabase depuis le navigateur. |
| `SUPABASE_SERVICE_ROLE_KEY` | **Serveur uniquement** | Clé administrative Supabase (requis par le webhook). |
| `STRIPE_SECRET_KEY` | **Serveur uniquement** | Clé privée Stripe (`sk_live_...` ou `sk_test_...`). |
| `STRIPE_MONTHLY_PRICE_ID` | **Serveur uniquement** | Price ID du tarif mensuel récurrent de Stripe. |
| `STRIPE_YEARLY_PRICE_ID` | **Serveur uniquement** | Price ID du tarif annuel récurrent de Stripe. |
| `STRIPE_WEBHOOK_SECRET` | **Serveur uniquement** | Signature de vérification Stripe (`whsec_...`). |
| `KV_REST_API_URL` | **Serveur uniquement** | URL d'accès Vercel KV / Redis (pour le quota IP gratuit). |
| `KV_REST_API_TOKEN` | **Serveur uniquement** | Token d'accès Vercel KV / Redis (pour le quota IP gratuit). |
| `DAILY_SALT` | **Serveur uniquement** | Grain de sel pour l'anonymisation cryptographique des IP (optionnel). |

> [!IMPORTANT]
> En production, `KV_REST_API_URL`, `KV_REST_API_TOKEN` et `DAILY_SALT` sont **strictement obligatoires** pour appliquer de façon robuste la limite gratuite de 1 question/jour.
> Le fallback mémoire (`memoryKV` / `memorySets`) est **réservé exclusivement au développement local** (pour tester avec `ENABLE_QUOTA_IN_DEV=true`) et n'est jamais exécuté en production afin d'éviter toute déviation du modèle économique.

---

## 9. Protocole de Tests finaux de Mise en Ligne

Exécutez cette série de vérifications obligatoires en mode **Stripe de Test** sur l'URL de pré-production ou de production :

* [ ] **auth parent** : créez un compte parent. Confirmez la bonne réception du Magic Link/OTP et la redirection automatique vers `/parent` avec établissement de session.
* [ ] **checkout mensuel test** : cliquez sur « Choisir le mensuel ». Confirmez la redirection vers Stripe Checkout en mode test pour l'offre à 3,99 €/mois, et complétez le paiement avec une carte de test.
* [ ] **checkout annuel test** : cliquez sur « Choisir l'annuel ». Confirmez la redirection vers Stripe Checkout en mode test pour l'offre à 30 €/an, et complétez le paiement.
* [ ] **webhook active** : vérifiez que les requêtes webhooks Stripe (ex: `checkout.session.completed`) sont reçues correctement par `/api/stripe/webhook`, traitées avec statut HTTP 200, et mettent bien à jour la base de données Supabase.
* [ ] **parent premium** : vérifiez qu'après paiement réussi, l'utilisateur connecté voit son rôle s'actualiser en **Premium 👑** sur son tableau de bord `/parent`, et que le bouton de gestion d'abonnement s'affiche.
* [ ] **quota premium illimité** : sous un compte Premium actif, posez de multiples questions d'affilée sur le moteur de recherche pour valider le bypass complet de la limite quotidienne IP (aucune limitation KV/Redis).
* [ ] **customer portal** : cliquez sur « Gérer mon abonnement », vérifiez la redirection sécurisée vers le portail client Stripe (Customer Portal), vérifiez que l'URL de retour (`return_url`) ramène correctement l'utilisateur sur `/parent`.
* [ ] **annulation** : procédez à la résiliation de l'abonnement depuis le portail client Stripe.
* [ ] **retour gratuit** : après résiliation ou à l'expiration de la période, assurez-vous que le webhook a bien mis à jour Supabase, que le statut de l'utilisateur sur `/parent` repasse en **Gratuit**, et que le quota quotidien gratuit de 1 question/jour est de nouveau appliqué de manière stricte.

---

## 10. Points de Sécurité Critiques

* [ ] **aucune clé secrète côté client** : ne préfixez jamais `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET` ou `SUPABASE_SERVICE_ROLE_KEY` par `NEXT_PUBLIC_` afin de garantir qu'elles ne soient jamais embarquées dans le bundle JavaScript client envoyé au navigateur.
* [ ] **ne jamais logguer les clés** : n'ajoutez jamais de logs console ou de traces applicatives contenant les clés secrètes ou sensibles en environnement de production.
* [ ] **ne jamais accepter stripe_customer_id côté client** : l'identifiant client Stripe (`stripe_customer_id`) ou toute autre variable d'identification ne doit jamais être transmise ou acceptée depuis les formulaires ou les requêtes du client. L'utilisateur connecté doit toujours être identifié côté serveur via `supabase.auth.getUser()`, puis son `stripe_customer_id` lu de façon sécurisée depuis votre base de données Supabase.
* [ ] **vérifier que Premium vient uniquement de subscriptions** : assurez-vous que les fonctionnalités Premium (telles que le bypass de quota IP) sont exclusivement octroyées si l'utilisateur possède une ligne valide et active (`status = 'active'` ou `'trialing'`) dans la table `public.subscriptions` liée à son `user_id`. Aucune variable de session ou cookie client arbitraire ne doit suffire à activer le mode Premium.
