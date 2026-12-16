/** A few selected papers; the full list is on Google Scholar. */
export type ResearchType = {
  title: string
  /** DOI link. */
  url: string
  journal: string
  year: string
  /** Empty when there are none. */
  coauthors: string
  /** What it is about, for people outside the field. */
  summaryEN: string
  summaryIT: string
}

export const researchData: ResearchType[] = [
  {
    title:
      'A digital twin-enabled environment for end-user development of robot tasks',
    url: 'https://doi.org/10.1007/s11370-026-00758-7',
    journal: 'Intelligent Service Robotics',
    year: '2026',
    coauthors: 'D. Fogli, E. M. Nava',
    summaryEN:
      'Programming a robot without knowing how to code: describe the task in a chat, refine it with visual blocks, and test it on a digital twin before moving to the real robot.',
    summaryIT:
      'Programmare un robot senza saper programmare: descrivi il compito in chat, lo ritocchi con blocchi grafici e lo provi su un gemello digitale prima di passare al robot vero.',
  },
  {
    title:
      'A Hybrid LLM/Model-Based Architecture for Flexible and Adaptive Robot Coaching',
    url: 'https://doi.org/10.1007/s12369-026-01423-w',
    journal: 'International Journal of Social Robotics',
    year: '2026',
    coauthors: 'R. Alami, D. Fogli',
    summaryEN:
      'A robot that coaches a person step by step and adapts to how they respond: LLMs to understand and converse, deterministic rules to keep it safe.',
    summaryIT:
      'Un robot che guida una persona passo dopo passo e si adatta a come reagisce: gli LLM per capire e dialogare, regole deterministiche per la sicurezza.',
  },
  {
    title: 'RTSF: An open, schema-validated robot task specification format…',
    url: 'https://doi.org/10.1016/j.array.2026.101190',
    journal: 'Array',
    year: '2026',
    coauthors: '',
    summaryEN:
      'An open format to describe a task once and run it on robots from different vendors. Tested on four platforms, including a physical Denso Cobotta.',
    summaryIT:
      'Un formato aperto per descrivere un compito una volta sola ed eseguirlo su robot di marche diverse. Provato su quattro piattaforme, tra cui un Denso Cobotta reale.',
  },
]
