/**
 * Internally consistent fictional dataset for The Willowbrook School.
 * Clearly designated as portfolio demo content — all names, addresses,
 * emails (.example RFC 2606), phone numbers, statistics, and policies are invented.
 */

export const SCHOOL = {
  name: "The Willowbrook School",
  shortName: "Willowbrook",
  bengaliName: "উইলোব্রুক স্কুল",
  tagline: "A place to grow, wonder and become.",
  bengaliTagline: "বেড়ে ওঠা, বিস্ময় আর নিজেকে গড়ে তোলার একটি শান্ত প্রাঙ্গণ।",
  founded: 2008,
  gradesRange: "Early Years – Grade 5",
  agesRange: "Ages 3 to 11",
  address: {
    line1: "14 Banyan Walk, Willowbrook Enclave",
    line2: "Dhaka 1212, Bangladesh",
    hours: "Sunday – Thursday · 08:00 – 15:30",
    admissionsHours: "Visits by appointment · 09:00 – 13:00",
  },
  contact: {
    phone: "+880 2 0000 0148",
    admissionsEmail: "admissions@willowbrook.edu.example",
    generalEmail: "office@willowbrook.edu.example",
  },
  stats: [
    { value: "16", label: "Years of primary education", note: "Established 2008 (demo)" },
    { value: "10:1", label: "Student to educator ratio", note: "Small sunlit ateliers" },
    { value: "18", label: "Maximum class size", note: "Two sections per grade" },
    { value: "260", label: "Primary learners", note: "Ages 3 through 11" },
  ],
  activeSession: "2027–2028",
  currentSession: "2026–2027",
} as const;

export interface ClassProgram {
  slug: string;
  stage: "Early Years" | "Lower Primary" | "Upper Primary";
  title: string;
  ageRange: string;
  sections: string[];
  classSize: number;
  summary: string;
  editorialIntro: string;
  image: string;
  imageAlt: string;
  dailyRhythm: { time: string; activity: string }[];
  subjects: { name: string; focus: string }[];
  outcomes: string[];
  homeroomLead: string;
  tuitionAnnualDemo: string;
}

