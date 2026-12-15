// Titles and authors are taken from the cover images. ISBNs and descriptions come from the "JK Books" sheet of
// "Title and Author list Publisher wise.xlsx" (bookDetails.json, keyed by full title). Status is still a placeholder.
import details from './bookDetails.json'

export const subjects = [
  { id: 'all', label: 'All Subjects' },
  { id: 'agriculture', label: 'Agriculture', blurb: 'Crop production, plant breeding and crop protection.' },
  { id: 'business', label: 'Business', blurb: 'Marketing, customer management and business analytics.' },
  { id: 'education', label: 'Education', blurb: 'Teaching, learning and educational technology.' },
  { id: 'engineering', label: 'Engineering', blurb: 'Civil, textile and mechanical engineering.' },
  { id: 'law', label: 'Law', blurb: 'Taxation, accounts and forensic study.' },
  { id: 'medical', label: 'Medical', blurb: 'Clinical conditions, oncology and toxicology.' },
  { id: 'science', label: 'Science', blurb: 'Astrophysics, chemistry and biology.' },
  { id: 'social', label: 'Social Science', blurb: 'Psychology, culture, religion and ethnography.' },
]

const covers = import.meta.glob('./assets/covers/*.jpg', { eager: true, import: 'default' })

const list = [
  ['agriculture', 'agricultural-production', 'Agricultural Production', 'Technological Advances', 'Fin Winkler'],
  ['agriculture', 'plant-breeding', 'Advances in Plant Breeding', '', 'Katie Walter'],
  ['agriculture', 'crop-protection', 'Crop Protection and Management', '', 'Stanley Wells'],
  ['business', 'customer-relationship-management', 'Customer Relationship Management', '', 'Thomas Gleason'],
  ['business', 'fundamentals-of-advertising', 'Fundamentals of Advertising', '', 'Holie Mathews'],
  ['business', 'business-intelligence', 'Business Intelligence and Analytics', '', 'Alvin Murdock'],
  ['education', 'e-learning', 'Emerging Technologies in E-Learning', '', 'Chloe Wang'],
  ['education', 'languages-and-linguistics', 'Languages and Linguistics', 'Teaching and Learning', 'Edward Pierre'],
  ['education', 'cognitive-learning', 'Cognitive Learning and Education', '', 'Gloria Wyatt'],
  ['engineering', 'civil-structural-engineering', 'Civil and Structural Engineering', '', 'Armando Meyer'],
  ['engineering', 'textile-engineering', 'Handbook of Textile Engineering', '', 'Ophelia Sava'],
  ['engineering', 'gas-turbine-engineering', 'Gas Turbine Engineering', '', 'Luke Kirby'],
  ['law', 'income-tax-law', 'Income Tax Law and Accounts', '', 'Maria Finn'],
  ['law', 'forensic-science', 'Forensic Science', 'Taking Evidence from the Crime Scene', 'Zachary Foster'],
  ['medical', 'arthritis', 'Arthritis', 'Causes, Effects and Management', 'Joyce Douglas'],
  ['medical', 'particle-toxicology', 'Recent Progress in Particle Toxicology', '', 'Fredrick Wren'],
  ['medical', 'oncological-medicine', 'Current Progress in Oncological Medicine', '', 'Anna Brooks'],
  ['science', 'astrophysics', 'Astrophysics', 'Theories and Applications', 'Raymond Carter'],
  ['science', 'analytical-chemistry', 'Analytical Chemistry', 'A Practical Approach', 'Nicola Price'],
  ['science', 'concepts-of-biology', 'Fundamental Concepts of Biology', '', 'Kiera Spencer'],
  ['social', 'comparative-psychology', 'Comparative Psychology', 'Evolution of Behavior', 'Eleanor Warner'],
  ['social', 'culture-religious-studies', 'Culture and Religious Studies', '', 'Harriet Lang'],
  ['social', 'ethnography', 'Ethnography', 'A Global Outlook', 'Aliana Spence'],
]

export const books = list.map(([subject, file, title, subtitle, author], i) => ({
  id: i + 1,
  isbn: '',
  description: '',
  ...details[subtitle ? `${title}: ${subtitle}` : title],
  subject,
  status: 'Available',
  title,
  subtitle,
  author,
  cover: covers[`./assets/covers/${file}.jpg`],
}))
