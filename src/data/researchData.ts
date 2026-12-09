import type { ContributionEntry } from '../utils/researchLogic';

export interface ChapterMeta {
  id: string;
  index: number;
  title: string;
  tabLabel: string;
  romaji: string;
  kanji: string;
  year: string;
  genre: string;
  synopsis: string;
  credit: string;
  bg: string;
  color: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  department: string;
  strengths: string;
  interests: string;
  focus: string;
}

export interface InterviewQuestion {
  number: string;
  en: string;
  vi: string;
  purpose: string;
}

export interface SurveyChartItem {
  id: string;
  figure: string;
  shortLabel: string;
  questionVi: string;
  questionEn: string;
  responses: string;
  segments: { label: string; value: number; color: string }[];
  interpretation: string;
}

export const CHAPTERS: ChapterMeta[] = [
  {
    id: '0',
    index: 0,
    title: 'Our Team',
    tabLabel: '01 Team',
    romaji: 'CHAPTER 01',
    kanji: 'RESEARCH PROJECT',
    year: '01 / 06',
    genre: 'Team',
    synopsis: '',
    credit: '',
    bg: '#e2dfd5',
    color: '#20251f',
  },
  {
    id: '1',
    index: 1,
    title: 'The Issue and Research Question',
    tabLabel: '02 Question',
    romaji: 'CHAPTER 02',
    kanji: 'RESEARCH PROJECT',
    year: '02 / 06',
    genre: 'Question',
    synopsis: '',
    credit: '',
    bg: '#253e85',
    color: '#f1eee5',
  },
  {
    id: '2',
    index: 2,
    title: 'Research Methods',
    tabLabel: '03 Methods',
    romaji: 'CHAPTER 03',
    kanji: 'RESEARCH PROJECT',
    year: '03 / 06',
    genre: 'Methods',
    synopsis: '',
    credit: '',
    bg: '#c7cec3',
    color: '#202d27',
  },
  {
    id: '3',
    index: 3,
    title: 'Findings and Interpretation',
    tabLabel: '04 Findings',
    romaji: 'CHAPTER 04',
    kanji: 'RESEARCH PROJECT',
    year: '04 / 06',
    genre: 'Findings',
    synopsis: '',
    credit: '',
    bg: '#dfd9cc',
    color: '#283749',
  },
  {
    id: '4',
    index: 4,
    title: 'Conclusion and Appendices',
    tabLabel: '05 Conclusion',
    romaji: 'CHAPTER 05',
    kanji: 'RESEARCH PROJECT',
    year: '05 / 06',
    genre: 'Conclusion',
    synopsis: '',
    credit: '',
    bg: '#323c38',
    color: '#efeee4',
  },
  {
    id: '5',
    index: 5,
    title: 'Final Products',
    tabLabel: '06 Products',
    romaji: 'CHAPTER 06',
    kanji: 'RESEARCH PROJECT',
    year: '06 / 06',
    genre: 'Products',
    synopsis: '',
    credit: '',
    bg: '#d8dbdf',
    color: '#243b6b',
  },
];

export const TEAM_SLOGAN = {
  en: 'Small Devices, Lasting Impact — Turning Campus Tech Awareness into Action.',
  vi: 'Thiết bị nhỏ, tác động dài lâu — Lan tỏa thói quen xử lý rác thải công nghệ xanh tại ĐH FPT.',
};

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'an',
    name: 'Nguyễn Quý Kỳ An',
    role: 'Team Leader',
    department: 'Project Coordination & Synthesis',
    strengths: 'Leadership, structured research framing, timeline coordination',
    interests: 'Campus sustainability policy, behavioral insights, editorial writing',
    focus: 'Research question design, team alignment, final report synthesis',
  },
  {
    id: 'lam',
    name: 'Nguyễn Thái Lâm',
    role: 'Member',
    department: 'Survey & Data Visualization',
    strengths: 'Quantitative survey design, chart interpretation, technical systems',
    interests: 'Circular tech lifecycles, data storytelling, interactive media',
    focus: 'Google Forms survey execution, data cleaning, visual archive',
  },
  {
    id: 'long',
    name: 'Nguyễn Đức Long',
    role: 'Member',
    department: 'Field Observation & Interviews',
    strengths: 'Peer outreach, qualitative interviewing, field photography',
    interests: 'Student campus habits, documentary storytelling, waste logistics',
    focus: 'Conducting student interviews, documenting campus evidence',
  },
  {
    id: 'dung',
    name: 'Nguyễn Tiến Dũng',
    role: 'Member',
    department: 'Literature, Appendices & Media',
    strengths: 'Source verification, bilingual translation, video editing',
    interests: 'Environmental ethics, electronics repair culture, audiovisual craft',
    focus: 'References, bilingual interview coding, documentary video editing',
  },
];

