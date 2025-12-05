# 🐧 Linux Education - Plateforme Interactive avec Three.js

Une plateforme web moderne et interactive dédiée à la promotion de Linux dans l'éducation, avec un quiz personnalisé pour recommander la distribution Linux idéale selon le profil de l'utilisateur.

## 📋 Description du Projet

**Linux Education** est une application web professionnelle qui présente Linux comme une solution open source durable pour les établissements scolaires (écoles primaires, collèges et lycées). Le projet combine :

- **Une page d'accueil moderne** avec des éléments 3D interactifs créés avec Three.js
- **Un quiz intelligent** de 20 questions pour déterminer la distribution Linux la plus adaptée
- **Des recommandations personnalisées** avec liens vers la documentation officielle
- **Un design professionnel** avec animations fluides et effets visuels avancés

## ✨ Fonctionnalités Principales

### 🎨 Page d'Accueil Interactive

- **Scène 3D animée** en arrière-plan avec Three.js
- **Logo Linux stylisé** en 3D avec animations
- **Système de particules** (2000+ particules animées)
- **Objets flottants 3D** interactifs (cubes, sphères, torus, etc.)
- **Lignes de connexion animées** créant un effet de réseau
- **Interaction souris** : la caméra suit les mouvements pour un effet parallaxe
- **Clics interactifs** sur les objets 3D avec effets de pulsation

### 📊 Quiz de Recommandation Linux

- **Formulaire de saisie** : Nom et prénom requis avant de commencer
- **20 questions** couvrant différents aspects :
  - Niveau d'expérience avec Linux
  - Objectifs et priorités
  - Type de matériel
  - Besoins spécifiques (sécurité, développement, bureautique)
  - Préférences de personnalisation
  - Environnement de travail

### 🎯 Système de Scoring

- **Système simple** : Chaque réponse attribue 1 point aux distributions pertinentes
- **7 distributions évaluées** :
  - 🐧 **Ubuntu** - Débutants et utilisateurs généraux
  - 🔒 **Kali Linux** - Sécurité et pentesting
  - 🛡️ **Debian** - Stabilité et serveurs
  - ⚡ **Fedora** - Technologies récentes et développement
  - 🎯 **Arch Linux** - Utilisateurs avancés
  - 🌿 **Linux Mint** - Transition depuis Windows
  - 💼 **CentOS/RHEL** - Entreprises

### 📚 Résultats et Documentation

- **Distribution recommandée** mise en avant avec score maximum
- **Scores détaillés** pour toutes les distributions avec barres de progression
- **Liens vers la documentation officielle** de chaque distribution
- **Bouton principal** pour accéder directement à la documentation de la distribution recommandée
- **Explication du système de scoring** intégrée dans les résultats

### 🎨 Design et Interface

