# KanjiMaster API

API REST développée avec Node.js, Express et TypeScript pour gérer les utilisateurs et les fonctionnalités d'une application d'apprentissage du japonais.

## Présentation

KanjiMaster API est le backend d'une application destinée à faciliter l'apprentissage des caractères japonais.

Le projet propose actuellement :
- La gestion des utilisateurs (CRUD).
- L'inscription et la connexion.
- L'authentification avec JWT.
- La gestion des Access Tokens et Refresh Tokens.
- La gestion des caractères japonais : hiragana, katakana et kanji.
- La recherche de caractères.
- L'initialisation de données de test grâce à des seeds.
- Des tests unitaires automatisés sur les cas d'utilisation.

Le projet utilise une architecture modulaire inspirée de la **Clean Architecture**, organisée par contextes fonctionnels afin de séparer les responsabilités et de faciliter la maintenance et les évolutions.

## Technologies utilisées

| Technologie | Utilisation |
|---|---|
| Node.js | Environnement d'exécution |
| Express 5 | Création de l'API REST |
| TypeScript | Typage et structuration du code |
| MySQL | Base de données relationnelle |
| TypeORM | Mapping objet-relationnel et accès à la base |
| Zod | Validation des données entrantes |
| bcrypt | Hachage et vérification des mots de passe |
| JSON Web Token (JWT) | Authentification par jeton |
| dotenv | Gestion des variables d'environnement |
| EventEmitter | Gestion des événements internes |
| Nodemailer | Dépendance disponible pour une éventuelle fonctionnalité d'envoi de mails |
| tsx | Exécution TypeScript et lancement des tests |

## Prérequis

Avant de lancer le projet, il faut disposer de :

- Node.js (version compatible avec le projet).
- npm.
- MySQL (ou un environnement comme UwAmp).
- Git.
- Postman, pour tester les endpoints.

## Installation

### 1. Cloner le dépôt

```bash
git clone https://github.com/YDogny/KanjiMaster_API.git
```

### 2. Accéder au projet

```bash
cd KanjiMaster_API
```

### 3. Installer les dépendances

```bash
npm ci
```

Cette commande installe les dépendances définies dans `package-lock.json`.

### 4. Configurer les variables d'environnement

Créer un fichier `.env` à la racine du projet :

```env
# Base de données MySQL
DB_HOST=localhost
DB_PORT=3306
DB_USERNAME=root
DB_PASSWORD=your_password
DB_DATABASE=kanjimaster

# JWT - Access Token
JWT_ACCESS_SECRET=your_access_secret
JWT_ACCESS_EXPIRES_IN=15m

# JWT - Refresh Token
JWT_REFRESH_SECRET=your_refresh_secret
JWT_REFRESH_EXPIRES_IN=7d
```

Remplacer les valeurs par celles de votre environnement.

**Important :**
- Les secrets JWT doivent être suffisamment longs et aléatoires.
- Le fichier `.env` contient des informations sensibles et ne doit jamais être envoyé sur GitHub.
- Ne jamais partager ses secrets ou ses tokens.

## Configuration de la base de données

### 1. Démarrer MySQL

Démarrer le serveur MySQL, par exemple depuis UwAmp.

Les paramètres de connexion doivent correspondre à ceux définis dans le fichier `.env`.

### 2. Créer la base de données

Créer une base de données nommée `kanjimaster` :

```sql
CREATE DATABASE kanjimaster
CHARACTER SET utf8mb4
COLLATE utf8mb4_unicode_ci;
```

### 3. Connexion avec TypeORM

La connexion à MySQL est configurée dans :

```text
src/core/config/data-source.ts
```

TypeORM utilise les variables d'environnement pour établir la connexion.

La configuration actuelle utilise :

```typescript
synchronize: false
```

Cela signifie que TypeORM ne crée pas et ne modifie pas automatiquement les tables à partir des entités.

**Attention :** les tables nécessaires au fonctionnement de l'application doivent donc être présentes dans la base de données avant le lancement de l'API. La création et la gestion du schéma doivent être réalisées manuellement ou au moyen de migrations.

## Initialisation des données (Seeds)

Le projet dispose d'un système de seeds permettant d'insérer des données de test dans la base de données.

### Exécution

Après avoir configuré MySQL et créé les tables nécessaires, exécuter :

```bash
npm run seed
```

### Données initialisées

Le seed global ajoute :

| Type de données | Quantité |
|---|---:|
| Utilisateurs fictifs | 3 |
| Hiragana | 46 |
| Katakana | 46 |
| Kanji débutants | 80 |
| **Total des caractères** | **172** |

Les kanji proposés constituent une sélection de caractères japonais débutants.

Les mots de passe des utilisateurs de test sont hachés avec bcrypt avant leur insertion.

