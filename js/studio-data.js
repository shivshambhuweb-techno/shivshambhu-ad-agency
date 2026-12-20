/* Predefined content for the Creative Studio (studio.html).
   Everything here is planning material written by us. Nothing is a result, a prediction or a price. */
window.SS_DATA = {
  categories: [
    { id: "education", label: "Education and coaching", motif: "book", gallery: ["social-coaching", "reel-coaching"] },
    { id: "food", label: "Restaurants and food", motif: "plate", gallery: ["social-restaurant", "reel-restaurant", "poster-launch", "poster-hoarding", "brand-brewline"] },
    { id: "retail", label: "Retail and fashion", motif: "bag", gallery: ["poster-sale", "social-festival", "reel-festive"] },
    { id: "jewellery", label: "Jewellery and lifestyle", motif: "gem", gallery: ["social-jewellery", "brand-zari"] },
    { id: "realestate", label: "Real estate", motif: "house", gallery: ["social-realestate", "video-realestate"] },
    { id: "health", label: "Healthcare and clinics", motif: "cross", gallery: ["social-health"] },
    { id: "beauty", label: "Salons, beauty and fitness", motif: "leaf", gallery: ["poster-product", "brand-leafline"] },
    { id: "business", label: "Business and B2B services", motif: "bars", gallery: ["banner-brand", "video-agency-intro"] }
  ],

  campaigns: {
    launch:    { label: "New launch", eyebrow: "Now open", badge: "NEW", line: "Come and see what is new.", cta: "Visit us today" },
    festival:  { label: "Festival", eyebrow: "Festive greetings from", badge: "", line: "Wishing you and your family a joyful festival.", cta: "Celebrate with us" },
    offer:     { label: "Special offer", eyebrow: "Special offer from", badge: "OFFER", line: "Visit us or call to know more.", cta: "Know more" },
    awareness: { label: "Brand awareness", eyebrow: "Meet", badge: "", line: "Proudly serving our community.", cta: "Get in touch" }
  },

  styles: {
    bold:     { label: "Bold hoarding", bg: "#ffb300", ink: "#27082f", name: "#c20056", m1: "#27082f", m2: "#e50968", pill: "#27082f", pillInk: "#ffffff", art: "rays" },
    midnight: { label: "Midnight gold", bg: "#27082f", ink: "#ffffff", name: "#ffb300", m1: "#ffb300", m2: "#ffffff", pill: "#ffb300", pillInk: "#27082f", art: "glow" },
    fresh:    { label: "Fresh green", bg: "#00705a", ink: "#ffffff", name: "#ffffff", m1: "#ffffff", m2: "#ffb300", pill: "#ffb300", pillInk: "#27082f", art: "circles" },
    clean:    { label: "Clean light", bg: "#ffffff", ink: "#27082f", name: "#e50968", m1: "#27082f", m2: "#e50968", pill: "#e50968", pillInk: "#ffffff", art: "frame" }
  },

  audiences: [
    { id: "families", label: "Families and homemakers",
      tone: "Warm, simple and reassuring", platforms: "Facebook, Instagram and WhatsApp status",
      note: "Show real-life moments and keep every message short and clear. Say the useful thing first.",
      language: "Use your local language alongside English wherever it feels natural." },
    { id: "students", label: "Students and parents",
      tone: "Clear, encouraging and direct", platforms: "Instagram, YouTube Shorts and WhatsApp groups",
      note: "Speak to students, but give parents the details they need to decide: who, when, where and how to reach you.",
      language: "Short lines in English, with a local-language caption for parents." },
    { id: "young", label: "Young adults (18 to 30)",
      tone: "Fresh, fast and visual", platforms: "Instagram Reels and YouTube Shorts",
      note: "Win the first second with a strong visual, keep on-screen text short and put the offer in the first few words.",
      language: "Conversational English or Hinglish, matching how your audience talks." },
    { id: "professionals", label: "Working professionals",
      tone: "Efficient and respectful of time", platforms: "Instagram, Facebook and Google Search",
      note: "State what you offer, where and when in the first line, and make the next step (call, book, message) one tap away.",
      language: "Plain English with specifics such as timings and location." },
    { id: "owners", label: "Business owners (B2B)",
      tone: "Practical and credible", platforms: "Google Search, LinkedIn and WhatsApp",
      note: "Explain the problem you solve and what working together looks like. Avoid hype and show your process.",
      language: "Clear, professional English, with local language in direct conversations." },
    { id: "local", label: "Local community (all ages)",
      tone: "Friendly and local", platforms: "Facebook, Instagram, Google Business Profile and outdoor",
      note: "Name the area, use familiar landmarks and put the address and timings where they cannot be missed.",
      language: "Your local language first, English as support." }
  ],

  objectives: [
    { id: "awareness", label: "Build awareness",
      formats: ["Short reels or video ads that introduce the business", "Image posts and carousels in one consistent style", "Outdoor or banner artwork with one short line"],
      channels: "Instagram, Facebook, YouTube Shorts and local outdoor",
      cta: "Follow us or visit the profile",
      measure: ["Reach and video views", "Profile visits", "New followers", "Messages or searches for your name"] },
    { id: "enquiries", label: "Get enquiries and leads",
      formats: ["Lead-form or click-to-WhatsApp ads on Meta", "Google Search ads for what people already look for", "A focused landing page with one enquiry button"],
      channels: "Meta Ads, Google Ads and a landing page",
      cta: "Message us on WhatsApp",
      measure: ["Enquiries received", "Cost per enquiry", "WhatsApp chats started", "Quality of the enquiries"] },
    { id: "footfall", label: "Bring people to the store or venue",
      formats: ["Local-area Meta ads with the address and timings", "Google Business Profile posts and local search ads", "Offer posters and reels with a reason to visit"],
      channels: "Meta Ads, Google Maps and Search, in-store and local outdoor",
      cta: "Visit us this week",
      measure: ["Calls and direction requests", "Store visits you can count", "Offer redemptions", "Walk-in enquiries"] },
    { id: "sales", label: "Drive orders and sales",
      formats: ["Product carousels and catalogue-style ads", "Offer creatives that state the benefit clearly", "Follow-up ads to people who already showed interest"],
      channels: "Meta Ads, Google Ads and WhatsApp ordering",
      cta: "Order now",
      measure: ["Orders received", "Cost per order", "Repeat orders", "Where people drop off before ordering"] }
  ],

  /* Three idea angles per category. Written by us as planning starting points. */
  angles: {
    education: [
      { title: "Meet the teachers", text: "Introduce the people who will teach, so parents can picture the classroom before they visit." },
      { title: "A week in the batch", text: "Show how a normal week runs: classes, tests and feedback, in a simple repeatable format." },
      { title: "Questions parents ask", text: "Answer the doubts families have before enrolling in short, plain-language posts and reels." }
    ],
    food: [
      { title: "The signature plate", text: "One hero dish shot clean and close, with one clear reason to visit this week." },
      { title: "Made in front of you", text: "Short clips of the kitchen at work that show freshness and care without any heavy editing." },
      { title: "A table for every occasion", text: "Occasion-led posts such as family dinner, office lunch or weekend treat, each with a booking step." }
    ],
    retail: [
      { title: "New this week", text: "A regular drop of new arrivals so followers learn that there is always something to see." },
      { title: "The festival edit", text: "A curated collection for the season, with the offer stated plainly and the store details clear." },
      { title: "How to choose", text: "Simple buying guides that help a customer pick with confidence and ask the right question." }
    ],
    jewellery: [
      { title: "The story behind the piece", text: "Craftsmanship and meaning told in a close-up image and a short, personal caption." },
      { title: "For every occasion", text: "Weddings, festivals and gifting grouped into simple collections that are easy to browse." },
      { title: "Visit the showroom", text: "An invitation with the address, hours and what to expect when someone walks in." }
    ],
    realestate: [
      { title: "A walk through the project", text: "A short video tour of the site, amenities and surroundings that sets honest expectations." },
      { title: "Know before you buy", text: "Plain-language explainers on location, home sizes and the buying steps." },
      { title: "Site visit day", text: "An invitation to a scheduled visit with a single, clear booking step." }
    ],
    health: [
      { title: "Health tips that help", text: "Short, plain-language tips prepared with your doctors and approved by them before posting." },
      { title: "Meet the clinic", text: "Who the doctors are, what facilities exist and how to book, shown in a calm and clear way." },
      { title: "Check-up reminders", text: "Seasonal reminders about check-ups and vaccinations. Content follows the rules that apply to medical advertising." }
    ],
    beauty: [
      { title: "Before you book", text: "What a service involves, how long it takes and how to prepare, so first-time visitors feel at ease." },
      { title: "A routine in three steps", text: "Simple routines customers can follow, linked naturally to your services or products." },
      { title: "Meet the team", text: "Introduce the stylists, trainers or founders so customers know who they will meet." }
    ],
    business: [
      { title: "How we work", text: "Explain your process step by step so a buyer knows what working with you is like." },
      { title: "Problem, then solution", text: "Start from a problem your customers recognise, then show how you approach it." },
      { title: "On site", text: "Photos and short videos of real work as it happens, when you have them, to make a service tangible." }
    ]
  },

  /* The ten services, as listed on the main site. */
  services: [
    "Brand Identity and Logo Design",
    "Social Media Marketing",
    "Social Media Creative Design",
    "Video Advertisements and Reels",
    "Product and Business Promotional Videos",
    "Meta Ads Campaign Management",
    "Google Ads Campaign Management",
    "Digital Campaign Strategy",
    "Content Creation",
    "Marketing Landing Pages"
  ],

  enquiryObjectives: [
    "Build brand awareness",
    "Get more enquiries and leads",
    "Bring people to my store or venue",
    "Increase orders and sales",
    "Launch a new business or product",
    "Promote a festival or seasonal offer",
    "I am not sure yet"
  ]
};
