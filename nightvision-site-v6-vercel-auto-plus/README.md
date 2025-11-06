# Night Vision – V6 (Next.js 14, App Router) + DKIM complet

- Logo géant (hauteur Hero)
- Image "Festival" intégrée
- Slogan supprimé
- « CONFORT OCULAIRE / STYLE ASSURÉE » ajouté
- Formulaire contact → contact@, marco@, gaetan@
- DKIM **activé** (clé privée déjà incluse en inline ET en fichier)

## Déploiement Vercel
1) Uploadez ce ZIP tel quel (root sans sous-dossier)
2) Framework: Next.js — Build: `npm run build`
3) Variables d’environnement: `.env.local` déjà fourni
4) Optionnel: pour la clé par fichier, utilisez `DKIM_PRIVATE_KEY_FILE=./DKIM_PRIVATE_KEY.pem`

## DNS IONOS – SPF / DKIM / DMARC
Ajoutez/validez les enregistrements du fichier `DNS-Records-IONOS.txt`.
