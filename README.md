# Exercices Node.js - Guide Complet

Ce projet contient une série d'exercices pour apprendre les bases de Node.js.

## Prérequis

- Node.js installé sur votre machine (version 14 ou supérieure)
- npm (généralement installé avec Node.js)

## Installation

1. Clonez ce dépôt ou téléchargez les fichiers
2. Ouvrez un terminal dans le dossier du projet
3. Installez les dépendances :

```bash
npm install
```

ou

```bash
npm run install-deps
```

## Exercices

### 1. Hello World (`hello-world.js`)

**Objectif**: Créer un programme simple qui affiche "HELLO WORLD"

**Exécution**:
```bash
node hello-world.js
# ou
npm run hello
```

### 2. Serveur Web (`server.js`)

**Objectif**: Créer un serveur HTTP qui répond sur le port 3000

**Exécution**:
```bash
node server.js
# ou
npm run server
```

Puis visitez: http://localhost:3000

**Arrêt**: Appuyez sur `Ctrl+C` pour arrêter le serveur

### 3. Opérations sur les fichiers (`file-operations.js`)

**Objectif**: 
- Créer un fichier `welcome.txt` contenant "Hello Node"
- Lire et afficher le contenu du fichier

**Exécution**:
```bash
node file-operations.js
# ou
npm run files
```

### 4. Générateur de mots de passe (`password-generator.js`)

**Objectif**: Générer des mots de passe aléatoires sécurisés

**Dépendance**: `generate-password`

**Exécution**:
```bash
node password-generator.js
# ou
npm run password
```

### 5. Envoyeur d'emails (`email-sender.js`)

**Objectif**: Envoyer des emails en utilisant Nodemailer

**Dépendance**: `nodemailer`

**Configuration requise**:
1. Modifiez les variables dans `EMAIL_CONFIG`
2. Pour Gmail:
   - Activez l'authentification à 2 facteurs
   - Créez un mot de passe d'application
3. Remplacez l'email de destination

**Exécution**:
```bash
node email-sender.js
# ou
npm run email
```

## Scripts disponibles

- `npm run hello` - Exécute hello-world.js
- `npm run server` - Démarre le serveur web
- `npm run files` - Exécute les opérations sur fichiers
- `npm run password` - Génère des mots de passe
- `npm run email` - Envoie un email de test
- `npm run install-deps` - Installe toutes les dépendances

## Structure du projet

```
nodejs-exercises/
├── hello-world.js          # Exercice 1: Hello World
├── server.js               # Exercice 2: Serveur web
├── file-operations.js      # Exercice 3: Opérations fichiers
├── password-generator.js   # Exercice 4: Générateur de mots de passe
├── email-sender.js         # Exercice 5: Envoyeur d'emails
├── package.json            # Configuration npm
├── welcome.txt            # Créé par l'exercice 3
└── README.md              # Ce fichier
```

## Notes importantes

### Sécurité
- **JAMAIS** commiter vos vraies informations d'email/mot de passe
- Utilisez des variables d'environnement pour les informations sensibles
- Supprimez vos informations personnelles avant de pousser sur GitHub

### Pour Gmail
1. Allez dans votre compte Google
2. Sécurité > Authentification à 2 facteurs
3. Mots de passe des applications
4. Générez un mot de passe pour "Node.js app"
5. Utilisez ce mot de passe dans le code

### Dépannage

**Erreur "Module not found"**:
```bash
npm install
```

**Erreur email "Invalid login"**:
- Vérifiez vos identifiants
- Utilisez un mot de passe d'application pour Gmail
- Activez "Accès aux applications moins sécurisées" si nécessaire

**Port 3000 déjà utilisé**:
```bash
# Trouver le processus utilisant le port
lsof -ti:3000
# Tuer le processus (remplacez PID par l'ID du processus)
kill -9 PID
```

## Apprentissages

Ces exercices couvrent :
- Les bases de Node.js
- Système de modules CommonJS
- API du système de fichiers (fs)
- Création de serveurs HTTP
- Gestion des packages npm
- Opérations asynchrones
- Envoi d'emails
- Génération de données aléatoires

## Ressources supplémentaires

- [Documentation officielle Node.js](https://nodejs.org/docs/)
- [npm Registry](https://www.npmjs.com/)
- [Guide Nodemailer](https://nodemailer.com/)

## Licence

MIT