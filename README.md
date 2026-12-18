# Site de La Lumière de l'Ange Zeina

React 19 + Vite. Il faut Node.js 22 ou plus récent.

```bash
npm install
npm run photos   # récupère les photos d'origine, AVANT de supprimer l'ancien site
npm run dev      # voir le site sur son ordinateur
npm run build    # crée le dossier dist/
```

## Dans l'ordre, avant de supprimer le compte Hostinger

1. **Photos** : `npm run photos` tant que l'ancien site est en ligne.
2. **Nom de domaine** : s'il a été acheté chez Hostinger, le transférer chez un autre
   registraire (ex. OVHcloud). Dans hPanel > Domaines : déverrouiller le domaine et copier
   le code EPP, puis lancer le transfert chez le nouveau registraire. Attendre que le transfert
   soit terminé. Supprimer le compte avant = perdre le domaine.
3. **E-mails** : vérifier qu'aucune adresse @lalumieredelangezeina.fr n'est utilisée.

## Formulaire de contact (Web3Forms, gratuit)

1. Sur https://web3forms.com, saisir `lalumieredelangezeina@gmail.com` : la clé arrive par e-mail.
2. La coller dans `cleFormulaire` de `src/contenu.js`. Cette clé n'est pas secrète, elle peut être dans le code.
3. Envoyer un message de test une fois le site en ligne.

## Mettre en ligne sur Cloudflare Pages (gratuit)

1. Mettre le projet sur GitHub.
2. Cloudflare > Workers & Pages > Créer > Pages > Connecter le dépôt.
   Préréglage : **Vite** (commande `npm run build`, dossier `dist`).
3. Onglet Domaines personnalisés : ajouter `lalumieredelangezeina.fr` et `www.lalumieredelangezeina.fr`,
   puis suivre les indications DNS chez le registraire.
4. Chaque `git push` met le site à jour tout seul.

Les anciennes adresses (`/initiatives`, `/soutien`) sont redirigées par `public/_redirects`.
Un `vercel.json` est aussi fourni si vous choisissez Vercel.

## Avant l'ouverture

- `src/contenu.js` : remplir `legal` (siège, numéro RNA, responsable de la publication) et `lienDon` si besoin.
- Vérifier l'accord des personnes reconnaissables sur les photos.

## Modifier

| Quoi | Où |
| --- | --- |
| Téléphone, e-mail, réseaux, don, dates d'événements | `src/contenu.js` |
| Textes d'une page | `src/pages/` |
| Photos | `src/photos/` (garder le même nom de fichier) |
| Couleurs | en haut de `src/style.css` |
