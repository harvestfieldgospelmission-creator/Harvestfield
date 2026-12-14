export type PageId =
  | 'home'
  | 'mission'
  | 'academy'
  | 'ongoing-project'
  | 'leadership'
  | 'gallery'
  | 'journal'
  | 'testimonials'
  | 'partner'
  | 'contact'
  | 'join'
  | 'prayer'
  | 'admin';

export const SITE_ORIGIN = 'https://harvestfieldgospelmission.org';

export interface MandateItem {
  id: string;
  index: string;
  title: string;
  category: 'Evangelism' | 'Youth & Schools' | 'Training' | 'Global Missions';
  summary: string;
  description: string;
  highlights: string[];
  image: string;
  imageAlt: string;
}

export interface GalleryPhoto {
  id: string;
  src: string;
  title: string;
  region: 'Kenya' | 'Cameroon' | 'Tchad Republic' | "Côte d'Ivoire" | 'Nigeria & Schools' | 'Official Flyers';
  location: string;
  program: string;
  caption: string;
  aspect: 'wide' | 'portrait' | 'landscape';
}

export interface JournalPost {
  id: string;
  slug: string;
  category: 'Field Reports' | 'Youth & Schools' | 'Discipleship' | 'Devotional';
  title: string;
  subtitle: string;
  author: string;
  authorRole: string;
  date: string;
  readTime: string;
  region: string;
  featured?: boolean;
  coverImage: string;
  coverCaption: string;
  excerpt: string;
  body: string[];
  bodyBlocks?: Array<{
    _type: 'block' | 'image';
    _key?: string;
    style?: string;
    markDefs?: Array<{ _key: string; _type: string; href?: string }>;
    children?: Array<{ _type: string; text?: string; marks?: string[] }>;
    asset?: { url?: string };
    alt?: string;
    caption?: string;
  }>;
  marginNote: {
    heading: string;
    detail: string;
  };
}

export interface BankAccount {
  id: string;
  type: 'Domiciliary Account (USD / International)' | 'Naira Current Account';
  bank: string;
  accountName: string;
  accountNumber: string;
  note: string;
  internationalDetails?: {
    bankAddress: string;
    branch: string;
    sortCode: string;
    swiftBic: string;
    beneficiaryAddress: string;
  };
}

export const MISSION_INFO = {
  name: "Harvest Field Gospel Mission Int'l",
  shortName: 'Harvest Field',
  tagline: 'Kingdom-minded believers, taking the nations for Christ.',
  headOffice: 'No. 17 Rev. Dr. Okoroma St, Omoku, Rivers State',
  fellowshipVenue:
    'All Power Liberation Church Hall, behind Osere Dengo Petrol Station, Ikiri Road, Omoku, Rivers State',
  officeHours: 'Mon – Fri · 9:00 AM – 3:00 PM',
  nationsReached: ['Nigeria', 'Cameroon', 'Tchad', "Côte d'Ivoire"],
  phones: ['+234 813 288 6893'],
  emails: ['info@harvestfieldgospelmission.org'],
  facebook: [
    { label: 'Abrebor David', handle: 'Personal Ministry Page' },
    { label: "Harvest Field Gospel Missions Int'l", handle: 'Official Mission Page' },
  ],
  salvationCall: {
    headline: 'Have you met Jesus?',
    body: 'He is willing to accept you just as you are. Accept Jesus today; confess your sins to Him, and follow Him.',
    closing: 'Pray now — the harvest begins in a surrendered heart.',
  },
};

export const MISSION_ABOUT = {
  introduction:
    'Harvest Field Gospel Mission International, Omoku, is a Christian interdenominational ministry committed to fulfilling the Great Commission by reaching the lost with the gospel of salvation through the Lord Jesus Christ.',
  equipping:
    'We also equip believers with knowledge and practical skills for effective soul-winning. Our goal is to awaken believers to their role in standing for the Gospel in their workplaces, neighbourhoods, and communities, and to help them practically engage people with the Gospel so that more may come to Christ.',
  outreachMethods: [
    'Practical one-on-one evangelism',
    'School outreach programmes',
    'Conferences',
    'Rural and Urban Crusades',
    'Community evangelism',
    'Church evangelism awareness programmes',
    'Counselling',
    'Prayer and deliverance ministry',
  ],
  communityObjectives: [
    'Educational development and rehabilitation of young people in rural communities.',
    'Girl-child education advocacy.',
    'Poverty eradication in rural communities.',
    'Agricultural and vocational skills development for young people.',
  ],
  registration:
    'Headquartered in Omoku, Rivers State, Nigeria, Harvest Field Gospel Mission International is registered with the Corporate Affairs Commission of Nigeria.',
};

export const FOUNDER_PROFILE = {
  name: 'Evang. David Abrebor',
  role: "Founder, Harvest Field Gospel Mission Int'l",
  portrait: '/assets/field/founder-portrait.jpg',
  ministryPhoto: '/assets/field/founder-speaking.jpg',
  summary:
    'Evang. David Abrebor is the President and Founder of Harvest Field Gospel Mission International, headquartered in Omoku, Rivers State, Nigeria. The ministry is committed to fulfilling the Great Commission, equipping believers for effective soul-winning and serving communities.',
  biography: [
    'Evang. David Abrebor is the founder of Harvest Field Gospel Mission International, an interdenominational Christian ministry based in Omoku, Rivers State, Nigeria.',
    'The ministry focuses on proclaiming the Gospel of salvation through the Lord Jesus Christ and equipping believers with biblical knowledge and practical understanding for effective soul-winning. It encourages Christians to take an active role in sharing the Gospel in their workplaces, neighbourhoods and communities.',
    'Its outreach activities include one-on-one evangelism, school outreach programmes, conferences, community evangelism, church evangelism awareness programmes, counselling, and prayer and deliverance ministration. Community development objectives include educational support, girl-child education advocacy, poverty reduction, and agricultural and vocational skills development for young people in rural communities.',
  ],
  pillars: [
    {
      title: 'Gospel Outreach',
      detail: 'Practical one-on-one evangelism, school outreach programmes, conferences and community evangelism.',
    },
    {
      title: 'Believer Equipping',
      detail: 'Awakening and equipping Christians to share the Gospel in everyday settings.',
    },
    {
      title: 'Community Development',
      detail: 'Educational development, girl-child education advocacy, poverty reduction, and youth skills development.',
    },
  ],
};

