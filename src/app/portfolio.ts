// ---- Update the portfolio here ----
// Add a video: put `name.mp4` in public/videos and `name-poster.jpg` in public/images,
// then add a line under the right category. Items show in the order listed.

export const EMAIL = 'hello@byrachel.com.au';
export const INSTAGRAM_HANDLE = '@rachtallada';
export const INSTAGRAM_URL = 'https://www.instagram.com/rachtallada';

export interface Video {
  /** File name without its extension. */
  file: string;
  /** Brand or short description. */
  title: string;
  /** Content type. */
  kind: string;
}

export interface Category {
  name: string;
  videos: Video[];
}

export interface Photo {
  src: string;
  alt: string;
}

export interface Brand {
  name: string;
  logo: string;
  /** Logo height; wide logos need less of it. Defaults to 'tall'. */
  size?: 'mid' | 'wide';
}

export const CATEGORIES: Category[] = [
  {
    name: 'Motherhood',
    videos: [
      { file: 'video5', title: 'Love To Dream', kind: 'Product explainer' },
      { file: 'video4', title: 'Yoto', kind: 'Storytelling' },
      { file: 'video3', title: 'Sleeping through the night', kind: 'Product explainer' },
      { file: 'video6', title: 'Minbie', kind: 'Product demo' },
      { file: 'video15', title: 'Mini + Me', kind: 'Self-initiated content' },
      { file: 'video17', title: 'Tiny Explorings', kind: 'Product explainer' },
      { file: 'video24', title: 'Little Lifely', kind: 'Boxing Week sale promo' },
    ],
  },
  {
    name: 'Food & Beverage',
    videos: [
      { file: 'video1', title: 'MatchaFlow', kind: 'Talking to camera' },
      { file: 'video23', title: 'equ', kind: 'Subscription promo' },
      { file: 'video9', title: 'An iced matcha latte', kind: 'Recipe video' },
      { file: 'video13', title: 'Iced matcha, layered', kind: 'Recipe video' },
    ],
  },
  {
    name: 'Running & Wellness',
    videos: [
      { file: 'video11', title: 'A 10k coastal run', kind: 'Talking to camera' },
      { file: 'video18', title: 'A run by the beach', kind: 'Training vlog' },
      { file: 'video19', title: 'A 5k baseline at track night', kind: 'Training vlog' },
      { file: 'video20', title: 'Pilates class', kind: 'Wellness' },
      { file: 'video22', title: 'Running shoes', kind: 'Product video' },
    ],
  },
  {
    name: 'Lifestyle & Others',
    videos: [
      { file: 'video12', title: 'Clean Like a Pro', kind: 'Product review' },
      { file: 'video7', title: 'Yoto', kind: 'Beach day' },
      { file: 'video2', title: 'A day in my life', kind: 'Events' },
      { file: 'video21', title: 'A Saturday morning out', kind: 'Lifestyle' },
    ],
  },
];

export const PHOTOS: Photo[] = [
  { src: 'images/gelato-cone.jpg', alt: 'A hand holding a gelato cone with pistachio and white scoops' },
  { src: 'images/home-lamp.jpg', alt: 'A glowing timber tripod floor lamp beside a framed blue mountain artwork' },
  { src: 'images/pastry.jpg', alt: 'A dusted pastry in a paper tray beside yellow craspedia flowers' },
  { src: 'images/home-shelf.jpg', alt: 'A cream sofa beside a black floor lamp and a ladder shelf with books and plants' },
  { src: 'images/home-blind.jpg', alt: 'A sheer blind, a glowing globe lamp and a sofa of layered cushions' },
  { src: 'images/strawberry.jpg', alt: 'A hand holding up a single glossy red strawberry against a soft grey sky' },
  { src: 'images/highchair.jpg', alt: 'A baby at a high chair with a blush silicone tray cover and labelled products' },
];

export const BRANDS: Brand[] = [
  { name: 'Yoto', logo: 'images/logo-yoto.png' },
  { name: 'Minbie', logo: 'images/logo-minbie.png', size: 'mid' },
  { name: 'Clean Like a Pro', logo: 'images/logo-cleanlikeapro.png' },
  { name: 'MatchaFlow', logo: 'images/logo-matchaflow.png' },
  { name: 'Tiny Explorings', logo: 'images/logo-tinyexplorings.png' },
  { name: 'Terrabound', logo: 'images/logo-terrabound.png', size: 'wide' },
  { name: 'Love To Dream', logo: 'images/logo-lovetodream.png' },
  { name: 'Little Lifely', logo: 'images/logo-littlelifely.png', size: 'mid' },
  { name: 'equ', logo: 'images/logo-equ.png', size: 'mid' },
  { name: 'Tabuu', logo: 'images/logo-tabuu.png' },
  { name: 'Elluca', logo: 'images/logo-elluca.png' },
  { name: 'Mintier', logo: 'images/logo-mintier.png', size: 'wide' },
];
