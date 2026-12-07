# Graph Report - site/src  (2026-12-07)

## Corpus Check
- Corpus is ~5,743 words - fits in a single context window. You may not need a graph.

## Summary
- 49 nodes · 37 edges · 19 communities detected
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1 edges (avg confidence: 0.8)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- [[_COMMUNITY_Accès aux données|Accès aux données]]
- [[_COMMUNITY_Décors graphiques|Décors graphiques]]
- [[_COMMUNITY_Retours de formulaire|Retours de formulaire]]
- [[_COMMUNITY_Groupes et créneaux|Groupes et créneaux]]
- [[_COMMUNITY_Formulaire de contact|Formulaire de contact]]
- [[_COMMUNITY_Formulaire inscription|Formulaire inscription]]
- [[_COMMUNITY_Routes application|Routes application]]
- [[_COMMUNITY_Logo partagé|Logo partagé]]
- [[_COMMUNITY_Titres de section|Titres de section]]
- [[_COMMUNITY_Accueil et héros|Accueil et héros]]
- [[_COMMUNITY_Avis clients|Avis clients]]
- [[_COMMUNITY_Page introuvable|Page introuvable]]
- [[_COMMUNITY_Stages vacances|Stages vacances]]
- [[_COMMUNITY_Entrée React|Entrée React]]
- [[_COMMUNITY_Blocs partagés|Blocs partagés]]
- [[_COMMUNITY_Navigation globale|Navigation globale]]
- [[_COMMUNITY_Client Supabase|Client Supabase]]
- [[_COMMUNITY_Accompagnements|Accompagnements]]
- [[_COMMUNITY_Tarifs et horaires|Tarifs et horaires]]

## God Nodes (most connected - your core abstractions)
1. `useTable()` - 7 edges
2. `useGroupes()` - 3 edges
3. `ListeGroupes()` - 2 edges
4. `useFormules()` - 2 edges
5. `useForfaits()` - 2 edges
6. `useAvis()` - 2 edges
7. `useFaq()` - 2 edges
8. `useMedia()` - 2 edges

## Surprising Connections (you probably didn't know these)
- `ListeGroupes()` --calls--> `useGroupes()`  [INFERRED]
  site\src\components\Groupes.tsx → site\src\lib\data.ts

## Communities

### Community 0 - "Accès aux données"
Cohesion: 0.31
Nodes (6): useAvis(), useFaq(), useForfaits(), useFormules(), useMedia(), useTable()

### Community 1 - "Décors graphiques"
Cohesion: 0.29
Nodes (0): 

### Community 2 - "Retours de formulaire"
Cohesion: 0.67
Nodes (0): 

### Community 3 - "Groupes et créneaux"
Cohesion: 0.67
Nodes (2): useGroupes(), ListeGroupes()

### Community 4 - "Formulaire de contact"
Cohesion: 0.67
Nodes (0): 

### Community 5 - "Formulaire inscription"
Cohesion: 0.67
Nodes (0): 

### Community 6 - "Routes application"
Cohesion: 1.0
Nodes (0): 

### Community 7 - "Logo partagé"
Cohesion: 1.0
Nodes (0): 

### Community 8 - "Titres de section"
Cohesion: 1.0
Nodes (0): 

### Community 9 - "Accueil et héros"
Cohesion: 1.0
Nodes (0): 

### Community 10 - "Avis clients"
Cohesion: 1.0
Nodes (0): 

### Community 11 - "Page introuvable"
Cohesion: 1.0
Nodes (0): 

### Community 12 - "Stages vacances"
Cohesion: 1.0
Nodes (0): 

### Community 13 - "Entrée React"
Cohesion: 1.0
Nodes (0): 

### Community 14 - "Blocs partagés"
Cohesion: 1.0
Nodes (0): 

### Community 15 - "Navigation globale"
Cohesion: 1.0
Nodes (0): 

### Community 16 - "Client Supabase"
Cohesion: 1.0
Nodes (0): 

### Community 17 - "Accompagnements"
Cohesion: 1.0
Nodes (0): 

### Community 18 - "Tarifs et horaires"
Cohesion: 1.0
Nodes (0): 

## Knowledge Gaps
- **Thin community `Routes application`** (2 nodes): `App()`, `App.tsx`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Logo partagé`** (2 nodes): `Logo()`, `Logo.tsx`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Titres de section`** (2 nodes): `Titre.tsx`, `Titre()`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Accueil et héros`** (2 nodes): `Hero()`, `Accueil.tsx`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Avis clients`** (2 nodes): `envoyer()`, `Avis.tsx`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Page introuvable`** (2 nodes): `Introuvable()`, `Introuvable.tsx`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Stages vacances`** (2 nodes): `Stages.tsx`, `Stages()`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Entrée React`** (1 nodes): `main.tsx`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Blocs partagés`** (1 nodes): `Blocs.tsx`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Navigation globale`** (1 nodes): `Layout.tsx`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Client Supabase`** (1 nodes): `supabase.ts`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Accompagnements`** (1 nodes): `Accompagnements.tsx`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Tarifs et horaires`** (1 nodes): `Tarifs.tsx`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `useGroupes()` connect `Groupes et créneaux` to `Accès aux données`?**
  _High betweenness centrality (0.018) - this node is a cross-community bridge._
- **Why does `useTable()` connect `Accès aux données` to `Groupes et créneaux`?**
  _High betweenness centrality (0.011) - this node is a cross-community bridge._

## Limite de cette extraction
Extraction AST uniquement ; les liens JSX et la résolution des alias @/ nécessitent une vérification manuelle. Aucun coût LLM externe : 0 token ; orchestration non mesurée.
