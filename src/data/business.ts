export interface GoogleReview {
  id: number;
  author: string;
  badge?: string;
  rating: number;
  timeAgo: string;
  text: string;
  ownerReply?: {
    text: string;
    timeAgo: string;
  };
}

export interface CoreSpecialty {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  image: string;
}

export interface DifferenceItem {
  number: string;
  title: string;
  description: string;
}

export interface ClinicalService {
  id: string;
  title: string;
  category:
    | "Spine & Nerve"
    | "Joint & Sports Rehab"
    | "Post-Surgery & Pain"
    | "Strength & Conditioning";
  tag: string;
  summary: string;
  approach: string[];
}

export interface RehabProgram {
  number: string;
  title: string;
  focus: string;
  format: string;
  image: string;
  whatWeDo: string;
  whoIsItFor: string;
  whatYouGet: string[];
  goal: string;
}

export interface RecoveryStage3D {
  step: string;
  phase: string;
  machineMode: string;
  frequencyLabel: string;
  title: string;
  subtitle: string;
  description: string;
  metrics: { label: string; value: string }[];
  accentColor: "blue" | "green";
}

export const BUSINESS_INFO = {
  name: "Movement 47 Physiotherapy",
  shortName: "Movement 47",
  tagline: "Make the World Move Better",
  category: "Physical Rehabilitation Center",
  logoPath: "/images/movement47-logo.jpg",
  address: "42A, W Periasamy Rd, R.S. Puram, Coimbatore, Tamil Nadu 641002",
  shortAddress: "42A, W Periasamy Rd, R.S. Puram, Coimbatore - 641002",
  plusCode: "2W7W+2X Coimbatore, Tamil Nadu",
  coordinates: {
    lat: 11.0126021,
    lng: 76.9474396,
  },
  phoneDisplay: "+91 93611 05674",
  phoneLocal: "093611 05674",
  phoneHref: "tel:+919361105674",
  whatsappHref:
    "https://wa.me/919361105674?text=Hello%20Movement%2047%20Physiotherapy%2C%20I%20would%20like%20to%20book%20an%20appointment.",
  smsHref:
    "sms:+919361105674?body=Hello%20Movement%2047%20Physiotherapy%2C%20I%20would%20like%20to%20book%20an%20appointment.",
  googleMapsUrl:
    "https://www.google.com/maps/place/Movement+47+Physiotherapy/@11.0126021,76.9474396,17z/data=!3m1!4b1!4m6!3m5!1s0x3ba859e15663b9dd:0x5740adb4c184232f!8m2!3d11.0126021!4d76.9474396!16s%2Fg%2F11yr_tvlwr?hl=en-IN",
  googleMapsEmbedUrl:
    "https://maps.google.com/maps?q=Movement%2047%20Physiotherapy%2C%2042A%2C%20W%20Periasamy%20Rd%2C%20R.S.%20Puram%2C%20Coimbatore&t=&z=16&ie=UTF8&iwloc=&output=embed",
  hoursSummary: "Monday – Saturday : 9:00 AM – 7:00 PM | Sunday : Closed",
  hoursList: [
    { day: "Monday", hours: "6:00 AM – 7:00 PM" },
    { day: "Tuesday", hours: "6:00 AM – 7:00 PM" },
    { day: "Wednesday", hours: "6:00 AM – 7:00 PM" },
    { day: "Thursday", hours: "6:00 AM – 7:00 PM" },
    { day: "Friday", hours: "6:00 AM – 7:00 PM" },
    { day: "Saturday", hours: "6:00 AM – 7:00 PM" },
    { day: "Sunday", hours: "Closed" },
  ],
  rating: "5.0",
  totalReviews: 20,
  founders: [
    {
      name: "Akhilan",
      role: "Co-Founder · Physiotherapist & Exercise & Sports Scientist",
      bio: "Unites clinical rehabilitation with sports science telemetry—transforming painful movement patterns into measurable strength, joint control, and athletic readiness.",
    },
    {
      name: "Elakkiyaa Vijayakumar",
      role: "Co-Founder · Physiotherapist",
      bio: "Known for crystal-clear root-cause diagnosis, compassionate coaching, and structured spine, shoulder, and post-surgical programs that help patients move fearlessly.",
    },
  ],
  socials: [
    {
      label: "Instagram (@movement47physio)",
      href: "https://www.instagram.com/movement47physio/",
    },
    {
      label: "Instagram Tamil (@movement47physiotamil)",
      href: "https://www.instagram.com/movement47physiotamil/",
    },
  ],
  bioParagraphs: [
    "We are physiotherapists — and relentless believers in human resilience. Your body is not fragile; given precision diagnosis, honest education, and progressive loading, it adapts, heals, and comes back stronger than before injury.",
    "Founder Akhilan (Physiotherapist & Exercise and Sports Scientist) and Co-Founder Elakkiyaa (Physiotherapist) built Movement 47 in R.S. Puram to replace short-lived passive fixes with modern equipment, 1-on-1 clinical coaching, and a clear roadmap back to fearless everyday movement.",
  ],
};