export const CLASS_PROGRAMS: ClassProgram[] = [
  {
    slug: "seedlings",
    stage: "Early Years",
    title: "Seedlings",
    ageRange: "Ages 3 – 4",
    sections: ["A (Morning Courtyard)", "B (Garden Verandah)"],
    classSize: 14,
    summary:
      "Sensory exploration, shared stories, unhurried outdoor play, and first friendships under shaded willow trees.",
    editorialIntro:
      "Seedlings invites our youngest learners into a gentle rhythm where curiosity sets the pace. Through clay, song, bilingual story circles, and daily garden walks, children build emotional security and joy in discovery.",
    image: "/images/garden-inquiry.jpg",
    imageAlt: "Children exploring raised terracotta garden beds with a teacher",
    dailyRhythm: [
      { time: "08:30", activity: "Warm arrival, courtyard greetings & free provocation tables" },
      { time: "09:15", activity: "Morning song, English & Bengali rhyme circle" },
      { time: "10:00", activity: "Wholesome snack & botanical garden exploration" },
      { time: "11:00", activity: "Atelier studio: clay, watercolour, natural loose parts" },
      { time: "12:00", activity: "Quiet picture-book reading & reflective farewell" },
    ],
    subjects: [
      { name: "Language & Stories", focus: "Oral fluency in English and playful Bengali songs" },
      { name: "Sensory Numeracy", focus: "Sorting, rhythm, natural patterns, early counting" },
      { name: "Nature & Wonder", focus: "Weather observation, planting, gentle animal care" },
      { name: "Movement & Music", focus: "Balance, rhythm games, unhurried courtyard play" },
    ],
    outcomes: [
      "Feels calm, heard, and curious in a group setting",
      "Communicates needs and stories with growing confidence",
      "Demonstrates care for shared materials and living plants",
    ],
    homeroomLead: "Ms. Eleanor Hartwell",
    tuitionAnnualDemo: "৳240,000 / year",
  },
  {
    slug: "sprouts",
    stage: "Early Years",
    title: "Sprouts",
    ageRange: "Ages 4 – 5",
    sections: ["A (East Arch)", "B (West Arch)"],
    classSize: 16,
    summary:
      "Play-based inquiry woven with phonemic awareness, early number sense, painting ateliers, and collaborative storytelling.",
    editorialIntro:
      "Sprouts bridges imaginative Early Years play with foundational literacy and mathematical curiosity. Children begin documenting ideas through sketches, dictation, wooden manipulatives, and hands-on studio projects.",
    image: "/images/art-atelier.jpg",
    imageAlt: "Primary children painting with natural pigments inside a sunlit atelier",
    dailyRhythm: [
      { time: "08:15", activity: "Arrival & journal sketching beneath the colonnade" },
      { time: "09:00", activity: "Phonics, storytelling & shared read-aloud" },
      { time: "10:00", activity: "Courtyard recess & fresh fruit table" },
      { time: "10:45", activity: "Hands-on mathematics & loose-parts geometry" },
      { time: "11:45", activity: "Bengali oral heritage & visual arts studio" },
      { time: "12:45", activity: "Reflection circle & home departure" },
    ],
    subjects: [
      { name: "Early Literacy", focus: "Sound-letter play, storytelling, expressive drawing" },
      { name: "Bengali Heritage", focus: "Folk rhymes, picture vocabulary, rhythmic speech" },
      { name: "Mathematical Thinking", focus: "Quantity, measurement, shapes, sorting" },
      { name: "Atelier Arts", focus: "Tempera painting, collage, ceramics, textiles" },
    ],
    outcomes: [
      "Listens deeply during shared storytelling and responds with questions",
      "Recognizes phonetic patterns and begins playful word building",
      "Explores numbers concretely with curiosity rather than rote drills",
    ],
    homeroomLead: "Ms. Eleanor Hartwell",
    tuitionAnnualDemo: "৳260,000 / year",
  },
  {
    slug: "grade-1",
    stage: "Lower Primary",
    title: "Grade 1",
    ageRange: "Ages 6 – 7",
    sections: ["Section A", "Section B"],
    classSize: 18,
    summary:
      "Independent reading blossoms alongside joyful numeracy, bilingual expression, and weekly botanical field journals.",
    editorialIntro:
      "In Grade 1, children step proudly into primary scholarship without losing the wonder of childhood. Sunlit classrooms pair structured literacy and mathematics blocks with rich inquiry projects drawn from the living world.",
    image: "/images/library-atelier.jpg",
    imageAlt: "Two young primary children reading together in a sunlit oak library",
    dailyRhythm: [
      { time: "08:00", activity: "Morning gathering, silent reading & daily intentions" },
      { time: "08:45", activity: "English workshop: phonics, fluency & writer's craft" },
      { time: "10:00", activity: "Morning break & courtyard movement" },
      { time: "10:30", activity: "Mathematics studio: number bonds, place value, puzzles" },
      { time: "11:45", activity: "Bengali language & cultural stories" },
      { time: "13:00", activity: "Inquiry science, art atelier, or music & choir" },
    ],
    subjects: [
      { name: "English Literature", focus: "Guided reading, creative sentences, phonics mastery" },
      { name: "Mathematics", focus: "Mental math, base-ten intuition, story problems" },
      { name: "Bengali (Bangla)", focus: "Reading script fundamentals, poetry, oral expression" },
      { name: "Living Science", focus: "Seasons, seeds, local birds, simple observation logs" },
    ],
    outcomes: [
      "Reads short chapter and picture books independently with pleasure",
      "Explains mathematical strategies aloud using drawings and blocks",
      "Works cooperatively on long-term classroom investigations",
    ],
    homeroomLead: "Mr. Rafiqul Islam",
    tuitionAnnualDemo: "৳290,000 / year",
  },
  {
    slug: "grade-2",
    stage: "Lower Primary",
    title: "Grade 2",
    ageRange: "Ages 7 – 8",
    sections: ["Section A", "Section B"],
    classSize: 18,
    summary:
      "Strengthening fluency across writing, arithmetic reasoning, botanical sketching, and ensemble music.",
    editorialIntro:
      "Grade 2 encourages learners to move from first questions toward structured investigation. Children craft longer personal narratives, maintain nature observation notebooks, and build confidence speaking before their peers.",
    image: "/images/hero-courtyard.jpg",
    imageAlt: "Primary students walking beneath sunlit terracotta courtyard arches",
    dailyRhythm: [
      { time: "08:00", activity: "Courtyard assembly & mindful reading" },
      { time: "08:45", activity: "English reading circles & narrative writing" },
      { time: "10:15", activity: "Mathematics reasoning & cooperative games" },
      { time: "11:30", activity: "Lunch & unstructured garden play" },
      { time: "12:30", activity: "Bengali literature & calligraphy practice" },
      { time: "13:30", activity: "Science studio, ceramics, or outdoor athletics" },
    ],
    subjects: [
      { name: "English Workshop", focus: "Paragraph crafting, comprehension, storytelling" },
      { name: "Mathematics", focus: "Addition/subtraction fluency, early multiplication, time" },
      { name: "Bengali Literature", focus: "Short stories, expressive recitation, sentence craft" },
      { name: "Geography & Nature", focus: "Maps of our campus, rivers of Bengal, habitats" },
    ],
    outcomes: [
      "Writes multi-paragraph reflections with clear voice and curiosity",
      "Solves everyday word problems through flexible reasoning",
      "Practices attentive listening in small-group dialogues",
    ],
    homeroomLead: "Ms. Farzana Karim",
    tuitionAnnualDemo: "৳305,000 / year",
  },
  {
    slug: "grade-3",
    stage: "Lower Primary",
    title: "Grade 3",
    ageRange: "Ages 8 – 9",
    sections: ["Section A", "Section B"],
    classSize: 18,
    summary:
      "A pivotal year of research notebooks, fractions, heritage studies, clay sculpture, and choral performance.",
    editorialIntro:
      "Grade 3 nurtures intellectual independence. Learners transition from learning to read toward reading to learn — consulting library volumes, running gentle science experiments, and reflecting thoughtfully on community responsibility.",
    image: "/images/music-pavilion.jpg",
    imageAlt: "Warm timber music and creative pavilion opening onto garden foliage",
    dailyRhythm: [
      { time: "08:00", activity: "Morning reading & current-wonder journal" },
      { time: "08:45", activity: "English seminar & literary analysis" },
      { time: "10:15", activity: "Mathematics: multiplication, division & fractions" },
      { time: "11:30", activity: "Midday break & library browsing" },
      { time: "12:30", activity: "Bengali essays & classical verse" },
      { time: "13:30", activity: "Inquiry lab, music ensemble, or visual arts" },
    ],
    subjects: [
      { name: "English & Rhetoric", focus: "Novel discussions, structured essays, presentation" },
      { name: "Mathematics", focus: "Fractions, geometry, measurement, multiplicative thinking" },
      { name: "Bengali (Bangla)", focus: "Composition, classical literature, oral debate" },
      { name: "Earth & Life Science", focus: "Soil, water cycles, ecosystems, fair-test experiments" },
    ],
    outcomes: [
      "Synthesizes simple research notes from books and firsthand observation",
      "Articulates mathematical proofs with diagrams and precision",
      "Demonstrates steady personal organization and empathy",
    ],
    homeroomLead: "Mr. Tanvir Ahmed",
    tuitionAnnualDemo: "৳325,000 / year",
  },
  {
    slug: "grade-4",
    stage: "Upper Primary",
    title: "Grade 4",
    ageRange: "Ages 9 – 10",
    sections: ["Section A", "Section B"],
    classSize: 18,
    summary:
      "Deepening critical thought through history seminars, experimental science, coding foundations, and creative studios.",
    editorialIntro:
      "Grade 4 invites students to examine how ideas connect across disciplines — from the mathematics of architectural arches to the poetry of rivers. Ethical reflection and student-led assemblies grow central to school life.",
    image: "/images/science-discovery.jpg",
    imageAlt: "Primary students exploring botanical specimens and magnifying glasses at a wooden science table",
    dailyRhythm: [
      { time: "08:00", activity: "Advisor circle & reading workshop" },
      { time: "08:45", activity: "Literary seminars & research writing" },
      { time: "10:15", activity: "Mathematics problem-solving studio" },
      { time: "11:30", activity: "Courtyard lunch & student club meetings" },
      { time: "12:30", activity: "World history, civic dialogue & Bengali studies" },
      { time: "13:30", activity: "Science inquiry, ceramics, or music rehearsal" },
    ],
    subjects: [
      { name: "English Seminars", focus: "Persuasive writing, classic & contemporary fiction" },
      { name: "Mathematics", focus: "Decimals, fractions, perimeter/area, data literacy" },
      { name: "Bengali Heritage", focus: "Modern & classic prose, creative poetry journals" },
      { name: "Design & Computing", focus: "Algorithmic thinking, gentle logic, physical models" },
    ],
    outcomes: [
      "Reads complex texts critically and defends viewpoints respectfully",
      "Designs multi-step investigations and documents findings honestly",
      "Mentors younger Seedlings and Sprouts learners during buddy hours",
    ],
    homeroomLead: "Ms. Meera Sen",
    tuitionAnnualDemo: "৳345,000 / year",
  },
  {
    slug: "grade-5",
    stage: "Upper Primary",
    title: "Grade 5",
    ageRange: "Ages 10 – 11",
    sections: ["Section A", "Section B"],
    classSize: 18,
    summary:
      "Culminating primary capstone exhibition, leadership stewardship, rigorous literacy, and readiness for secondary school.",
    editorialIntro:
      "Our senior primary year celebrates voice, agency, and intellectual poise. Each spring, Grade 5 learners present an independent Exhibition of Wonder — combining archival research, craft, writing, and public dialogue for families and faculty.",
    image: "/images/colonnade-bench.jpg",
    imageAlt: "Arched limewash and brick exterior of The Willowbrook School framed by mature trees",
    dailyRhythm: [
      { time: "08:00", activity: "Morning leadership briefing & independent study" },
      { time: "08:45", activity: "Humanities seminar: history, ethics & writing" },
      { time: "10:15", activity: "Mathematics studio & real-world modeling" },
      { time: "11:30", activity: "Lunch & courtyard mentorship with Early Years" },
      { time: "12:30", activity: "Bengali literature, rhetoric & creative showcase" },
      { time: "13:30", activity: "Capstone exhibition studio, science lab, or sports" },
    ],
    subjects: [
      { name: "English & Composition", focus: "Analytical essays, public speaking, capstone monograph" },
      { name: "Mathematics", focus: "Ratios, percentages, geometry, pre-algebraic reasoning" },
      { name: "Bengali Literature", focus: "Critical essays, heritage theatre, bilingual translation" },
      { name: "Capstone Inquiry", focus: "Independent mentored research & community project" },
    ],
    outcomes: [
      "Plans, researches, and presents an original public capstone project",
      "Transitions to leading secondary schools with calm academic rigor",
      "Leads younger peers with humility, clarity, and kindness",
    ],
    homeroomLead: "Mr. Rafiqul Islam",
    tuitionAnnualDemo: "৳365,000 / year",
  },
];