export const MANDATES: MandateItem[] = [
  {
    id: 'evangelism-outreach',
    index: '01',
    title: 'Rural & Urban Evangelism Outreach',
    category: 'Evangelism',
    summary: 'Taking the gospel door-to-door and settlement-to-settlement across towns and remote villages.',
    description:
      'From the streets of Omoku to remote rural settlements, our evangelism teams bring the clear message of salvation, personal prayer, and practical compassion directly to communities longing for hope.',
    highlights: [
      'Open-air village evangelism and one-on-one witnessing',
      'Rural and urban gospel penetration initiatives',
      'Follow-up visits connecting new believers to local fellowships',
    ],
    image: '/assets/field/student-conference-preaching.jpg',
    imageAlt: 'Preacher addressing students gathered for a Harvest Field conference',
  },
  {
    id: 'school-youth-outreaches',
    index: '02',
    title: 'Intensive School & Youth Outreaches',
    category: 'Youth & Schools',
    summary: 'Reaching students and young people during formative academic seasons with truth and mentorship.',
    description:
      'We partner with schools and student fellowships to hold intensive assemblies, classroom ministry, and youth conferences that anchor young lives in godly purpose and moral clarity.',
    highlights: [
      'Intensive secondary and tertiary school outreaches',
      'Youths and Students Conferences across Rivers State',
      'Personal prayer and mentorship for students',
    ],
    image: '/assets/replacement-photos/WhatsApp Image 2026-11-16 at 5.46.53 PM.jpeg',
    imageAlt: 'Students attending the Students Conference.',
  },
  {
    id: 'christian-counseling',
    index: '03',
    title: 'Christian Counseling & Discipleship',
    category: 'Training',
    summary: 'Walking alongside believers through biblical guidance, spiritual growth, and life challenges.',
    description:
      'True mission work does not stop at conversion. Through counselling, prayer and discipleship activities, the ministry seeks to support believers and individuals facing life challenges.',
    highlights: [
      'Christian counselling and prayer support',
      'Foundational discipleship and Scripture study tracks',
      'Pastoral care for missionaries and field families',
    ],
    image: '/assets/field/school-outreach-counseling.jpeg',
    imageAlt: 'A student receives personal guidance during a Harvest Field school outreach',
  },
  {
    id: 'mission-mobilisation',
    index: '04',
    title: 'Mission Mobilisation & Labourers Retreat',
    category: 'Global Missions',
    summary: 'Awakening churches and believers to fulfill their mandate through going, praying, and giving.',
    description:
      'We gather intercessors, pastors, and kingdom-minded believers for Labourers Retreats and mobilisation summits—equipping labourers for rural and foreign harvest fields.',
    highlights: [
      'Conferences and believer mobilisation gatherings',
      'Intercessory prayer networks for unreached nations',
      'Church partnership mobilization for foreign fields',
    ],
    image: '/assets/replacement-photos/WhatsApp Image 2026-11-16 at 5.30.41 PM.jpeg',
    imageAlt: 'Believers worship and pray together with raised hands during a ministry gathering',
  },
  {
    id: 'community-crusades',
    index: '05',
    title: 'Community Crusades & Revival Meetings',
    category: 'Evangelism',
    summary: 'City-wide and village-square gatherings proclaiming Christ with teaching, worship, and healing.',
    description:
      'In partnership with local assemblies, we organize evangelistic crusades, Missions/Evangelistic Conferences, and revival meetings that stir spiritual renewal across entire districts.',
    highlights: [
      'Community Crusade Outreaches and open-air revivals',
      'Missions and Evangelistic Conferences',
      'Corporate worship, impartation, and healing ministry',
    ],
    image: '/assets/replacement-photos/WhatsApp Image 2026-11-16 at 6.06.32 PM.jpeg',
    imageAlt: 'Church members gather in prayer around the front of the church during a ministry service',
  },
  {
    id: 'harvest-field-academy',
    index: '06',
    title: 'Harvest Field Academy (HFA) — School Project',
    category: 'Youth & Schools',
    summary:
      'A school the mission is working to establish in Omoku, focused on accessible education, Christian character and hope for less privileged children.',
    description:
      'Harvest Field Gospel Mission is working to establish Harvest Field Academy in Omoku: a school planned to provide free or subsidised quality education, Christian formation and care for children from vulnerable families.',
    highlights: [
      'Nursery, primary and basic education with little or no fees based on family need',
      'Bible learning, Christian character and daily faith practices',
      'Learning materials, mentoring and whole-child care for vulnerable children',
    ],
    image: '/assets/field/school-outreach-assembly.jpeg',
    imageAlt: 'Students attending the Students Coming for Students Conference.',
  },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'g46',
    src: '/assets/field/school-prayer-classroom.jpeg',
    title: 'Students Pray During a Classroom Outreach',
    region: 'Nigeria & Schools',
    location: 'School Outreach',
    program: 'School & Student Outreach',
    caption: 'Students stand in prayer during a classroom visit led by a mission worker.',
    aspect: 'landscape',
  },
  {
    id: 'g47',
    src: '/assets/field/school-bible-outreach.jpeg',
    title: 'Students Receive Bibles',
    region: 'Nigeria & Schools',
    location: 'School Outreach',
    program: 'Bible Distribution',
    caption: 'Students hold Bibles presented during a school outreach.',
    aspect: 'landscape',
  },
  {
    id: 'g48',
    src: '/assets/field/revival-prayer-ministry.jpeg',
    title: 'Prayer Ministry at a Revival Gathering',
    region: 'Nigeria & Schools',
    location: 'Church Gathering',
    program: 'Revival Meetings',
    caption: 'A minister prays with a woman during a church gathering.',
    aspect: 'portrait',
  },
  {
    id: 'g49',
    src: '/assets/field/night-community-crusade.jpeg',
    title: 'Evening Community Crusade',
    region: 'Nigeria & Schools',
    location: 'Community Outreach',
    program: 'Community Crusade Outreaches',
    caption: 'A mission worker leads an evening gathering in a community.',
    aspect: 'landscape',
  },
  {
    id: 'g50',
    src: '/assets/field/indoor-worship-prayer.jpeg',
    title: 'Congregation Prays Together',
    region: 'Nigeria & Schools',
    location: 'Church Gathering',
    program: 'Worship & Prayer',
    caption: 'A congregation joins in prayer during an indoor worship gathering.',
    aspect: 'landscape',
  },
  {
    id: 'g51',
    src: '/assets/field/mission-preaching-service.jpeg',
    title: 'Preaching at a Mission Service',
    region: 'Nigeria & Schools',
    location: 'Church Gathering',
    program: 'Preaching & Teaching',
    caption: 'A mission speaker shares a message during a church service.',
    aspect: 'landscape',
  },
  {
    id: 'g52',
    src: '/assets/field/students-praying-classroom.jpeg',
    title: 'Students Lift Their Hands in Prayer',
    region: 'Nigeria & Schools',
    location: 'School Outreach',
    program: 'School & Student Outreach',
    caption: 'Students pray together during a school gathering.',
    aspect: 'portrait',
  },
  {
    id: 'g53',
    src: '/assets/field/students-conference-prayer.jpeg',
    title: 'Students Pray at a Conference',
    region: 'Nigeria & Schools',
    location: 'Students Conference',
    program: 'Student Conference',
    caption: 'Students bow their heads in prayer during a conference gathering.',
    aspect: 'landscape',
  },
  {
    id: 'g54',
    src: '/assets/field/river-baptism-outreach.jpeg',
    title: 'River Baptism',
    region: 'Nigeria & Schools',
    location: 'Community Outreach',
    program: 'Baptism & Discipleship',
    caption: 'A mission worker baptizes a new believer in a river.',
    aspect: 'portrait',
  },
  {
    id: 'g45',
    src: '/assets/replacement-photos/WhatsApp Image 2026-11-16 at 5.45.56 PM.jpeg',
    title: 'School Outreach Students beside the Mission Van',
    region: 'Nigeria & Schools',
    location: 'School Outreach',
    program: 'School & Student Outreach',
    caption: 'Students in uniform gather beside the mission van during a school outreach.',
    aspect: 'landscape',
  },
  {
    id: 'g38',
    src: '/assets/field/community-visit-elder.jpeg',
    title: 'Encouragement During a Community Visit',
    region: 'Nigeria & Schools',
    location: 'Community Outreach, Nigeria',
    program: 'Community Support',
    caption: 'A ministry volunteer visits and encourages an elderly community member.',
    aspect: 'portrait',
  },
  {
    id: 'g39',
    src: '/assets/field/ministry-team-visit.jpeg',
    title: 'Ministry Team Field Visit',
    region: 'Nigeria & Schools',
    location: 'Nigeria',
    program: 'Mission Outreach',
    caption: 'Ministry team members meet during a field visit.',
    aspect: 'landscape',
  },
  {
    id: 'g40',
    src: '/assets/field/student-under-tree.jpeg',
    title: 'Student Beneath a Tree',
    region: 'Nigeria & Schools',
    location: 'School & Student Outreach',
    program: 'School & Student Outreach',
    caption: 'A young student sits beneath a tree during a mission visit.',
    aspect: 'portrait',
  },
  {
    id: 'g41',
    src: '/assets/field/student-bible-outreach.jpeg',
    title: 'Student Receives a Bible',
    region: 'Nigeria & Schools',
    location: 'School Outreach',
    program: 'School & Student Outreach',
    caption: 'A student receives a Bible during a school outreach visit.',
    aspect: 'landscape',
  },
  {
    id: 'g42',
    src: '/assets/field/student-shoe-support.jpeg',
    title: 'Shoes for Students',
    region: 'Nigeria & Schools',
    location: 'School Outreach',
    program: 'Student Support',
    caption: 'Students receive shoes during a school support visit.',
    aspect: 'landscape',
  },
  {
    id: 'g43',
    src: '/assets/field/students-praying-white-uniforms.jpeg',
    title: 'Students Gather in Prayer',
    region: 'Nigeria & Schools',
    location: 'School Prayer Gathering',
    program: 'School & Student Outreach',
    caption: 'Students gather in prayer during a school outreach.',
    aspect: 'landscape',
  },
  {
    id: 'g44',
    src: '/assets/field/students-praying-pink-uniforms.jpeg',
    title: 'Students Pray Together',
    region: 'Nigeria & Schools',
    location: 'School Prayer Gathering',
    program: 'School & Student Outreach',
    caption: 'Students pray together during a school gathering.',
    aspect: 'landscape',
  },
  {
    id: 'g35',
    src: '/assets/replacement-photos/WhatsApp Image 2026-11-16 at 5.30.41 PM.jpeg',
    title: 'Believers Gather in Worship and Prayer',
    region: 'Nigeria & Schools',
    location: 'Church Gathering',
    program: 'Mission Mobilisation',
    caption: 'Believers worship and pray together during a ministry gathering.',
    aspect: 'wide',
  },
  {
    id: 'g36',
    src: '/assets/replacement-photos/WhatsApp Image 2026-11-16 at 6.06.32 PM.jpeg',
    title: 'Church Members Gather for Prayer',
    region: 'Nigeria & Schools',
    location: 'Church Prayer Gathering',
    program: 'Revival Meetings',
    caption: 'Church members gather in prayer at the front of the church during a ministry service.',
    aspect: 'wide',
  },
  {
    id: 'g37',
    src: '/assets/replacement-photos/WhatsApp Image 2026-11-16 at 6.06.31 PM.jpeg',
    title: '2025 General Students Conference',
    region: 'Nigeria & Schools',
    location: '2025 General Students Conference',
    program: 'School & Student Outreach',
    caption: 'Students and ministry leaders gather at the 2025 General Students Conference.',
    aspect: 'wide',
  },
  {
    id: 'g31',
    src: '/assets/replacement-photos/WhatsApp Image 2026-11-16 at 5.46.53 PM.jpeg',
    title: 'Students Coming for Students Conference',
    region: 'Nigeria & Schools',
    location: 'Harvest Field Student Conference',
    program: 'Student Conference',
    caption: 'Students come together for the Students Conference.',
    aspect: 'wide',
  },
  {
    id: 'g32',
    src: '/assets/replacement-photos/WhatsApp Image 2026-11-16 at 5.01.52 PM.jpeg',
    title: 'Community Support and Relief Presentation',
    region: 'Nigeria & Schools',
    location: 'Harvest Field Community Outreach',
    program: 'Community Support',
    caption: 'Mission representatives present food items and bottled water prepared for community support.',
    aspect: 'wide',
  },
  {
    id: 'g33',
    src: '/assets/replacement-photos/WhatsApp Image 2026-11-16 at 5.46.14 PM.jpeg',
    title: 'Students Coming for Students Conference',
    region: 'Nigeria & Schools',
    location: 'Harvest Field Student Conference',
    program: 'Student Conference',
    caption: 'Students come together for the Students Conference.',
    aspect: 'wide',
  },
  {
    id: 'g20',
    src: '/assets/field/school-outreach-bus.jpeg',
    title: 'Students Arrive for the Conference',
    region: 'Nigeria & Schools',
    location: 'Harvest Field Student Conference',
    program: 'School & Student Outreach',
    caption: 'The mission bus arrives with students for a Harvest Field school conference.',
    aspect: 'wide',
  },
  {
    id: 'g21',
    src: '/assets/field/school-outreach-assembly.jpeg',
    title: 'Students Gather for the Conference',
    region: 'Nigeria & Schools',
    location: 'Harvest Field Student Conference',
    program: 'School & Student Outreach',
    caption: 'Students from several schools gather for teaching and fellowship at the conference.',
    aspect: 'portrait',
  },
  {
    id: 'g22',
    src: '/assets/field/school-outreach-students.jpeg',
    title: 'Teaching at the Student Conference',
    region: 'Nigeria & Schools',
    location: 'Harvest Field Student Conference',
    program: 'School & Student Outreach',
    caption: 'A speaker shares with students during a Harvest Field school outreach.',
    aspect: 'wide',
  },
  {
    id: 'g23',
    src: '/assets/field/mission-outreach-team.jpeg',
    title: 'Harvest Field Outreach Team',
    region: 'Nigeria & Schools',
    location: 'Harvest Field Gospel Mission',
    program: 'Mission Team Fellowship',
    caption: 'Members of the Harvest Field team gather after serving together in the field.',
    aspect: 'landscape',
  },
  {
    id: 'g24',
    src: '/assets/field/school-outreach-counseling.jpeg',
    title: 'One-on-One Student Encouragement',
    region: 'Nigeria & Schools',
    location: 'School Outreach',
    program: 'Student Counseling & Discipleship',
    caption: 'A student receives personal guidance during a Harvest Field school outreach.',
    aspect: 'portrait',
  },
  {
    id: 'g17',
    src: '/assets/field/student-conference.jpg',
    title: 'Harvest Field Student Conference',
    region: 'Nigeria & Schools',
    location: 'Harvest Field Student Conference',
    program: 'Student & Youth Outreach',
    caption: 'Students raise their hands in prayer during a Harvest Field student conference.',
    aspect: 'wide',
  },
  {
    id: 'g18',
    src: '/assets/field/founder-speaking.jpg',
    title: 'Evang. David Abrebor Preaching',
    region: 'Nigeria & Schools',
    location: 'Harvest Field Gospel Mission',
    program: 'Preaching & Teaching',
    caption: 'Evang. David Abrebor preaching at a ministry gathering.',
    aspect: 'landscape',
  },
  {
    id: 'g19',
    src: '/assets/field/student-conference-preaching.jpg',
    title: 'Harvest Field Student Conference',
    region: 'Nigeria & Schools',
    location: 'Harvest Field Student Conference',
    program: 'Student & Youth Outreach',
    caption: 'Preaching to students gathered for a Harvest Field conference.',
    aspect: 'landscape',
  },
  {
    id: 'g1',
    src: '/assets/field/founder-linde-massa.jpg',
    title: 'Harvest Field Ministry Team Gathering',
    region: 'Nigeria & Schools',
    location: 'Nigeria',
    program: 'Mission Mobilisation',
    caption: 'Harvest Field ministry members gather in Nigeria for a team meeting.',
    aspect: 'landscape',
  },
  {
    id: 'g2',
    src: '/assets/field/cote-divoire-conference.jpg',
    title: 'Harvest Field Mission Team at the Airport',
    region: "Côte d'Ivoire",
    location: 'International Mission Travel',
    program: 'Foreign Mission',
    caption: 'Harvest Field mission team members gather beside an aircraft before cross-border outreach.',
    aspect: 'landscape',
  },
  {
    id: 'g3',
    src: '/assets/field/tchad-republic-mission.jpg',
    title: 'Harvest Field Mission Team Travels',
    region: 'Tchad Republic',
    location: 'International Mission Travel',
    program: 'Foreign Mission',
    caption: 'Team members prepare for cross-border ministry travel.',
    aspect: 'portrait',
  },
  {
    id: 'g4',
    src: '/assets/field/school-prayer-outreach.jpg',
    title: 'School Assembly Prayer Outreach',
    region: 'Nigeria & Schools',
    location: 'School Outreach',
    program: 'Intensive School Outreaches',
    caption: 'Students gather to pray with a ministry leader during a school assembly.',
    aspect: 'landscape',
  },
  {
    id: 'g6',
    src: '/assets/field/student-fellowship.jpg',
    title: 'Students & Youth Ministry',
    region: 'Nigeria & Schools',
    location: 'Rivers State, Nigeria',
    program: 'Youths / Students Conferences',
    caption: 'Young students gathered in joyful fellowship during a Harvest Field youth outreach.',
    aspect: 'landscape',
  },
  {
    id: 'g8',
    src: '/assets/field/community-gathering-couple.jpeg',
    title: '50th Wedding Anniversary Celebration',
    region: 'Nigeria & Schools',
    location: 'Community Gathering',
    program: 'Community Fellowship',
    caption: 'A couple celebrates 50 years of marriage at a community gathering.',
    aspect: 'portrait',
  },
  {
    id: 'g11',
    src: '/assets/field/linde-massa-village.jpg',
    title: 'Outreach Supplies for Community Distribution',
    region: 'Nigeria & Schools',
    location: 'Harvest Field Outreach',
    program: 'Community Support',
    caption: 'Supplies are prepared for distribution during a Harvest Field community outreach.',
    aspect: 'landscape',
  },
  {
    id: 'g12',
    src: '/assets/field/foreign-mission-crusade.jpg',
    title: 'Cross-Border Community Crusade',
    region: 'Cameroon',
    location: 'Northern Cameroon',
    program: 'Community Crusade Outreaches',
    caption: 'Evening and daytime crusade mobilization uniting believers across regional borders.',
    aspect: 'landscape',
  },
  {
    id: 'g25',
    src: '/assets/field/kenya-community-gathering.jpeg',
    title: 'Community Gathering in Kenya',
    region: 'Kenya',
    location: 'Kenya',
    program: 'Community Fellowship',
    caption: 'Community members gather outdoors for a fellowship in Kenya.',
    aspect: 'landscape',
  },
  {
    id: 'g27',
    src: '/assets/field/kenya-mission-team.jpeg',
    title: 'Harvest Field Team in Kenya',
    region: 'Kenya',
    location: 'Kenya',
    program: 'Mission Visit',
    caption: 'Mission team members gather in Kenya during an outdoor visit.',
    aspect: 'portrait',
  },
  {
    id: 'g26',
    src: '/assets/field/cameroon-indoor-fellowship.jpeg',
    title: 'Indoor Fellowship in Cameroon',
    region: 'Cameroon',
    location: 'Cameroon',
    program: 'Mission Fellowship',
    caption: 'Ministry participants gather indoors during a fellowship in Cameroon.',
    aspect: 'landscape',
  },
  {
    id: 'g28',
    src: '/assets/field/cameroon-rural-community.jpeg',
    title: 'Rural Community Gathering in Cameroon',
    region: 'Cameroon',
    location: 'Cameroon',
    program: 'Rural Community Fellowship',
    caption: 'Community members gather beneath a tree during a mission visit in Cameroon.',
    aspect: 'landscape',
  },
  {
    id: 'g29',
    src: '/assets/field/cameroon-village-gathering.jpeg',
    title: 'Village Fellowship in Cameroon',
    region: 'Cameroon',
    location: 'Cameroon',
    program: 'Rural Community Fellowship',
    caption: 'Village residents and mission participants gather outdoors in Cameroon.',
    aspect: 'landscape',
  },
  {
    id: 'g13',
    src: '/assets/field/rural-teaching.jpg',
    title: 'Teaching During a School Outreach',
    region: 'Nigeria & Schools',
    location: 'School Outreach',
    program: 'School & Student Outreach',
    caption: 'A ministry leader teaches and prays with students during a school assembly.',
    aspect: 'landscape',
  },
  {
    id: 'g30',
    src: '/assets/field/worship-gathering.jpg',
    title: 'Ministry Gathering and Community Support',
    region: 'Nigeria & Schools',
    location: 'Harvest Field Outreach',
    program: 'Community Support',
    caption: 'Ministry leaders stand with supplies prepared for community distribution.',
    aspect: 'landscape',
  },
  {
    id: 'g14',
    src: '/assets/aistudio/IMG-20261115-WA0003_39450dde.jpg',
    title: 'Official Mission Flyer — Core Mandate & Contact',
    region: 'Official Flyers',
    location: 'Omoku Head Office',
    program: 'Mission Publication',
    caption: 'A Harvest Field Gospel Mission International publication outlining the ministry’s outreach focus and contact information.',
    aspect: 'portrait',
  },
  {
    id: 'g15',
    src: '/assets/aistudio/IMG-20261115-WA0005_9836fb01.jpg',
    title: 'Official Foreign Missions & Partnership Flyer',
    region: 'Official Flyers',
    location: 'Cameroon · Tchad · Côte d’Ivoire',
    program: 'Mission Mobilisation',
    caption: 'Mission mobilisation broadsheet showcasing field expeditions across Linde-Massa, Maroua, Tchad Republic, and Côte d’Ivoire.',
    aspect: 'portrait',
  },
  {
    id: 'g16',
    src: '/assets/aistudio/IMG-20261115-WA0004_fbda2947.jpg',
    title: 'Founder Ministry Information Card',
    region: 'Official Flyers',
    location: 'Omoku Head Office',
    program: 'Executive Office',
    caption: 'Ministry information card featuring founder Evang. David Abrebor and details about the ministry’s work.',
    aspect: 'portrait',
  },
];