export const MARQUEE_CAPABILITIES = [
  "STRENGTH",
  "MOBILITY",
  "STABILITY",
  "FLEXIBILITY",
  "ENDURANCE",
  "SPEED",
  "AGILITY",
  "BALANCE",
  "COORDINATION",
  "REACTION TIME",
  "POWER",
  "LOAD TOLERANCE",
  "JOINT CONTROL",
  "PAIN-FREE MOTION",
];

export const REVIEW_TOPICS = [
  { label: "Physiotherapy", count: 4 },
  { label: "Patient Care", count: 4 },
  { label: "Treatment", count: 4 },
  { label: "New Clinic", count: 3 },
  { label: "Targeted Exercises", count: 2 },
  { label: "Tailored Treatment", count: 2 },
  { label: "Modern Equipment", count: 2 },
  { label: "Pain Relief", count: 2 },
  { label: "Clear Explanations", count: 2 },
  { label: "Comfortable Atmosphere", count: 2 },
];

export const RECOVERY_STAGES_3D: RecoveryStage3D[] = [
  {
    step: "01",
    phase: "DIAGNOSTIC SCAN",
    machineMode: "3D Biomechanics & Force Mapping",
    frequencyLabel: "PHASE 01 · ROOT CAUSE",
    title: "Pinpoint the True Source of Pain",
    subtitle: "Precision joint, nerve & load evaluation",
    description:
      "Before touching an exercise or modality, we map how your spine, joints, and muscles share load—revealing why tissue got irritated instead of masking symptoms.",
    metrics: [
      { label: "Assessment", value: "1-on-1 Full Body" },
      { label: "Clarity", value: "Plain-English Plan" },
      { label: "Target", value: "Root Cause First" },
    ],
    accentColor: "blue",
  },
  {
    step: "02",
    phase: "MODALITY ASSIST",
    machineMode: "Electro-Thermal & Tissue Decompression Unit",
    frequencyLabel: "PHASE 02 · PAIN RESET",
    title: "Calm Irritation & Unlock Joint Space",
    subtitle: "Modern clinical equipment + gentle mobilization",
    description:
      "Using our clean, modern physiotherapy console alongside targeted manual cues, we reduce acute guarding and restore comfortable joint range so active training can begin immediately.",
    metrics: [
      { label: "Modality", value: "Precision Pain Reset" },
      { label: "Comfort", value: "Guided & Gentle" },
      { label: "Outcome", value: "Immediate Mobility" },
    ],
    accentColor: "green",
  },
  {
    step: "03",
    phase: "PROGRESSIVE LOAD",
    machineMode: "Kinetic Resistance & Neuromuscular Rig",
    frequencyLabel: "PHASE 03 · REBUILD",
    title: "Retrain Muscle Control & Tissue Capacity",
    subtitle: "Pre-planned, milestone-tracked sessions",
    description:
      "Every rep is calibrated to your healing stage—building resilient tendons, disc-supporting core endurance, and proper lifting mechanics across each milestone.",
    metrics: [
      { label: "Protocol", value: "Tailored Progression" },
      { label: "Tracking", value: "Session Milestones" },
      { label: "Science", value: "Sports Physio Led" },
    ],
    accentColor: "blue",
  },
  {
    step: "04",
    phase: "PEAK MOTION",
    machineMode: "Return-to-Life & Sport Readiness",
    frequencyLabel: "PHASE 04 · INDEPENDENCE",
    title: "Move, Lift & Live Without Fear",
    subtitle: "Long-term independence beyond the clinic",
    description:
      "Graduate with full movement confidence—whether returning to pain-free desk hours, lifting weights, calisthenics, or post-surgical daily freedom.",
    metrics: [
      { label: "Confidence", value: "Zero Fear of Pain" },
      { label: "Freedom", value: "Self-Managed Tools" },
      { label: "Mission", value: "Move Better Daily" },
    ],
    accentColor: "green",
  },
];

