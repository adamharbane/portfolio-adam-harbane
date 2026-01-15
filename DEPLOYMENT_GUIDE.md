# Guide de Déploiement et Utilisation du Portfolio

## 🚀 Déploiement du Portfolio

### Option 1 : Vercel (Recommandé - Gratuit)
1. **Créer un compte Vercel** : https://vercel.com
2. **Installer Vercel CLI** :
   ```bash
   npm i -g vercel
   ```
3. **Déployer** :
   ```bash
   vercel
   ```
4. **Configuration automatique** : Vercel détecte Next.js automatiquement
5. **Domaine personnalisé** (optionnel) : Ajoutez votre propre domaine dans les paramètres

### Option 2 : Netlify (Gratuit)
1. **Créer un compte Netlify** : https://netlify.com
2. **Connecter votre repository Git** (GitHub, GitLab)
3. **Build settings** :
   - Build command: `npm run build`
   - Publish directory: `.next`
4. **Déployer automatiquement** à chaque push

### Option 3 : GitHub Pages
1. **Installer gh-pages** :
   ```bash
   npm install --save-dev gh-pages
   ```
2. **Ajouter dans package.json** :
   ```json
   "scripts": {
     "deploy": "npm run build && gh-pages -d out"
   }
   ```
3. **Configurer next.config.js** pour l'export statique

## 📝 Optimisation pour les Candidatures

### 1. URL du Portfolio
- **Idéal** : `adamharbane.dev` ou `adam-harbane.dev`
- **Alternative** : `adamharbane.vercel.app` (gratuit avec Vercel)
- **Ajoutez cette URL partout** :
  - En-tête de votre CV
  - LinkedIn (section "Website")
  - Email de signature
  - GitHub bio

### 2. Mise à jour du Contenu
Avant chaque candidature, vérifiez :
- ✅ Dates à jour
- ✅ Technologies correspondant au poste
- ✅ Projets pertinents mis en avant
- ✅ Email et contacts à jour

### 3. Personnalisation par Candidature
Pour des postes spécifiques :
- Mettez en avant les technologies demandées dans la section Skills
- Adaptez la description About si nécessaire
- Préparez des exemples de projets à discuter

## 💼 Intégration dans vos Candidatures

### Dans votre CV
```
Portfolio : https://adamharbane.dev
GitHub : https://github.com/adam-harbane
LinkedIn : https://linkedin.com/in/adam-harbane
```

### Dans votre Email de Candidature
```
Bonjour [Nom],

Je vous contacte concernant le poste de [Poste]...

Vous pouvez consulter mon portfolio à l'adresse suivante :
https://adamharbane.dev

N'hésitez pas à me contacter pour toute question.

Cordialement,
Adam Harbane
```

### Sur LinkedIn
1. **Section "Website"** : Ajoutez le lien du portfolio
2. **Section "About"** : Mentionnez votre portfolio
3. **Posts** : Partagez votre portfolio avec un post professionnel

### Dans les Réseaux Sociaux
- **GitHub** : Ajoutez le lien dans votre bio
- **Twitter/X** : Partagez votre portfolio
- **Communautés dev** : Partagez dans les groupes pertinents

## 🎯 Utilisation lors des Entretiens

### Préparation
1. **Préparez 2-3 projets à présenter en détail**
2. **Soyez prêt à expliquer** :
   - Les défis techniques rencontrés
   - Les solutions choisies
   - Votre rôle dans chaque projet
   - Les technologies utilisées

### Pendant l'Entretien
- **Ouvrez votre portfolio** sur votre écran
- **Naviguez** vers les projets pertinents
- **Expliquez** vos choix techniques
- **Montrez** votre capacité à expliquer votre code

### Questions Fréquentes
Préparez des réponses pour :
- "Pourquoi avez-vous choisi Next.js ?"
- "Comment avez-vous géré [défi technique] ?"
- "Quel est votre projet préféré et pourquoi ?"
- "Comment avez-vous appris [technologie] ?"

## 📊 Suivi des Candidatures

### Créez un Tableau de Suivi
| Entreprise | Poste | Date | Statut | Portfolio consulté ? |
|------------|-------|------|--------|---------------------|
| ... | ... | ... | ... | ... |

### Analytics (Optionnel)
- Ajoutez Google Analytics pour voir qui visite
- Utilisez Vercel Analytics (gratuit)
- Suivez les pages les plus visitées

## 🔧 Maintenance Continue

### Mises à jour Régulières
- **Mensuel** : Vérifiez que tout fonctionne
- **Trimestriel** : Ajoutez de nouveaux projets
- **Semestriel** : Mettez à jour les technologies
- **Annuel** : Refonte si nécessaire

### Améliorations Futures
- Ajoutez un blog technique
- Créez des articles sur vos projets
- Partagez des tutoriels
- Ajoutez des certificats/formations

## 🎨 Conseils Pro

### 1. Version PDF (Backup)
Créez une version PDF de votre portfolio pour :
- Envoi par email si le site est down
- Candidatures où seul PDF accepté
- Impression pour salons/événements

### 2. QR Code
Créez un QR code pointant vers votre portfolio :
- Sur votre CV imprimé
- Sur votre carte de visite
- Sur vos réseaux sociaux

### 3. Performance
- Vérifiez la vitesse de chargement (PageSpeed Insights)
- Optimisez les images
- Testez sur mobile

### 4. SEO
- Votre portfolio apparaît dans Google
- Utilisez des mots-clés pertinents
- Partagez-le pour améliorer le référencement

## 📧 Template Email de Candidature

```
Objet : Candidature - [Poste] - Adam Harbane

Bonjour [Nom du recruteur],

Je vous contacte concernant le poste de [Poste] que j'ai vu sur [Source].

En tant que développeur full-stack alternant chez Acensi, je développe des 
applications web modernes avec React, Next.js et Node.js. Je suis actuellement 
lead sur deux projets internes et j'ai une solide expérience en développement 
full-stack.

Vous pouvez consulter mon portfolio à l'adresse suivante :
https://adamharbane.dev

Mon CV est joint à cet email. Je serais ravi d'échanger avec vous sur cette 
opportunité.

Cordialement,
Adam Harbane
📧 hadam92@outlook.fr
💼 https://linkedin.com/in/adam-harbane
```

## ✅ Checklist Avant Candidature

- [ ] Portfolio déployé et accessible
- [ ] Tous les liens fonctionnent
- [ ] Email de contact fonctionnel
- [ ] LinkedIn à jour avec lien portfolio
- [ ] GitHub à jour avec projets
- [ ] CV à jour avec lien portfolio
- [ ] Email de signature avec lien portfolio
- [ ] Testé sur mobile et desktop
- [ ] Performance optimale
- [ ] Contenu à jour

## 🚀 Prochaines Étapes

1. **Déployez** votre portfolio (Vercel recommandé)
2. **Testez** tous les liens et fonctionnalités
3. **Ajoutez** le lien partout (CV, LinkedIn, etc.)
4. **Préparez** vos réponses pour les entretiens
5. **Commencez** à candidater !

Bon courage pour vos candidatures ! 🎯

