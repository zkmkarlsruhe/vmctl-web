// The reading path — chapter order and metadata, ported from
// vmctl-web/site-src/build.py (CH list). One source of truth for the
// sidebar, the pager, and the cover grid. nav/title may contain entities
// (rendered via set:html); desc is the plain-text <meta description>.

export const APP = 'https://app.vmctl.org'; // the live workbench
export const HUB = 'https://vmctl.org';
export const EXHIBITION = 'https://exhibition.vmctl.org';
export const AUTOPSY = 'https://autopsy.vmctl.org';
export const DOCS = 'https://docs.vmctl.org';
export const REPO_RVMC = 'https://github.com/zkmkarlsruhe/research-vm-controller';

export interface Chapter {
  slug: string;
  nav: string;
  title: string;
  stand: string;
  desc: string;
}

export const CH: Chapter[] = [
  {
    slug: 'problem',
    nav: 'The problem',
    title: 'Born-digital art is software &mdash; and software rots',
    stand:
      'A growing part of our cultural record runs only as code, on platforms that are already gone. Conserving it is not a filing problem; it is a running problem.',
    desc:
      'A growing part of our cultural record runs only as code, on platforms that are already gone. Conserving it is not a filing problem; it is a running problem.',
  },
  {
    slug: 'eden-garden',
    nav: 'A real case',
    title: 'Eden.Garden, and an exhibition that had to run for six months',
    stand:
      'One artwork needed a dead plugin, a dead server, and a dead browser. Solving it once produced a framework that ran eight works for half a year.',
    desc:
      'One artwork needed a dead plugin, a dead server, and a dead browser. Solving it once produced a framework that ran eight works for half a year.',
  },
  {
    slug: 'model',
    nav: 'The conservation model',
    title: 'Separating the artwork from the machinery',
    stand:
      'The whole approach rests on one move: treat the artwork and its environment as an immutable object, and put everything that changes around it.',
    desc:
      'The whole approach rests on one move: treat the artwork and its environment as an immutable object, and put everything that changes around it.',
  },
  {
    slug: 'workbench',
    nav: 'The workbench',
    title: 'The workbench: opening a work up to understand it',
    stand:
      'Clone a faithful period machine, drive it in your browser, watch what it reaches for, save its state before you experiment, and write down what you learn. The Research VM Controller is the opposite of the exhibition tool: built to open a work up, not to keep it running.',
    desc:
      'Clone a faithful period machine, drive it in your browser, watch what it reaches for, save its state before you experiment, and write down what you learn.',
  },
  {
    slug: 'walkthrough',
    nav: 'A guided session',
    title: 'A research session, end to end',
    stand:
      'From an empty project to a documented conservation plugin. The figures below show what happens inside the guest at each step; the surrounding workbench is described alongside.',
    desc:
      'From an empty project to a documented conservation plugin: a research session in the workbench, end to end.',
  },
  {
    slug: 'golden-images',
    nav: 'Inside the machines',
    title: 'Ready-made period computers &mdash; the golden images',
    stand:
      'Every project starts from a ready-made, verified copy of a period computer &mdash; we call these golden images. Here is what that means, what each base carries, and which systems are covered today.',
    desc:
      'Every project starts from a ready-made, verified copy of a period computer — a golden image. What that means, what each base carries, and which systems are covered today.',
  },
  {
    slug: 'under-the-hood',
    nav: 'Under the hood (for builders)',
    title: 'Under the hood &mdash; for the people who host it',
    stand:
      'Everything so far has been about using the bench. This last chapter is for implementers: how rvmc is put together, and what an institution actually stands up to run it. You can use the workbench without reading a word of it.',
    desc:
      'How rvmc is put together, and what an institution actually stands up to run it. For implementers — you can use the workbench without reading a word of it.',
  },
  {
    slug: 'related-work',
    nav: 'Where this sits',
    title: 'Where this sits in the field',
    stand:
      'vmctl doesn&rsquo;t start from scratch. Conserving software-based art is an established discipline with mature tools and a deep literature &mdash; here is what is already solved, and the one stubbornly manual step this work automates.',
    desc:
      "vmctl doesn't start from scratch. What the field has already solved, and the one stubbornly manual step this work automates.",
  },
  {
    slug: 'papers',
    nav: 'Research &amp; papers',
    title: 'Lineage, papers, and how to cite',
    stand:
      'rvmc is the research evolution of work that began in a museum exhibition and is documented in two peer-reviewed papers.',
    desc:
      'rvmc is the research evolution of work that began in a museum exhibition and is documented in two peer-reviewed papers.',
  },
];
