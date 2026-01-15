# 🚀 Guide de Déploiement sur Netlify

## Étape 1 : Préparer votre code Git

### 1.1 Commiter tous vos changements

```bash
# Ajouter tous les fichiers
git add .

# Créer un commit
git commit -m "Portfolio complet avec traductions multilingues"

# Vérifier que tout est commité
git status
```

### 1.2 Créer un repository sur GitHub/GitLab (si pas déjà fait)

**Option A : GitHub**
1. Allez sur https://github.com
2. Créez un nouveau repository (ex: `portfolio-adam-harbane`)
3. **Ne cochez PAS** "Initialize with README"
4. Copiez l'URL du repository

**Option B : GitLab**
1. Allez sur https://gitlab.com
2. Créez un nouveau project
3. Copiez l'URL du repository

### 1.3 Connecter votre projet local au repository

```bash
# Remplacez [URL] par l'URL de votre repository
git remote add origin [URL]
git branch -M main
git push -u origin main
```

## Étape 2 : Déployer sur Netlify

### 2.1 Créer un compte Netlify

1. Allez sur **https://netlify.com**
2. Cliquez sur **"Sign up"**
3. Choisissez **"Sign up with GitHub"** (ou GitLab)
4. Autorisez Netlify à accéder à votre compte

### 2.2 Importer votre projet

1. Dans Netlify, cliquez sur **"Add new site"** → **"Import an existing project"**
2. Choisissez **GitHub** (ou GitLab)
3. Autorisez Netlify à accéder à vos repositories
4. Sélectionnez votre repository `portfolio-adam-harbane`

### 2.3 Configuration du build

Netlify devrait détecter automatiquement Next.js, mais vérifiez :

**Build settings :**
- **Build command** : `npm run build`
- **Publish directory** : `.next` (ou laissez vide, Netlify le détectera)
- **Node version** : `20` (déjà configuré dans netlify.toml)

**Variables d'environnement :**
- Aucune nécessaire pour l'instant

### 2.4 Déployer

1. Cliquez sur **"Deploy site"**
2. Attendez 2-3 minutes que le build se termine
3. ✅ Votre portfolio est en ligne !

## Étape 3 : Personnaliser votre URL

### 3.1 Changer le nom du site

1. Allez dans **Site settings** → **General** → **Site details**
2. Cliquez sur **"Change site name"**
3. Choisissez un nom (ex: `adam-harbane-portfolio`)
4. Votre URL sera : `adam-harbane-portfolio.netlify.app`

### 3.2 Ajouter un domaine personnalisé (Optionnel)

1. Allez dans **Site settings** → **Domain management**
2. Cliquez sur **"Add custom domain"**
3. Entrez votre domaine (ex: `adamharbane.dev`)
4. Suivez les instructions DNS

## Étape 4 : Configuration automatique

Une fois configuré, **chaque fois que vous poussez du code sur GitHub** :
- Netlify détecte automatiquement les changements
- Lance un nouveau build
- Déploie automatiquement la nouvelle version

## ✅ Vérifications Post-Déploiement

Testez que tout fonctionne :

- [ ] Le site charge correctement
- [ ] Toutes les pages sont accessibles
- [ ] Le changement de langue fonctionne
- [ ] Le formulaire de contact fonctionne
- [ ] Les animations fonctionnent
- [ ] Le site est responsive (mobile/desktop)
- [ ] Les liens de navigation fonctionnent

## 🔧 Commandes Utiles

### Voir les logs de build
```bash
# Dans Netlify Dashboard → Deploys → Cliquez sur un deploy
```

### Déployer manuellement
```bash
# Push sur GitHub déclenche automatiquement un déploiement
git add .
git commit -m "Mise à jour"
git push
```

### Tester en local avant de déployer
```bash
npm run build
npm run start
# Visitez http://localhost:3000
```

## 📊 Analytics (Optionnel)

Pour voir qui visite votre portfolio :

1. Allez dans **Site settings** → **Analytics**
2. Activez **Netlify Analytics** (gratuit jusqu'à 100k vues/mois)
3. Ou connectez **Google Analytics**

## 🎯 Prochaines Étapes

1. ✅ Déployez sur Netlify
2. ✅ Testez votre portfolio en ligne
3. ✅ Partagez le lien dans votre CV
4. ✅ Ajoutez-le sur LinkedIn
5. ✅ Commencez à candidater !

## 🆘 Dépannage

### Le build échoue
- Vérifiez les logs dans Netlify
- Assurez-vous que `npm run build` fonctionne en local
- Vérifiez la version de Node (doit être 20)

### Le site ne charge pas
- Vérifiez que le build a réussi
- Attendez quelques minutes (premier déploiement peut être lent)
- Vérifiez les erreurs dans les logs

### Les images ne s'affichent pas
- Vérifiez que les chemins sont corrects
- Utilisez des chemins relatifs

## 📞 Support

- Documentation Netlify : https://docs.netlify.com
- Support Netlify : support@netlify.com
- Community : https://community.netlify.com

---

**Votre portfolio sera accessible à : `votre-nom.netlify.app`**

Bon déploiement ! 🚀