export interface FacultyProfile {
  id: string;
  name: string;
  role: string;
  department: "Leadership" | "Early Years" | "Academics" | "Arts & Wellbeing";
  credentials: string;
  tenureYears: number;
  bio: string;
  quote?: string;
  image?: string;
  initials: string;
}

export const FACULTY: FacultyProfile[] = [
  {
    id: "nandita-rahman",
    name: "Dr. Nandita Rahman",
    role: "Principal & Founding Educator",
    department: "Leadership",
    credentials: "Ed.D. Primary Curriculum · M.Ed. Child Development",
    tenureYears: 18,
    bio: "Nandita founded The Willowbrook School in 2008 with a quiet conviction: primary education should protect curiosity while cultivating genuine intellectual discipline. Her work centers on bilingual literacy and contemplative outdoor classrooms.",
    quote: "When we slow the pace of childhood just enough to notice a leaf or finish a thought, deep learning follows effortlessly.",
    image: "/images/principal-portrait.jpg",
    initials: "NR",
  },
  {
    id: "rafiqul-islam",
    name: "Mr. Rafiqul Islam",
    role: "Deputy Head, Primary Academics",
    department: "Leadership",
    credentials: "M.A. Educational Leadership · B.Ed.",
    tenureYears: 12,
    bio: "Rafiqul leads curriculum coherence across Grades 1 through 5, mentoring teachers in seminar dialogue, fair assessment practices, and gentle academic transition into secondary schooling.",
    image: "/images/faculty-rafiqul-islam.jpg",
    initials: "RI",
  },
  {
    id: "eleanor-hartwell",
    name: "Ms. Eleanor Hartwell",
    role: "Director of Early Years & Inquiry",
    department: "Early Years",
    credentials: "M.Ed. Reggio-Inspired Pedagogy",
    tenureYears: 9,
    bio: "Drawing on over a decade in international Early Years ateliers, Eleanor designs Willowbrook's Seedlings and Sprouts learning environments around natural light, timber materials, and child-led observation.",
    image: "/images/faculty-eleanor-hartwell.jpg",
    initials: "EH",
  },
  {
    id: "farzana-karim",
    name: "Ms. Farzana Karim",
    role: "Senior Bengali Heritage & Literature Lead",
    department: "Academics",
    credentials: "M.A. Bengali Literature · Diploma in Bilingual Pedagogy",
    tenureYears: 11,
    bio: "Farzana stewards our Bengali curriculum, guiding children from joyful folk rhymes in Early Years to expressive prose, calligraphy, and classical poetry in Upper Primary.",
    image: "/images/faculty-farzana-karim.jpg",
    initials: "FK",
  },
  {
    id: "tanvir-ahmed",
    name: "Mr. Tanvir Ahmed",
    role: "Mathematics & Curiosity Lab Coordinator",
    department: "Academics",
    credentials: "M.Sc. Applied Mathematics · PGCE Primary",
    tenureYears: 7,
    bio: "Tanvir transforms arithmetic into visible discovery — blending geometric puzzles, courtyard measurement projects, and structured reasoning across Grades 1 to 5.",
    image: "/images/faculty-tanvir-ahmed.jpg",
    initials: "TA",
  },
  {
    id: "meera-sen",
    name: "Ms. Meera Sen",
    role: "Visual Arts & Ceramics Atelier Lead",
    department: "Arts & Wellbeing",
    credentials: "MFA Printmaking & Ceramics",
    tenureYears: 8,
    bio: "A practicing ceramicist and illustrator, Meera guides students through natural pigments, wheel-free clay vessels, botanical drawing, and printmaking inside the West Atelier.",
    image: "/images/faculty-meera-sen.jpg",
    initials: "MS",
  },
  {
    id: "david-okafor",
    name: "Mr. David Okafor",
    role: "Music, Rhythm & Choral Director",
    department: "Arts & Wellbeing",
    credentials: "M.Mus. Choral Conducting",
    tenureYears: 5,
    bio: "David directs the Willowbrook Choir and weekly acoustic rhythm studios, weaving South Asian folk melodies alongside international choral repertoire.",
    image: "/images/faculty-david-okafor.jpg",
    initials: "DO",
  },
  {
    id: "anika-chowdhury",
    name: "Ms. Anika Chowdhury",
    role: "Student Wellbeing & Pastoral Lead",
    department: "Arts & Wellbeing",
    credentials: "M.Sc. Child & School Psychology",
    tenureYears: 6,
    bio: "Anika partners closely with families and homeroom educators to ensure every child experiences emotional safety, belonging, and individualized care throughout their primary years.",
    image: "/images/faculty-anika-chowdhury.jpg",
    initials: "AC",
  },
];

