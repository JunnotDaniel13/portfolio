// The body of the letter, word for word. Loaded only by the /recommendation route.
import { letterFacts } from './letter-excerpt'

export const letterBody = {
  opening: letterFacts.opening,
  points: [
    'Solar design and roof-simulation application: As one of its two principal developers, implemented interactive solar-panel placement with obstacle collision handling, a three-dimensional roof viewer and integration with PVGIS simulation capabilities.',
    'PVGIS client platform: Developed registration and social sign-in, folder management, subscription and payment functionality, single sign-on with Solar Site Visit (SSV), and real-time device pairing.',
    'Real-time PDF engine: Co-developed the PDF viewing application and its API, including live progress streaming, right-to-left language support and internationalisation.',
    'Reusable application infrastructure: Built shared notifications, workflow and translation capabilities within a Laravel foundation used across multiple applications.',
    'Solar Rent and operational systems: Contributed SMS workflows, financing pre-validation and bulk invoice uploads, alongside ERP and Odoo analytics dashboards.',
  ],
  paragraphs: [
    'What particularly distinguishes Junnot is the breadth of engineering challenges reflected in his work. Geometry-aware interfaces, interactive 3D experiences, real-time application behaviour and cross-application infrastructure demand different kinds of technical reasoning. His contributions show an ability to operate beyond conventional page development and engage with the underlying functionality on which products depend.',
    'Junnot has also become highly proficient at directing AI coding tools through carefully structured prompts. In work ranging from 3D roof geometry to real-time PDF processing and reusable Laravel services, this skill complements the technical judgement needed to specify complex behaviour, examine proposed solutions and refine implementation details. His ability to make effective use of AI without losing sight of the engineering problem is particularly relevant to teams developing sophisticated applications.',
    `${letterFacts.quote} He brings substantial hands-on experience with complex features and a strong foundation on which to take on increasing technical responsibility.`,
    'I am grateful for Junnot\'s contributions to our team and wish him every success in the next stage of his professional career. I would be pleased to provide further information upon request.',
  ],
  closing: 'Yours faithfully,',
} as const