export const GOOGLE_REVIEWS: GoogleReview[] = [
  {
    id: 1,
    author: "niranjan cit",
    badge: "Local Guide · 27 reviews · 2 photos",
    rating: 5,
    timeAgo: "5 months ago",
    text: "After my spinal injury and surgery , I wasn’t sure how my recovery journey would go, but meeting Ilekiya and Akilan changed everything. They celebrated every small milestone with me. Thanks to their dedication and expertise, I’ve regained strength and hope. I’m truly grateful to both of them for being such an important part of my recovery. All my sessions were planned prior and exercises targeted strength and overall recovery very well .",
    ownerReply: {
      text: "Thankyou niranjan for your valuable feedback",
      timeAgo: "5 months ago",
    },
  },
  {
    id: 2,
    author: "Dhanuu",
    badge: "4 reviews",
    rating: 5,
    timeAgo: "6 months ago",
    text: "I had been struggling with left shoulder pain due to a rotator cuff issue for many years. After visiting Dr. Elakkiya, I finally started seeing real improvement. She is very knowledgeable, friendly, and takes the time to explain everything clearly. Within almost 15 sessions, I noticed a significant reduction in pain and a big improvement in my shoulder movement. The exercises and treatment were tailored to my condition, and the progress has been very encouraging. Thank you, Dr. Elakkiya, for your support and guidance throughout my recovery. I highly recommend this clinic to anyone dealing with long-term pain or looking for quality treatment.",
  },
  {
    id: 3,
    author: "Mujifur Rahman",
    badge: "4 reviews",
    rating: 5,
    timeAgo: "8 months ago",
    text: "I have been working as a software engineer for nearly 20 years, so I spend a lot of time sitting and working on a desktop. For the last 2 years, I had been suffering from neck pain, and because of that, I even stopped going to the gym. A few months ago, I joined Rehab with Elakkiya madam, and it has really helped me a lot. She explained my problem clearly, gave me the right exercises and workout plan, and also supported me mentally throughout the recovery. Now I can see a very good improvement, and I’m able to do workouts on my own with more confidence. Thank you so much for the guidance and support. I would highly recommend her to anyone facing neck pain or similar issues.",
  },
  {
    id: 4,
    author: "Siranjeevi mohan",
    badge: "4 reviews",
    rating: 5,
    timeAgo: "9 months ago",
    text: "I have lower back pain. Specifically has the mild disc pulge in L4, L5. Have seen many familiar ortho doctors. But no improvement. Then went for this physiotherapy center. Here they are treating us with simple excercises only. Now feeling great improvement. It's tooks nearly 45 days only. Thanks to therapist Elakkiya Vijayakumar.",
  },
  {
    id: 5,
    author: "Sarathy MS",
    badge: "6 reviews",
    rating: 5,
    timeAgo: "7 months ago",
    text: "If you are looking for a great, science-based and comprehensive physiotherapy treatment, Movement 47 Physiotherapy is the solution. Physiotherapist Elakiyaa is very generous and their treatment really gives tremendous result. I met with an accident 2 years ago and my right ankle got injured badly. Now after a month of their physiotherapy my condition has improved significantly and I'm very satisfied with it.",
  },
  {
    id: 6,
    author: "Gopinath A",
    badge: "2 reviews",
    rating: 5,
    timeAgo: "9 months ago",
    text: "I do calisthenics and weight training. My fear of injury used to increase whenever I pushed my limits due to some minor symptoms in my knee. But I always loved pushing my limits. With every session here, my confidence improved. I learned proper techniques and proper loading. Now I am able to push my limits without any fear of injury.",
  },
  {
    id: 7,
    author: "GOBINATHA VARMAN",
    badge: "Local Guide · 18 reviews · 128 photos",
    rating: 5,
    timeAgo: "10 months ago",
    text: "Excellent physiotherapy clinic! The clinic is neat, clean, and well-maintained. The therapist is very professional, friendly, and explains each treatment clearly. I felt comfortable and confident from the first session itself. Great care, modern equipment, and positive results. Highly recommended for anyone looking for quality physiotherapy treatment. 👏💯",
  },
  {
    id: 8,
    author: "Usha Krishnan",
    badge: "6 reviews",
    rating: 5,
    timeAgo: "10 months ago",
    text: "Very satisfied with the service here..The therapists akhil and elakiyaa were skilled and made me feel comfortable during every session. They tracked my progress and adjusted the plan as needed. Great communication and excellent results.",
  },
  {
    id: 9,
    author: "Karthikeyan Kuttalam",
    badge: "3 reviews",
    rating: 5,
    timeAgo: "6 months ago",
    text: "Thanks, Elakkiya. I really appreciate the way you treated me. You were very friendly and supportive, and that itself gave me a lot of confidence and positive energy as a patient. I’m feeling much better now, and I’m truly grateful for your care. Thank you so much.",
  },
  {
    id: 10,
    author: "Kavin",
    badge: "2 reviews",
    rating: 5,
    timeAgo: "3 months ago",
    text: "Excellent treatment. They find root cause and Customised treatment for cure them.",
  },
  {
    id: 11,
    author: "Brindha Tb",
    badge: "2 reviews",
    rating: 5,
    timeAgo: "10 months ago",
    text: "The therapist is polite patient and knowledgeable treatment quality is excellent thanks to elakkiya madam",
  },
  {
    id: 12,
    author: "Pushupa Selvam",
    badge: "1 review",
    rating: 5,
    timeAgo: "10 months ago",
    text: "Professional care center . Pain relief recovery section Thank you so much to elakkiya madam",
  },
  {
    id: 13,
    author: "sekarsidhan SEKAR",
    badge: "1 review",
    rating: 5,
    timeAgo: "10 months ago",
    text: "Recommended physiotherapy centre for quick recovery Friendly staff",
  },
  {
    id: 14,
    author: "Nanidhini Nani",
    badge: "2 reviews",
    rating: 5,
    timeAgo: "10 months ago",
    text: "Excellent care elakkiya madam friendly approach thanks to movement 47",
  },
  {
    id: 15,
    author: "Shanthi",
    badge: "1 review",
    rating: 5,
    timeAgo: "10 months ago",
    text: "Good consultant and effective treatment Thanks to akilan sir",
  },
  {
    id: 16,
    author: "Balu Thulasi",
    badge: "2 reviews",
    rating: 5,
    timeAgo: "10 months ago",
    text: "Akilan sir thank you felt confident and comfortable☺️",
  },
  {
    id: 17,
    author: "Susi Nani",
    badge: "1 review · 4 photos",
    rating: 5,
    timeAgo: "10 months ago",
    text: "New clinic with modern equipment Super",
  },
  {
    id: 18,
    author: "Senthamil Selvan",
    badge: "2 reviews",
    rating: 5,
    timeAgo: "10 months ago",
    text: "It's very good",
  },
  {
    id: 19,
    author: "tamil selvi",
    badge: "1 review",
    rating: 5,
    timeAgo: "10 months ago",
    text: "Nice",
  },
  {
    id: 20,
    author: "Sugu R",
    badge: "1 review",
    rating: 5,
    timeAgo: "10 months ago",
    text: "5-star Google rating.",
  },
];

