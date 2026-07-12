// Your projects / research / engineering work. These get merged with your blog
// posts into one chronological "Work" feed on the home page.
//
// To add a project: copy a block below, fill in the fields. `kind` controls the
// little category label (use whatever labels you like — "Research",
// "Engineering", "Project"...). `thumb` is optional — drop an image in /public
// and reference it like '/thumbs/myproject.png'; leave it out for a plain dot.

export interface WorkItem {
  title: string;
  date: string; // ISO date, e.g. '2026-05-01'
  kind: string; // category label shown next to the date
  description: string;
  href?: string; // external link or internal path; omit for no link
  thumb?: string; // path under /public, e.g. '/thumbs/foo.png'
}

export const projects: WorkItem[] = [
  // TODO: replace these placeholders with your real work.
  {
    title: 'Example research project',
    date: '2026-05-01',
    kind: 'Research',
    description: 'One line on what it is and why it mattered.',
    href: 'https://github.com/',
  },
  {
    title: 'Example engineering project',
    date: '2026-02-15',
    kind: 'Engineering',
    description: 'A shipped thing — what it does, the interesting part.',
    href: 'https://github.com/',
  },
];