export const RESEARCH_TOPIC = {
  title: 'Electronic Waste Awareness and Disposal Habits Among FPT University Students',
  question:
    'How aware are FPT University students of proper electronic waste disposal methods, and how do they report handling unwanted electronic devices?',
  initialObservation:
    'Across FPT University study areas, dormitories, and shared waste stations, broken charging cables, worn-out earphones, spent batteries, and obsolete accessories frequently accumulate in desk drawers or end up mixed into ordinary plastic trash bins. Although tech-savvy students upgrade accessories regularly, visible dedicated e-waste drop-off points remain scarce on daily campus routes.',
  introduction:
    'Rapid hardware turnover among university students generates a steady stream of small-scale electronic waste (e-waste) such as cables, batteries, earphones, circuit boards, and aging phones. While toxic components like lead, lithium, and cadmium require specialized recycling, convenience and habit often dictate disposal. This study examines the gap between what FPT University students know about responsible e-waste management and how they actually store, discard, or repurpose unwanted electronics.',
};

export const RESEARCH_METHODS_OVERVIEW = {
  scope: 'FPT University Students (Undergraduate cohorts across campus & dormitories)',
  sampleSize: '43 Survey Responses + Follow-up Qualitative Interviews',
  collectionExplanation:
    'Data was collected in two complementary stages. First, a structured Google Forms survey ("Rác thải công nghệ") gathered 43 quantitative responses via peer networks (86%), official university channels (7%), and TikTok (7%) to map which items students discard or hoard, replacement frequency, and preferred disposal strategies. Second, five bilingual (English & Vietnamese) semi-structured interview questions probed students’ mental associations with e-waste, concrete disposal habits over the past year, awareness of local/campus collection points, behavioral barriers, and campus facilities that would encourage proper recycling.',
};

export const INTERVIEW_QUESTIONS: InterviewQuestion[] = [
  {
    number: 'Q1',
    en: 'What comes to your mind when you hear "e-waste," and why shouldn\'t it go into regular trash bins?',
    vi: 'Bạn nghĩ đến gì khi nghe về "rác thải điện tử", và tại sao không nên vứt chúng vào thùng rác thường?',
    purpose: '',
  },
  {
    number: 'Q2',
    en: 'Over the past year, how have you handled your broken or unwanted tech devices (like old phones, cables, earphones, or batteries)?',
    vi: 'Trong năm qua, bạn đã xử lý các thiết bị công nghệ cũ/hỏng như điện thoại, dây sạc, tai nghe, pin... như thế nào?',
    purpose: '',
  },
  {
    number: 'Q3',
    en: 'Do you know any e-waste collection points or recycling programs near your home or on the FPTU campus?',
    vi: 'Bạn có biết điểm thu gom hay chương trình tái chế rác thải điện tử nào gần nhà hoặc trong trường FPT không?',
    purpose: '',
  },
  {
    number: 'Q4',
    en: 'What are the biggest barriers stopping you from recycling or properly disposing of old electronics?',
    vi: 'Rào cản lớn nhất khiến bạn ngại hoặc chưa xử lý/tái chế đồ điện tử cũ đúng cách là gì?',
    purpose: '',
  },
  {
    number: 'Q5',
    en: 'What facilities or activities at FPT University would motivate students to dispose of e-waste properly?',
    vi: 'Cơ sở vật chất hoặc hoạt động nào tại ĐH FPT sẽ thúc đẩy sinh viên xử lý rác thải điện tử đúng cách hơn?',
    purpose: '',
  },
];

