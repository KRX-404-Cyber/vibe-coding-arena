# ⚔️ Vibe Coding Arena — INFORMATIQUE LABS

Plateforme de compétitions de **Vibe Coding** : les participants créent un projet
avec les outils IA de leur choix, le soumettent, et **le public vote** (sans compte,
1 vote par personne et par challenge). Les gagnants sont désignés **uniquement par
le vote public** ; en cas d'égalité, le projet soumis le plus tôt l'emporte.

Challenge en cours : commencé le **25 décembre 2026**, soumission des résultats
avant le **29 décembre 2026 à 23h59** (heure Africa/Porto-Novo).

## 📦 Contenu

Application statique autonome, sans aucune dépendance externe (pas de CDN) :

| Fichier      | Rôle                                             |
|--------------|--------------------------------------------------|
| `index.html` | Structure des vues (SPA)                         |
| `styles.css` | Design clair éclairé, motion design, responsive  |
| `app.js`     | Logique complète (données, vote, admin, thème)   |
| `assets/`    | Identité officielle (voir ci-dessous)            |

### 🎨 Identité officielle — *Create Beyond Limits*

Assets officiels intégrés (or `#C9A227` / bleu marine / cyan, sur fond clair) :

- `assets/logo-vca.jpg` — logo complet, affiché au pied de page et en `og:image`.
- `assets/icon-vca.jpg` — emblème, affiché dans l'en-tête.
- `assets/favicon.png` — favicon du site.
- `assets/arena.mp4` + `assets/arena-poster.jpg` — vidéo officielle de l'arène
  (4 s, muette, boucle) en **fond plein hero**, sous un voile clair dégradé
  qui garde le texte lisible et l'ambiance éclairée ; badge
  « Create Beyond Limits » intégré au hero. Lecture automatique désactivée
  si `prefers-reduced-motion` (poster en fond), pause hors écran.
- Signature **« Create Beyond Limits »** : bandeau défilant, hero, règles, pied de page.

Déploiement : déposer le dossier tel quel sur Vercel (ou tout hébergeur statique).
Aucune étape de build.

## ✅ Ce qui fonctionne (Phase 1 — démo locale)

- **Accueil** : challenge en cours, compte à rebours réel jusqu'au 29/12/2026 23h59
  (Bénin), projets populaires, prochains challenges, derniers gagnants, règles.
- **Challenges** : catalogue filtrable par statut (en cours, à venir, vote, terminé).
- **Réalisations** : galerie avec recherche, filtres catégorie (débutant/avancé) et
  statut, tri par votes/date. Les projets fictifs sont étiquetés **« Démonstration »**.
- **Fiche projet** : modale détaillée (description, technologies, auteur/équipe,
  votes, rang, règle d'égalité) + partage WhatsApp.
- **Vote** : 1 vote par navigateur et par challenge, impossible de revoter,
  classement recalculé immédiatement, égalité tranchée par la soumission la plus tôt.
- **Classement** en direct avec barres de progression et médailles.
- **Hall of Fame** des gagnants des challenges terminés.
- **Espace participant** : profil local, brouillon de projet restauré automatiquement,
  soumission (nom, slogan, description, démo, GitHub optionnel, technologies,
  catégorie, individuel/équipe) en statut « en attente de validation ».
- **Administration locale** : validation/refus des soumissions, statistiques,
  réinitialisation de la démo.
- **Mode sombre/clair** persistant, navigation complète, mobile d'abord.
- **Sécurité d'affichage** : échappement HTML systématique de toutes les saisies,
  URLs restreintes à http/https.

## ⚠️ Limites honnêtes de la Phase 1

- **Données locales au navigateur** (`localStorage`) : profil, soumissions et votes
  ne sont ni partagés entre visiteurs, ni synchronisés entre appareils.
- **Pas encore de backend** : ni Supabase Auth, ni base de données, ni RLS.
- **Anti-fraude limitée** : le « 1 vote par personne » est appliqué par navigateur ;
  un visiteur déterminé peut contourner (autre navigateur, effacement des données).
  L'anti-fraude réelle exige un contrôle côté serveur.
- **Admin sans authentification réelle** : la page Admin est une démonstration
  locale, clairement étiquetée comme telle dans l'interface.
- Les compteurs de votes des projets de démonstration sont fictifs et étiquetés.

## 🚀 Phase 2 — Backend Supabase (étapes)

1. Créer le projet Supabase ; tables `profiles`, `challenges`, `projects`,
   `votes` (contrainte unique `challenge_id + voter_fingerprint` ou `user_id`),
   `winners`.
2. **Supabase Auth** pour participants et administrateurs ; vote public sans compte
   via empreinte navigateur + contrôle serveur (rate-limit, IP, captcha si besoin).
3. **RLS (Row Level Security)** : lecture publique des projets validés, écriture
   réservée au propriétaire, validation réservée au rôle admin.
4. Remplacer les lectures/écritures `localStorage` de `app.js` par des appels
   Supabase (même structure de données : `status`, `category`, `submittedAt`…).
5. Classement calculé côté serveur (vue SQL : votes desc, `submitted_at` asc).
6. Stockage des visuels (Supabase Storage), notifications (e-mail/WhatsApp),
   page publique de résultats et archivage automatique au Hall of Fame.

## 🧪 Vérifications

```bash
node --check app.js   # syntaxe JavaScript
```

Puis ouvrir `index.html` dans un navigateur (ou `npx serve .`) et tester :
vote unique, soumission → validation admin → apparition dans la galerie,
recherche/filtres, bascule de thème, affichage mobile.