### Comptes de test

Les comptes suivants sont créés uniquement s'ils n'existent pas déjà :

| Nom d'utilisateur | Email | Mot de passe de test |
|---|---|---|
| Sakura | sakura@test.fr | Sakura123! |
| Naruto | naruto@test.fr | Naruto123! |
| Tanaka | tanaka@test.fr | Tanaka123! |

Ces identifiants sont réservés au développement et ne doivent pas être utilisés en production.

### Fonctionnement du seed

Le seed est conçu pour pouvoir être exécuté plusieurs fois sans créer de doublons :

- Les utilisateurs sont recherchés par adresse email.
- Les caractères sont recherchés par couple caractère/type.
- Les données déjà présentes sont ignorées.
- Les données existantes ne sont ni écrasées ni supprimées.

Les Refresh Tokens ne sont pas initialisés par le seed : ils sont générés lors du processus d'authentification.

**Important :** le seed ne crée pas les tables. La base de données doit déjà posséder le schéma correspondant aux entités TypeORM.

L'exécution effective des insertions nécessite une connexion MySQL accessible depuis l'environnement dans lequel la commande est lancée.

## Lancement du projet

### Mode développement

```bash
npm run dev
```

Le serveur est lancé avec `tsx watch`, ce qui permet de redémarrer automatiquement l'application lors des modifications.

L'API est accessible à l'adresse :

```text
http://localhost:4001
```

### Compilation TypeScript

```bash
npm run build
```

Les fichiers compilés sont générés dans le dossier `dist`.

### Mode production

```bash
npm start
```

Cette commande démarre l'application compilée à partir de `dist/server.js`.

## Organisation du projet

Le projet est organisé par contextes fonctionnels et par responsabilités.

```text
src/
├── core/
│   ├── bus/
│   │   ├── event.emitter.ts
│   │   ├── event.name.ts
│   │   └── listener/
│   │       └── send-validation-event.listener.ts
│   ├── config/
│   │   ├── data-source.ts
│   │   ├── seed.ts
│   │   ├── seed-users.ts
│   │   └── seed-characters.ts
│   └── http/
│       ├── api.middleware.ts
│       ├── error.response.ts
│       └── success.response.ts
│
├── contexts/
│   ├── auth/
│   │   ├── app/
│   │   │   ├── handlers/
│   │   │   ├── inputs/
│   │   │   ├── interfaces/
│   │   │   ├── services/
│   │   │   └── usecase/
│   │   ├── domain/
│   │   │   └── errors/
│   │   ├── infra/
│   │   │   ├── persistence/typeorm/
│   │   │   └── security/
│   │   └── presentation/
│   │       ├── app/
│   │       ├── controllers/
│   │       └── routes/
│   │
│   ├── user/
│   │   ├── app/
│   │   │   ├── handlers/
│   │   │   ├── inputs/
│   │   │   ├── interfaces/
│   │   │   ├── services/
│   │   │   └── usecase/
│   │   ├── domain/
│   │   │   └── errors/
│   │   ├── infra/
│   │   │   └── persistence/typeorm/
│   │   └── presentation/
│   │       ├── app/
│   │       ├── controllers/
│   │       ├── dtos/
│   │       ├── presenters/
│   │       └── routes/
│   │
│   └── character/
│       ├── app/
│       │   ├── handlers/
│       │   ├── inputs/
│       │   ├── interfaces/
│       │   ├── services/
│       │   └── usecase/
│       ├── domain/
│       │   └── errors/
│       ├── infra/
│       │   └── persistence/typeorm/
│       └── presentation/
│           ├── app/
│           ├── controllers/
│           ├── dtos/
│           ├── presenters/
│           └── routes/
│
└── server.ts
```

Les fichiers de tests unitaires sont placés à côté des cas d'utilisation qu'ils vérifient et portent l'extension `.test.ts`.

### Organisation par responsabilités

| Couche | Rôle |
|---|---|
| `app` | Contient les cas d'utilisation, les services applicatifs, les handlers, les interfaces et les entrées |
| `domain` | Regroupe les éléments liés au domaine métier, notamment les erreurs |
| `infra` | Contient les implémentations techniques : TypeORM, repositories et sécurité |
| `presentation` | Gère les contrôleurs, les routes, les DTO, les presenters et les dépendances |
| `core` | Regroupe les éléments communs : configuration, événements, connexion BDD et gestion des erreurs |

Cette organisation permet de limiter les dépendances entre la logique métier et les technologies utilisées.

## Routes de l'API

Les routes sont organisées par contexte fonctionnel.

Les endpoints ne possèdent pas de préfixe `/api`.