export const SURVEY_CHARTS: SurveyChartItem[] = [
  {
    id: 'channel',
    figure: '01',
    shortLabel: '01 · Reach',
    questionVi: 'Bạn biết đến bài khảo sát này thông qua kênh nào?',
    questionEn: 'Through which channel did you discover this survey?',
    responses: '43 responses',
    segments: [
      { label: 'Friends / Peer Network (Bạn bè)', value: 86.0, color: '#1F3FB0' },
      { label: 'Official Website (Trang web chính)', value: 7.0, color: '#323c38' },
      { label: 'TikTok', value: 7.0, color: '#8C887E' },
    ],
    interpretation:
      'Peer sharing accounted for 86.0% of participant reach, showing that student social circles drive campus sustainability awareness far more effectively than passive web notices.',
  },
  {
    id: 'discarded-items',
    figure: '02',
    shortLabel: '02 · Discarded',
    questionVi: 'Theo xu hướng tiêu dùng của giới trẻ hiện nay bạn thường vứt những vật dụng nào?',
    questionEn: 'Which tech items do you most commonly discard?',
    responses: '43 responses',
    segments: [
      { label: 'Old Devices (Thiết bị cũ)', value: 41.9, color: '#1F3FB0' },
      { label: 'Charging Cables (Dây sạc)', value: 16.3, color: '#253e85' },
      { label: 'Batteries (Pin)', value: 14.0, color: '#323c38' },
      { label: 'Electrical Wires (Dây điện)', value: 11.6, color: '#6D6A63' },
      { label: 'Old Circuit Boards (Vi mạch cũ)', value: 11.6, color: '#9E9A8F' },
      { label: 'Earphones & Speakers', value: 4.6, color: '#C7CEC3' },
    ],
    interpretation:
      'Old devices (41.9%) plus small consumables—cables (16.3%) and batteries (14.0%)—make up the majority of discarded e-waste frequently mixed into ordinary bins.',
  },
  {
    id: 'kept-items',
    figure: '03',
    shortLabel: '03 · Kept',
    questionVi: 'Bạn hay giữ lại những vật dụng nào?',
    questionEn: 'Which electronic items do you tend to keep at home or in dorms?',
    responses: '43 responses',
    segments: [
      { label: 'Charging Cables (Dây sạc)', value: 32.6, color: '#1F3FB0' },
      { label: 'Electrical Wires (Dây điện)', value: 20.9, color: '#323c38' },
      { label: 'Old Devices (Thiết bị cũ)', value: 18.6, color: '#6D6A63' },
      { label: 'Batteries (Pin)', value: 11.6, color: '#8C887E' },
      { label: 'Earphones (Tai nghe)', value: 9.3, color: '#B4AFA3' },
      { label: 'Circuit Boards & Speakers', value: 7.0, color: '#D2CFC5' },
    ],
    interpretation:
      'Over half of stored tech consists of cables (32.6%) and wires (20.9%), turning dorm drawers into informal stockpiles rather than entering recycling loops.',
  },
  {
    id: 'replacement-freq',
    figure: '04',
    shortLabel: '04 · Turnover',
    questionVi: 'Bạn có hay thay thế nó thường xuyên không?',
    questionEn: 'Do you replace your electronic items frequently?',
    responses: '43 responses',
    segments: [
      { label: 'No — Not Frequently (Không)', value: 60.5, color: '#323c38' },
      { label: 'Yes — Frequently (Có)', value: 39.5, color: '#1F3FB0' },
    ],
    interpretation:
      'While 60.5% avoid rapid replacement, nearly four in ten (39.5%) upgrade frequently—driven largely by fragile accessories like cables and earphones.',
  },
  {
    id: 'unusable-handling',
    figure: '05',
    shortLabel: '05 · Handling',
    questionVi: 'Bạn làm gì với những đồ công nghệ không sử dụng được nữa?',
    questionEn: 'What do you do with tech devices that no longer work?',
    responses: '43 responses',
    segments: [
      { label: 'Keep without intent to reuse', value: 39.5, color: '#1F3FB0' },
      { label: 'Keep for spare parts / backup', value: 30.2, color: '#323c38' },
      { label: 'Throw away directly (Vứt đi)', value: 20.9, color: '#8C887E' },
      { label: 'Sell parts / Gift / Other', value: 9.4, color: '#C7CEC3' },
    ],
    interpretation:
      'A decisive 69.7% hoard broken tech (39.5% unused, 30.2% as spare parts) and 20.9% throw it away—almost none reaches formal recycling channels.',
  },
  {
    id: 'reasonable-methods',
    figure: '06',
    shortLabel: '06 · Solutions',
    questionVi: 'Bạn thấy cách xử lý nào sau đây là hợp lý?',
    questionEn: 'Which e-waste disposal methods do you consider most reasonable?',
    responses: '43 responses',
    segments: [
      { label: 'E-waste collection points', value: 30.2, color: '#1F3FB0' },
      { label: 'Resell old devices', value: 20.9, color: '#253e85' },
      { label: 'Repair / reuse', value: 11.6, color: '#323c38' },
      { label: 'Gift to friends / others', value: 11.6, color: '#6D6A63' },
      { label: 'Return to retailers', value: 9.3, color: '#9E9A8F' },
      { label: 'Data wipe / Liquidate / Other', value: 16.4, color: '#C7CEC3' },
    ],
    interpretation:
      'Students recognize proper solutions—30.2% endorse collection points and 20.9% endorse resale—revealing an awareness-action gap caused by lack of campus access.',
  },
];