export interface NewsArticle {
  slug: string;
  category: "Journal" | "Academics" | "Campus" | "Community";
  title: string;
  date: string;
  displayDate: string;
  readTime: string;
  author: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  featured?: boolean;
  body: string[];
}

export const NEWS_ARTICLES: NewsArticle[] = [
  {
    slug: "autumn-botanical-exhibition",
    category: "Campus",
    title: "Notes from the Courtyard: Our Annual Botanical Sketchbook Exhibition",
    date: "2026-11-18",
    displayDate: "18 November 2026",
    readTime: "4 min read",
    author: "Ms. Meera Sen",
    excerpt:
      "Over ninety observational watercolours and clay relief studies gathered from six months inside our Banyan Walk teaching gardens.",
    image: "/images/garden-inquiry.jpg",
    imageAlt: "Children examining seedlings beside raised terracotta beds",
    featured: true,
    body: [
      "Every Friday morning since July, Grade 2 and Grade 4 learners have carried linen-bound sketchbooks into the courtyard before the day turns warm. Their prompt was deliberately simple: choose one plant, return to it every week, and draw only what changes.",
      "What began as tentative graphite outlines gradually sharpened into patient attention. Students noticed the quiet tilt of hibiscus leaves after monsoon rain, documented seed pods opening in late October, and recorded Bengali and botanical names alongside their drawings.",
      "This month, the North Colonnade welcomed parents and visiting educators to walk slowly through ninety-two framed studies, paired with terracotta plant markers shaped in the West Atelier. Rather than a competition, the exhibition celebrated the rare discipline of looking closely.",
      "Selected works will remain on view in the Main Reading Room through the close of the Autumn Term.",
    ],
  },
  {
    slug: "bilingual-reading-evenings",
    category: "Academics",
    title: "Two Languages, One Imagination: Reflections on Bilingual Reading",
    date: "2026-10-29",
    displayDate: "29 October 2026",
    readTime: "5 min read",
    author: "Ms. Farzana Karim",
    excerpt:
      "How pairing English story seminars with Bengali folk poetry deepens nuance, empathy, and literary confidence across primary years.",
    image: "/images/library-atelier.jpg",
    imageAlt: "Young readers sharing an illustrated book by arched library windows",
    body: [
      "Families often ask whether introducing literary nuance in two scripts slows early reading. In our reading rooms, we observe precisely the opposite: children who move comfortably between English narrative and Bengali verse develop a remarkably attuned ear for rhythm and metaphor.",
      "During our Thursday afternoon story gatherings, parents join educators to read short passages aloud beneath the oak shelves — allowing students to hear their heritage language spoken with warmth and academic dignity.",
      "Our curated library catalogue now includes over 4,800 English and Bengali illustrated editions, thoughtfully organized by theme and wonder rather than rigid difficulty bands.",
    ],
  },
  {
    slug: "west-atelier-ceramics-opening",
    category: "Journal",
    title: "Inside the Restored West Atelier: Natural Light & Unhurried Craft",
    date: "2026-10-08",
    displayDate: "8 October 2026",
    readTime: "3 min read",
    author: "Dr. Nandita Rahman",
    excerpt:
      "A closer look at how limewash walls, low timber worktables, and open garden shutters reshape daily studio work.",
    image: "/images/art-atelier.jpg",
    imageAlt: "Sunlit primary school art studio with watercolour tables",
    body: [
      "A room teaches before a teacher says a word. When we reconsidered the West Atelier over the summer break, our architectural brief prioritized quiet materials: warm limewash plaster, breathable teak shelving, terracotta sinks sized for small hands, and uninterrupted north-facing light.",
      "By removing visual clutter and storing brushes, handmade paper, and stoneware clay within easy reach, children enter studio sessions ready to plan thoughtfully and care for their own tools.",
    ],
  },
  {
    slug: "winter-admissions-window-2027",
    category: "Community",
    title: "Admissions Open for Academic Session 2027–2028",
    date: "2026-09-22",
    displayDate: "22 September 2026",
    readTime: "3 min read",
    author: "Admissions Office",
    excerpt:
      "We warmly invite prospective families to book a morning courtyard walk and explore Early Years through Grade 5 placements.",
    image: "/images/colonnade-bench.jpg",
    imageAlt: "Arched limewash facade and shaded entrance of The Willowbrook School",
    body: [
      "Enquiry and application windows are now open for the 2027–2028 academic session across Seedlings, Sprouts, and primary placements (Grades 1–5).",
      "We welcome families in small weekly morning groups so you can experience classrooms as they naturally unfold — quiet, engaged, and unhurried. Please submit an application or arrange a visit through our Admissions office.",
    ],
  },
  {
    slug: "quiet-mornings-pastoral-care",
    category: "Journal",
    title: "Why We Begin Every School Day Without a Bell",
    date: "2026-09-05",
    displayDate: "5 September 2026",
    readTime: "4 min read",
    author: "Ms. Anika Chowdhury",
    excerpt:
      "Replacing sharp transitions with greeting rituals, acoustic chimes, and five quiet minutes on the courtyard bench.",
    image: "/images/classroom-sunlight.jpg",
    imageAlt: "Calm wooden primary classroom in morning light",
    body: [
      "Ten years ago, we retired the electric hallway bell. In its place, homeroom educators welcome each learner personally at the arched doorway while soft acoustic chimes signal transitions between morning studio blocks.",
      "Calm beginnings markedly lower morning anxiety for younger children and help Upper Primary learners cultivate internal time awareness rather than reactive haste.",
    ],
  },
  {
    slug: "spring-choral-recital-notes",
    category: "Community",
    title: "Songs Beneath the Banyan: Highlights from the Community Evening",
    date: "2026-08-19",
    displayDate: "19 August 2026",
    readTime: "3 min read",
    author: "Mr. David Okafor",
    excerpt:
      "Acoustic folk arrangements and two-part choral pieces brought three generations of Willowbrook families into the courtyard.",
    image: "/images/music-pavilion.jpg",
    imageAlt: "Warm timber music pavilion opening onto the green courtyard",
    body: [
      "With lanterns strung gently beneath the willow canopy and mats spread along the terracotta pavers, seventy-four choir learners performed an intimate evening repertoire spanning Bengali folk songs and contemporary choral rounds.",
      "No microphones were used — allowing young voices and acoustic timber acoustics to carry naturally across the garden.",
    ],
  },
];

