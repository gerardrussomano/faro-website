# Credits and licences

## Software
| Package | Licence | Used for |
|---|---|---|
| Astro | MIT | Builds the site |
| three.js | MIT | Draws the lens |
| GSAP with ScrollTrigger | GSAP Standard "no charge" licence | Scroll timeline |
| TypeScript, @astrojs/check, @types/three | Apache 2.0 / MIT | Checking, development only |
| Blender's Cycles (bpy), NumPy, SciPy, scikit-image, Pillow | GPL (bpy), BSD, BSD, BSD, HPND | Renders the cheeses once. Not installed with the site; pictures made with Blender carry no licence |
| Playwright | Apache 2.0 | Renders the stills and photographs the page, development only |
| sharp | Apache 2.0 (bundled libvips: LGPL 3.0) | Converts stills to AVIF and WebP at build time, development only |

## Typefaces (all self-hosted from the Fontsource packages, files in `public/fonts`)
| Family | Licence | Used for |
|---|---|---|
| Ysabeau, Ysabeau Office | SIL Open Font License 1.1 | Faro's own voice |
| Hepta Slab | SIL Open Font License 1.1 | The example cheese shop's new site |

## Pictures and 3D
| Asset | Origin |
|---|---|
| Lens geometry, glass shader, sky | Written for this project. No downloaded models or textures |
| Lens stills | Rendered from the same scene by `scripts/stills.mjs` |
| The six cheeses, and the old website's photos of them | Written and rendered for this project by `scripts/render/cheese.py`. No downloaded models or textures |

## Scene 3

| Asset | Source | Licence |
|---|---|---|
| Bagel Fat One, Young Serif, Shrikhand, Bodoni Moda, Big Shoulders, Atkinson Hyperlegible Next, Anybody | Fontsource packages of the same names, latin and latin-ext subsets | SIL Open Font License 1.1 |
| Bread, plate with cutlery, spirit level, counter bell (`src/assets/sketch/`) | Made for this project with `scripts/render/props.py` | Belongs to the project |
| Paper bag, hair | Drawn for this project in SVG and canvas | Belongs to the project |
| Whole lens at night (`src/assets/stills/whole-*`) | Rendered from this project's own lens with `scripts/stills.mjs` | Belongs to the project |
| Sea and lamp room windows at dawn (`src/assets/stills/dawn-*`) | Rendered for this project with `scripts/render/sea.py` in Blender. No downloaded models or textures | Belongs to the project |
| Lens in the morning (`src/assets/stills/noon-*`) | Rendered from this project's own lens with `scripts/stills.mjs`, cut out with `scripts/cutout.mjs` | Belongs to the project |
| Nothing You Could Do (the pen in scene 5) | Fontsource package, latin subset | SIL Open Font License 1.1 |