export const RECOMMENDATIONS = [
  {
    title: 'Dedicated FPTU Campus Drop-Off Stations',
    detail:
      'Install clearly labeled compartments for spent batteries, cables, and small electronics at main campus lobbies and dormitory entrances to eliminate the convenience barrier.',
  },
  {
    title: 'Semester "Tech Trade & Repair" Exchange Days',
    detail:
      'Partner with student clubs and local certified recyclers (e.g., Vietnam Recycles) to host semester-end collection drives paired with peer repair workshops and Green Point incentives.',
  },
  {
    title: 'Data-Wiping & Safe Battery Storage Guides',
    detail:
      'Publish concise QR-linked checklists at drop-off bins explaining how to wipe personal devices and tape battery terminals before recycling to address privacy and fire concerns.',
  },
];

export const REFERENCES = [
  'Forti, V., Baldé, C. P., Kuehr, R., & Bel, G. (2024). The Global E-waste Monitor 2024. UNITAR & ITU.',
  'Vietnam Recycles (Việt Nam Tái Chế). Guidelines for safe household electronic waste collection and battery handling in Vietnam.',
  'Ministry of Natural Resources and Environment (MONRE). Extended Producer Responsibility (EPR) implementation roadmap for electrical and electronic equipment.',
  'FPT University Student Survey ("Rác thải công nghệ"), Group 4 Primary Dataset (43), 2026.',
];

export const RESEARCH_MATERIALS = [
  'Bilingual Interview Protocol (5 semi-structured EN/VI questions)',
  'Google Forms Quantitative Questionnaire ("Rác thải công nghệ", 43 responses)',
  'Survey Chart Export Set (6 statistical pie-chart visual records)',
  'Campus Field Observation Notes & Documentary Footage',
];

export const DEFAULT_CONTRIBUTION_LOG: ContributionEntry[] = [
  {
    id: 'an',
    name: 'Nguyễn Quý Kỳ An',
    role: 'Team Leader',
    tasks: '',
    deliverable: 'Research framing, team coordination & final synthesis',
    status: 'In Progress',
  },
  {
    id: 'lam',
    name: 'Nguyễn Thái Lâm',
    role: 'Member',
    tasks: '',
    deliverable: 'Survey design, chart data & digital presentation',
    status: 'In Progress',
  },
  {
    id: 'long',
    name: 'Nguyễn Đức Long',
    role: 'Member',
    tasks: '',
    deliverable: 'Field observations & student interview recordings',
    status: 'In Progress',
  },
  {
    id: 'dung',
    name: 'Nguyễn Tiến Dũng',
    role: 'Member',
    tasks: '',
    deliverable: 'Literature references, appendices & documentary cut',
    status: 'In Progress',
  },
];
