// Reading path — same order the old generated site shipped
// (build_exhibition.py _ORDER): problem · self-healing · real exhibition ·
// toolkit · under the hood (for builders) · get it & cite.
// nav/title/stand are HTML strings (typographic entities).
export const CHAPTERS = [
  {
    slug: 'problem',
    nav: 'The problem',
    title: 'Showing software-based art, for months, without staff',
    stand:
      'An exhibition does not run a work once for a demo. It runs it every day for the length of the show, ' +
      'recovering from every crash &mdash; ideally with nobody watching.',
  },
  {
    slug: 'self-healing',
    nav: 'How it heals itself',
    title: 'Self-healing by snapshot',
    stand:
      'Freeze the whole machine at a moment the work is known to run correctly &mdash; a ' +
      '&ldquo;snapshot&rdquo;. Let the work prove it is alive with a steady signal. The instant that ' +
      'signal stops, return to the frozen moment within seconds.',
  },
  {
    slug: 'choose-your-filter',
    nav: 'A real exhibition',
    title: 'Choose Your Filter! &mdash; eight works, twelve computers, six months',
    stand:
      'evmctl was not designed in the abstract. It grew out of one hard artwork and then ran a whole ' +
      'exhibition&rsquo;s worth of historical net-art, daily, for half a year.',
  },
  {
    slug: 'toolkit',
    nav: 'Conservation toolkit',
    title: 'Reviving the network a work expects',
    stand:
      'Keeping the machine running is only half the job. A networked artwork talks to servers that are ' +
      'usually gone &mdash; so the toolkit lets you see, archive, and stand in for them.',
  },
  {
    slug: 'architecture',
    nav: 'Under the hood',
    title: 'Under the hood &mdash; for builders',
    desc: 'How the machinery is put together &mdash; optional, for anyone deploying or extending it',
    stand:
      'Optional, for anyone who wants to deploy or extend evmctl. A host controller drives the virtual ' +
      'machine; small agents inside the guest prove the work is alive; a plugin system adapts the core to ' +
      'each artwork &mdash; you do not need any of this to use the tool.',
  },
  {
    slug: 'get-it',
    nav: 'Get it &amp; cite',
    title: 'Open source, citable, and credited',
    stand:
      'evmctl is released by ZKM under the MIT licence, with a DOI and two peer-reviewed papers ' +
      'documenting the approach and six months of operation.',
  },
];

// Plain-text version of an HTML string (for meta descriptions / alt text).
export const plain = (s) =>
  s
    .replace(/<[^>]+>/g, '')
    .replace(/&mdash;/g, '—')
    .replace(/&ndash;/g, '–')
    .replace(/&rsquo;/g, '’')
    .replace(/&ldquo;/g, '“')
    .replace(/&rdquo;/g, '”')
    .replace(/&nbsp;|&#160;/g, ' ')
    .replace(/&amp;/g, '&');