export interface SchoolEvent {
  id: string;
  title: string;
  category: "Admissions" | "Academic" | "Arts & Culture" | "Community";
  dateIso: string;
  day: string;
  month: string;
  time: string;
  location: string;
  audience: string;
  description: string;
}

export const SCHOOL_EVENTS: SchoolEvent[] = [
  {
    id: "evt-open-morning-jan",
    title: "Prospective Families Open Morning",
    category: "Admissions",
    dateIso: "2027-01-14",
    day: "14",
    month: "JAN",
    time: "09:15 – 11:00",
    location: "Main Courtyard & Reading Room",
    audience: "Prospective Parents",
    description:
      "An unhurried walk through Early Years and Primary studios followed by tea and conversation with Dr. Nandita Rahman.",
  },
  {
    id: "evt-bilingual-story",
    title: "Evening of Bengali & English Storytellers",
    category: "Arts & Culture",
    dateIso: "2027-01-28",
    day: "28",
    month: "JAN",
    time: "16:30 – 18:00",
    location: "Main Library",
    audience: "Grades 1–5 Families",
    description:
      "Invited authors and parent readers share folk tales and illustrated poetry across both languages.",
  },
  {
    id: "evt-parent-workshop",
    title: "Parent Seminar: Raising Curious Readers",
    category: "Academic",
    dateIso: "2027-02-09",
    day: "09",
    month: "FEB",
    time: "10:00 – 11:30",
    location: "East Seminar Room",
    audience: "Current Parents",
    description:
      "Practical home rhythms for sustaining reading joy without screen fatigue or pressure.",
  },
  {
    id: "evt-ekushey-morning",
    title: "Language & Heritage Morning (Ekushey)",
    category: "Arts & Culture",
    dateIso: "2027-02-21",
    day: "21",
    month: "FEB",
    time: "08:30 – 11:00",
    location: "North Colonnade",
    audience: "Whole School Community",
    description:
      "Student calligraphy displays, poetry recitations, and floral tributes celebrating mother-tongue heritage.",
  },
  {
    id: "evt-garden-harvest",
    title: "Spring Courtyard Planting Day",
    category: "Community",
    dateIso: "2027-03-06",
    day: "06",
    month: "MAR",
    time: "09:00 – 12:00",
    location: "Botanical Teaching Garden",
    audience: "Families & Staff",
    description:
      "Children and parents replenish raised beds with seasonal herbs, native marigolds, and heirloom vegetables.",
  },
  {
    id: "evt-capstone-exhibition",
    title: "Grade 5 Exhibition of Wonder",
    category: "Academic",
    dateIso: "2027-04-22",
    day: "22",
    month: "APR",
    time: "10:00 – 14:00",
    location: "West Atelier & Courtyard",
    audience: "Parents, Guests & Faculty",
    description:
      "Our senior primary learners present culminating independent research monographs, physical models, and dialogues.",
  },
];

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  relation: string;
  note: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t-1",
    quote:
      "In two years at Willowbrook, our daughter shifted from hesitating to raise her hand to keeping a notebook of questions about clouds, poems, and fractions. She wakes up genuinely eager to walk through that courtyard gate.",
    author: "Sadia & Imran Mahmood",
    relation: "Parents of Grade 3 & Seedlings learners",
    note: "Fictional family reflection",
  },
  {
    id: "t-2",
    quote:
      "What sets the school apart is its restraint. There is no noise for the sake of show — only deeply attentive teachers, calm rooms, honest feedback, and a rare respect for Bengali and English equally.",
    author: "Dr. Tariq Hossain",
    relation: "Parent of Grade 5 learner",
    note: "Fictional family reflection",
  },
  {
    id: "t-3",
    quote:
      "As a relocating family, we wanted warmth without lowering academic ambition. Willowbrook balanced both with extraordinary care from our very first morning visit.",
    author: "Claire & Henrik Lindholm",
    relation: "Parents of Grade 2 learner",
    note: "Fictional family reflection",
  },
];

