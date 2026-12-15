# Contribuer à GoalX Mobile

## Flux de travail

`main` est la branche de référence. Ne poussez pas directement dessus. Pour chaque modification, créez une branche dédiée (`feature/...`, `fix/...` ou `chore/...`), faites des commits ciblés, puis ouvrez une pull request vers `main`. Fusionnez uniquement après votre revue et la réussite du contrôle automatique `Typecheck`.

Avant une version distribuée, mettez à jour `expo.version` dans `app.json`. Pour les builds mobiles, incrémentez aussi `ios.buildNumber` et `android.versionCode` afin que chaque binaire ait un numéro unique.

## Vérifications locales

```sh
npm ci
npm run typecheck
```

Les pull requests exécutent le même contrôle TypeScript via GitHub Actions. Les changements de connexion doivent décrire les redirect URI à enregistrer et signaler toute configuration serveur ou Firebase requise.

## Protection de `main`

Dans les paramètres GitHub du dépôt, activez la protection de branche pour `main` : exigez une pull request, exigez le contrôle `Typecheck` avant fusion et interdisez les pushes directs et les force pushes. La protection de branche se configure dans GitHub et n’est pas remplacée par les fichiers de ce dépôt.