export const JOURNAL_POSTS: JournalPost[] = [
  {
    id: 'kingdom-advancement-12',
    slug: 'kingdom-advancement-12-labouring-for-what',
    category: 'Devotional',
    title: 'Labouring for What? | Kingdom Advancement 12',
    subtitle: 'A devotional reflection on John 6:27 and labour that endures unto eternal life.',
    author: 'Abrebor David',
    authorRole: 'Kingdom Advancement',
    date: 'December 2026',
    readTime: '2 min read',
    region: 'Kingdom Advancement',
    featured: true,
    coverImage: '/assets/field/student-conference-preaching.jpg',
    coverCaption: 'A Harvest Field speaker shares a message with students at a conference.',
    excerpt:
      'What are you labouring for? Reflect on John 6:27 and the call to labour for souls through work that endures unto eternal life.',
    body: [
      'TEXT: John 6:27 — “Labour not for the meat which perisheth, but for that meat which endureth unto everlasting life, which the Son of man shall give unto you: for him hath God the Father sealed.”',
      'THE MESSAGE',
      'From our scriptural reading, people labour for different things.',
      'What are you labouring for?',
      'What is the end product of your labour?',
      'The truth is, there are labours that will not endure unto everlasting life. Many labours are for the now and the immediate; they have no eternal reward or value. The Bible says: “Labour not for the meat that perisheth.”',
      'Beloved, any kingdom labour that does not result in SOUL-WINNING is a labour that perishes.',
      'Let us examine ourselves and our labours at this point.',
      'Does our labour lead to SOUL-WINNING?',
      'Am I making gains for the Kingdom or incurring losses?',
      'Will my Maker say to me, “Well done,” or “I never knew you; depart from me”?',
      'Let us examine ourselves as we labour in this journey of life.',
      'In conclusion, SOUL-WINNING is a labour that endures unto life eternal.',
      '>>> LABOUR FOR SOULS <<<',
      'PRAYERS',
      '1. O LORD, help me to live a fruitful life.',
      '2. O LORD, may my labour endure to life eternal, in Jesus’ name.',
    ],
    marginNote: {
      heading: 'Scripture',
      detail: 'John 6:27 calls us to labour not for what perishes, but for what endures unto everlasting life.',
    },
  },
  {
    id: 'post-1',
    slug: 'linde-massa-maroua-northern-cameroon-dispatch',
    category: 'Field Reports',
    title: 'Footsteps in Linde-Massa and Maroua: Advancing the Gospel in Northern Cameroon',
    subtitle: 'A look at the ministry’s stated mission fields in Northern Cameroon',
    author: 'Evang. David Abrebor',
    authorRole: 'Founder',
    date: 'October 2026',
    readTime: '5 min read',
    region: 'Northern Cameroon',
    featured: true,
    coverImage: '/assets/field/cameroon-village-gathering.jpeg',
    coverCaption: 'Fig. 1 — A community gathering in the Northern Cameroon mission field.',
    excerpt:
      'An introduction to the ministry’s outreach presence and field photographs from Linde-Massa and Maroua in Northern Cameroon.',
    body: [
      'Harvest Field Gospel Mission International is based in Omoku, Rivers State, Nigeria. The ministry’s field materials also identify Linde-Massa and Maroua in Northern Cameroon among its mission locations.',
      'The ministry describes its work as sharing the Gospel, encouraging believers and serving communities. Photographs in the field gallery provide a visual record of some of the ministry activities and gatherings.',
      'The ministry’s stated approach includes evangelism and equipping believers for practical soul-winning. Specific programme schedules and local outcomes are not stated here.',
      'Those interested in learning more about the ministry’s work or ways to get involved can contact the mission directly.',
    ],
    marginNote: {
      heading: 'Field Coordinates',
      detail: 'Linde-Massa and Maroua, Northern Cameroon, are among the locations identified in the ministry’s field materials.',
    },
  },
  {
    id: 'post-2',
    slug: 'intensive-school-outreaches-shaping-next-generation',
    category: 'Youth & Schools',
    title: '2025 General Students Conference',
    subtitle: 'Why secondary schools and student conferences remain a cornerstone of Harvest Field’s mandate',
    author: 'Harvest Field Editorial Desk',
    authorRole: 'Youth & Campus Mobilisation',
    date: 'September 2026',
    readTime: '4 min read',
    region: 'Omoku & Rivers State',
    coverImage: '/assets/field/school-prayer-outreach.jpg',
    coverCaption: 'Fig. 2 — Students join a ministry leader in prayer during a school assembly.',
    excerpt:
      'Students today navigate intense academic, social, and spiritual pressures. Our Youth and Student Outreach teams bring biblical counsel and living faith directly onto school grounds.',
    body: [
      'Harvest Field Gospel Mission International includes school and youth outreach among its ministry activities. The ministry is based in Omoku, Rivers State, Nigeria.',
      'The ministry’s stated approach includes school outreach programmes and practical engagement with people through the Gospel. Its work also includes counselling and prayer ministry.',
      'The ministry also identifies conferences and believer equipping as part of its work. For current programme details, please contact the mission.',
    ],
    marginNote: {
      heading: 'Program Track',
      detail: 'The ministry’s stated activities include school outreach programmes, youth conferences and counselling.',
    },
  },
  {
    id: 'post-3',
    slug: 'cote-divoire-tchad-republic-francophone-harvest',
    category: 'Devotional',
    title: 'Kingdom Advancement: Back to the Streets',
    subtitle: 'Returning to the streets with the Gospel and the call to win souls.',
    author: 'Abrebor David',
    authorRole: 'Kingdom Advancement',
    date: 'December 2026',
    readTime: '5 min read',
    region: 'Kingdom Advancement Series',
    featured: true,
    coverImage: '/assets/blog/back-to-the-streets-cover.svg',
    coverCaption: 'Back to the Streets — returning to public and personal evangelism. Acts 20:20.',
    excerpt: 'Our value as Kingdom ambassadors is reflected in our concern for souls. This message is a call to return to street evangelism, one-to-one outreach, morning cry, and the joy of leading people to Christ.',
    body: [
      '🔥🔥🔥 KINGDOM ADVANCEMENT 🔥🔥🔥',
      'TOPIC: BACK TO THE STREETS',
      'TEXT: ACTS 20:20',
      '“And how I kept back nothing that was profitable unto you, but have shewed you, and have taught you publickly, and from house to house.”',
      'THE MESSAGE',
      'Our value and relevance as Kingdom ambassadors rest on our value for souls. Christ was not crucified inside the church, but out there where sinners dwell. This is one reason we must return to the streets again with the message of the Gospel.',
      'When was the last time you embarked on street one-to-one evangelism? When last did you lead a soul to Christ along the road? When was the last time your voice was heard on the streets in the early hours of the day, preaching Christ through MORNING CRY?',
      'How did we suddenly retire when there are still so few labourers? Are we going to sit back and remain in retirement when the Master is in need of street labourers?',
      'When last did you feel and experience the joy of soul-winning as you led someone to Christ along the road or in the marketplace?',
      'The danger of neglecting the streets is one reason we must take street evangelism seriously. When we neglect the outreach entrusted to us, we leave our communities without the witness and hope of the Gospel. We must not surrender the streets; we must take the message of Christ to the people who live, work, and gather there.',
      'In conclusion, let us wake up from our slumber and return to our original assignment of reaching souls.',
      'BACK TO STREET EVANGELISM!',
      'REFLECTION',
      'Think about the streets, neighbourhoods, markets, schools, and homes around you. Who can you reach with the Gospel this week? Ask God to renew your compassion for people and give you courage to speak about Christ.',
      'PRAYERS',
      '1. Father, revive me unto street evangelism again, in Jesus’ name.',
      '2. O LORD, empty the church into the streets again for the end-time harvest, in Jesus’ name.',
      'ABREBOR DAVID'
    ],
    marginNote: {
      heading: 'Scripture Focus',
      detail: 'Acts 20:20. Paul proclaimed the message publicly and from house to house. Let us carry the Gospel beyond church walls and reach people where they are.'
    },
  },
  {
    id: 'post-4',
    slug: 'equipping-kingdom-labourers-harvest-field-academy',
    category: 'Discipleship',
    title: 'Going, Praying, or Supporting: Equipping Labourers at Harvest Field Academy',
    subtitle: 'An introduction to the ministry’s believer-equipping work',
    author: 'Harvest Field Gospel Mission International',
    authorRole: 'Ministry',
    date: 'July 2026',
    readTime: '4 min read',
    region: 'Omoku Headquarters',
    coverImage: '/assets/field/discipleship-training.jpg',
    coverCaption: 'Fig. 4 — Harvest Field ministry members gather for training and mission planning in Nigeria.',
    excerpt:
      'Learn about Harvest Field Academy and the ministry’s commitment to equipping believers for effective soul-winning.',
    body: [
      'The harvest is plentiful, yet Jesus specifically instructed His disciples to pray for labourers—workers who understand both the message of the cross and the discipline required to carry it faithfully.',
      'Harvest Field Academy is part of the ministry’s commitment to equipping believers with knowledge for effective soul-winning. The ministry also conducts conferences and discipleship activities.',
      'The ministry welcomes enquiries from people interested in learning more about its training activities and mission work.',
    ],
    marginNote: {
      heading: 'Fellowship Venue',
      detail: 'For current information about Harvest Field Academy activities and meeting arrangements, please contact the mission.',
    },
  },
  {
    id: 'post-5',
    slug: 'have-you-met-jesus-invitation-to-new-life',
    category: 'Devotional',
    title: 'Have You Met Jesus? An Open Invitation to Peace and New Beginning',
    subtitle: 'A pastoral word from our mission desk to every visitor seeking forgiveness, purpose, and grace',
    author: 'Evang. David Abrebor',
    authorRole: 'President & Founder',
    date: 'June 2026',
    readTime: '3 min read',
    region: 'Global Devotional',
    coverImage: '/assets/field/jesus-invitation.jpg',
    coverCaption: 'Fig. 5 — A couple celebrates 50 years of marriage at a community gathering.',
    excerpt:
      'Before programs, conferences, or travels, our mission begins with one personal question: Have you met Jesus? He is willing to accept you just as you are.',
    body: [
      'In the midst of daily responsibilities, quiet regrets, or unanswered questions about life’s direction, it is easy to assume that God waits for you to fix yourself before approaching Him. Yet the gospel announces the exact opposite.',
      'Jesus Christ is willing to accept you just as you are today. You do not need to wait for a special calendar date or walk through a church door alone first. Wherever you are reading these words, you can confess your sins honestly to Him, ask Him to wash your heart clean, and choose to follow Him as Lord and Saviour.',
      'If you have prayed that prayer today—or would like someone to pray with you and discuss the Scriptures—you can contact Harvest Field Gospel Mission International through the contact details on this website.',
    ],
    marginNote: {
      heading: 'Counseling Line',
      detail: 'Please contact the mission to enquire about counselling and prayer support.',
    },
  },
  {
    id: 'post-cloudflare-email',
    slug: 'cloudflare-email-service-website-email-notifications',
    category: 'Field Reports',
    title: 'A New Way to Send Website Emails: Understanding Cloudflare Email Service',
    subtitle: 'How Cloudflare can help websites send contact-form notifications, confirmations, and other important messages',
    author: 'Harvest Field Editorial Desk',
    authorRole: "Digital Ministry & Communications",
    date: 'December 2026',
    readTime: '5 min read',
    region: 'Digital Ministry & Website Care',
    coverImage: '/assets/blog/cloudflare-email-service-cover.webp',
    coverCaption: 'A secure contact form connected to cloud-based email delivery.',
    excerpt: 'Cloudflare Email Service gives website teams another way to send important email notifications. Learn what Email Sending and Email Routing do, what setup requires, and what website owners should know.',
    body: [
      'A website contact form is more useful when a message reaches the right people. When a visitor sends a prayer request, asks a question, or makes an enquiry, the website team needs a dependable way to receive that information and respond. Cloudflare now offers an email service that developers can use to build this kind of communication into websites and applications.',
      'Cloudflare Email Service has two related but different capabilities. Email Sending is for messages that go out from an application: for example, a contact-form notification to a ministry team, an acknowledgement to a visitor, or an order and account alert. Email Routing handles incoming mail addressed to a domain and can forward it to a verified inbox or send it to a Worker for processing. Sending and receiving are not the same feature, so it is important to choose the one that matches the task.',
      'For a website contact form, the usual flow is straightforward: a visitor completes the form, the website securely receives and validates the submission, and a server-side Cloudflare Worker sends a notification to the organisation’s chosen inbox. The recipient address and any service credentials should remain on the server, not in public browser code. The website must still be programmed to handle the form, validate the fields, protect against spam, and show a clear success or error message. Cloudflare Email Sending provides the email delivery capability; it is not a ready-made form builder like Netlify Forms.',
      'Cloudflare supports sending through a Workers binding, a REST API, or authenticated SMTP. A domain must be onboarded to Email Service and use Cloudflare DNS. During onboarding, Cloudflare guides the owner through the email authentication records needed for sending, including SPF and DKIM. DNS changes usually take a short time to become active, although global propagation can take longer.',
      'There is also an important plan detail. On the Workers Free plan, Email Sending can send to destination addresses that have been verified in the Cloudflare account. Sending to other, unverified recipients requires the Workers Paid plan. This makes the free allowance useful for development and testing with a verified team inbox, while a production website that needs to send to arbitrary recipients should check the current plan requirements before launch.',
      'For Harvest Field and other organisations, the benefit is greater control over the communication flow: the visitor sees the form and a confirmation, while the ministry’s private notification address stays out of the public page. A properly built form can deliver enquiries to the team without displaying the destination inbox to every visitor. The implementation should also limit spam, avoid collecting unnecessary personal information, and never expose secret keys in the website.',
      'Cloudflare Email Service is a useful option for teams already building on Cloudflare, but it should be configured and tested before relying on it for important messages. For the latest setup instructions and plan limits, read Cloudflare’s official Email Service documentation at developers.cloudflare.com/email-service/.'
    ],
    marginNote: {
      heading: 'A Practical Distinction',
      detail: 'Email Sending delivers messages from an application. Email Routing handles messages arriving at your domain. A website contact form may use both, depending on how the organisation wants to receive and send email.'
    },
  },
  {
    id: 'kingdom-advancement-11',
    slug: 'kingdom-advancement-11-joy-in-heaven',
    category: 'Devotional',
    title: 'Kingdom Advancement 11: Joy in Heaven',
    subtitle: 'A call to seek the lost and bring joy to heaven through the repentance of sinners.',
    author: 'Abrebor David',
    authorRole: 'Kingdom Advancement',
    date: 'December 2026',
    readTime: '4 min read',
    region: 'Kingdom Advancement Series',
    featured: true,
    coverImage: '/assets/blog/joy-in-heaven-cover.svg',
    coverCaption: 'Kingdom Advancement 11 — Joy in Heaven. Scripture: Luke 15:7.',
    excerpt: 'What makes heaven rejoice? Luke 15:7 reminds us that heaven celebrates when one sinner repents. This devotional calls every believer to seek the lost and take part in the joy of the Gospel.',
    body: [
      'THE TEXT — LUKE 15:7',
      '“I say unto you, that likewise joy shall be in heaven over one sinner that repenteth, more than over ninety and nine just persons, which need no repentance.”',
      'THE MESSAGE',
      'What brings joy to heaven? What makes heaven rejoice? What generates celebration in heaven?',
      'Cars are wonderful and useful, and building new houses is a good achievement. Yet these things are not what Jesus identifies as the cause of heaven’s joy. No personal achievement or governmental position compares with the joy that comes when a sinner turns away from sin and returns to God.',
      'When last did you bring joy to heaven through your soul-winning efforts?',
      'As heaven celebrates the repentance of a sinner, let us also remember that God sees and values those who faithfully share the Gospel. Soul-winning is not always easy. There may be opposition, discouragement, or spiritual challenges, but we must not allow these things to silence our witness. The Lord is with those who faithfully serve Him.',
      'Imagine someone coming to Christ through your witness this week, next week, and whenever you step out in obedience. Every person matters to God. Heaven rejoices over each sinner who repents, and every believer should take seriously the privilege of pointing people to Jesus.',
      'Daniel 12:3 reminds us that those who turn many to righteousness will shine. Let us therefore arise and take the message of salvation into our homes, workplaces, neighbourhoods, schools, and communities.',
      'REFLECTION',
      'In your own corner of the world, who needs to hear the message of Jesus? Ask God to give you compassion for those who are far from Him, boldness to share the Gospel, and wisdom to guide people towards restoration in Christ.',
      'MAKE HEAVEN REJOICE TODAY BY TURNING A SINNER TO GOD.',
      'PRAYERS',
      '1. O LORD, give me at least seven souls this week, and help me faithfully lead them to Christ.',
      '2. May my life bring joy to heaven daily through soul-winning, in Jesus’ name.',
      'ABREBOR DAVID'
    ],
    marginNote: {
      heading: 'Scripture Focus',
      detail: 'Luke 15:7 · Daniel 12:3. Heaven rejoices when a sinner repents. Ask God for compassion, courage, and opportunities to share the Gospel.'
    },
  },
  {
    id: 'kingdom-advancement-14',
    slug: 'kingdom-advancement-14-nets-for-men',
    category: 'Devotional',
    title: 'Kingdom Advancement 14: Nets for Men',
    subtitle: 'Your making determines your net level — a call to follow Jesus afresh and receive grace for the end-time harvest',
    author: 'Abrebor David',
    authorRole: 'Kingdom Advancement',
    date: 'December 2026',
    readTime: '5 min read',
    region: 'Kingdom Advancement Series',
    featured: true,
    coverImage: '/assets/blog/nets-for-men-cover.svg',
    coverCaption: 'Kingdom Advancement 14 — Nets for Men. Scripture: Matthew 4:18–20.',
    excerpt: 'Jesus called ordinary fishermen to become fishers of men. This message challenges every believer to follow the Master closely, grow through fresh encounters with Him, and faithfully use the net entrusted to them.',
    body: [
      'THE TEXT — MATTHEW 4:18–20',
      '“And Jesus, walking by the sea of Galilee, saw two brethren, Simon called Peter, and Andrew his brother, casting a net into the sea: for they were fishers. And he saith unto them, Follow me, and I will make you fishers of men. And they straightway left their nets, and followed him.”',
      'THE MESSAGE',
      'When Jesus said, “Follow me, and I will make you fishers of men,” He showed that people can be reached for the Kingdom. Those who are committed to following the Master can take part in this great assignment.',
      'Just as a net is an important tool in fishing, there are different ways and approaches through which people can be reached with the Gospel. Whatever a person’s background or circumstances, the call of Christ is to bring the message of salvation to them with wisdom, compassion and the guidance of the Holy Spirit.',
      'There are nets that, when faithfully used, can reach a whole village and even a nation for the Master. The truth is this: how you are made determines the kind of net you will be given, and your making depends on your commitment to following Him.',
      'Your level of encounter determines your making. When the woman of Samaria encountered Jesus at the well, she went into the city and told the people about Him. Her testimony stirred many to come and meet the Master (John 4:28–30, 39–42).',
      'Let us seek the face of the Maker of Men this season for a fresh encounter and for an increase in our capacity to reach others. You cannot use the net for a tadpole to catch a shark.',
      'The net Peter took to the house of Cornelius reached the entire household and those gathered there (Acts 10:24, 44). The Gospel Philip preached in Samaria brought many people in the city to hear and respond (Acts 8:5–13).',
      'REFLECTION',
      'Which net are you operating with? What category of net is in your hands? Let us seek Him afresh for a fresh release of nets for the end-time harvest.',
      'YOUR MAKING DETERMINES YOUR NET LEVEL.',
      'PRAYERS',
      '1. O LORD, thank You for enlisting me for the end-time harvest.',
      '2. O LORD Jesus, I receive grace for a fresh following from today, in Jesus’ name.',
      '3. O LORD, make me at a particular level of net, in Jesus’ name.',
      '4. Father, I receive grace to engage my net like the Samaritan woman and not to be idle, in Jesus’ name.',
      'ABREBOR DAVID'
    ],
    marginNote: {
      heading: 'Scripture Focus',
      detail: 'Matthew 4:18–20 · John 4:28–42 · Acts 8:5–13 · Acts 10:24–44. Follow Christ closely and use every opportunity to share His Gospel.'
    },
  },
  {
    id: 'kingdom-advancement-17',
    slug: 'kingdom-advancement-17-great-harvest-few-labourers',
    category: 'Devotional',
    title: 'Kingdom Advancement 17: Great Harvest, Few Labourers',
    subtitle: 'A call to answer the Master’s invitation and labour faithfully in the harvest of the Kingdom.',
    author: 'Abrebor David',
    authorRole: 'Kingdom Advancement',
    date: 'December 2026',
    readTime: '5 min read',
    region: 'Kingdom Advancement Series',
    featured: true,
    coverImage: '/assets/blog/great-harvest-few-labourers-cover.svg',
    coverCaption: 'Kingdom Advancement 17 — Great Harvest, Few Labourers. Scripture: Luke 10:1–2.',
    excerpt: 'The harvest is great, but the labourers are few. This devotional challenges believers to move beyond titles and passivity, lift their eyes, and take the Gospel into the places where people live and work.',
    body: [
      'THE TEXT — LUKE 10:1–2',
      '“After these things the Lord appointed other seventy also, and sent them two and two before his face into every city and place, whither he himself would come. Therefore said he unto them, The harvest truly is great, but the labourers are few: pray ye therefore the Lord of the harvest, that he would send forth labourers into his harvest.”',
      'THE MESSAGE',
      '“The harvest truly is great, but the labourers are few” is the cry and concern of the Master.',
      'Why would the Lord of the harvest be calling for labourers while you are available? What are we living for, if not for the advancement of God’s Kingdom? What else should take priority over participating in the harvest of souls?',
      'Why should the Lord be raising a prayer point for labourers while those who could answer that prayer remain on the sidelines? Dearly beloved, the labourers are already few. Let us not relax and make the number even fewer through our inactivity.',
      'The Lord is looking for labourers, not merely title-bearers. Titles and positions have their place, but they must never replace faithful service. The question is simple: are you a labourer in the Master’s harvest?',
      'John 4:35–37 says: “Say not ye, There are yet four months, and then cometh harvest? Behold, I say unto you, Lift up your eyes, and look on the fields; for they are white already to harvest. And he that reapeth receiveth wages, and gathereth fruit unto life eternal: that both he that soweth and he that reapeth may rejoice together. And herein is that saying true, One soweth, and another reapeth.”',
      'We must not keep postponing the harvest of the Kingdom. There is a harvest for each day, and opportunities to share the Gospel are all around us—in our workplaces, on the streets, in schools and hospitals, along highways, in business centres, shopping malls, sports complexes, and in our neighbourhoods.',
      '“Lift up your eyes” is the instruction of the Master. It is time to labour beyond the four walls of our local churches. Kingdom advancement reaches beyond the growth of one local congregation. A church may grow in number, yet the wider work of the Kingdom still requires believers to reach those who have not heard or received the Gospel. Let us lift our eyes, recognise the field before us, and labour faithfully for the Master.',
      'REFLECTION',
      'Where has God placed you, and who around you needs to hear the Gospel? Are you using your time, gifts, influence, and opportunities to serve the harvest—or are you waiting for someone else to go?',
      'LET’S LABOUR FOR THE MASTER.',
      'PRAYERS',
      '1. Father, I submit myself for the harvest of the Kingdom, in Jesus’ name.',
      '2. O LORD, I will not make the labourers fewer by sitting back; give me grace to serve faithfully, in Jesus’ name.',
      'ABREBOR DAVID'
    ],
    marginNote: {
      heading: 'Scripture Focus',
      detail: 'Luke 10:1–2 · John 4:35–37. Lift your eyes, recognise the harvest around you, and ask the Lord for grace to become a faithful labourer.'
    },
  },
  {
    id: 'kingdom-advancement-19',
    slug: 'kingdom-advancement-19-revealing-christ',
    category: 'Devotional',
    title: 'Kingdom Advancement 19: Revealing Christ',
    subtitle: 'The believer’s assignment is to make Jesus known, not to draw attention to self.',
    author: 'Abrebor David',
    authorRole: 'Kingdom Advancement',
    date: 'December 2026',
    readTime: '6 min read',
    region: 'Kingdom Advancement Series',
    featured: true,
    coverImage: '/assets/blog/revealing-christ-cover.svg',
    coverCaption: 'Kingdom Advancement 19 — Revealing Christ. Scripture: John 1:29–31.',
    excerpt: 'Every believer has one central assignment: reveal Christ. This devotional challenges us to use our gifts and platforms to point people to Jesus, the Lamb of God and Saviour of the world.',
    body: [
      'THE TEXT — JOHN 1:29–31',
      '“The next day John seeth Jesus coming unto him, and saith, Behold the Lamb of God, which taketh away the sin of the world. This is he of whom I said, After me cometh a man which is preferred before me: for he was before me. And I knew him not: but that he should be made manifest to Israel, therefore am I come baptizing with water.”',
      'THE MESSAGE',
      'All believers in Christ Jesus have one central calling: REVEALING CHRIST. That is the believer’s assignment. Whatever your particular calling may be, it should serve the purpose of making Jesus known.',
      'In our Scripture reading, John clearly explained that he came baptizing with water so that Christ would be made manifest to Israel.',
      'Why are you doing what you are doing? Is it so that you may be made manifest, or so that Christ may be made manifest?',
      'To make Christ manifest is to present Him to the world as Lord and Saviour. Our ministry, gifts, and service should point people to Jesus. Whenever those who minister draw attention to themselves instead of the Saviour, people can become more familiar with the messenger than with the God the messenger is called to reveal.',
      'As a minister called to Kingdom advancement, point everyone the Lord brings your way to Him. Whatever your calling is, it is a platform from which you can direct people to the Saviour. Do not use your gift to draw people to yourself; use it to lead them to the One who called and appointed you.',
      'John was given water baptism as a tool of ministry through which the Master would be made known to his generation.',
      'What has God given you, and what are you doing with what you have been given?',
      'God never intended for anyone who comes to us to end with us. As people come close, it is our responsibility to point them to the Saviour. When we faithfully do this, the Lord can widen our opportunities for Kingdom advancement. But when we present ourselves instead of Christ, people may come to know us without truly being directed to Him.',
      'Let our preaching, leadership, service, gifts, and daily conduct consistently make Jesus known. May the people who encounter us see beyond the messenger and come to know the MAN OF CALVARY.',
      'JESUS, AND ONLY JESUS.',
      'REFLECTION',
      'In your ministry, workplace, family, and daily relationships, are people being pointed to Jesus through your words and actions? Consider how you can use the gifts and opportunities God has entrusted to you to make Christ known rather than seeking recognition for yourself.',
      'PRAYERS',
      '1. O LORD, deliver me from labouring for myself, in Jesus’ name.',
      '2. Father, deliver me from revealing myself and help me to present Jesus to my world, in Jesus’ name.',
      '3. LORD, help me to use what You have called me to do to introduce You to my world and to the people You bring my way, in Jesus’ name.',
      'ABREBOR DAVID'
    ],
    marginNote: {
      heading: 'Scripture Focus',
      detail: 'John 1:29–31. Like John the Baptist, use your calling and every opportunity entrusted to you to point people to Jesus, the Lamb of God.'
    },
  },
];

