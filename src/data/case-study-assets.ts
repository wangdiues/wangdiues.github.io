import type { ImageMetadata } from 'astro';
import { galleryMeta } from './gallery';
import field1772461032955 from '../assets/gallery/FB_IMG_1772461032955.jpg';
import field1772460986741 from '../assets/gallery/FB_IMG_1772460986741.jpg';
import field1772461029670 from '../assets/gallery/FB_IMG_1772461029670.jpg';
import field1772461012364 from '../assets/gallery/FB_IMG_1772461012364.jpg';
import GH1 from '../assets/projects/connected-skies/GH1.jpeg';
import GH2 from '../assets/projects/connected-skies/GH2.jpeg';
import GH3 from '../assets/projects/connected-skies/GH3.jpeg';
import GH4 from '../assets/projects/connected-skies/GH4.jpeg';
import GH6 from '../assets/projects/connected-skies/GH6.jpeg';
import SC3 from '../assets/projects/connected-skies/SC3.jpeg';
import W1 from '../assets/projects/connected-skies/W1.jpg';
import W2 from '../assets/projects/connected-skies/W2.jpg';
import WB1 from '../assets/projects/connected-skies/WB1.jpeg';
import dfoSarpang from '../assets/wangdi-dfo-sarpang.jpg';

export const caseStudyAssets: Record<string, Record<string, ImageMetadata>> = {
  'connected-skies': { GH1, GH2, GH3, GH4, GH6, SC3, W1, W2, WB1 },
};

export const caseStudyPreviewAssets: Record<
  string,
  { image: ImageMetadata; alt: string; objectPosition?: string }
> = {
  'camera-trap-monitoring': {image: field1772461032955, alt: galleryMeta['FB_IMG_1772461032955.jpg'].alt},
  'conflict-to-coexistence': {image: field1772460986741, alt: galleryMeta['FB_IMG_1772460986741.jpg'].alt},
  'bc03-plan': {image: field1772461029670, alt: galleryMeta['FB_IMG_1772461029670.jpg'].alt},
  'climate-vulnerability': {image: field1772461012364, alt: galleryMeta['FB_IMG_1772461012364.jpg'].alt},
  'divisional-forest-office-management-plan': {
    image: dfoSarpang,
    alt: 'Wangdi in forestry uniform outside the Divisional Forest Office in Sarpang beneath the office sign',
    objectPosition: '50% 35%',
  },
};
