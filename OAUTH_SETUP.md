# Configuration OAuth

## Prérequis

Les flux OAuth mobiles utilisent les schemes natifs de GoalX. Expo Go ne permet pas de tester ces retours ; utilisez un development build Expo. Les callbacks statiques de `docs/oauth/` sont servis par Firebase Hosting, et l’échange des codes par les fonctions de `functions/`.

## Firebase Hosting et Functions

1. Copiez `.env.example` vers `.env` et utilisez les valeurs de **Firebase Console > Project settings > General**.
2. Gardez `EXPO_PUBLIC_FIREBASE_FUNCTIONS_REGION=us-central1`, sauf si vous déployez les fonctions dans une autre région.
3. Enregistrez les secrets dans Firebase Secret Manager :

   ```sh
   firebase functions:secrets:set GOOGLE_CLIENT_SECRET --project VOTRE_FIREBASE_PROJECT_ID
   firebase functions:secrets:set GITHUB_CLIENT_SECRET --project VOTRE_FIREBASE_PROJECT_ID
   ```

   Les secrets ne vont jamais dans `.env`, dans `EXPO_PUBLIC_*` ou dans l’app.

4. Connectez Firebase CLI une fois, puis préparez et publiez l’application web et les pages de retour OAuth :

   ```sh
   npx firebase-tools login
   npm run deploy:hosting
   ```

   `npm run deploy:hosting` utilise `EXPO_PUBLIC_FIREBASE_PROJECT_ID` depuis `.env`, construit l’application web GoalX et ajoute les callbacks mobiles sur `/oauth/google.html` et `/oauth/github.html`. L’application hébergée utilise les popups Firebase Google et GitHub sur le web ; l’application mobile conserve ses retours par lien `goalx://`.

   Déployez les fonctions séparément si les connexions OAuth natives sont utilisées :

   ```sh
   firebase deploy --only functions --project VOTRE_FIREBASE_PROJECT_ID
   ```

   Utilisez comme URL de callback mobile `https://VOTRE_AUTH_DOMAIN/oauth/google.html` et `https://VOTRE_AUTH_DOMAIN/oauth/github.html`. Pour GitHub, utilisez le client ID de l’OAuth App mobile.

Cloud Functions peut nécessiter le forfait Firebase Blaze et Secret Manager peut entraîner des frais selon l’usage. Les détails de facturation sont dans la [documentation Firebase](https://firebase.google.com/docs/functions/config-env).

## Google

Dans Firebase Console > Authentication > Sign-in method, activez Google. Cela couvre la connexion avec un compte Gmail. Firebase utilise son propre callback `/__/auth/handler` pour la page web hébergée. Les domaines `VOTRE_PROJET.firebaseapp.com` et `VOTRE_PROJET.web.app` doivent être autorisés dans Authentication > Settings > Authorized domains.

Pour le flux mobile PKCE, le client Google configuré dans `.env` doit être de type **Web application**. Dans Google Cloud Console, ajoutez comme URI de redirection autorisée l’URL exacte `EXPO_PUBLIC_GOOGLE_REDIRECT_URI`, normalement `https://VOTRE_AUTH_DOMAIN/oauth/google.html`.

La fonction `exchangeGoogleOAuthCode` échange le code avec le client secret gardé par Firebase Functions, puis renvoie l’ID token à l’app pour terminer la connexion Firebase.

## GitHub

Activez GitHub dans Firebase Console > Authentication > Sign-in method pour la page web hébergée. Configurez l’OAuth App web avec le callback Firebase indiqué dans la console (généralement `https://VOTRE_AUTH_DOMAIN/__/auth/handler`). Son client ID et son secret se configurent dans Firebase Console ; ils ne vont pas dans `EXPO_PUBLIC_*`.

Pour le flux mobile PKCE, créez une deuxième OAuth App GitHub, car une app ne peut avoir qu’une URL callback :

- **Web/Firebase** : configurez dans Firebase Authentication l’app dont le callback est `https://VOTRE_AUTH_DOMAIN/__/auth/handler`. Gardez son client ID et son secret dans les réglages du fournisseur Firebase.
- **Mobile** : configurez comme callback URL exacte `EXPO_PUBLIC_GITHUB_REDIRECT_URI`, normalement `https://VOTRE_AUTH_DOMAIN/oauth/github.html`. Son client ID va dans `EXPO_PUBLIC_GITHUB_MOBILE_CLIENT_ID` et le paramètre Functions `GITHUB_MOBILE_CLIENT_ID`.

Configurez le secret de l’app mobile avec `firebase functions:secrets:set GITHUB_CLIENT_SECRET`. La fonction `exchangeGitHubOAuthCode` échange le code avec le secret gardé par Firebase Functions et renvoie le jeton nécessaire à Firebase Auth.

## Scheme mobile

Les pages callback relaient `code`, `state` et les erreurs OAuth vers `goalx://oauth/google` ou `goalx://oauth/github`. Gardez `scheme: "goalx"` dans `app.json`. Après avoir modifié les schemes natifs ou les configurations de fournisseur, reconstruisez le development build.
