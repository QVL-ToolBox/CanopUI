# Passer à CanopUI 3.0

La plupart des applications n'ont rien à modifier. Vérifier les six points ci-dessous, du plus au moins probable.

## 1. Mode clair ou sombre lu dans le thème MUI

Sous le `CanopThemeProvider` de la page, `useTheme().palette` garde ses valeurs claires dans les deux modes. Changer de thème bascule des variables CSS, sans rendre l'arbre React.

| Avant | Après |
| --- | --- |
| `useTheme().palette.mode === "dark"` | `useCanopTheme().resolvedMode === "dark"` |
| `theme.palette.primary.main` dans un style | `"var(--canop-palette-primary-main)"` |
| `palette.mode === "dark" ? a : b` dans un style | `theme.applyStyles("dark", { … })` |
| `alpha(theme.palette.primary.main, 0.5)` | `"color-mix(in srgb, var(--canop-palette-primary-main) 50%, transparent)"` |
| `useColorScheme()` | `useCanopTheme()` |

À chercher : `useTheme(` (y compris `const { palette } = useTheme()`), `palette.mode`, `theme.palette`, `useColorScheme`. `breakpoints`, `zIndex` et `spacing` ne sont pas concernés. Un `CanopThemeProvider` imbriqué et un `ThemeProvider` MUI avec `createCanopTheme(mode)` gardent la palette de leur mode.

`theme.vars.palette…` marche aussi, mais TypeScript le voit facultatif : ajouter une fois dans l'application `import type {} from "@mui/material/themeCssVarsAugmentation";`. Ne pas passer une variable CSS à `alpha()`, qui lève une erreur.

Dans les tests, un faux `matchMedia` doit fournir `addListener` et `removeListener`.

## 2. Liens légaux

`LegalLinks` pointe quatre pages du portail d'authentification : `/cgu`, `/mentions-legales`, `/confidentialite` et `/cookies`. **Le portail doit les servir avant le déploiement des applications**, sinon les liens mènent à une page absente. Les applications en `latest` se reconstruisent seules après la publication : déployer d'abord le portail d'authentification, puis approuver les autres.

Une application sans compte passe ses propres liens avec `links`. `CanopLegalLinksProps` est une union de types : remplacer `interface X extends CanopLegalLinksProps` par `type X = CanopLegalLinksProps & { … }`.

## 3. Footer sur mobile

Le `footer` de `Navbar` et `PageScaffold` apparaît dans le menu des réglages. Pour l'ancien comportement : `mobileFooterPlacement="floating"`.

Sur tablette, le `footer` et `supportHref` de `PageScaffold` s'affichent maintenant aussi.

## 4. Défilement

Le défilement vers une ancre ou une position est doux. Pour un saut immédiat : `behavior: "instant"`. Sur téléphone, la page principale n'affiche plus de barre.

## 5. Animations

Elles sont actives sans réglage et immédiates avec le mouvement réduit. Dans un test qui vérifie la fermeture d'un menu ou d'un message, attendre la disparition au lieu de la lire tout de suite.

Restent à activer : `holdToConfirm` (`ConfirmDialog`, `DeleteButton`), `getThumbnail` (`Lightbox`), `swipeable` (`CheckListItem`), `animateOnMount` (`Rating`).

## 6. Type `CanopThermometerLevel`

Il gagne la valeur `"low"`. Un `switch` exhaustif ou un `Record<CanopThermometerLevel, …>` doit la traiter.

Le détail est dans le [CHANGELOG](../CHANGELOG.md).
