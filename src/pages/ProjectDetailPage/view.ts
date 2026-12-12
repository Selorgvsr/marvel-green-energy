import type { PortfolioProject, ProjectCategoryKey } from '@/constants/portfolio';
import { STORY_IMAGES, type ProjectDetail, type ProjectPhoto, type StoryImageKey } from '@/constants/projectDetails';
import { ROUTES } from '@/constants/routes';
import { imageUrl } from '@/utils/assets';

export interface FigureView {
  src: string;
  caption: string;
  /** False for placeholder art, which shows no caption in the design. */
  real: boolean;
}

export interface StoryView {
  title: string;
  paragraphs: string[];
}

export interface ProjectView {
  place: string;
  heroImage: string;
  stats: Array<{ value: string; label: string; shape: 'circle' | 'diamond' | 'square' }>;
  photos: [FigureView, FigureView, FigureView];
  stories: [StoryView, StoryView];
  reads: Array<{ title: string; to: string; image: string }>;
}

/** Logo slots shown in "In Partnership With", as placeholders in the design. */
export const PARTNER_SLOTS = ['[Client logo]', '[Partner logo]', '[Landowner / host logo]', '[Grid / DISCOM logo]', '[Government agency logo]'];

/** "Featured Stories" per category: title, destination and image. */
const READS: Record<ProjectCategoryKey, Array<[string, string, StoryImageKey]>> = {
  industrial: [
    ['Solar on factories and industrial buildings', ROUTES.industrialSolar, 'indFabrik'],
    ['Buying clean power as Captive Power', `${ROUTES.buy}#captive-power`, 'spinning'],
    ['Two ways we deliver stored power', `${ROUTES.battery}#delivery`, 'elecSub'],
  ],
  office: [
    ['Solar on office and commercial buildings', ROUTES.officeSolar, 'iitm'],
    ['Supporting clean energy through CSR', `${ROUTES.buy}#csr`, 'itpl'],
    ['Stored solar power, delivered where it is needed', ROUTES.battery, 'bess'],
  ],
  land: [
    ['Entire land solar power generation', ROUTES.landSolar, 'aston'],
    ['Meeting your Renewable Energy Obligation', `${ROUTES.buy}#reo`, 'substationYard'],
    ['Two ways we deliver stored power', `${ROUTES.battery}#delivery`, 'elecSub'],
  ],
  agri: [
    ['Solar power and agriculture (agrivoltaics)', ROUTES.agrivoltaics, 'agriRows'],
    ['Stored solar power, delivered where it is needed', ROUTES.battery, 'bess'],
    ['Supporting clean energy through CSR', `${ROUTES.buy}#csr`, 'itpl'],
  ],
  battery: [
    ['Two ways we deliver stored power', `${ROUTES.battery}#delivery`, 'elecSub'],
    // The design links to a "#library" section that the Battery Storage page does not have.
    ['Our battery storage systems', `${ROUTES.battery}#library`, 'bess'],
    ['Buying stored power as Captive Power', `${ROUTES.buy}#captive-power`, 'server'],
  ],
};

function outputLabel(output: string): string {
  if (/homes/.test(output)) return 'Homes powered';
  if (/acres/.test(output)) return 'Land area';
  if (/MWh/.test(output) && !/kWh/.test(output)) return 'Storage capacity';
  return 'Clean energy per year';
}

function figure(photo: ProjectPhoto): FigureView {
  return {
    src: imageUrl(photo.src),
    caption: /^Illustration/.test(photo.credit) ? 'Illustration' : `Photo: ${photo.credit}`,
    real: !/placeholders\//.test(photo.src),
  };
}

/** Maps a project and its detail content to what each section of the page shows. */
export function buildProjectView(project: PortfolioProject, detail: ProjectDetail): ProjectView {
  const g = detail.gallery.length ? detail.gallery : [{ src: detail.hero, credit: '' }];
  const { sections: sec, summary: sum, facts } = detail;
  const third = facts[2] ? { value: facts[2].value, label: facts[2].label } : { value: project.categoryLabel, label: 'Category' };

  return {
    place: `${project.location || project.state}, India`,
    heroImage: imageUrl(detail.hero),
    stats: [
      { value: project.capacity, label: 'Project size', shape: 'circle' },
      { value: project.output, label: outputLabel(project.output), shape: 'diamond' },
      { ...third, shape: 'square' },
    ],
    photos: [figure(g[1] ?? g[0]), figure(g[2] ?? g[0]), figure(g[3] ?? g[1] ?? g[0])],
    stories: [
      { title: sec[0]?.title || 'About the project', paragraphs: [sec[0]?.text, ...sum.slice(0, 1)].filter(Boolean) as string[] },
      {
        title: sec[1]?.title || 'Impact',
        paragraphs: [sec[1]?.text, ...sec.slice(2).map((s) => s.text), ...sum.slice(1)].filter(Boolean) as string[],
      },
    ],
    reads: READS[project.category].map(([title, to, key]) => ({ title, to, image: imageUrl(STORY_IMAGES[key]) })),
  };
}