export const CORE_SPECIALTIES: CoreSpecialty[] = [
  {
    number: "01",
    title: "Spine, Back & Disc Care",
    subtitle: "Targeted Loading · Lasting Relief",
    description:
      "Turn stubborn lower back tightness and L4–L5 disc bulges around with calibrated movement progressions—replacing endless bed rest with resilient spinal strength.",
    highlights: ["L4–L5 Disc Bulge Rehab", "Smart Spine Loading", "Flare-Up Prevention"],
    image: "/images/spine-mobility.png",
  },
  {
    number: "02",
    title: "Neck Pain & Desk Posture Rehab",
    subtitle: "Built for Long Screens & Active Days",
    description:
      "Reclaim pain-free neck rotation and upper-back stamina after years of desk work—while building the strength to get back to gym sessions with complete confidence.",
    highlights: ["Cervical Mobility", "Postural Stamina", "Return to Gym Lifting"],
    image: "/images/hero-clinic.png",
  },
  {
    number: "03",
    title: "Shoulder & Rotator Cuff Care",
    subtitle: "Smooth Overhead Range & Power",
    description:
      "Resolve lingering rotator cuff irritation and shoulder stiffness through progressive tendon loading and scapular control—designed to deliver measurable relief session by session.",
    highlights: ["Rotator Cuff Loading", "Overhead Control", "Sleep-Comfort Recovery"],
    image: "/images/spine-mobility.png",
  },
  {
    number: "04",
    title: "Post-Surgery & Spinal Injury Rehab",
    subtitle: "Structured Milestones · Renewed Strength",
    description:
      "Every post-operative session is pre-planned around healing timelines and functional goals—celebrating each milestone while rebuilding strength, balance, and independence.",
    highlights: ["Pre-Planned Roadmaps", "Milestone Tracking", "Guided Strength Return"],
    image: "/images/clinic-equipment.png",
  },
  {
    number: "05",
    title: "Knee, Sports & Calisthenics Rehab",
    subtitle: "Technique Precision · Zero Fear",
    description:
      "Bridge physiotherapy and sports science to eliminate training-related knee fear—dialing in squat mechanics, joint load tolerance, and high-confidence performance.",
    highlights: ["Calisthenics & Weights", "Load Calibration", "Fear-Free Training"],
    image: "/images/rehab-strength.png",
  },
  {
    number: "06",
    title: "Ankle & Lower-Limb Recovery",
    subtitle: "Steady Stride · Agile Balance",
    description:
      "Rebuild stiff, post-accident ankles and recurring sprains into dependable joints through evidence-based range restoration, single-leg stability, and gait control.",
    highlights: ["Post-Trauma Ankle Rehab", "Dynamic Balance", "Run & Walk Readiness"],
    image: "/images/rehab-strength.png",
  },
];

