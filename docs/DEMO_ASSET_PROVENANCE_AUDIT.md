# PinWay Demo Asset Provenance Audit

**Repository:** `foreverforward760-crypto/PinWay`  
**Branch reviewed:** `acquisition-readiness`  
**Review date:** 2026-11-28  
**Method:** Static inspection of the initial commit tree, current repository tree, `index.html`, `src/App.jsx`, `src/App.css`, `src/AppShell.jsx`, and selected SVG source. Binary image pixels and external development-environment asset records were not available for forensic inspection.

## Executive finding

The owner states that the complete PinWay concept is his original idea and that the demo images are the only demo materials that did not originate with him. The repository evidence is consistent with the development environment having initialized the project and supplied its initial asset files: the assets listed below were already present in the initial repository commit dated 2026-03-23, attributed to the automatically assigned `Luminark Demo` identity.

That establishes when the files entered the repository, not who originally created them or what license applies. No source receipt, asset-library record, attribution statement, or license grant for the demo image was located in the reviewed repository materials. Do not represent the demo image as exclusively owned or transferable until its source and terms are established.

## File-by-file findings

| File | Evidence and current use | Finding / recommended treatment |
|---|---|---|
| `src/assets/hero.png` | 44,919 bytes; present in initial commit. No reference was found in the reviewed `src/App.jsx` or `src/App.css`. | Likely the principal raster/demo image candidate, but its visual content and upstream source were not independently verified in this review. It appears unused by the reviewed app component/styles. Confirm against a running build; if unused, remove from the acquisition package/repository branch. If used elsewhere, replace with a properly licensed image or document its license and transfer rights. |
| `public/favicon.svg` | 9,522 bytes; present in initial commit. `index.html` explicitly loads `/favicon.svg`. SVG depicts a stylized purple lightning/bolt mark. | Used as the browser favicon. Its upstream creator and license are not identified in the repository. Treat as a separate brand/design asset, not automatically as the demo image. Replace with a PinWay-owned mark or document the rights before sale. |
| `public/icons.svg` | 5,031 bytes; present in initial commit. Contains SVG symbols for Bluesky, Discord, GitHub, X, documentation, and social/profile icons. No reference was found in the reviewed main application component. | Appears to be a general-purpose icon sprite and includes recognizable third-party platform marks. Upstream source and license are unknown. If unused, remove it; if used in any page not covered by this review, identify the source and applicable brand/icon terms or replace it. |
| `src/assets/react.svg` | Present in initial commit; conventional React logo asset. | Consistent with React starter-template material. Verify upstream source and license; remove if unused. |
| `src/assets/vite.svg` | Present in initial commit; conventional Vite logo asset. | Consistent with Vite starter-template material. Verify upstream source and license; remove if unused. |
| `src/App.css` starter selectors | Contains selectors such as `.hero`, `#center`, `#next-steps`, and `#docs`, matching the structure of a framework starter page. | Residual starter styling is present. This is code, not a demo image. It should be reviewed for dead code and cleaned up as part of product polish. |

## Initial-commit evidence

The initial commit tree (2026-03-23; commit `9295df9a23679b56109bc3d764a66aeace4bb85e`) already contains:
- `public/favicon.svg`
- `public/icons.svg`
- `src/assets/hero.png`
- `src/assets/react.svg`
- `src/assets/vite.svg`
- `src/App.css` and the initial `src/App.jsx`

The current repository tree retains these assets. The initial commit attribution is the environment-generated `Luminark Demo` identity as clarified by the owner. The commit tree does not establish the original authorship or licensing of the binary image or SVG artwork.

## Buyer-readiness actions

1. **Hero image:** Verify whether it is rendered in the actual demo. If not, remove it from the acquisition branch. If it is rendered, identify the development environment's exact asset source and the license/terms in effect when it was generated or selected. If documentation is unavailable, replace it with a newly created or properly licensed image.
2. **Favicon:** Because it is actively loaded, replace it with a PinWay-specific mark whose rights can be transferred, or obtain evidence that the current mark is transferable.
3. **Icon sprite and framework logos:** Determine whether they are used. Remove unused assets. For used third-party marks, retain only what is permitted under applicable licenses and brand guidelines.
4. **Keep product concept separate:** These asset questions do not change the owner's stated original authorship of the PinWay concept. They concern rights in specific implementation/demo materials.
5. **No blanket ownership claim:** Do not claim that all files in the repository are exclusively owner-created merely because they were supplied through the development environment. Record the owner’s concept-origin statement separately from the source/license status of individual assets.

## Scope limitations

- The PNG was not visually inspected or reverse-image searched in this audit.
- No development-environment asset history, prompt record, asset-provider receipt, stock-image license, or terms-of-service record was available.
- The complete app was not run. The usage conclusions are based on static inspection of the listed source files only.
- No legal opinion is provided.

## Follow-up changes on the acquisition-readiness branch

On 2026-11-29, the inherited purple lightning favicon was replaced with a simple PinWay-specific SVG mark authored for this repository. The HTML document title was normalized to “PinWay”; a concise description and theme color were added. These changes remove the known inherited favicon from the active browser tab/icon path.

The following items remain deliberately unresolved rather than being deleted without a complete usage and rights check:

- `src/assets/hero.png`: not referenced in the reviewed `src/App.jsx` or `src/App.css`; repository-wide usage/build verification remains outstanding.
- `public/icons.svg`: not referenced in the reviewed main component; full project-wide usage verification remains outstanding.
- `src/assets/react.svg` and `src/assets/vite.svg`: starter assets; remove only after confirming no imports or build references.
- `src/App.css`: contains starter-template styling; it was not removed because a complete branch-wide import/reference audit has not been established.

The new favicon is an original simple vector mark created for the PinWay prototype. This is a practical cleanup step, not a legal opinion or trademark clearance. No claim is made that the PinWay name or mark is registered or cleared.
