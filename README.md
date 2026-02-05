# Explique-moi 🌟

Application web éducative pour les enfants de 5 à 8 ans.

## Fonctionnalités V1
- **Catalogue Local** : 100 questions pré-enregistrées.
- **Réponses adaptées** : Contenu spécifique pour 5, 6, 7 et 8 ans.
- **Activités** : Chaque réponse propose une petite activité (dessin, expérience...).
- **Limite** : Une question par jour (stockage navigateur).

## Architecture
- **Framework** : Next.js 14 (App Router).
- **Langage** : TypeScript.
- **Données** : Fichier local `src/data/questions.ts`. Pas de base de données.

## Comment lancer le projet

1.  **Installer les dépendances** :
    ```bash
    npm install
    ```

2.  **Lancer le serveur** :
    ```bash
    npm run dev
    ```
    Ouvrez [http://localhost:3000](http://localhost:3000).

## Gestion du Contenu

Toutes les questions sont stockées dans `src/data/questions.ts`.

### Ajouter ou modifier une question
1. Ouvrez `src/data/questions.ts`.
2. Ajoutez un nouvel objet dans le tableau `QUESTIONS`.
3. Respectez le format TypeScript (`QuestionItem`) :
   ```typescript
   {
       id: "q101",
       question: "Pourquoi...",
       category: "nature",
       keywords: ["mot1", "mot2"],
       answers: {
           5: "Réponse 5 ans...",
           6: "Réponse 6 ans...",
           7: "Réponse 7 ans...",
           8: "Réponse 8 ans..."
       },
       activity: { type: "experience", prompt: "..." }
   }
   ```
