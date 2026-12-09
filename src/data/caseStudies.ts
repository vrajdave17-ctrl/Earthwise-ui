export interface CaseStudy {
  id: string;
  caseNumber: string;
  title: string;
  subtitle: string;
  protagonist: {
    name: string;
    alias: string;
    role: string;
    location: string;
    initials: string;
  };
  sdgs: number[];
  primarySdg: number;
  categoryLabel: string;
  locationName: string;
  bioregion: string;
  startDate: string;
  metrics: { label: string; value: string; subtext: string }[];
  summary: string;
  crisis: { title: string; description: string; bullets: string[] };
  intervention: {
    title: string;
    description: string;
    methods: string[];
    adversities: string[];
  };
  milestones: { date: string; title: string; description: string }[];
  recognition: { organization: string; leader: string; badge: string; note: string }[];
  learnings: { title: string; takeaway: string }[];
  actionCta: string;
  ecoCredits: number;
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'case-01-bittu-tabahi',
    caseNumber: 'CS-01',
    title: 'The Ajnar River Renaissance',
    subtitle:
      'How 21-year-old student Surendra Singh Choudhary (Bittu Tabahi) single-handedly rescued a dying river with his bare hands and earned global recognition from The Ocean Cleanup.',
    protagonist: {
      name: 'Surendra Singh Choudhary',
      alias: 'Bittu Tabahi',
      role: 'Grassroots Riverkeeper & B.Sc. Student',
      location: 'Biaora, Rajgarh District, Madhya Pradesh, India',
      initials: 'BT',
    },
    sdgs: [6, 14, 12, 11],
    primarySdg: 6,
    categoryLabel: 'Riverine & Freshwater Reclamation',
    locationName: 'Ajnar River Basin, near local temple ghats',
    bioregion: 'Central Highlands / Malwa River Tributary',
    startDate: 'January 26, 2026',
    metrics: [
      { label: 'Waste Extracted', value: '28+ Tons', subtext: 'Plastics, religious debris, and toxic silt dredged manually' },
      { label: 'Riverbed Reclaimed', value: '1.8+ km', subtext: 'Continuous urban riverfront cleared of choking sludge' },
      { label: 'Initial Capital', value: '₹0 Budget', subtext: 'Started with student pocket money for sacks & tools' },
      { label: 'Volunteers Mobilized', value: '1,500+', subtext: 'Across Biaora (MP) and Turahalli Forest (Bengaluru)' },
    ],
    summary:
      'On Republic Day 2026, 21-year-old college student Surendra Singh Choudhary stepped alone into the plastic-choked waters of the Ajnar River in Biaora, Madhya Pradesh. Known online as "Bittu Tabahi", he began pulling out heaps of rotting refuse, plastic sacks, and toxic muck using nothing but his bare hands and a shovel. Despite limb infections, snake encounters, and initial public skepticism, his relentless video documentation ignited a nationwide civic movement, winning praise from industrialist Anand Mahindra and an international collaboration offer from Boyan Slat, Founder & CEO of The Ocean Cleanup.',
    crisis: {
      title: 'A Sacred River Reduced to an Open Drain',
      description:
        'The Ajnar River, a lifeline for the people of Biaora in the Rajgarh district, had suffered decades of severe civic neglect, untreated sewage discharge, and indiscriminate plastic dumping.',
      bullets: [
        'Massive deposits of non-biodegradable plastics, synthetic textiles, discarded religious offerings, and domestic refuse had accumulated over decades.',
        'Stagnant sludge produced a pungent foul odor, breeding mosquitoes and causing recurring vector-borne disease outbreaks in adjoining neighborhoods.',
        'Local water tables suffered severe contamination, impacting groundwater wells used for household consumption and agricultural irrigation.',
        'Civic apathy: authorities and residents had resigned to treating the riverbed as a permanent dumping trench, assuming restoration was impossible without multi-crore machinery.',
      ],
    },
    intervention: {
      title: 'The Solo Republic Day Crusade & Method',
      description:
        'Without waiting for government tenders, external funding, or mechanical excavators, Bittu Tabahi launched his solo cleanup on January 26, 2026. Armed with basic gumboots, a plastic shovel, and woven sacks bought with his own allowance, he descended into chest-deep toxic water daily.',
      methods: [
        'Direct Manual Extraction: waded through deep sludge to hand-pull submerged plastic blankets, entanglement traps, and decomposing waste.',
        'On-Bank Segregation: separated inorganic plastics, glass, metals, and decaying religious textiles directly on the riverbanks to facilitate municipal disposal.',
        'Transparent Digital Journaling: filmed raw, unvarnished daily video dispatches showing the grueling labor, muddy water turning clear, and the physical toll on his body.',
        'Community Shaming to Community Pride: transformed public cynicism into shared civic duty by inviting spectators who stood on the bridge to pick up a single sack.',
      ],
      adversities: [
        'Health hazards: suffered painful bacterial skin dermatitis, limb rashes, cuts from rusted metal shards, and repeated exposure to waterborne pathogens.',
        'Wildlife threats: frequent encounters with water snakes and hazardous reptiles hiding inside dense submerged weed beds.',
        'Social mockery: faced early taunts from locals who called it a "useless publicity stunt" until real sparkling water began flowing through the restored bends.',
      ],
    },
    milestones: [
      { date: 'January 26, 2026', title: 'The Solo Awakening on Republic Day', description: 'Surendra Singh Choudhary pledges to clean the Ajnar River alone. Spends 8 hours clearing 400kg of garbage in 4°C winter morning waters.' },
      { date: 'February 14, 2026', title: 'The Viral Awakening & First 10 Tons', description: 'Daily transformation reels surpass 10 million views across social media. Local youth and elderly Biaora residents join the riverbank with their own tools.' },
      { date: 'February 28, 2026', title: 'Global Recognition: Boyan Slat & The Ocean Cleanup', description: 'Dutch environmental visionary Boyan Slat discovers Bittu\'s videos, hails his extraordinary grit, and extends a formal job offer and collaboration with The Ocean Cleanup.' },
      { date: 'March 04, 2026', title: 'State & Industrialist Endorsements', description: 'Industrialist Anand Mahindra and Madhya Pradesh Chief Minister Dr. Mohan Yadav publicly laud Bittu as the living embodiment of India\'s Swachhata & Youth power. Civic authorities announce new protective fencing and waste barriers along Ajnar.' },
    ],
    recognition: [
      { organization: 'The Ocean Cleanup (Netherlands)', leader: 'Boyan Slat (Founder & CEO)', badge: 'Global Offer', note: 'Offered an international collaboration and role to bring his on-the-ground river restoration grit into global ocean and river interceptor initiatives.' },
      { organization: 'Mahindra Group', leader: 'Anand Mahindra (Chairman)', badge: 'National Icon', note: 'Celebrated Bittu\'s fearless spirit, pointing out that true transformation happens when a citizen stops complaining and steps into the mud to do the work.' },
      { organization: 'Government of Madhya Pradesh', leader: 'Dr. Mohan Yadav (Chief Minister)', badge: 'State Honor', note: 'Commended his dedication as a role model for youth under Mission LiFE and Swachh Bharat Abhiyan, pledging administrative support for Ajnar preservation.' },
    ],
    learnings: [
      { title: 'The "First Mover" Principle Over Bureaucracy', takeaway: 'Top-down masterplans often languish in paperwork for years. A single determined citizen stepping into the water creates a visual moral imperative that institutions and communities cannot ignore.' },
      { title: 'Radical Transparency as Civic Mobilization', takeaway: 'Honest, unglamorous documentation of labor creates empathy. Showing the raw muck, the tiredness, and the gradual return of clear water convinced thousands to transition from passive spectators to active stewards.' },
      { title: 'Low-Tech Persistence Bridges to High-Tech Scaling', takeaway: 'Manual cleanup proved the problem was solvable; international tech organizations like The Ocean Cleanup can now layer robotic interceptors and systematic waste-to-energy infrastructure on top of community commitment.' },
      { title: 'Direct Alignment with Viksit Bharat 2047 & Mission LiFE', takeaway: 'Panch Pran Pillar #3 (Conservation of Environmental Heritage) is not merely a slogan — it is actualized when young citizens safeguard sacred waterways and eliminate single-use plastics.' },
    ],
    actionCta: 'Log a Local Water Cleanup Deed',
    ecoCredits: 50,
  },
  {
    id: 'case-02-afroz-shah',
    caseNumber: 'CS-02',
    title: 'The Versova Beach Revolution',
    subtitle:
      'How Mumbai lawyer Afroz Shah mobilized thousands of residents to remove 20+ million kilograms of plastic, bringing back Olive Ridley turtles after two decades.',
    protagonist: {
      name: 'Afroz Shah',
      alias: 'The Ocean Lawyer',
      role: 'Environmental Lawyer & Volunteer Cleanup Organizer',
      location: 'Versova, Mumbai, Maharashtra, India',
      initials: 'AS',
    },
    sdgs: [14, 12, 11, 17],
    primarySdg: 14,
    categoryLabel: 'Coastal & Marine Debris Recovery',
    locationName: 'Versova Beach, Konkan Coastline',
    bioregion: 'Konkan Coastline / Arabian Sea Marine Ecozone',
    startDate: 'October 2015',
    metrics: [
      { label: 'Plastic Removed', value: '20,000+ Tons', subtext: 'Marine debris extracted along 2.5 km of coastline' },
      { label: 'Volunteer Waves', value: '200,000+', subtext: 'Fisherfolk, schoolchildren, celebrities, and diplomats' },
      { label: 'Ecological Return', value: 'Olive Ridley', subtext: 'Sea turtle hatchlings returned to nest after 20 years' },
      { label: 'Global Honor', value: 'UNEP Award', subtext: 'Named United Nations Champion of the Earth' },
    ],
    summary:
      'In October 2015, Mumbai lawyer Afroz Shah looked at Versova Beach — buried under five feet of decomposing plastic — and decided to do something about it. Armed with gloves and an unshakeable belief in citizen power, he began cleaning alone, then week after week invited neighbors to join his "date with the ocean." Three years, 200,000+ volunteer weekends, and 20,000 tons of plastic later, the Arabian Sea returned: Olive Ridley turtle hatchlings broke out of clean Versova sand for the first time in over two decades, and the United Nations named him a Champion of the Earth.',
    crisis: {
      title: 'Five Feet of Plastic Over Sand',
      description:
        "Decades of ocean currents carrying Mumbai's untreated plastic outflow had buried Versova beach under five feet of decomposing synthetic garbage.",
      bullets: [
        'Local Koli fishing communities suffered devastating declines in daily coastal catch and boat damage.',
        'Marine turtle nesting sites were completely obliterated by dense plastic deposits.',
        'Traditional municipal cleaning mechanisms had ceased functioning on the beach due to the colossal scale of debris.',
      ],
    },
    intervention: {
      title: 'A Weekly "Date with the Ocean"',
      description:
        'Afroz Shah framed the cleanup not as a chore, but as an intimate act of love for Mother Nature, inviting citizens for a 2-hour "date with the ocean" every Saturday and Sunday morning.',
      methods: [
        'Slum Literacy & Door-to-Door Canvassing: educated 50,000+ residents living along creek banks on zero-dumping.',
        'Institutional Partnerships: engaged the Indian Navy, Coast Guard, municipal staff, and local universities.',
        'Volunteer Culture: built a weekly rhythm that survived monsoons, heat waves, and media cycles for three uninterrupted years.',
      ],
      adversities: [
        'Physical and olfactory exhaustion from handling decomposing industrial sludge.',
        'Threats and pushback from illegal encroachers and scrap mafias.',
        'Early indifference: months of cleanup before visible ecological returns justified the labor.',
      ],
    },
    milestones: [
      { date: 'October 2015', title: 'Two Pairs of Gloves', description: 'Afroz Shah and Harbansh Mathur begin cleaning the beach with two pairs of gloves and their bare hands.' },
      { date: '2016', title: 'The UN Chief Joins In', description: 'UN Chief Erik Solheim joins the beach cleanup, drawing global attention to the citizen-led movement.' },
      { date: '2018', title: 'The Turtles Return', description: 'Over 80 Olive Ridley sea turtle hatchlings break out of clean Versova sand into the Arabian Sea — the first recorded turtle nesting on the beach in over 20 years.' },
      { date: '2017', title: 'Champion of the Earth', description: 'United Nations Environment Programme confers its highest environmental honor on Afroz for inspiring the world\'s largest volunteer beach cleanup.' },
    ],
    recognition: [
      { organization: 'United Nations Environment Programme (UNEP)', leader: 'UNEP', badge: 'Champion of the Earth', note: "Conferred the world's highest environmental honor for inspiring the world's largest volunteer beach cleanup." },
    ],
    learnings: [
      { title: 'Consistency Beats One-Day PR Cleanups', takeaway: 'A single high-profile photo-op does nothing for a dying ecosystem. Showing up every weekend for three uninterrupted years builds permanent community culture.' },
      { title: 'Engaging Indigenous Coastal Stewards', takeaway: 'Partnering with traditional Koli fisherfolk restored their ancestral ownership and secured lasting vigilance over the coastline.' },
      { title: 'Coastal Preservation Starts Upstream', takeaway: '80% of ocean plastic enters from inland rivers and urban drains. Beach cleanup alone is not enough — the source must be fixed.' },
    ],
    actionCta: 'Track Your Single-Use Plastic Reductions',
    ecoCredits: 45,
  },
  {
    id: 'case-03-jadav-payeng',
    caseNumber: 'CS-03',
    title: 'The Molai Forest',
    subtitle:
      'Over 40 years, Jadav "Molai" Payeng transformed a barren sandbar on the Brahmaputra River into a 1,360-acre flourishing forest larger than Central Park.',
    protagonist: {
      name: 'Jadav Payeng',
      alias: 'The Forest Man of India',
      role: 'Indigenous Forest Architect & Padma Shri Awardee',
      location: 'Majuli, Assam, India',
      initials: 'JP',
    },
    sdgs: [15, 13, 1],
    primarySdg: 15,
    categoryLabel: 'Reforestation & Biodiversity Restoration',
    locationName: 'Molai Forest, Majuli Sandbar',
    bioregion: 'Eastern Himalayan Riverine Subtropical Ecosystem',
    startDate: '1979',
    metrics: [
      { label: 'Canopy Created', value: '1,360 Acres', subtext: 'Bigger than Central Park NYC; fully grown indigenous jungle' },
      { label: 'Wildlife Refuges', value: '115+ Elephants', subtext: 'Annual herd refuge, Royal Bengal tigers, and one-horned rhinos' },
      { label: 'Timespan', value: '44 Years', subtext: 'Planted daily saplings continuously since 1979' },
      { label: 'Highest Honor', value: 'Padma Shri', subtext: 'Conferred by the President of India' },
    ],
    summary:
      'In 1979, a terrified 16-year-old found hundreds of snakes dead on a scorched Brahmaputra sandbar after a flood. He wept, then made a vow: he would grow the forest they needed. Every day since, Jadav Payeng has planted trees. Forty-four years later, his Molai Forest spans 1,360 acres — larger than Central Park — sheltering Royal Bengal tigers, one-horned rhinoceroses, and the annual refuge of a 115-strong elephant herd. The Government of India conferred its Padma Shri, and the world calls him the Forest Man of India.',
    crisis: {
      title: 'Desolation on the Brahmaputra Sandbars',
      description:
        "Severe erosion and desertification along the world's largest river island Majuli threatened entire biospheres and indigenous Mising communities.",
      bullets: [
        'Extreme summer heat waves killed stranded riverine creatures on scorched sandbanks.',
        "Unchecked river erosion was washing away thousands of hectares of arable soil each monsoon.",
      ],
    },
    intervention: {
      title: 'One Sapling at a Time, Every Day',
      description:
        'Armed with seeds of bamboo, Arjun, Teak, and Gulmohar, Payeng devised earthen pot drip-irrigation systems to nurture seedlings on barren sand.',
      methods: [
        'Ecosystem succession: planted pioneer bamboo and introduced red ants to enrich dead soil before planting hardwoods.',
        'Zero artificial chemicals: used traditional organic composting and native root symbiosis.',
        'Defender against poachers: alerted forest rangers to protect returning tigers and one-horned rhinoceroses.',
      ],
      adversities: [
        'Extreme isolation, malaria, flood surges, and early skepticism from timber contractors.',
        'Decades of labor with no pay, no recognition, and no guarantee of success.',
      ],
    },
    milestones: [
      { date: '1979', title: 'A 16-Year-Old\'s Vow', description: 'Payeng plants his first 20 bamboo seedlings following the Brahmaputra floods. The birth of a 4-decade reforestation mission.' },
      { date: '2008', title: 'The Forest Discovers Its Maker', description: 'Assam Forest Department officials tracking a 115-elephant herd discover a massive unmapped 1,360-acre jungle nurtured entirely by one man.' },
      { date: '2015', title: 'Padma Shri', description: 'Government of India awards Jadav Payeng the Padma Shri, India\'s fourth highest civilian award, making him a global icon of indigenous climate action.' },
      { date: 'Today', title: 'A Living University', description: 'The Molai Forest inspires agro-forestry curriculums across global universities and rewilding movements worldwide.' },
    ],
    recognition: [
      { organization: 'Government of India', leader: 'President of India', badge: 'Padma Shri', note: 'Conferred for unmatched lifetime contribution to forestry and biodiversity. Inspired agro-forestry curriculums across global universities.' },
    ],
    learnings: [
      { title: 'Nature Regenerates If Given Patience', takeaway: 'Ecosystems do not require complex synthetic interventions; they require protective boundaries, pioneer species, and relentless patience.' },
      { title: 'One Person Can Alter a Macro-Bioregion', takeaway: 'Payeng single-handedly mitigated flood erosion and created a carbon sink sequestering thousands of tons of CO2 annually.' },
      { title: 'Culture Grows With Canopy', takeaway: 'The Mising community now co-stewards the forest, proving conservation endures when local livelihoods and ecology rise together.' },
    ],
    actionCta: 'Log a Sapling Plantation Deed',
    ecoCredits: 40,
  },
];
