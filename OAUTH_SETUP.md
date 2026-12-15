# Configuration OAuth

## Prérequis

Les flux OAuth mobiles utilisent les schemes natifs de GoalX. Expo Go ne permet pas de tester ces retours ; utilisez un development build Expo. Les callbacks statiques de `docs/oauth/` sont servis par Firebase Hosting, et l’échange des codes par les fonctions de `functions/`.

## Firebase Hosting et Functions

1. Copiez `.env.example` vers `.env` et utilisez les valeurs de **Firebase Console > Project settings > General**.
2. Gardez `EXPO_PUBLIC_FIREBASE_FUNCTIONS_REGION=us-central1`, sauf si vous déployez les fonctions dans une autre région.
3. Déployez l’hébergement et les fonctions :

   ```sh
   firebase deploy --only hosting,functions --project VOTRE_FIREBASE_PROJECT_ID
   ```

4. Pendant le déploiement, fournissez les client IDs et les deux URI callback demandés. Elles sont de la forme `https://VOTRE_AUTH_DOMAIN/oauth/google.html` et `https://VOTRE_AUTH_DOMAIN/oauth/github.html`. Pour GitHub, utilisez le client ID de l’OAuth App mobile.
5. Enregistrez les secrets dans Firebase Secret Manager :

   ```sh
   firebase functions:secrets:set GOOGLE_CLIENT_SECRET --project VOTRE_FIREBASE_PROJECT_ID
   firebase functions:secrets:set GITHUB_CLIENT_SECRET --project VOTRE_FIREBASE_PROJECT_ID
   ```

   Puis redéployez les fonctions. Les secrets ne vont jamais dans `.env`, dans `EXPO_PUBLIC_*` ou dans l’app.

Cloud Functions peut nécessiter le forfait Firebase Blaze et Secret Manager peut entraîner des frais selon l’usage. Les détails de facturation sont dans la [documentation Firebase](https://firebase.google.com/docs/functions/config-env).

## Google

Le client Google configuré dans `.env` doit être de type **Web application**. Dans Google Cloud Console, ajoutez comme URI de redirection autorisée l’URL exacte `EXPO_PUBLIC_GOOGLE_REDIRECT_URI`, normalement `https://VOTRE_AUTH_DOMAIN/oauth/google.html`. Configurez aussi Google comme fournisseur Firebase Authentication pour que le site web continue d’utiliser Firebase Auth.

La fonction `exchangeGoogleOAuthCode` échange le code avec le client secret gardé par Firebase Functions, puis renvoie l’ID token à l’app pour terminer la connexion Firebase.

## GitHub

Créez deux OAuth Apps GitHub, car chaque app ne peut avoir qu’une URL callback :

- **Web/Firebase** : configurez dans Firebase Authentication l’app dont le callback est `https://VOTRE_AUTH_DOMAIN/__/auth/handler`. Son client ID va dans `EXPO_PUBLIC_GITHUB_CLIENT_ID`.
- **Mobile** : configurez comme callback URL exacte `EXPO_PUBLIC_GITHUB_REDIRECT_URI`, normalement `https://VOTRE_AUTH_DOMAIN/oauth/github.html`. Son client ID va dans `EXPO_PUBLIC_GITHUB_MOBILE_CLIENT_ID` et le paramètre Functions `GITHUB_MOBILE_CLIENT_ID`.

Configurez le secret de l’app mobile avec `firebase functions:secrets:set GITHUB_CLIENT_SECRET`. La fonction `exchangeGitHubOAuthCode` échange le code avec le secret gardé par Firebase Functions et renvoie le jeton nécessaire à Firebase Auth.

## Scheme mobile

Les pages callback relaient `code`, `state` et les erreurs OAuth vers `goalx://oauth/google` ou `goalx://oauth/github`. Gardez `scheme: "goalx"` dans `app.json`. Après avoir modifié les schemes natifs ou les configurations de fournisseur, reconstruisez le development build.
