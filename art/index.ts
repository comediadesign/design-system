/**
 * The suite's paintings: public-domain works for app backgrounds, the same
 * ones as the Art page of the Comedia Suite Design System Figma library
 * (page "Art", components Art/<set>/<artist> – <title>). Mail shows them behind
 * its glass panel (Settings → Background); any app can use them.
 *
 * Every one is released by its museum as Open Access (CC0), checked on
 * 27 Nov 2026:
 *   met  collectionapi.metmuseum.org/public/collection/v1/objects/<n>  → isPublicDomain
 *   nga  github.com/NationalGalleryOfArt/opendata published_images.csv → openaccess = 1
 *   aic  api.artic.edu/api/v1/artworks/<n>                              → is_public_domain
 *   cma  openaccess-api.clevelandart.org/api/artworks/<n>               → share_license_status CC0
 * The artists died more than 70 (Spain: 80) years ago, so the works are free
 * in the EU too. No credit is required, but nothing may suggest a museum
 * endorses an app. Never hotlink a museum: use these copies.
 *
 * Files: assets/art/<id>.webp (2000–2400px wide) and <id>-thumb.webp (480px),
 * imported here so the app's bundler serves them. Use artSrc / artThumb to get
 * a URL whatever the bundler hands back.
 */

import met_10946 from '../assets/art/met-10946.webp';
import met_10946_thumb from '../assets/art/met-10946-thumb.webp';
import met_10497 from '../assets/art/met-10497.webp';
import met_10497_thumb from '../assets/art/met-10497-thumb.webp';
import met_10481 from '../assets/art/met-10481.webp';
import met_10481_thumb from '../assets/art/met-10481-thumb.webp';
import met_11311 from '../assets/art/met-11311.webp';
import met_11311_thumb from '../assets/art/met-11311-thumb.webp';
import met_11230 from '../assets/art/met-11230.webp';
import met_11230_thumb from '../assets/art/met-11230-thumb.webp';
import met_10149 from '../assets/art/met-10149.webp';
import met_10149_thumb from '../assets/art/met-10149-thumb.webp';
import met_436535 from '../assets/art/met-436535.webp';
import met_436535_thumb from '../assets/art/met-436535-thumb.webp';
import met_435970 from '../assets/art/met-435970.webp';
import met_435970_thumb from '../assets/art/met-435970-thumb.webp';
import met_10464 from '../assets/art/met-10464.webp';
import met_10464_thumb from '../assets/art/met-10464-thumb.webp';
import aic_8987 from '../assets/art/aic-8987.webp';
import aic_8987_thumb from '../assets/art/aic-8987-thumb.webp';
import aic_8991 from '../assets/art/aic-8991.webp';
import aic_8991_thumb from '../assets/art/aic-8991-thumb.webp';
import aic_8980 from '../assets/art/aic-8980.webp';
import aic_8980_thumb from '../assets/art/aic-8980-thumb.webp';
import aic_8983 from '../assets/art/aic-8983.webp';
import aic_8983_thumb from '../assets/art/aic-8983-thumb.webp';
import nga_130844 from '../assets/art/nga-130844.webp';
import nga_130844_thumb from '../assets/art/nga-130844-thumb.webp';
import nga_164935 from '../assets/art/nga-164935.webp';
import nga_164935_thumb from '../assets/art/nga-164935-thumb.webp';
import cma_143278 from '../assets/art/cma-143278.webp';
import cma_143278_thumb from '../assets/art/cma-143278-thumb.webp';
import aic_109819 from '../assets/art/aic-109819.webp';
import aic_109819_thumb from '../assets/art/aic-109819-thumb.webp';
import nga_56662 from '../assets/art/nga-56662.webp';
import nga_56662_thumb from '../assets/art/nga-56662-thumb.webp';
import met_436819 from '../assets/art/met-436819.webp';
import met_436819_thumb from '../assets/art/met-436819-thumb.webp';

export type ArtSource = 'met' | 'nga' | 'aic' | 'cma';
export type ArtSet = 'landscapes' | 'modern' | 'klimt';
type ImageAsset = string | { src: string };

export type Artwork = {
  id: string;          // <source>-<museum object id>; also the file name
  set: ArtSet;
  title: string;
  artist: string;
  date: string;
  /** CSS background-position, for paintings whose subject isn't centred. */
  focus?: string;
  /** Museum page, where it can't be built from the object id. */
  href?: string;
  image: ImageAsset;
  thumb: ImageAsset;
};

export const ART_SETS: { id: ArtSet; label: string }[] = [
  { id: 'landscapes', label: 'Landscapes' },
  { id: 'modern',     label: 'Kandinsky, Klee, Mondrian' },
  { id: 'klimt',      label: 'Klimt' },
];