| Préfixe | Fonction |
|---|---|
| `/auth` | Inscription, connexion et gestion des tokens |
| `/user` | Gestion des utilisateurs |
| `/char` | Gestion des caractères japonais |

### Authentification

| Méthode | Endpoint | Description |
|---|---|---|
| POST | `/auth/register` | Création d'un compte |
| POST | `/auth/login` | Connexion d'un utilisateur |
| POST | `/auth/refresh` | Renouvellement des tokens |
| POST | `/auth/logout` | Révocation du Refresh Token |

#### Inscription

Exemple de corps de requête :

```json
{
    "username": "testauth",
    "email": "testauth@example.com",
    "password": "Password123!"
}
```

L'inscription vérifie que l'adresse email n'est pas déjà utilisée, hache le mot de passe avec bcrypt puis crée l'utilisateur.

#### Connexion

Exemple de corps de requête :

```json
{
    "email": "testauth@example.com",
    "password": "Password123!"
}
```

Si les identifiants sont valides, l'API retourne les informations de l'utilisateur ainsi que les tokens d'authentification.

#### Renouvellement des tokens

Exemple de corps de requête :

```json
{
    "refreshToken": "YOUR_REFRESH_TOKEN"
}
```

Le Refresh Token est vérifié puis remplacé par un nouveau couple de tokens. L'ancien Refresh Token est révoqué.

#### Déconnexion

Exemple de corps de requête :

```json
{
    "refreshToken": "YOUR_REFRESH_TOKEN"
}
```

Le Refresh Token est révoqué afin qu'il ne puisse plus être utilisé pour renouveler une session.

### Gestion des utilisateurs

| Méthode | Endpoint | Description |
|---|---|---|
| GET | `/user` | Récupérer tous les utilisateurs |
| GET | `/user/:id` | Récupérer un utilisateur par son ID |
| POST | `/user/ajouter` | Ajouter un utilisateur |
| PUT | `/user/modifier/:id` | Modifier un utilisateur |
| DELETE | `/user/supprimer/:id` | Supprimer un utilisateur |

### Gestion des caractères japonais

| Méthode | Endpoint | Description |
|---|---|---|
| GET | `/char` | Récupérer tous les caractères |
| GET | `/char/:id` | Récupérer un caractère par son ID |
| GET | `/char/recherche?term=...` | Rechercher des caractères |
| POST | `/char/ajouter` | Ajouter un caractère |
| PUT | `/char/modifier/:id` | Modifier un caractère |
| DELETE | `/char/supprimer/:id` | Supprimer un caractère |

Les caractères sont organisés selon trois types :

- `hiragana`
- `katakana`
- `kanji`

Les informations associées à un caractère peuvent comprendre :
- Le caractère japonais.
- Son type.
- Sa transcription en romaji.
- Sa signification.
- Son nombre de traits.
- Ses lectures on'yomi et kun'yomi.

## Authentification et sécurité JWT

L'API utilise deux types de JSON Web Tokens pour gérer l'authentification.

### Access Token

- Durée de validité par défaut : **15 minutes**.
- Permet d'authentifier les requêtes nécessitant une connexion.
- Est signé avec une clé secrète dédiée.

### Refresh Token

- Durée de validité par défaut : **7 jours**.
- Permet de renouveler l'Access Token sans demander à l'utilisateur de se reconnecter.
- Est signé avec une clé secrète différente de celle de l'Access Token.
- Est enregistré en base de données sous forme de hash SHA-256, et non en clair.

### Fonctionnement du renouvellement

1. L'utilisateur se connecte et reçoit un Access Token et un Refresh Token.
2. Lorsque l'Access Token expire, le client utilise le Refresh Token.
3. L'API vérifie la validité du Refresh Token et son état en base de données.
4. L'ancien Refresh Token est révoqué.
5. Un nouveau couple de tokens est généré et enregistré.

Ce mécanisme de rotation permet d'empêcher la réutilisation d'un ancien Refresh Token.

### Déconnexion

Lors de la déconnexion, le Refresh Token est révoqué en base de données.

Un token révoqué ne peut plus servir à renouveler une session.

### Protection des mots de passe

Les mots de passe ne sont jamais enregistrés en clair dans la base de données.

Ils sont hachés avec **bcrypt** avant leur enregistrement, puis vérifiés lors de la connexion.

## Gestion des erreurs

L'API utilise un middleware centralisé pour gérer les erreurs.

Les erreurs de validation Zod, les erreurs métier liées à l'authentification et aux caractères ainsi que les erreurs JWT sont converties en réponses HTTP structurées.

Exemple de réponse :

```json
{
    "code": 401,
    "message": "Token invalide.",
    "errId": "er-jwt-401-invalid"
}
```

Principaux codes HTTP utilisés :

