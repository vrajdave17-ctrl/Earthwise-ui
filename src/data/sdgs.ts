export interface Sdg {
  id: number;
  title: string;
  short: string;
  description: string;
  color: string;
  progress: number;
  metricLabel: string;
  metricValue: string;
}

export const SDG_COLORS: Record<number, string> = {
  1: '#e5243b', 2: '#dda63a', 3: '#4c9f38', 4: '#c5192d', 5: '#ff3a21',
  6: '#26bde2', 7: '#fcc30b', 8: '#a21942', 9: '#fd6925', 10: '#dd1367',
  11: '#fd9d24', 12: '#bf8b2e', 13: '#3f7e44', 14: '#0a97d9', 15: '#56c02b',
  16: '#00689d', 17: '#19486a',
};

export const SDGS: Sdg[] = [
  { id: 1, title: 'No Poverty', short: 'Poverty', color: SDG_COLORS[1], progress: 62, metricLabel: 'Social protection coverage', metricValue: 'Increasing', description: 'Ending poverty in all its forms everywhere. Tracking social protection nets, financial inclusion, and economic resilience for vulnerable groups.' },
  { id: 2, title: 'Zero Hunger', short: 'Hunger', color: SDG_COLORS[2], progress: 54, metricLabel: 'Food security index', metricValue: 'Watch', description: 'Ending hunger, achieving food security and improved nutrition, and promoting sustainable agriculture in rural and agrarian economies.' },
  { id: 3, title: 'Good Health & Well-being', short: 'Health', color: SDG_COLORS[3], progress: 71, metricLabel: 'Universal health coverage', metricValue: 'Expanding', description: 'Ensuring healthy lives and promoting well-being for all ages. Tracking universal healthcare coverage, physical wellness, and medical accessibility.' },
  { id: 4, title: 'Quality Education', short: 'Education', color: SDG_COLORS[4], progress: 68, metricLabel: 'Digital literacy rate', metricValue: 'Rising', description: 'Ensuring inclusive and equitable quality education. Focus on digital literacy, primary learning environments, and vocational skill buildings.' },
  { id: 5, title: 'Gender Equality', short: 'Equality', color: SDG_COLORS[5], progress: 59, metricLabel: 'Women-led development', metricValue: 'Improving', description: 'Empowering women as leaders in our societal growth. Focus on female entrepreneurship, wage equity, and women-led development.' },
  { id: 6, title: 'Clean Water & Sanitation', short: 'Water', color: SDG_COLORS[6], progress: 57, metricLabel: 'Certified tap connections', metricValue: 'Verified', description: 'Ensuring availability and sustainable management of water and sanitation. Monitoring clean water hookups, sanitation systems, and bio-recycling.' },
  { id: 7, title: 'Affordable & Clean Energy', short: 'Energy', color: SDG_COLORS[7], progress: 74, metricLabel: 'Renewable efficiency', metricValue: 'Accelerating', description: 'Powering the green transition with sustainable power. Focus on solar grids, green hydrogen, and climate-neutral fuel alternatives.' },
  { id: 8, title: 'Decent Work & Economic Growth', short: 'Work', color: SDG_COLORS[8], progress: 66, metricLabel: 'Green jobs created', metricValue: 'Growing', description: 'Promoting inclusive and sustainable economic growth, full productive employment, and fair decent work environments for all.' },
  { id: 9, title: 'Industry, Innovation & Infrastructure', short: 'Industry', color: SDG_COLORS[9], progress: 69, metricLabel: 'Patent growth index', metricValue: 'Strong', description: 'Building resilient industry infrastructures, fostering digital transformations, and promoting sustainable, tech-driven innovation.' },
  { id: 10, title: 'Reduced Inequalities', short: 'Inequality', color: SDG_COLORS[10], progress: 52, metricLabel: 'Income share ratio', metricValue: 'Watch', description: 'Reducing systemic opportunity inequalities, supporting marginalized populations, and verifying inclusive local community welfare.' },
  { id: 11, title: 'Sustainable Cities & Communities', short: 'Cities', color: SDG_COLORS[11], progress: 61, metricLabel: 'Smart transit coverage', metricValue: 'Expanding', description: 'Building clean, safe urban developments. Monitoring smart transit services, waste-to-energy models, and low-footprint residential zones.' },
  { id: 12, title: 'Responsible Consumption & Production', short: 'Consumption', color: SDG_COLORS[12], progress: 55, metricLabel: 'Packaging loop index', metricValue: 'Improving', description: 'Ensuring sustainable consumption and manufacture patterns. Maximizing circular resource loops and zero-waste markets.' },
  { id: 13, title: 'Climate Action', short: 'Climate', color: SDG_COLORS[13], progress: 63, metricLabel: 'Decarbonization index', metricValue: 'On track', description: 'Leading the green climate transformation. Accelerating plans to achieve net-zero metrics and mitigating weather vulnerability.' },
  { id: 14, title: 'Life Below Water', short: 'Oceans', color: SDG_COLORS[14], progress: 48, metricLabel: 'Shoreline debris recovery', metricValue: 'Critical', description: 'Conserving coastal waters, seas, and marine life. Reducing runoff pollutants and supporting sustainable shoreline fishing methods.' },
  { id: 15, title: 'Life on Land', short: 'Land', color: SDG_COLORS[15], progress: 58, metricLabel: 'Forest canopy gain', metricValue: 'Restoring', description: 'Protecting and restoring dryland ecosystems. Managing biological reserves, planting native woodlands, and combating soil desertification.' },
  { id: 16, title: 'Peace, Justice & Strong Institutions', short: 'Justice', color: SDG_COLORS[16], progress: 65, metricLabel: 'Civic transparency oversight', metricValue: 'Strengthening', description: 'Strengthening legal rights, human protection, and inclusive local organizations with highly transparent civic oversight.' },
  { id: 17, title: 'Partnerships for the Goals', short: 'Partnerships', color: SDG_COLORS[17], progress: 72, metricLabel: 'Cross-sector alliances', metricValue: 'Mobilizing', description: 'Energizing alliances across sectors, sharing global metrics, and mobilizing collaborative community investments.' },
];

export const sdgById = (id: number): Sdg =>
  SDGS.find((s) => s.id === id) ?? SDGS[0];
