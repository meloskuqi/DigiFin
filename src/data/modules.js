// ============================================================
// CENTRAL DATA FILE — edit all links and content here
//
// To activate a "coming soon" module: remove `comingSoon: true`
// and fill in title, slug, description, links and outcomes
// (use modules 1–2 as a template).
// ============================================================

export const MANUAL_PDF_URL = 'PDF_LINK_MANUAL'

export const modules = [
  {
    id: 1,
    slug: 'organizimi-financiar-i-biznesit',
    title: 'Organizimi Financiar i Biznesit',
    iconName: 'BookOpen',
    description: 'Si të organizoni dhe strukturoni financat e biznesit tuaj.',
    fullDescription:
      'Ky modul ju ndihmon të vendosni rregull në financat e biznesit tuaj: nga ndarja e financave personale nga ato të biznesit, deri te evidentimi i të hyrave, shpenzimeve dhe dokumentacionit financiar. Themeli i çdo biznesi të qëndrueshëm fillon me organizim të mirë financiar.',
    videoUrl: 'https://drive.google.com/file/d/1vYxprz_E03zUNupxzADOUhvmbNHFjshA/view?usp=drive_link',
    pdfUrl: 'https://www.yellow-rks.com/wp-content/uploads/2026/07/Trajnimi_Organizimi_Financiar_i_Biznesit_OJQ_Yellow.pdf',
    worksheetUrl: 'https://docs.google.com/spreadsheets/d/1qKKIz_GmHmFiVaP83VyNNaVf9KFrnVX1/export?format=xlsx',
    outcomes: [
      'Ndani financat personale nga financat e biznesit',
      'Evidentoni të hyrat dhe shpenzimet në mënyrë të rregullt',
      'Organizoni dokumentacionin financiar të biznesit tuaj',
      'Ndërtoni bazat për vendime financiare më të mira',
    ],
  },
  {
    id: 2,
    slug: 'llogaritja-e-fitimit-dhe-vendosja-e-cmimeve',
    title: 'Llogaritja e Fitimit & Vendosja e Çmimeve',
    iconName: 'Calculator',
    description: 'Si të llogaritni koston, fitimin dhe të vendosni çmime fitimprurëse.',
    fullDescription:
      'Mësoni si të llogaritni me saktësi koston e produkteve dhe shërbimeve tuaja, të kuptoni fitimin real dhe të vendosni çmime që garantojnë qëndrueshmëri. Ky modul ju jep mjetet praktike për vendime çmimesh të bazuara në numra, jo në hamendje.',
    videoUrl: 'https://drive.google.com/file/d/1pGYSOxuie8eLQ0XW-AsXQwKeqrymU9AC/view?usp=drive_link',
    pdfUrl: 'https://www.yellow-rks.com/wp-content/uploads/2026/07/Moduli_2_Llogaritja_e_Fitimit_dhe_Vendosja_e_Cmimeve.pdf',
    worksheetUrl: 'https://docs.google.com/spreadsheets/d/1ke15IbXnixjEeB634MSyLSC7dBYtP8YU/export?format=xlsx',
    outcomes: [
      'Llogaritni koston totale të produktit ose shërbimit tuaj',
      'Kuptoni dallimin mes të hyrave, kostos dhe fitimit real',
      'Aplikoni margjinën e fitimit në mënyrë korrekte',
      'Vendosni çmime konkurruese dhe fitimprurëse',
    ],
  },
  {
    id: 3,
    slug: 'moduli-3',
    comingSoon: true,
  },
  {
    id: 4,
    slug: 'moduli-4',
    comingSoon: true,
  },
  {
    id: 5,
    slug: 'moduli-5',
    comingSoon: true,
  },
  {
    id: 6,
    slug: 'moduli-6',
    comingSoon: true,
  },
]

export const availableModules = modules.filter((m) => !m.comingSoon)