| Code | Signification |
|---|---|
| 200 | Requête réussie |
| 201 | Ressource créée |
| 400 | Données invalides |
| 401 | Authentification requise ou token invalide |
| 404 | Ressource introuvable |
| 409 | Conflit, par exemple une adresse email déjà utilisée |
| 500 | Erreur interne du serveur |

## Gestion des événements

Le projet possède une base de gestion des événements internes avec le module `EventEmitter` de Node.js.

Les fichiers concernés sont :

- `src/core/bus/event.emitter.ts`
- `src/core/bus/event.name.ts`
- `src/core/bus/listener/send-validation-event.listener.ts`

Un événement `USER_CREATED` est défini pour représenter la création d'un utilisateur.

Le cas d'utilisation de création d'un utilisateur déclenche cet événement après l'enregistrement. Le listener réagit à cet événement en affichant une notification dans la console.

**État actuel :** le mécanisme événementiel est fonctionnel pour cette notification interne. Aucun véritable email n'est envoyé.

L'objectif est de permettre de déclencher des actions indépendamment de la logique de création d'un utilisateur, sans coupler directement les différents traitements.

## Tests

Le projet dispose d'une suite de tests unitaires automatisés basée sur le module de test natif de Node.js et exécutée avec `tsx`.

### Exécution des tests

```bash
npm run test
```

Les tests utilisent des repositories simulés afin de vérifier les cas d'utilisation sans nécessiter de connexion à MySQL.

### Résultats des tests

La suite actuelle comporte **23 tests réussis**, répartis sur 13 suites :

| Contexte | Cas d'utilisation testés | Nombre de tests |
|---|---|---:|
| Authentification | Inscription et connexion | 4 |
| Utilisateurs | Création, lecture, modification et suppression | 8 |
| Caractères japonais | Création, lecture, modification, suppression et recherche | 11 |
| **Total** | **13 suites de tests** | **23** |

Les tests vérifient notamment :
- La création d'un utilisateur avec un mot de passe haché.
- Le refus d'une adresse email déjà utilisée.
- La connexion avec des identifiants corrects ou incorrects.
- La récupération des utilisateurs.
- La modification des informations d'un utilisateur et le hachage d'un nouveau mot de passe.
- La suppression d'un utilisateur existant ou inexistant.
- La création, la lecture, la modification et la suppression de caractères.
- Le traitement des caractères introuvables.
- Le nettoyage des espaces avant une recherche.

### Compilation

La compilation TypeScript peut être vérifiée avec :

```bash
npm run build
```

**Résultat obtenu :** compilation réussie, sans erreur TypeScript.

### Limites des tests

Les 23 tests réalisés sont des tests unitaires. Ils vérifient la logique applicative avec des repositories simulés et ne remplacent pas des tests d'intégration avec MySQL.

Les tests d'intégration et la vérification réelle des insertions des seeds nécessitent une base de données accessible.

Les scénarios de renouvellement et de révocation des Refresh Tokens ainsi que les endpoints complets devront également faire l'objet de vérifications complémentaires.

## État du projet

### Fonctionnalités réalisées

- [x] Configuration du serveur Express avec TypeScript.
- [x] Connexion à MySQL avec TypeORM.
- [x] Organisation modulaire inspirée de la Clean Architecture.
- [x] Gestion des utilisateurs (CRUD).
- [x] Validation des entrées avec Zod.
- [x] Hachage des mots de passe avec bcrypt.
- [x] Inscription et connexion.
- [x] Authentification avec JWT.
- [x] Gestion des Access Tokens et Refresh Tokens.
- [x] Rotation et révocation des Refresh Tokens.
- [x] Middleware centralisé de gestion des erreurs.
- [x] CRUD des caractères japonais.
- [x] Recherche de caractères japonais.
- [x] Structure de gestion des événements internes.
- [x] Seeds de données pour les utilisateurs et les caractères.
- [x] Tests unitaires automatisés des cas d'utilisation.
- [x] Compilation TypeScript sans erreur.

### Améliorations prévues

- [ ] Réaliser les tests d'intégration avec une base MySQL accessible.
- [ ] Vérifier l'exécution effective des seeds sur la base de données.
- [ ] Compléter les tests automatisés des autres cas d'utilisation, notamment les Refresh Tokens.
- [ ] Améliorer le typage des contrôleurs et la qualité du code.
- [ ] Ajouter des fonctionnalités d'apprentissage : flashcards et quiz.
- [ ] Ajouter un suivi de progression et des statistiques.
- [ ] Mettre en place un système de migrations pour la base de données.
- [ ] Compléter la documentation des endpoints.

## Auteur

**Yann Dogny**

GitHub : https://github.com/YDogny

Dépôt du projet : https://github.com/YDogny/KanjiMaster_API