export interface GalleryItem {
  id: string;
  title: string;
  album: "Campus" | "Studios" | "Reading" | "Nature";
  caption: string;
  image: string;
  imageAlt: string;
  aspect: "wide" | "tall" | "square";
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "g-1",
    title: "Morning Arrival in the Courtyard",
    album: "Campus",
    caption: "Warm ivory arches and dappled willow shade greet learners before morning reading.",
    image: "/images/hero-courtyard.jpg",
    imageAlt: "Children walking across a sunlit terracotta school courtyard under a willow tree",
    aspect: "wide",
  },
  {
    id: "g-2",
    title: "The Main Reading Room",
    album: "Reading",
    caption: "Floor-to-ceiling oak bookshelves holding 4,800+ English and Bengali volumes.",
    image: "/images/library-atelier.jpg",
    imageAlt: "Two primary students reading together beside tall arched library windows",
    aspect: "wide",
  },
  {
    id: "g-3",
    title: "Botanical Inquiry Beds",
    album: "Nature",
    caption: "Weekly observational gardening nurtures patience and ecological stewardship.",
    image: "/images/garden-inquiry.jpg",
    imageAlt: "Primary students sketching seedlings in raised terracotta garden beds with a teacher",
    aspect: "wide",
  },
  {
    id: "g-4",
    title: "Watercolour & Clay Atelier",
    album: "Studios",
    caption: "Natural pigments, stoneware clay, and north-facing light in the West Atelier.",
    image: "/images/art-atelier.jpg",
    imageAlt: "Primary students painting with watercolours and shaping clay in a sunlit studio",
    aspect: "wide",
  },
  {
    id: "g-5",
    title: "Sunlit Seminar Classroom",
    album: "Campus",
    caption: "Solid timber tables arranged for dialogue rather than rows of rote instruction.",
    image: "/images/classroom-sunlight.jpg",
    imageAlt: "Serene indoor primary classroom with limewash walls, green arched windows, and oak desks",
    aspect: "wide",
  },
  {
    id: "g-6",
    title: "Music & Creative Pavilion",
    album: "Studios",
    caption: "An open-air timber hall welcoming choral rehearsal, acoustic rhythm, and quiet movement.",
    image: "/images/music-pavilion.jpg",
    imageAlt: "Warm timber music pavilion with xylophone, drums, and guitar opening onto the garden",
    aspect: "wide",
  },
  {
    id: "g-7",
    title: "Science Discovery Table",
    album: "Nature",
    caption: "Magnifying glasses, specimen jars, and field sketchbooks invite hands-on observation.",
    image: "/images/science-discovery.jpg",
    imageAlt: "Children's hands exploring botanical specimens and magnifying glasses on a wooden table",
    aspect: "wide",
  },
  {
    id: "g-8",
    title: "Natural Timber Playground",
    album: "Campus",
    caption: "Shaded climbing logs and grassy lawns encourage unhurried outdoor play.",
    image: "/images/school-playground.jpg",
    imageAlt: "Natural wooden climbing playground shaded by mature banyan and willow trees",
    aspect: "wide",
  },
  {
    id: "g-9",
    title: "The Shaded Colonnade",
    album: "Campus",
    caption: "Warm limewash arches, terracotta planters, and a quiet timber bench along Banyan Walk.",
    image: "/images/colonnade-bench.jpg",
    imageAlt: "Shaded arched colonnade walkway with potted ferns and a wooden bench",
    aspect: "wide",
  },
];

