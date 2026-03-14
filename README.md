# 🫒 TrackOIL Morocco — Installation HTTPS

Marketplace premium pour l'huile d'olive marocaine.

---

## ⚡ Démarrage rapide (30 secondes)

### Prérequis
- [Node.js](https://nodejs.org) v16 ou supérieur

### Lancer le site

```bash
# 1. Décompresser le ZIP et entrer dans le dossier
cd trackoil

# 2. Lancer le serveur HTTPS
node server.js
```

### Ouvrir dans le navigateur
```
🔒 https://localhost
```

> **Note certificat auto-signé** : Votre navigateur affichera un avertissement
> "Connexion non sécurisée". C'est normal pour un certificat local.
> Cliquez sur **"Paramètres avancés"** → **"Continuer vers localhost"**.

---

## 🔧 Ports utilisés

| Port | Protocole | Usage |
|------|-----------|-------|
| 443  | HTTPS     | Site principal → https://localhost |
| 80   | HTTP      | Redirection automatique vers HTTPS |

### Si les ports 80/443 sont bloqués (sans droits admin)

```bash
node server.js --port 8443
```
Puis ouvrir : `https://localhost:8443`

---

## 📁 Structure du projet

```
trackoil/
├── server.js          ← Serveur HTTPS Node.js
├── package.json
├── ssl/
│   ├── cert.pem       ← Certificat SSL auto-signé
│   └── key.pem        ← Clé privée SSL
└── public/
    └── index.html     ← Site complet (single-file)
```

---

## 🌐 Fonctionnalités du site

- ✅ Page d'accueil avec hero plein écran (photo oliveraie)
- ✅ Annuaire de 6 producteurs marocains avec filtres
- ✅ Profils producteurs avec produits, avis et clients
- ✅ Système de traçabilité (origine, récolte, méthode)
- ✅ Badges "Vérifié" et "Approuvé Communauté"
- ✅ Formulaire de contact par modal
- ✅ Switcher de langue FR / EN / AR
- ✅ Design responsive (mobile + desktop)
- ✅ Animations au scroll

---

## 🔒 HTTPS en production (optionnel)

Pour un vrai domaine avec certificat gratuit :

```bash
# Installer Certbot (Linux)
sudo apt install certbot
sudo certbot certonly --standalone -d trackoil.ma

# Remplacer les certificats
cp /etc/letsencrypt/live/trackoil.ma/fullchain.pem ssl/cert.pem
cp /etc/letsencrypt/live/trackoil.ma/privkey.pem  ssl/key.pem
node server.js
```

---

## 📧 Contact

Développé avec ❤️ — TrackOIL Morocco 2025
