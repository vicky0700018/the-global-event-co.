import logoLight from "@/assets/logo-horizontal.png.asset.json";
import logoDark from "@/assets/logo-black.png.asset.json";
import heroStage from "@/assets/hero-wedding-stage.jpg";
import heroDestination from "@/assets/hero-destination-wedding.jpg";
import heroGala from "@/assets/hero-corporate-gala.jpg";
import concert from "@/assets/event-concert.jpg";
import birthday from "@/assets/event-birthday.jpg";
import table from "@/assets/decor-reception-table.jpg";
import haldi from "@/assets/decor-haldi.jpg";
import venueBefore from "@/assets/venue-before.jpg";
import venueAfter from "@/assets/venue-after.jpg";
import type { SiteContent } from "./site-types";

// Built-in starting content. Anything saved from the admin panel replaces the matching key.
// Contact details below are placeholders: set the real ones in Admin > Brand & SEO Settings.
export const SITE_DEFAULTS: SiteContent = {
  brand: {
    name: "The Global Event Management Company",
    short: "The Global",
    tagline: "DREAM ✦ PLAN ✦ CELEBRATE",
    logoLight: logoLight.url,
    logoDark: logoDark.url,
    footerBlurb:
      "Complete event planning, decor and on-ground management for weddings, corporate events, concerts and celebrations, anywhere you want to celebrate.",
    credit: "Designed and development by SOSynch Ai Tech",
  },
  seo: {
    title: "The Global Event Management Company — Dream ✦ Plan ✦ Celebrate",
    description:
      "The Global Event Management Company plans, designs and manages luxury weddings, destination weddings, corporate events, concerts and celebrations.",
  },
  contact: {
    contactPerson: "our planning team",
    phone: "+91 00000 00000",
    secondaryPhone: "",
    whatsapp: "910000000000",
    whatsappMessage: "Hello The Global team, I would like to enquire about your event services.",
    email: "hello@example.com",
    instagram: "https://www.instagram.com/",
    instagramHandle: "@theglobalevents",
    facebook: "",
    youtube: "",
    address: "Your studio address goes here",
    shortAddress: "Studio address",
    mapQuery: "India",
    openDaily: "Open Daily: 10:00 AM – 9:00 PM",
  },
  hours: [
    { id: "h1", day: "Monday – Friday", time: "10:00 AM – 8:00 PM" },
    { id: "h2", day: "Saturday", time: "10:00 AM – 9:00 PM" },
    { id: "h3", day: "Sunday", time: "By appointment" },
  ],
  hero: { slideInterval: 5000 },
  slides: [
    { id: "s1", image: heroStage, alt: "Grand floral wedding stage lit in warm gold" },
    { id: "s2", image: heroDestination, alt: "Destination wedding ceremony by a lakeside palace" },
    { id: "s3", image: heroGala, alt: "Corporate gala dinner with stage and lighting" },
    { id: "s4", image: concert, alt: "Live concert stage with golden lighting" },
    { id: "s5", image: venueAfter, alt: "Ballroom reception with ceiling drapery and chandeliers" },
  ],
  homeStory: {
    eyebrow: "Your Story & Our Vision",
    title: "Modern & Professional",
    subtitle: "Thoughtfully Planned. Beautifully Designed. Flawlessly Executed.",
    badge: "Dream ✦ Plan ✦ Celebrate",
    quote: "Inspired by Ideas. Driven by Excellence.",
    quoteAuthor: "— The Global Team",
    image: logoLight.url,
    feature1Title: "From Local Roots to Global Celebrations",
    feature1Text:
      "From intimate family functions to large destination events, we bring the same care, planning and production quality wherever your celebration takes us.",
    feature2Title: "Trust & Integrity",
    feature2Text: "Building lasting relationships through honesty and commitment.",
    storyHeading: "The Global Story",
    storyText:
      "Every great celebration begins with a dream. The Global Event Management Company was founded on one belief: an event should feel like the people it celebrates, not like a catalogue. We plan, design and manage every detail so you can be fully present for the moments that matter.",
    missionLabel: "Our Mission",
    missionText:
      "To turn ideas into extraordinary experiences through thoughtful planning, creative design and flawless execution, built on trust, transparency and attention to detail.",
    visionLabel: "Our Vision",
    visionText:
      "To redefine the art of celebration through creativity, trust and excellence, creating experiences that become timeless memories.",
    pillarsHeading: "Our Three Pillars of Excellence",
  },
  pillars: [
    {
      id: "p1",
      title: "Creativity & Innovation",
      text: "We transform ideas into extraordinary experiences through thoughtful planning, unique concepts and creative execution.",
    },
    {
      id: "p2",
      title: "Precision & Excellence",
      text: "From the smallest detail to the grandest celebration, we strive for perfection through meticulous planning and seamless execution.",
    },
    {
      id: "p3",
      title: "Passion & Commitment",
      text: "Driven by passion and dedication, we go beyond expectations to create meaningful and unforgettable celebrations.",
    },
  ],
  services: [
    {
      id: "sv1",
      title: "Event Management",
      description:
        "Our complete event management ensures every part of your celebration runs smoothly. We manage on-ground setup, stage schedules, sound systems, guest hospitality, vendor coordination and team management so you can enjoy every moment stress-free.",
    },
    {
      id: "sv2",
      title: "Event Planning",
      description:
        "Good planning is the foundation of a memorable event. We create detailed schedules, manage budgets, negotiate with vendors and design creative themes to make your celebration special from start to finish.",
    },
    {
      id: "sv3",
      title: "Decor",
      description:
        "We transform event spaces into beautiful environments. From realistic 3D designs to on-ground setup, our team creates custom stages, entry gates, table centerpieces, mood lighting and grand backdrops.",
    },
    {
      id: "sv4",
      title: "Venue",
      description:
        "Finding the right venue sets the perfect mood for your celebration. We help you explore and book heritage palaces, beachside resorts, private lawns and luxury banquet halls at the best rates.",
    },
    {
      id: "sv5",
      title: "Photograph/Videography",
      description:
        "Capture your most precious memories with beautiful photos and films. Our team records candid emotions, ceremonies, drone views and highlight reels for you to cherish forever.",
    },
    {
      id: "sv6",
      title: "Catering",
      description:
        "Delight your guests with delicious food and drinks. We organise customised menus featuring regional dishes, live food counters, fresh beverage bars and warm hospitality.",
    },
    {
      id: "sv7",
      title: "Outfits",
      description:
        "Look your best for every function. Our styling team helps with outfit selection, matching colours across ceremonies, jewellery pairing and on-day assistance.",
    },
  ],
  events: [
    {
      id: "ev1",
      title: "Wedding",
      description:
        "From traditional ceremonies under beautiful mandaps to grand multi-day destination weddings, we manage every ritual and tradition smoothly with care.",
    },
    {
      id: "ev2",
      title: "Social",
      description:
        "Celebrate life's meaningful milestones with style and warmth. We design memorable family events with themed decor, great food, lively entertainment and smooth hosting.",
    },
    {
      id: "ev3",
      title: "Sports",
      description:
        "Energetic sports events delivered with precision. We manage ground branding, audio and scoreboards, prize distributions and guest management.",
    },
    {
      id: "ev4",
      title: "Concert",
      description:
        "Exciting live shows with high-quality sound, concert lighting, stage setups, artist management and smooth crowd entry.",
    },
    {
      id: "ev5",
      title: "Corporate",
      description:
        "Professional event management for your business. We deliver modern audio-visual setups, stage designs, executive hospitality and corporate award functions.",
    },
    {
      id: "ev6",
      title: "Social Gathering",
      description:
        "Bring friends and families together in welcoming settings. We arrange delicious food, warm lighting, fun games and photo booths for get-togethers of all sizes.",
    },
  ],
  beforeAfter: {
    eyebrow: "Venue Transformations",
    title: "From Empty Hall to Grand Celebration Stage",
    subtitle:
      "See how our team turns empty venues into beautiful event setups with lighting, fresh flowers and custom decor.",
    before: venueBefore,
    after: venueAfter,
  },
  beforeAfterStats: [
    { id: "b1", value: "11 Hours", label: "Overnight Setup" },
    { id: "b2", value: "4,000+", label: "Fresh Flowers" },
    { id: "b3", value: "100% Custom", label: "Stage & Drapery" },
    { id: "b4", value: "36 Members", label: "On-Ground Team" },
  ],
  process: [
    {
      id: "pr1",
      title: "Consultation",
      text: "We listen to your story, guest list, budget and non-negotiables.",
    },
    {
      id: "pr2",
      title: "Planning",
      text: "Venues, vendors, budgets and a master timeline you can actually read.",
    },
    {
      id: "pr3",
      title: "Design",
      text: "Mood boards, colour palettes and decor layouts approved before we build.",
    },
    {
      id: "pr4",
      title: "Execution",
      text: "Our crews take over the venue while you get ready in peace.",
    },
    {
      id: "pr5",
      title: "Celebration",
      text: "You stay a guest at your own event. We handle everything else.",
    },
  ],
  pages: {
    about: {
      eyebrow: "Dream ✦ Plan ✦ Celebrate",
      title: "Where Celebrations Become Stories",
      subtitle:
        "At The Global, we help you create a beautiful and memorable event. For us, your celebration is just like our own.",
      image: heroDestination,
    },
    services: {
      eyebrow: "Complete Event Planning & Decor",
      title: "Our Event Services",
      subtitle:
        "From first design ideas to smooth execution on your big day, every service is delivered with care and quality.",
      image: heroStage,
    },
    portfolio: {
      eyebrow: "Our Signature Works",
      title: "The Event Portfolio",
      subtitle:
        "A curated selection of our stage concepts, floral installations, destination events and productions.",
      image: venueAfter,
    },
    gallery: {
      eyebrow: "Event Photo Gallery",
      title: "Event Photo Gallery",
      subtitle:
        "Photos of our decor, flower arrangements, grand entries and celebration stages.",
      image: table,
    },
    testimonials: {
      eyebrow: "Clients & Families",
      title: "Real Stories from Happy Families",
      subtitle:
        "See what clients and their families say about trusting The Global to design and manage their special day.",
      image: heroDestination,
    },
    packages: {
      eyebrow: "Pricing & Value",
      title: "Packages & Investment Planner",
      subtitle:
        "Transparent costing, customised tiers and instant budget forecasting for intimate, grand and destination events.",
      image: venueAfter,
    },
    blog: {
      eyebrow: "The Global Guides",
      title: "Event Tips & Guides",
      subtitle:
        "Helpful tips on timelines, decor ideas, budget planning and venue selection from our team.",
      image: heroGala,
    },
    contact: {
      eyebrow: "Let's Shape Your Celebration",
      title: "Contact Us & Consultation",
      subtitle:
        "Reach out by phone, WhatsApp or our enquiry form. We welcome consultations in person or on a video call.",
      image: heroStage,
    },
  },
  about: {
    brandImage: logoLight.url,
    visionQuote:
      "To be the most trusted event management company in every destination we travel to.",
    visionGoals: [
      "Creating memorable destination experiences across India and abroad",
      "Creating beautiful stage, lighting and floral decor",
      "Honouring authentic traditions with modern elegance",
    ],
    missionQuote:
      "To take all planning stress away so families and teams can truly enjoy every moment.",
    missionGoals: [
      "Handling all planning and logistics so hosts can enjoy as guests",
      "Complete budget transparency with zero hidden markups or surprises",
      "On-time execution managed by our calm, dedicated team",
    ],
    promiseTitle: "For us, your event is just like our own.",
    promiseText:
      "We believe every celebration has a unique story. That is why we create personalised events with honest pricing, high quality and warm hospitality.",
  },
  leadership: [
    {
      id: "l1",
      name: "Founder Name",
      role: "Founder & Managing Director",
      eyebrow: "Founder's Vision",
      badge: "Founder's Address",
      quote: "Every celebration is special, and that is why we create events tailored just for you.",
      story:
        "We love bringing celebration dreams to life with care and attention to detail. From traditional ceremonies to multi-day destination events, we take care of all planning, guest hospitality, vendor coordination and timing so you can relax and enjoy.",
      image: heroDestination,
    },
    {
      id: "l2",
      name: "Co-Founder Name",
      role: "CFO & Co-Founder",
      eyebrow: "Clear & Honest Budgeting",
      badge: "CFO's Perspective",
      quote: "Clear budget planning and honest pricing are the foundation of a stress-free event.",
      story:
        "We handle every budget with complete honesty and care. You receive detailed cost sheets with clear prices for every item, and we negotiate directly with hotels and vendors so you get the best quality and value.",
      image: table,
    },
    {
      id: "l3",
      name: "Management Head",
      role: "Head of Operations & Production",
      eyebrow: "On-Ground Management",
      badge: "Operations & Management",
      quote:
        "Smooth events do not happen by chance. They happen because of good planning, proper preparation and calm coordination.",
      story:
        "Behind every grand entry and stage there is a dedicated ground team. We start early to set up lighting, sound, decor and hospitality on time, and solve any issue quietly behind the scenes.",
      image: heroGala,
    },
  ],
  team: [
    {
      id: "t1",
      name: "Team Member",
      role: "Senior Event Planner",
      experience: "8+ years",
      bio: "Leads planning timelines, vendor coordination and client communication.",
      image: "",
    },
    {
      id: "t2",
      name: "Team Member",
      role: "Decor & Design Lead",
      experience: "6+ years",
      bio: "Designs stage concepts, floral styling and 3D previews.",
      image: "",
    },
    {
      id: "t3",
      name: "Team Member",
      role: "Hospitality Coordinator",
      experience: "5+ years",
      bio: "Looks after guest arrivals, stays and on-day assistance.",
      image: "",
    },
  ],
  why: [
    {
      id: "w1",
      badge: "Personal Care",
      title: "Treating Your Event Like Our Own",
      subtitle: "Your Event, Our Personal Commitment",
      text: "We take complete personal care, standing beside you with warm hospitality, senior presence and peace of mind.",
      points: [
        "Senior team present on-ground during all functions",
        "Special care and attention for elders and guests",
        "Calm, helpful problem-solving so you stay relaxed",
      ],
    },
    {
      id: "w2",
      badge: "1-on-1 Support",
      title: "Personal Helpers for Hosts",
      subtitle: "Helpful Care Behind The Scenes",
      text: "We assign dedicated personal helpers to the hosts and close family, taking care of every small detail.",
      points: [
        "Coordinating outfit changes, schedule and timings",
        "Helping with water, snacks, wardrobe and touch-ups",
        "Connecting smoothly with photographers and guests",
      ],
    },
    {
      id: "w3",
      badge: "Traditional Rituals",
      title: "Smooth Ritual Coordination",
      subtitle: "Honouring Traditions with Care",
      text: "Our team makes sure all rituals and ceremonies happen smoothly and at the right time.",
      points: [
        "Direct coordination with priests and officiants",
        "Complete arrangement of all ceremony items",
        "Guiding family members step-by-step without any rush",
      ],
    },
    {
      id: "w4",
      badge: "Custom 3D Designs",
      title: "Custom 3D Decor Designs",
      subtitle: "See 3D Previews Before Setup Starts",
      text: "We never force catalogue designs. Our team creates realistic 3D designs so you can see exactly how your venue will look.",
      points: [
        "Custom stage and entrance previews",
        "Careful checks for lighting, sound and stage safety",
        "Custom colours, fabrics and fresh flower combinations",
      ],
    },
    {
      id: "w5",
      badge: "Warm Hospitality",
      title: "Guest Hospitality & Welcome Desk",
      subtitle: "Making Guests Feel Welcome",
      text: "Our hospitality team takes care of your guests from the moment they arrive.",
      points: [
        "Personalised schedules, luggage tags and welcome kits",
        "Helpful welcome desk, gift delivery and room check-in help",
        "Smooth airport and station pickup coordination",
      ],
    },
    {
      id: "w6",
      badge: "On-Time Coordination",
      title: "Smooth Event Flow & Food Supervision",
      subtitle: "Timely Flow & Tasty Food",
      text: "A dedicated show runner keeps every entry, performance and meal service on schedule.",
      points: [
        "Minute-by-minute event schedule",
        "Food counter timing and quality checks",
        "Quick on-ground support for any change",
      ],
    },
  ],
  verticals: [
    {
      id: "v1",
      title: "Hospitality Management",
      subtitle: "Guest Welcome & Care",
      badge: "",
      text: "Smooth guest arrivals, room check-in, welcome desk, custom gift hampers and transport help.",
      points: ["Guest Check-in & Help Desk", "Welcome Gifts & Room Keys", "Pick-up & Drop Coordination"],
    },
    {
      id: "v2",
      title: "Logistics Management",
      subtitle: "Setup, Sound & Power",
      badge: "",
      text: "Coordination of vendor deliveries, stage setups, sound and lighting systems, power backups and transitions.",
      points: ["Vendor Delivery Coordination", "Sound, Lights & Backup Power", "Parking & Guest Movement"],
    },
    {
      id: "v3",
      title: "Shadow Management",
      subtitle: "Dedicated Personal Helpers",
      badge: "",
      text: "Dedicated helpers for the hosts, taking care of timing, outfit touch-ups, water, snacks and essentials.",
      points: ["Personal Helpers", "Touch-ups & Essentials", "Relaxed & Stress-Free Support"],
    },
    {
      id: "v4",
      title: "Ritual Management",
      subtitle: "Traditional Ceremonies & Customs",
      badge: "",
      text: "Timely and respectful coordination for every ceremony, with all items arranged in advance.",
      points: ["Procession & Entry Direction", "Ceremony Items Ready", "Right Timing for All Rituals"],
    },
    {
      id: "v5",
      title: "Production & Decor",
      subtitle: "Custom 3D Decor & Stages",
      badge: "",
      text: "Custom 3D designs, stage setups, fresh flower decoration, beautiful lighting and safe stage building.",
      points: ["3D Decor Previews", "Stage & Fresh Flowers", "Stage Lighting & Backdrop"],
    },
    {
      id: "v6",
      title: "F & B Management",
      subtitle: "Food & Beverage Coordination",
      badge: "",
      text: "Menu planning, live counter timing, welcome drinks, cleanliness checks and guest dining care.",
      points: ["Food Counter Flow & Timing", "Welcome Drinks & Bar Setup", "Quality & Cleanliness Checks"],
    },
    {
      id: "v7",
      title: "Artist Management",
      subtitle: "Singers, Bands & Performers",
      badge: "",
      text: "Booking and managing singers, live bands, DJs, anchors and dancers, with sound checks and green room care.",
      points: ["Live Bands & Celebrities", "Sound Checks & Stage Ready", "Artist Green Room Care"],
    },
    {
      id: "v8",
      title: "Show Runner & Cueing",
      subtitle: "On-Ground Event Direction",
      badge: "",
      text: "A dedicated ground director managing event flow, stage entries, effects, music cues and quick support.",
      points: ["Minute-by-Minute Schedule", "Walkie-Talkie Ground Team", "Quick On-Ground Support"],
    },
    {
      id: "v9",
      title: "Event Stationery",
      subtitle: "Custom Cards & Welcome Items",
      badge: "",
      text: "Custom stationery matching your theme: schedule cards, luggage tags, menu cards and welcome signboards.",
      points: ["Custom Luggage Tags", "Room Key Cards & Schedules", "Welcome Signs & Menu Cards"],
    },
    {
      id: "v10",
      title: "Welcome Hostesses",
      subtitle: "Traditional Welcome Team",
      badge: "",
      text: "Well-presented hostesses welcoming guests with a warm greeting, refreshing drinks and guidance.",
      points: ["Traditional Attire Hostesses", "Warm Guest Greeting", "VIP Guest Welcoming"],
    },
  ],
  packages: [
    {
      id: "pk1",
      name: "Intimate Celebration",
      tag: "Up to 150 guests",
      price: "Price on request",
      featured: false,
      features: [
        "Planning and vendor coordination",
        "Simple & elegant decor",
        "On-day event management team",
        "DJ & lighting setup",
      ],
    },
    {
      id: "pk2",
      name: "Grand Celebration",
      tag: "Most popular",
      price: "Price on request",
      featured: true,
      features: [
        "Complete planning and budgeting",
        "Royal decor with grand stage",
        "Guest hospitality desk",
        "Live music band & DJ",
        "Dedicated show runner",
      ],
    },
    {
      id: "pk3",
      name: "Destination & Royal",
      tag: "Multi-day events",
      price: "Price on request",
      featured: false,
      features: [
        "Destination venue sourcing",
        "Grand luxury decor with 3D previews",
        "Travel, stay and guest logistics",
        "Celebrity artists & big stage",
        "Personal helpers for hosts",
      ],
    },
  ],
  portfolioCategories: [
    { id: "pc1", name: "Destination Weddings", slug: "destination" },
    { id: "pc2", name: "Mandap & Rituals", slug: "mandap" },
    { id: "pc3", name: "Haldi & Mehendi", slug: "haldi" },
    { id: "pc4", name: "Grand Receptions", slug: "reception" },
    { id: "pc5", name: "Sangeet & Stage", slug: "sangeet" },
    { id: "pc6", name: "Corporate & Concerts", slug: "corporate" },
  ],
  portfolio: [
    {
      id: "pf1",
      title: "Lakeside Palace Ceremony",
      category: "destination",
      location: "Sample project",
      description: "A sunset ceremony with a floral arch and lakeside seating.",
      image: heroDestination,
      featured: true,
    },
    {
      id: "pf2",
      title: "Ivory Floral Mandap",
      category: "mandap",
      location: "Sample project",
      description: "A white floral mandap with chandeliers and warm stage lighting.",
      image: heroStage,
      featured: true,
    },
    {
      id: "pf3",
      title: "Marigold Haldi Morning",
      category: "haldi",
      location: "Sample project",
      description: "Marigold canopies, yellow drapes and brass urlis for a sunny haldi.",
      image: haldi,
      featured: false,
    },
    {
      id: "pf4",
      title: "Chandelier Ballroom Reception",
      category: "reception",
      location: "Sample project",
      description: "Ceiling drapery, a floral aisle and a golden stage backdrop.",
      image: venueAfter,
      featured: true,
    },
    {
      id: "pf5",
      title: "Annual Awards Gala",
      category: "corporate",
      location: "Sample project",
      description: "A corporate gala with LED stage, lighting design and dinner service.",
      image: heroGala,
      featured: false,
    },
    {
      id: "pf6",
      title: "Live Arena Concert",
      category: "corporate",
      location: "Sample project",
      description: "Full stage production with sound, lighting and crowd management.",
      image: concert,
      featured: false,
    },
  ],
  galleryCategories: [
    { id: "gc1", name: "Stage & Decor", slug: "decor" },
    { id: "gc2", name: "Weddings", slug: "weddings" },
    { id: "gc3", name: "Corporate & Concerts", slug: "corporate" },
    { id: "gc4", name: "Celebrations", slug: "celebrations" },
  ],
  gallery: [
    { id: "g1", caption: "Floral wedding stage", category: "weddings", location: "", image: heroStage },
    { id: "g2", caption: "Reception table styling", category: "decor", location: "", image: table },
    { id: "g3", caption: "Haldi decor setup", category: "weddings", location: "", image: haldi },
    { id: "g4", caption: "Ballroom transformation", category: "decor", location: "", image: venueAfter },
    { id: "g5", caption: "Corporate gala evening", category: "corporate", location: "", image: heroGala },
    { id: "g6", caption: "Concert production", category: "corporate", location: "", image: concert },
    { id: "g7", caption: "Birthday celebration", category: "celebrations", location: "", image: birthday },
    { id: "g8", caption: "Destination ceremony", category: "weddings", location: "", image: heroDestination },
  ],
  galleryHighlights: [
    {
      id: "gh1",
      badge: "Traditional Mandap",
      title: "Mandap & Traditional Ritual Setups",
      subtitle: "Sacred Setups & Floral Art",
      text: "Our mandaps blend traditional rituals with fresh seasonal flowers.",
      points: [],
    },
    {
      id: "gh2",
      badge: "Stage & Lights",
      title: "Stage, Lighting & Special Effects",
      subtitle: "3D Design-to-Reality Execution",
      text: "Moving light setups, LED screens, effects and stages managed with precise timing.",
      points: [],
    },
    {
      id: "gh3",
      badge: "Haldi & Mehendi",
      title: "Themed Haldi & Mehendi Setups",
      subtitle: "Bright Blooms & Traditional Art",
      text: "Marigold canopies, brass urlis, mehendi cabanas and energetic live music.",
      points: [],
    },
    {
      id: "gh4",
      badge: "Guest Hospitality",
      title: "Guest Tables & Welcome Hampers",
      subtitle: "Warm Hospitality & Personal Touches",
      text: "Chandeliers, candlelit centerpieces, personalised tags, itinerary cards and guest care.",
      points: [],
    },
  ],
  instagram: [],
  testimonialCategories: [
    { id: "tc1", name: "Royal & Destination Weddings", slug: "destination" },
    { id: "tc2", name: "Mandap & Rituals", slug: "mandap" },
    { id: "tc3", name: "Haldi & Sangeet", slug: "haldi-sangeet" },
    { id: "tc4", name: "Grand Receptions", slug: "reception" },
    { id: "tc5", name: "Corporate Celebrations", slug: "corporate" },
  ],
  testimonialStats: [
    { id: "ts1", value: "5.0 / 5.0", label: "Client Satisfaction" },
    { id: "ts2", value: "500+", label: "Events Managed" },
    { id: "ts3", value: "100%", label: "On-Time Show Runner" },
    { id: "ts4", value: "0%", label: "Day-Of Family Stress" },
  ],
  testimonialCare: [
    {
      id: "tcr1",
      badge: "Personal Care",
      title: "Personal Helpers",
      subtitle: "Dedicated Support for Hosts",
      text: "A dedicated helper assists with every personal need, touch-ups, snacks and water behind the scenes.",
      points: [],
    },
    {
      id: "tcr2",
      badge: "Traditional Rituals",
      title: "Smooth Ritual Coordination",
      subtitle: "Complete Ceremony Setup",
      text: "Complete management of traditional ceremonies so all rituals happen at the right time.",
      points: [],
    },
    {
      id: "tcr3",
      badge: "Custom 3D Decor",
      title: "3D Decor Design & Setup",
      subtitle: "Exact Real-Life Match to 3D Previews",
      text: "From stage backdrops to fresh flowers and lighting, everything matches your 3D preview.",
      points: [],
    },
    {
      id: "tcr4",
      badge: "Event Direction",
      title: "On-Ground Event Direction",
      subtitle: "Smooth On-Time Stage Coordination",
      text: "Our ground team coordinates artists, DJs, sound engineers and entries with clear timing.",
      points: [],
    },
  ],
  blogCategories: [
    { id: "bc1", name: "Planning Guides", slug: "planning" },
    { id: "bc2", name: "Decor Ideas", slug: "decor" },
    { id: "bc3", name: "Destination Ideas", slug: "destination" },
    { id: "bc4", name: "Event Tips", slug: "tips" },
  ],
  blogs: [
    {
      id: "bl1",
      slug: "event-planning-timeline",
      title: "A Simple Planning Timeline for a Stress-Free Event",
      category: "planning",
      date: "2026-01-15",
      excerpt: "What to decide first, what can wait, and how to keep everyone aligned.",
      content:
        "Start with the three decisions everything else depends on: date, guest count and budget range.\n\nOnce those are fixed, shortlist venues and lock the one that fits your guest count comfortably. Book the vendors that can only serve one event a day next: decor, photography and entertainment.\n\nIn the final month, confirm the running order, share it with every vendor and name one person who makes on-day decisions.",
      image: heroGala,
    },
    {
      id: "bl2",
      slug: "choosing-a-decor-palette",
      title: "How to Choose a Decor Palette That Photographs Well",
      category: "decor",
      date: "2026-02-10",
      excerpt: "Colour, lighting and flowers that look as good on camera as in person.",
      content:
        "Pick one dominant colour, one supporting colour and one metallic accent. More than that and the room starts to feel busy.\n\nWarm lighting flatters skin tones and flowers. Ask for a lighting test at the venue before the day.\n\nSeasonal flowers stay fresh longer and cost less, so build the palette around what is in season.",
      image: table,
    },
    {
      id: "bl3",
      slug: "destination-event-checklist",
      title: "Destination Event Checklist: Travel, Stay and Guest Care",
      category: "destination",
      date: "2026-03-05",
      excerpt: "The logistics that make a destination celebration feel effortless.",
      content:
        "Block rooms early and collect guest travel details in one sheet.\n\nPlan arrivals around a welcome desk with room keys, schedules and a contact number.\n\nKeep one buffer hour before every major function so delays never reach the stage.",
      image: heroDestination,
    },
  ],
  faq: [
    {
      id: "f1",
      category: "general",
      question: "How early should we book?",
      answer: "For large or destination events we recommend six to twelve months ahead. Smaller events can often be planned in eight to twelve weeks.",
    },
    {
      id: "f2",
      category: "general",
      question: "Do you manage destination events?",
      answer: "Yes. We handle venue sourcing, travel, stays, permissions and on-ground production at the destination.",
    },
    {
      id: "f3",
      category: "general",
      question: "Can you work within our budget?",
      answer: "We share a clear cost sheet with options at different price points and no hidden charges.",
    },
    {
      id: "f4",
      category: "general",
      question: "Can we use our own vendors?",
      answer: "Yes. We are happy to coordinate with vendors you already trust alongside our own partners.",
    },
    {
      id: "f5",
      category: "testimonials",
      question: "How do I share our review and photos?",
      answer: "Use the Submit Your Review button on this page, fill in your details and add a photo link if you have one.",
    },
    {
      id: "f6",
      category: "testimonials",
      question: "Can we include a video link or Instagram Reel?",
      answer: "Yes. Paste the link in the video field of the review form.",
    },
    {
      id: "f7",
      category: "testimonials",
      question: "Why does my review say 'Waiting for Approval'?",
      answer: "Every review is checked by our team before it appears on the website.",
    },
    {
      id: "f8",
      category: "testimonials",
      question: "How long does review verification take?",
      answer: "Usually one to two working days.",
    },
  ],
  cta: {
    eyebrow: "Dream ✦ Plan ✦ Celebrate",
    headline: "Ready to Plan Your",
    highlight: "Dream Celebration",
    subtitle:
      "Book a free 60–90 minute meeting with our planning team at our studio or on a video call.",
    perks: [
      "100% Custom 3D Decor Designs",
      "Personal Care by Senior Planners",
      "Smooth On-Time Event Flow",
      "500+ Happy Celebrations",
    ],
  },
};