export const DIFFERENCE_ITEMS: DifferenceItem[] = [
  {
    number: "01",
    title: "Root-Cause Diagnostic Clarity",
    description:
      "We investigate the full movement chain—spine, hips, shoulders, and load habits—so you know exactly why discomfort started and how every exercise fixes it.",
  },
  {
    number: "02",
    title: "Active Recovery Over Passive Fixes",
    description:
      "Instead of keeping you dependent on temporary modalities, we pair modern equipment with progressive movement that rewires strength and joint resilience.",
  },
  {
    number: "03",
    title: "Physiotherapy + Sports Science",
    description:
      "Co-founded by a Physiotherapist & Sports Scientist and a specialist Physiotherapist, every plan bridges clinical pain relief all the way to peak physical capacity.",
  },
  {
    number: "04",
    title: "Pre-Planned Session Roadmaps",
    description:
      "No guesswork when you walk in. Every appointment follows a structured milestone plan tuned dynamically as your mobility and strength climb.",
  },
  {
    number: "05",
    title: "Clear, Supportive Communication",
    description:
      "Patients consistently highlight how clearly every scan, posture cue, and exercise is explained—turning anxiety into confidence from day one.",
  },
  {
    number: "06",
    title: "Clean Clinic & Modern Rehab Tech",
    description:
      "Step into a spotless, uplifting R.S. Puram studio outfitted with modern physiotherapy and strength equipment built for precision progression.",
  },
  {
    number: "07",
    title: "Custom-Fit to Your Work & Training",
    description:
      "Whether your week means 10-hour coding sprints or heavy calisthenics sets, your rehab translates directly into the movements you care about most.",
  },
  {
    number: "08",
    title: "Dedicated 1-on-1 Coaching",
    description:
      "Focused guidance with Akhilan and Elakkiyaa in a welcoming, encouraging atmosphere where every small recovery win is tracked and celebrated.",
  },
];

