# Configuration OAuth

## Variables d’environnement

Copiez `.env.example` vers `.env`, puis renseignez la configuration Firebase ainsi que les client IDs Google et GitHub. Les client IDs sont des identifiants publics. Ne mettez jamais les secrets dans l’application ou dans une variable `EXPO_PUBLIC_*`.

Activez les fournisseurs Google et GitHub dans Firebase Authentication. Ajoutez les domaines Firebase autorisés dans la console Firebase. Les redirections à enregistrer doivent correspondre à celles générées par le scheme `goalx` dans un development build ; Expo Go ne permet pas de tester proprement ces retours OAuth.

## Google

Créez les clients OAuth requis dans Google Cloud Console pour les plateformes utilisées. Renseignez `EXPO_PUBLIC_GOOGLE_CLIENT_ID` avec le client ID correspondant au flux mobile. Configurez également Google comme fournisseur dans Firebase Authentication.

## GitHub

Le web utilise directement le fournisseur GitHub de Firebase Auth. Configurez son client ID et son secret dans la console Firebase.

Sur mobile, le secret GitHub doit rester sur un serveur. Configurez `EXPO_PUBLIC_GITHUB_CLIENT_ID` et `EXPO_PUBLIC_GITHUB_TOKEN_EXCHANGE_URL`. L’application envoie à cet endpoint une requête JSON contenant `code`, `redirectUri` et `codeVerifier`. Le serveur valide la requête puis échange le code auprès de GitHub avec le secret conservé dans son environnement. Répondez avec `{ "access_token": "..." }` afin que l’application puisse terminer l’authentification Firebase.

N’exposez jamais le secret GitHub dans le code mobile, `.env.example` ou une variable `EXPO_PUBLIC_*`. Si aucun endpoint serveur n’est configuré, la connexion GitHub native affiche une erreur de configuration ; le web reste disponible via Firebase.

## Contrôle des redirections

Utilisez les URI produites par `AuthSession.makeRedirectUri` pour votre development build, puis inscrivez les URI requises dans les consoles Google/GitHub et Firebase. Vérifiez que le scheme `goalx` est conservé dans `app.json`.