export const BANK_ACCOUNTS: BankAccount[] = [
  {
    id: 'domiciliary',
    type: 'Domiciliary Account (USD / International)',
    bank: 'Zenith Bank',
    accountName: 'Harvest Field Gospel Missions Omoku',
    accountNumber: '5076357917',
    note: 'Designated for international mission partners and foreign currency support.',
    internationalDetails: {
      bankAddress: 'Plot 84/87, Ajose Adeogun Street, Victoria Island, Lagos, Nigeria.',
      branch: 'Omoku',
      sortCode: '057210115',
      swiftBic: 'ZEIBNGLA',
      beneficiaryAddress:
        'No. 17 Rev. Dr. Okoroma Street, by Frankried Hotel Road, Omoku, ONELGA, Rivers State, Nigeria.',
    },
  },
  {
    id: 'zenith-ngn',
    type: 'Naira Current Account',
    bank: 'Zenith Bank',
    accountName: "Harvest Field Gospel Missions Int'l",
    accountNumber: '1229121864',
    note: 'Local mission support, outreach logistics, and Harvest Field Academy.',
  },
  {
    id: 'uba-ngn',
    type: 'Naira Current Account',
    bank: 'UBA (United Bank for Africa)',
    accountName: "Harvest Field Gospel Missions Int'l",
    accountNumber: '1026677511',
    note: 'Rural evangelism, school outreaches, and crusade mobilization.',
  },
];