/* Clinical Services titles are preserved to keep Clinical Services headings consistent */
export const CLINICAL_SERVICES: ClinicalService[] = [
  {
    id: "lower-back-disc",
    title: "Pain Management",
    category: "Spine & Nerve",
    tag: "Spine Care",
    summary:
      "Targeted spinal loading and mobility progressions engineered to resolve stubborn lower back pain and L4–L5 disc irritation without passive dependency.",
    approach: [
      "Root-cause mechanical spine mapping",
      "Progressive lumbar stability & hip mobility",
      "Confident sitting, bending & lifting habits",
    ],
  },
  {
    id: "neck-cervical",
    title: "ACL Injury Rehabitation",
    category: "Spine & Nerve",
    tag: "Cervical Care",
    summary:
      "Built for desktop professionals battling chronic neck stiffness—restoring pain-free rotation, posture endurance, and confident gym return.",
    approach: [
      "Deep cervical & thoracic mobility drills",
      "Practical workstation posture resets",
      "Guided return to upper-body workouts",
    ],
  },
  {
    id: "sciatica-nerve",
    title: "Low Back Pain",
    category: "Spine & Nerve",
    tag: "Nerve Care",
    summary:
      "Gentle neural glides paired with core stability to quiet radiating leg discomfort, tingling, and movement apprehension.",
    approach: [
      "Symptom-guided nerve mobility progressions",
      "Directional preference movement therapy",
      "Sustainable flare-up prevention plan",
    ],
  },
  {
    id: "rotator-cuff",
    title: "Strength & Conditioning",
    category: "Joint & Sports Rehab",
    tag: "Shoulder Care",
    summary:
      "Restore smooth, pain-free overhead motion for long-standing rotator cuff pain, impingement, and shoulder weakness.",
    approach: [
      "Targeted rotator cuff tendon loading",
      "Scapular control & ribcage mobility",
      "Painless strength across daily & gym reach",
    ],
  },
  {
    id: "knee-loading",
    title: "Shoulder & Rotator Cuff Rehab",
    category: "Joint & Sports Rehab",
    tag: "Knee & Sport",
    summary:
      "Turn training hesitation into fearless performance through dialed-in squat mechanics, tendon conditioning, and progressive knee loading.",
    approach: [
      "Biomechanical technique optimization",
      "Calibrated quad, hamstring & hip loading",
      "Confident return to calisthenics & weights",
    ],
  },
  {
    id: "ankle-recovery",
    title: "Post-Surgical Rehabilitation",
    category: "Joint & Sports Rehab",
    tag: "Lower Limb",
    summary:
      "Science-backed recovery for lingering accident injuries, sprains, and stiff ankles—rebuilding range, balance, and confident stride power.",
    approach: [
      "Dorsiflexion & calf complex rebuilding",
      "Single-leg proprioception & agility drills",
      "Walk, jog & impact readiness checks",
    ],
  },
  {
    id: "post-spinal-surgery",
    title: "Lipedema & Lymphedema Care",
    category: "Post-Surgery & Pain",
    tag: "Post-Op Rehab",
    summary:
      "Pre-planned, milestone-driven post-surgical recovery designed to restore walking stability, core strength, and everyday hope step by step.",
    approach: [
      "Surgeon-aligned phased recovery roadmap",
      "Safe gait, transfer & core reactivation",
      "Continuous strength & milestone tracking",
    ],
  },
];

