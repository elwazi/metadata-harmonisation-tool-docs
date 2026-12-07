// The one list of stops on the red line. The home page and the guide's menu
// (left column on wide screens, header button on phones) are drawn from it.
export const stops = [
  { slug: 'install', mark: 'GO', short: 'Install', title: 'Install and run', summary: 'Docker downloads the tool and starts it for you.' },
  { slug: 'prepare-files', mark: 'CSV', short: 'Prepare files', title: 'Prepare your files', summary: 'The step that takes most people the longest. Do it before you open the tool.' },
  { slug: 'steps/upload-codebook', mark: '1', short: '1 Codebook', title: 'Step 1: Upload Codebook', summary: 'The standard variable list you are mapping to.' },
  { slug: 'steps/upload-studies', mark: '2', short: '2 Studies', title: 'Step 2: Upload Studies', summary: 'One variable list for each study you bring in.' },
  { slug: 'steps/initialise', mark: '3', short: '3 Initialise', title: 'Step 3: Initialise', summary: 'The AI describes each variable and suggests matches.' },
  { slug: 'steps/map-studies', mark: '4', short: '4 Map', title: 'Step 4: Map Studies', summary: 'You review each variable, pick the match and set the conversion.' },
  { slug: 'steps/download-results', mark: '5', short: '5 Download', title: 'Step 5: Download Results', summary: 'The mapping table, the converted data and the audit log.' },
];

// Pages that are not stops on the line: things you look up when you need them.
export const more = [
  { slug: 'about', title: 'About the tool' },
  { slug: 'worked-example', title: 'Worked example' },
  { slug: 'data-and-backups', title: 'Your data and backups' },
  { slug: 'troubleshooting', title: 'Troubleshooting' },
  { slug: 'glossary', title: 'Glossary' },
  { slug: 'reference', title: 'Reference' },
];