export const PHILOSOPHY_PILLARS = [
  {
    numeral: "01",
    title: "Unhurried Inquiry",
    bengali: "ধীর অনুসন্ধান",
    description:
      "We protect time for deep questions, observation, and genuine comprehension instead of racing through fragmented worksheets.",
  },
  {
    numeral: "02",
    title: "Bilingual Dignity",
    bengali: "দ্বিভাষিক মর্যাদা",
    description:
      "English serves as the fluent bridge to global scholarship while Bengali literature and heritage remain deeply honored at the heart of campus life.",
  },
  {
    numeral: "03",
    title: "The Living Environment",
    bengali: "জীবন্ত পরিবেশ",
    description:
      "Natural light, limewash plaster, timber worktables, and shaded gardens act as a quiet third teacher — inviting calm focus every hour.",
  },
  {
    numeral: "04",
    title: "Whole-Child Stewardship",
    bengali: "সামগ্রিক যত্ন",
    description:
      "Academic rigor stands beside empathy, craft, choral music, physical play, and ethical responsibility toward community and nature.",
  },
];

export const WHY_WILLOWBROOK = [
  {
    index: "I",
    title: "Intentionally Small Cohorts",
    detail:
      "Capped at 18 learners per section with dedicated teaching assistants in Early Years and Lower Primary — every child is genuinely known by name and temperament.",
  },
  {
    index: "II",
    title: "Educators as Craftspeople",
    detail:
      "Our faculty blend advanced pedagogical training with practicing ceramicists, musicians, bilingual writers, and scientists who model lifelong curiosity.",
  },
  {
    index: "III",
    title: "Calm, Transparent Reporting",
    detail:
      "Through our secure Parent Portal, families follow attendance, homework, term notices, and published assessment portfolios without noisy social feeds.",
  },
  {
    index: "IV",
    title: "Rooted Yet International",
    detail:
      "Our curriculum honors Bangladesh's literary and botanical richness while preparing confident global thinkers ready for leading secondary schools worldwide.",
  },
];

