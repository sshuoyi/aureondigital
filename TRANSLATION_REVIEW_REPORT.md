# Rapport de revue des traductions — version 1.0

**Projet** : Plateforme de coopération numérique sino-mauritanienne  
**Date** : novembre 2026  
**Périmètre** : site principal FR/ZH, éditions complètes EN/AR, pages Business details EN/AR, Cinematic FR/ZH/EN/AR.  
**Statut** : revue assistée par IA + contrôles automatisés effectués ; **validation par un locuteur natif reste recommandée avant publication officielle**.

---

## 1. Synthèse

La revue n'a pas trouvé de contenu manquant majeur. Les problèmes corrigés étaient principalement :

- des libellés français restés dans les pages anglaises ;
- des variantes arabes incohérentes pour « super-app » et « emplois directs + écosystème » ;
- une inversion de validation de langue dans Cinematic ;
- des différences de boutons entre le header français et les headers EN/AR ;
- des libellés PDF ambigus (PDF français présenté sans mention FR).

**Résultat final** : FR / 中文 / English / العربية cohérents sur le périmètre du site. Les versions EN/AR restent des éditions longues non interactives ; les drawers interactifs restent en FR/ZH.

---

## 2. Corrections effectuées

| # | Problème | Correction |
|---|---|---|
| 1 | Pages EN : « PDF dossier », « Dossier PDF », « 中文完整版 » | Remplacés par **PDF (FR)** et **Chinese full edition** |
| 2 | Cinematic EN/AR : header et boutons encore en français | Header, marque, boutons PDF / site / langue traduits dynamiquement |
| 3 | Arabe : « تطبيق فائق » | Remplacé par **تطبيق شامل** (super-app) |
| 4 | Arabe : « وظائف مباشرة وغير مباشرة » | Remplacé par **وظائف مباشرة ووظائف المنظومة** (direct + ecosystem) |
| 5 | Arabe : formulation « درج الأعمال » dans Business details | Reformulée en **بطاقة تفاصيل قطاعية** |
| 6 | Cinematic : state.lang rejetait en et ar | Validation corrigée pour accepter les quatre langues |
| 7 | Lien Guided tour : Cinematic s'ouvrait en français | Lien avec ?lang=en / ?lang=ar + lecture de la query |
| 8 | Headers EN/AR différents du header FR | Même ordre et mêmes familles de boutons : Full / langue / Guided tour / Present / PDF |
| 9 | Label « LANGUE » sur le header FR | Supprimé ; le sélecteur reste seul, comme demandé |
| 10 | PDF arabe non signalé comme français | Libellé **ملف PDF (FR)** |
| 11 | Phrase anglaise peu naturelle dans Cinematic | « no confirming amounts already agreed » remplacé par une formulation correcte |
| 12 | Résidus de français dans les pages EN | Contrôle automatique : 0 résidu hors noms de langues |

---

## 3. Contrôles automatisés

- **Liens et ressources locales** : 35 vérifiés, **0 erreur**.
- **Pages** : /, /cinema.html?lang=fr|en|ar, /en.html, /ar.html, /en-business.html, /ar-business.html — **HTTP 200**.
- **404** : 0.
- **Erreurs console** : 0.
- **Débordement horizontal** : 0 à **1440 / 1024 / 390**.
- **Fuite de langue** : aucun français résiduel dans les pages EN/AR, hors options de langue (« Français », « 中文 »).
- **Cinematic** : 4 langues rendues, RTL arabe, vidéos et scènes chargées.
- **Headers** : ordre et familles de boutons alignés sur le header français.

### Incohérences chiffrées vérifiées

| Indicateur | Valeur retenue |
|---|---|
| Utilisateurs actifs mensuels 2031 | **2,5 M / 250 万 / 2.5 M / 2.5 مليون** |
| Revenus annuels 2031 | **150–220 M USD / 1.5–2.2 亿美元 / 150–220 M USD / 150–220 مليون دولار** |
| Portefeuilles RIMP | **2,8 M / 280 万 / 2.8 M / 2.8 مليون** |
| Emplois directs + écosystème · 5 ans | **30–40 k / 3–4 万 / 30–40 k / 30–40 ألف** |
| Répartition revenus | **RIMU 30–50 M / RIMP 90–140 M / Calcul 30–40 M** |
| Intentions d'investissement | **800 M–1,2 Md USD** |
| Biens transitant via la Mauritanie | **800 M–2 Md USD/an** |
| Décisions demandées | **5** |

Les fourchettes de revenus ne sont **pas strictement additives** : le total 150–220 M USD est la valeur de référence.

---

## 4. Points restant à valider par un natif

La revue AI ne remplace pas une validation humaine, notamment pour :

1. **Termes politiques et juridiques** : souveraineté, mandat, autorisation, non-contractuel.
2. **Noms officiels** : ministères, institutions, titres et fonctions.
3. **Arabe standard** : fluidité finale, en particulier pour les titres et les phrases longues.
4. **Anglais institutionnel** : choix entre « platform / entry point / hub » selon le lectorat.
5. **Chiffres et sources** : validation par le propriétaire des données, surtout 2,8 M wallets et 30–40 k emplois.
6. **PDF** : les dossiers restent FR/ZH ; une version EN/AR reste à produire.

---

## 5. Écarts de périmètre assumés

- Les versions EN/AR sont des **éditions longues statiques** ; les drawers interactifs, graphes et récits de flux restent en FR/ZH.
- Les PDF sont en FR/ZH uniquement.
- Les pages EN/AR n'ont pas encore de hreflang, canonical et carte de partage complète.
- Le menu mobile des pages EN/AR masque certains boutons, sans menu hamburger équivalent au header FR.

Ces points ne sont pas des erreurs de traduction ; ce sont des optimisations produit à traiter dans la phase suivante.

---

## 6. Fichiers de référence

- [Glossaire FR / 中文 / EN / AR](TERMINOLOGY_FR_ZH_EN_AR.md)
- [Script de contrôle](tools/check_i18n.py)
- Site : site/index.html, site/en.html, site/ar.html, site/cinema.html, site/en-business.html, site/ar-business.html

---

*Rapport de revue assistée par IA. Validation native recommandée avant diffusion officielle.*
