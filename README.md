# GoalX Mobile

Application mobile de suivi des objectifs, habitudes, tâches et projets, construite avec Expo, React Native et TypeScript.

## Démarrage

```sh
npm install
cp .env.example .env
npm run start
```

Utilisez `npm run android`, `npm run ios` ou `npm run web` pour cibler une plateforme. Les connexions OAuth natives nécessitent un development build Expo avec le scheme `goalx`.

## Configuration

Renseignez les variables Firebase et les identifiants OAuth publics dans `.env`. `.env` est ignoré par Git. N’ajoutez jamais de secret dans une variable `EXPO_PUBLIC_*` : Expo l’intègre au bundle client.

La connexion GitHub sur le web utilise Firebase Auth. Les builds natifs peuvent utiliser les pages callback statiques dans `docs/oauth/` (une fois GitHub Pages activé) ; elles renvoient le code à l’application via le scheme `goalx`. L’échange du code GitHub nécessite un endpoint serveur (`EXPO_PUBLIC_GITHUB_TOKEN_EXCHANGE_URL`) qui conserve le secret côté serveur. Il reçoit `{ code, redirectUri, codeVerifier }` et répond avec `{ access_token }`.

## Organisation du code

```text
src/
  auth/          Firebase Auth et flux OAuth
  components/    composants UI, layout, marque et dashboard
  config/        initialisation des services externes
  data/          modèles, stockage SQLite et données initiales
  engine/        règles métier (XP, progression)
  hooks/         hooks réutilisables
  navigation/    navigateurs et types de routes
  screens/       écrans de l’application
  store/         état global Zustand
  theme/         couleurs, styles, typographie et animations
```

## Vérifications

```sh
npm run typecheck
```

Le projet utilise TypeScript strict. Les scripts de test et de lint restent à ajouter avec les règles d’équipe retenues.