export const ARTWORKS: Artwork[] = [
  { id: 'met-10946', set: 'landscapes', title: 'A Gorge in the Mountains (Kauterskill Clove)', artist: 'Sanford Robinson Gifford', date: '1862', focus: 'center 45%', image: met_10946, thumb: met_10946_thumb },
  { id: 'met-10497', set: 'landscapes', title: 'The Oxbow', artist: 'Thomas Cole', date: '1836', image: met_10497, thumb: met_10497_thumb },
  { id: 'met-10481', set: 'landscapes', title: 'Heart of the Andes', artist: 'Frederic Edwin Church', date: '1859', image: met_10481, thumb: met_10481_thumb },
  { id: 'met-11311', set: 'landscapes', title: 'Lake George', artist: 'John Frederick Kensett', date: '1869', image: met_11311, thumb: met_11311_thumb },
  { id: 'met-11230', set: 'landscapes', title: 'Evening at Medfield, Massachusetts', artist: 'George Inness', date: '1875', image: met_11230, thumb: met_11230_thumb },
  { id: 'met-10149', set: 'landscapes', title: 'Canadian Rockies (Lake Louise)', artist: 'Albert Bierstadt', date: 'ca. 1889', image: met_10149, thumb: met_10149_thumb },
  { id: 'met-436535', set: 'landscapes', title: 'Wheat Field with Cypresses', artist: 'Vincent van Gogh', date: '1889', image: met_436535, thumb: met_436535_thumb },
  { id: 'met-435970', set: 'landscapes', title: 'Fontainebleau: Oak Trees at Bas-Bréau', artist: 'Camille Corot', date: '1832–33', image: met_435970, thumb: met_435970_thumb },
  { id: 'met-10464', set: 'landscapes', title: 'At the Seaside', artist: 'William Merritt Chase', date: 'ca. 1892', image: met_10464, thumb: met_10464_thumb },
  { id: 'aic-8987', set: 'modern', title: 'Painting with Green Center', artist: 'Vasily Kandinsky', date: '1913', image: aic_8987, thumb: aic_8987_thumb },
  { id: 'aic-8991', set: 'modern', title: 'Improvisation No. 30 (Cannons)', artist: 'Vasily Kandinsky', date: '1913', image: aic_8991, thumb: aic_8991_thumb },
  { id: 'aic-8980', set: 'modern', title: 'Landscape with Two Poplars', artist: 'Vasily Kandinsky', date: '1912', image: aic_8980, thumb: aic_8980_thumb },
  { id: 'aic-8983', set: 'modern', title: 'Painting with Troika', artist: 'Vasily Kandinsky', date: '1911', image: aic_8983, thumb: aic_8983_thumb },
  { id: 'nga-130844', set: 'modern', title: 'Tree and Architecture: Rhythms', artist: 'Paul Klee', date: '1920', image: nga_130844, thumb: nga_130844_thumb },
  { id: 'nga-164935', set: 'modern', title: 'Composition with Figures', artist: 'Paul Klee', date: '1915', image: nga_164935, thumb: nga_164935_thumb },
  { id: 'cma-143278', set: 'modern', title: 'Composition with Red, Yellow, and Blue', artist: 'Piet Mondrian', date: '1927', href: 'https://www.clevelandart.org/art/1967.215', image: cma_143278, thumb: cma_143278_thumb },
  { id: 'aic-109819', set: 'modern', title: 'Lozenge Composition with Yellow, Black, Blue, Red, and Gray', artist: 'Piet Mondrian', date: '1921', image: aic_109819, thumb: aic_109819_thumb },
  { id: 'nga-56662', set: 'klimt', title: 'Baby (Cradle)', artist: 'Gustav Klimt', date: '1917/1918', image: nga_56662, thumb: nga_56662_thumb },
  { id: 'met-436819', set: 'klimt', title: 'Mäda Primavesi', artist: 'Gustav Klimt', date: '1912–13', focus: 'center 20%', image: met_436819, thumb: met_436819_thumb },
];

const MUSEUM: Record<ArtSource, string> = {
  met: 'The Metropolitan Museum of Art',
  nga: 'National Gallery of Art, Washington',
  aic: 'The Art Institute of Chicago',
  cma: 'The Cleveland Museum of Art',
};

const url = (a: ImageAsset) => (typeof a === 'string' ? a : a.src);
const sourceOf = (a: Artwork) => a.id.split('-')[0] as ArtSource;
const objectOf = (a: Artwork) => a.id.slice(a.id.indexOf('-') + 1);

/** The full-size painting's URL. */
export const artSrc = (a: Artwork) => url(a.image);
/** The 480px thumbnail's URL, for pickers. */
export const artThumb = (a: Artwork) => url(a.thumb);
/** The museum that holds it, for a credit line. */
export const artMuseum = (a: Artwork) => MUSEUM[sourceOf(a)];
/** The painting's page on its museum's site. */
export function artLink(a: Artwork): string {
  if (a.href) return a.href;
  const n = objectOf(a);
  switch (sourceOf(a)) {
    case 'met': return `https://www.metmuseum.org/art/collection/search/${n}`;
    case 'nga': return `https://www.nga.gov/collection/art-object-page.${n}.html`;
    case 'aic': return `https://www.artic.edu/artworks/${n}`;
    case 'cma': return 'https://www.clevelandart.org/art/collection/search';
  }
}