export const FACILITIES = [
  {
    title: "The Courtyard & Willow Lawn",
    category: "Architecture",
    description:
      "Shaded by a mature weeping willow and arched limewash colonnades, the central courtyard anchors morning greetings, quiet reading benches, and community recitals.",
    image: "/images/hero-courtyard.jpg",
    imageAlt: "Shaded primary school courtyard with arched colonnades",
  },
  {
    title: "Oak Reading Room & Library",
    category: "Academics",
    description:
      "Houses 4,800+ carefully curated English and Bengali books, low reading alcoves, arched garden windows, and archival inquiry collections.",
    image: "/images/library-atelier.jpg",
    imageAlt: "Oak library reading room bathed in morning light",
  },
  {
    title: "West Art & Ceramics Atelier",
    category: "Studios",
    description:
      "Dedicated studio equipped with north-facing light, kiln access, natural mineral pigments, printmaking rollers, and tactile loose-parts archives.",
    image: "/images/art-atelier.jpg",
    imageAlt: "Sunlit primary school art studio with watercolour tables",
  },
  {
    title: "Botanical Teaching Gardens",
    category: "Ecology",
    description:
      "Raised terracotta beds tended across every grade, supporting composting lessons, pollinator habitats, seasonal harvests, and sketching journals.",
    image: "/images/garden-inquiry.jpg",
    imageAlt: "Raised terracotta garden beds with students sketching seedlings",
  },
  {
    title: "Seminar & Discovery Classrooms",
    category: "Academics",
    description:
      "Breathable, naturally lit learning spaces furnished with solid timber desks arranged for collaborative dialogue and hands-on mathematics.",
    image: "/images/classroom-sunlight.jpg",
    imageAlt: "Bright seminar classroom with wooden furniture and arched green windows",
  },
  {
    title: "Music & Movement Pavilion",
    category: "Performance",
    description:
      "An acoustically warm timber hall for daily rhythm workshops, choir rehearsals, folk ensembles, and gentle indoor movement sessions.",
    image: "/images/music-pavilion.jpg",
    imageAlt: "Open timber music pavilion overlooking green courtyard trees",
  },
  {
    title: "Science Discovery Corner",
    category: "Science",
    description:
      "Equipped with magnifying lenses, botanical specimen jars, soil samples, and open field notebooks for calm empirical inquiry.",
    image: "/images/science-discovery.jpg",
    imageAlt: "Wooden science discovery table with magnifying glasses and pressed leaves",
  },
  {
    title: "Natural Timber Playground",
    category: "Play & Movement",
    description:
      "Thoughtfully crafted balance logs and climbing frames set beneath mature banyan and willow trees beside soft grassy lawns.",
    image: "/images/school-playground.jpg",
    imageAlt: "Shaded outdoor school playground with natural timber structures",
  },
];

export const STUDENT_ACTIVITIES = [
  { name: "Willowbrook Choir", schedule: "Tue & Thu · 13:30", grades: "Grades 2–5", summary: "Two-part choral repertoire blending Bengali folk songs and global acoustic rounds." },
  { name: "Botanical Sketching Guild", schedule: "Wed · 13:30", grades: "Grades 1–5", summary: "Field illustration using graphite, natural ink, and soft watercolour beneath the trees." },
  { name: "Handbuilding Ceramics", schedule: "Mon & Thu · 13:30", grades: "Grades 3–5", summary: "Pinch, coil, and slab vessels inspired by Bengal terracotta craft traditions." },
  { name: "Storytellers & Theatre", schedule: "Tue · 13:30", grades: "Grades 1–5", summary: "Playful improvisation, bilingual script reading, and stage design." },
  { name: "Young Naturalists Club", schedule: "Wed · 13:30", grades: "Sprouts – Grade 4", summary: "Soil science, bird journals, seed saving, and courtyard composting stewardship." },
  { name: "Courtyard Athletics & Yoga", schedule: "Mon & Wed · 14:00", grades: "Grades 1–5", summary: "Non-competitive movement, relay games, balance, and breath awareness." },
];

export const FAQ_ITEMS = [
  {
    id: "adm-1",
    category: "Admissions",
    question: "When does the application window open for 2027–2028?",
    answer:
      "Applications for the 2027–2028 academic session open in late September each year and remain under rolling review until cohorts reach capacity (14–18 learners per section). We encourage families to visit early in the autumn term.",
  },
  {
    id: "adm-2",
    category: "Admissions",
    question: "Does submitting an online application guarantee admission?",
    answer:
      "No. Submitting an application places your child in our careful review queue. Following document verification, our Admissions team invites families for a calm morning conversation and playful observation session before issuing any decision.",
  },
  {
    id: "adm-3",
    category: "Admissions",
    question: "What documents are required during application?",
    answer:
      "You will need a copy of the child's birth certificate, a recent photograph, immunization record, guardian identification, and — for Grades 1–5 applicants — the most recent school progress report where applicable.",
  },
  {
    id: "aca-1",
    category: "Academics",
    question: "How does Willowbrook approach Bengali and English instruction?",
    answer:
      "English is the primary language of inquiry across core subjects, while Bengali heritage, literature, and script mastery are taught as a rich, full-status literary tradition from Early Years through Grade 5.",
  },
  {
    id: "aca-2",
    category: "Academics",
    question: "How are student results and progress shared with parents?",
    answer:
      "Progress is communicated through narrative portfolios, biannual parent conferences, and published term results inside our private Parent Portal. Results are strictly withheld from public view and only released once formally approved by academic leadership.",
  },
  {
    id: "cam-1",
    category: "Campus Life",
    question: "What are the daily school hours?",
    answer:
      "Seedlings and Sprouts run Sunday through Thursday from 08:15 to 12:45. Primary classes (Grades 1–5) run from 08:00 to 14:30, with optional studio clubs concluding at 15:15.",
  },
  {
    id: "fee-1",
    category: "Fees & Policies",
    question: "Are tuition figures shown on this site real?",
    answer:
      "No — all tuition schedules, fee ledgers, contact details, and school statistics presented across this platform are fictional demo values created purely for portfolio demonstration.",
  },
];