- **Design moderne** avec effets glassmorphism
- **Palette de couleurs professionnelle** (or Linux #FFC107, bleu #2196F3)
- **Animations fluides** et transitions élégantes
- **Responsive design** adapté mobile, tablette et desktop
- **Typographie Inter** pour une lisibilité optimale

## 🛠️ Technologies Utilisées

- **Three.js** (v0.160.0) - Rendu 3D et animations
- **Vite** (v5.0.0) - Build tool et serveur de développement
- **HTML5 / CSS3** - Structure et styles
- **JavaScript ES6+** - Logique et interactions
- **Google Fonts (Inter)** - Typographie

## 📁 Structure du Projet

```
nuit/
├── index.html          # Page principale HTML
├── main.js            # Scène 3D Three.js et animations
├── quiz.js            # Système de quiz et logique de scoring
├── style.css          # Styles CSS avec variables et animations
├── package.json       # Dépendances et scripts npm
├── README.md          # Documentation du projet
└── SCORING_EXPLANATION.md  # Explication détaillée du système de scoring
```

## 🚀 Installation et Utilisation

### Prérequis

- Node.js (v14 ou supérieur)
- npm ou yarn

### Installation

```bash
# Cloner ou télécharger le projet
cd nuit

# Installer les dépendances
npm install
```

### Développement

```bash
# Lancer le serveur de développement
npm run dev
```

Ouvrez votre navigateur à l'adresse indiquée (généralement `http://localhost:5173`).

### Build pour Production

```bash
# Créer une version optimisée
npm run build
```

### Prévisualisation

```bash
# Prévisualiser la version build
npm run preview
```

## 🎮 Utilisation

1. **Accéder à la page** : Ouvrez l'application dans votre navigateur
2. **Explorer la page** : Découvrez les sections sur Linux et l'éducation
3. **Lancer le quiz** : Cliquez sur le bouton "🎯 Trouver ma Distribution Linux"
4. **Remplir le formulaire** : Entrez votre nom et prénom
5. **Répondre aux questions** : 20 questions pour déterminer votre profil
6. **Voir les résultats** : Découvrez votre distribution recommandée
7. **Accéder à la documentation** : Cliquez sur le bouton pour voir la documentation officielle

## 📊 Catégories et Nécessités

Le projet présente les besoins spécifiques pour :

### 🏫 Écoles Primaires
- Environnements graphiques simples
- Applications éducatives préinstallées
- Gestion centralisée
- Contrôle parental

### 🏛️ Collèges
- Bureautique complète (LibreOffice)
- Outils de programmation (Python, Scratch)
- Environnements de développement
- Gestion de réseau

### 🎓 Lycées
- Outils scientifiques avancés
- Environnements de développement complets
- Virtualisation et conteneurs
- Préparation aux études supérieures

## 🎨 Caractéristiques Techniques

### Scène 3D
- **2000+ particules** avec animations dynamiques
- **15 objets flottants** de formes variées
- **8 lignes de connexion** animées
- **Logo Linux 3D** avec 12 anneaux et 6 cubes rotatifs
- **Système de lumières** avec 4 sources (ambiant, directionnelles, point)

### Quiz
- **20 questions** couvrant tous les aspects
- **Système de scoring** simple et transparent
- **7 distributions** évaluées simultanément
- **Interface intuitive** avec barre de progression

## 🔗 Liens de Documentation

Le projet inclut des liens vers la documentation officielle de chaque distribution :

- Ubuntu : https://ubuntu.com/documentation
- Kali Linux : https://www.kali.org/docs/
- Debian : https://www.debian.org/doc/
- Fedora : https://docs.fedoraproject.org/
- Arch Linux : https://wiki.archlinux.org/
- Linux Mint : https://linuxmint.com/documentation.php
- CentOS/RHEL : https://access.redhat.com/documentation/

## 🎯 Objectifs du Projet

- **Promouvoir Linux** dans le secteur éducatif
- **Aider les utilisateurs** à choisir la bonne distribution
- **Démontrer les avantages** de l'open source pour l'éducation
- **Créer une expérience** visuelle et interactive engageante

## 📝 Notes

- Le système de scoring attribue **1 point** par distribution mentionnée dans chaque réponse
- Le **score maximum possible** est de 20 points (si une distribution est mentionnée dans toutes les réponses)
- Les résultats sont **personnalisés** selon les réponses de l'utilisateur
- Tous les liens de documentation s'ouvrent dans un **nouvel onglet**

## 👨‍💻 Développement

Ce projet a été développé avec :
- Three.js pour les éléments 3D
- Vite pour le build et le développement
- CSS moderne avec variables CSS et animations
- JavaScript ES6+ avec classes et modules

## 📄 Licence

MIT License - Libre d'utilisation et de modification

## 🙏 Remerciements

- Communauté Linux pour l'inspiration
- Three.js pour la bibliothèque 3D
- Toutes les distributions Linux pour leur documentation

---

**Linux Education** - Open Source pour un avenir durable dans l'éducation 🐧
"# nuit-d-info"  "# nuit-d-info" 
