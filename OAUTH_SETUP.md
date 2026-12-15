# Configuration OAuth

## Variables d’environnement

Copiez `.env.example` vers `.env`, puis renseignez la configuration Firebase ainsi que les client IDs Google et GitHub. Les client IDs sont des identifiants publics. Ne mettez jamais les secrets dans l’application ou dans une variable `EXPO_PUBLIC_*`.

Activez les fournisseurs Google et GitHub dans Firebase Authentication. Ajoutez les domaines Firebase autorisés dans la console Firebase. Les callbacks web préparés pour les builds mobiles sont `https://dansenga.github.io/goalx-mobile/oauth/google.html` et `https://dansenga.github.io/goalx-mobile/oauth/github.html`.

Après fusion sur `main`, activez GitHub Pages dans **Settings > Pages**, avec `main` comme source et `/docs` comme dossier. Les pages seront alors publiées aux deux URL ci-dessus. Expo précise qu’un scheme personnalisé est nécessaire pour les callbacks natifs en development build ; si Pages n’est pas activé, laissez les variables de redirection vides pour utiliser les URI `goalx://oauth/...` locales. Expo Go ne convient pas aux tests OAuth natifs.

## Google

Créez les clients OAuth requis dans Google Cloud Console pour les plateformes utilisées. Renseignez `EXPO_PUBLIC_GOOGLE_CLIENT_ID` avec le client ID correspondant au flux mobile. Pour le flux mobile hébergé, ajoutez `https://dansenga.github.io/goalx-mobile/oauth/google.html` aux URI de redirection autorisées et gardez cette valeur dans `EXPO_PUBLIC_GOOGLE_REDIRECT_URI`. Configurez également Google comme fournisseur dans Firebase Authentication.

## GitHub

Le web utilise directement le fournisseur GitHub de Firebase Auth. Configurez son client ID et son secret dans la console Firebase.

Sur mobile, configurez l’URL callback GitHub `https://dansenga.github.io/goalx-mobile/oauth/github.html` dans les paramètres de l’OAuth App et dans `EXPO_PUBLIC_GITHUB_REDIRECT_URI`. Le secret GitHub doit rester sur un serveur. Configurez aussi `EXPO_PUBLIC_GITHUB_CLIENT_ID` et `EXPO_PUBLIC_GITHUB_TOKEN_EXCHANGE_URL`. L’application envoie à cet endpoint une requête JSON contenant `code`, `redirectUri` et `codeVerifier`. Le serveur échange le code avec le même `redirectUri` et le secret conservé dans son environnement. Répondez avec `{ "access_token": "..." }` afin que l’application termine l’authentification Firebase.

N’exposez jamais le secret GitHub dans le code mobile, `.env.example` ou une variable `EXPO_PUBLIC_*`. Si aucun endpoint serveur n’est configuré, la connexion GitHub native affiche une erreur de configuration ; le web reste disponible via Firebase.

## Contrôle des redirections

Les pages `docs/oauth/google.html` et `docs/oauth/github.html` relaient les paramètres de retour vers `goalx://oauth/google` et `goalx://oauth/github`. Gardez le scheme `goalx` dans `app.json`. Les callbacks OAuth doivent correspondre exactement aux URL enregistrées chez le fournisseur et utilisées pour échanger le code.