export const REHAB_PROGRAMS: RehabProgram[] = [
  {
    number: "01",
    title: "Spine & L4–L5 Disc Recovery Track",
    focus: "Lumbar Resilience & Pain-Free Motion",
    format: "In-Clinic 1-on-1 · Mon–Sat",
    image: "/images/spine-mobility.png",
    whatWeDo:
      "We pinpoint the exact postures and loading patterns irritating your lumbar spine, then guide you through progressive exercises that decompress sensitivity and build durable core armor.",
    whoIsItFor:
      "Anyone navigating L4–L5 disc bulges, persistent lower back stiffness, or recurring flare-ups after trying temporary passive treatments.",
    whatYouGet: [
      "Comprehensive mechanical spine assessment",
      "Tailored daily movement & core stability plan",
      "Smart sitting, sleeping & lifting habits",
      "Tracked recovery milestones over 4–8 weeks",
    ],
    goal: "Move, bend, and live freely with a strong, fearless back.",
  },
  {
    number: "02",
    title: "Desk-Worker Neck & Posture Rebuild",
    focus: "Cervical Relief & Gym Comeback",
    format: "In-Clinic Guided + Home Plan",
    image: "/images/hero-clinic.png",
    whatWeDo:
      "We undo years of desktop cervical strain by restoring thoracic mobility, deep neck stamina, and upper-back strength—then transition you safely back to regular workouts.",
    whoIsItFor:
      "Software engineers, creators, and desk professionals sidelined from fitness or productivity by stubborn neck pain.",
    whatYouGet: [
      "Clear root-cause diagnosis & desk posture audit",
      "Quick 5-minute workday mobility resets",
      "Progressive upper-body strength plan",
      "Confidence to lift and train independently",
    ],
    goal: "Comfortable workdays and unstoppable workout momentum.",
  },
  {
    number: "03",
    title: "Shoulder & Rotator Cuff Restoration",
    focus: "Overhead Range & Joint Power",
    format: "In-Clinic Progressive Loading",
    image: "/images/spine-mobility.png",
    whatWeDo:
      "We rebuild irritated rotator cuff tendons and scapular stabilizers using calibrated resistance—moving systematically from gentle relief to strong overhead control.",
    whoIsItFor:
      "Patients dealing with long-term rotator cuff pain, frozen shoulder stiffness, or overhead weakness.",
    whatYouGet: [
      "Joint range & cuff strength baseline check",
      "Structured 15-session milestone roadmap",
      "Clear explanation of every movement cue",
      "Long-term shoulder maintenance plan",
    ],
    goal: "Smooth, confident shoulder motion in work, sleep, and sport.",
  },
  {
    number: "04",
    title: "Post-Surgery & Spinal Recovery",
    focus: "Phased Post-Op Strength & Hope",
    format: "Pre-Planned 1-on-1 Sessions",
    image: "/images/clinic-equipment.png",
    whatWeDo:
      "Every appointment is mapped ahead of time around surgical guidelines—rebuilding walking control, foundational strength, and daily independence milestone by milestone.",
    whoIsItFor:
      "Patients recovering from spinal injury, spine surgery, or orthopedic procedures seeking dedicated, encouraging guidance.",
    whatYouGet: [
      "Pre-planned progressive session roadmap",
      "Guided gait & strength restoration",
      "Encouraging milestone celebration & tracking",
      "Safe coordination with healing timelines",
    ],
    goal: "Turn surgical recovery into renewed strength and everyday independence.",
  },
  {
    number: "05",
    title: "Calisthenics, Knee & Sports Loading",
    focus: "Technique Mastery & Injury Resilience",
    format: "Sports Science + Physio Track",
    image: "/images/rehab-strength.png",
    whatWeDo:
      "Blending physiotherapy with sports science, we sharpen your squat, lunge, and landing mechanics while progressively increasing knee and tendon load tolerance.",
    whoIsItFor:
      "Calisthenics athletes, weight lifters, runners, and active movers held back by knee symptoms or fear of re-injury.",
    whatYouGet: [
      "Detailed movement & technique screening",
      "Progressive load-calibration protocol",
      "Fear-of-injury coaching & confidence building",
      "Performance benchmarks for safe progression",
    ],
    goal: "Push your physical limits with smart technique and zero hesitation.",
  },
  {
    number: "06",
    title: "Ankle & Lower-Limb Stability",
    focus: "Mobility, Balance & Stride Power",
    format: "In-Clinic Active Rehab",
    image: "/images/rehab-strength.png",
    whatWeDo:
      "We unlock stiff ankle joints, rebuild calf-foot power, and sharpen single-leg balance so lingering post-accident or sprain deficits finally disappear.",
    whoIsItFor:
      "Individuals with persistent ankle pain, post-trauma stiffness, or instability during walking and sport.",
    whatYouGet: [
      "Ankle range & gait mechanics check",
      "Targeted balance & lower-limb drills",
      "Modern clinic equipment progression",
      "Confident walking, running & agility return",
    ],
    goal: "Transform lingering ankle weakness into rock-solid stability.",
  },
];
