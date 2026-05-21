# 💧 HydroTrack — Application de suivi d'hydratation

Application web progressive (PWA) installable sur iPhone via Safari.

## ✨ Fonctionnalités

- **Objectif personnalisé** calculé selon poids, âge, sexe, activité et météo
- **Suivi en temps réel** avec jauge circulaire animée
- **Historique 7 jours** avec graphique visuel
- **Rappels configurables** sur toute la journée
- **Mode hors-ligne** grâce au Service Worker
- **Données sauvegardées** localement (localStorage)
- **Reset automatique** chaque jour à minuit
- **Streak** : suivi des jours d'objectif atteint
- **Conseils scientifiques** sur l'hydratation

---

## 🚀 Déploiement sur GitHub Pages (gratuit)

### Étape 1 — Créer le dépôt GitHub

1. Va sur [github.com](https://github.com) et connecte-toi
2. Clique sur **"New repository"** (bouton vert)
3. Nomme-le `hydrotrack` (ou ce que tu veux)
4. Laisse-le **Public**
5. Clique **"Create repository"**

### Étape 2 — Uploader les fichiers

**Option A — Via l'interface GitHub (le plus simple) :**

1. Dans ton nouveau dépôt, clique **"uploading an existing file"**
2. Glisse-dépose **tous les fichiers** de ce dossier :
   - `index.html`
   - `manifest.json`
   - `sw.js`
   - Le dossier `icons/` (avec les 5 images PNG)
3. Clique **"Commit changes"**

**Option B — Via Git en ligne de commande :**
```bash
git init
git add .
git commit -m "Initial commit - HydroTrack PWA"
git branch -M main
git remote add origin https://github.com/TON-USERNAME/hydrotrack.git
git push -u origin main
```

### Étape 3 — Activer GitHub Pages

1. Dans ton dépôt, va dans **Settings** (onglet en haut)
2. Dans le menu gauche, clique **Pages**
3. Sous "Branch", sélectionne **main** et le dossier **/ (root)**
4. Clique **Save**
5. Attends 1–2 minutes

🎉 Ton app sera disponible à l'adresse :
```
https://TON-USERNAME.github.io/hydrotrack/
```

---

## 📱 Installation sur iPhone

1. Ouvre **Safari** sur ton iPhone (pas Chrome !)
2. Va sur l'URL de ton app GitHub Pages
3. Appuie sur le bouton **Partager** (carré avec flèche vers le haut ↑)
4. Fais défiler et appuie sur **"Sur l'écran d'accueil"**
5. Donne-lui le nom **HydroTrack** et appuie sur **Ajouter**

L'app apparaît maintenant comme une vraie app sur ton écran d'accueil ! 🎊

---

## 📁 Structure des fichiers

```
hydrotrack/
├── index.html       ← Application principale
├── manifest.json    ← Configuration PWA
├── sw.js            ← Service Worker (mode hors-ligne)
├── README.md        ← Ce fichier
└── icons/
    ├── icon-152.png ← Icône iPad
    ├── icon-180.png ← Icône iPhone
    ├── icon-192.png ← Icône Android / PWA
    ├── icon-512.png ← Icône haute résolution
    └── splash.png   ← Écran de démarrage
```

---

## 🔧 Personnalisation

Pour modifier ton objectif par défaut, ouvre `index.html` et cherche la section `STATE_KEY` :
```javascript
let state = {
  weight: 70,      // Ton poids en kg
  age: 30,         // Ton âge
  gender: 'homme', // 'homme' ou 'femme'
  activity: 300,   // 0, 300, 600 ou 1000
  weather: 400,    // 0, 200 ou 400
  ...
}
```

---

## 📝 Formule de calcul de l'objectif

```
Objectif = (Poids × 35 ml) + Activité + Météo [+ Grossesse]
```

| Facteur | Valeur |
|---------|--------|
| Sédentaire | +0 ml |
| Activité modérée | +300 ml |
| Activité active | +600 ml |
| Sportif | +1000 ml |
| Temps tempéré | +0 ml |
| Temps chaud | +200 ml |
| Très chaud | +400 ml |
| Femme | ×0.9 |
| Grossesse | +300 ml |
