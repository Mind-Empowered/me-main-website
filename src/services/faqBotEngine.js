import { translations } from "../translations";
import { supabase } from "../services/supabase-client";

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

let cachedLiveData = null;

/**
 * Fetch live events, projects, newsletters, and site settings from Supabase.
 * Cached per session so repeated questions are instant.
 */
export async function fetchLiveKnowledge() {
  if (cachedLiveData) return cachedLiveData;

  const result = {
    events: [],
    projects: [],
    newsletters: [],
    siteSettings: null,
  };

  try {
    const [eventsRes, newslettersRes, settingsRes] = await Promise.all([
      supabase
        .schema("me_dataspace")
        .from("events")
        .select("eventID, title, description, agenda, fromDateTime, toDateTime, venue, status, is_project, parent_project_id, female_only, is_food_available, eventURL")
        .eq("status", "published")
        .order("fromDateTime", { ascending: true }),
      supabase
        .schema("me_dataspace")
        .from("newsletters")
        .select("id, newsletter_url, published_at, publish_month, publish_yr")
        .order("published_at", { ascending: false })
        .limit(12),
      supabase
        .schema("me_dataspace")
        .from("site_settings")
        .select("*")
        .eq("id", 1)
        .single(),
    ]);

    if (!eventsRes.error && eventsRes.data) {
      result.events = eventsRes.data.filter((e) => !e.is_project);
      result.projects = eventsRes.data.filter((e) => e.is_project);
    }
    if (!newslettersRes.error && newslettersRes.data) {
      result.newsletters = newslettersRes.data;
    }
    if (!settingsRes.error && settingsRes.data) {
      result.siteSettings = settingsRes.data;
    }
  } catch {
    // Gracefully fall back to static website knowledge
  }

  cachedLiveData = result;
  return result;
}

const STOP_WORDS = new Set([
  "a", "an", "the", "is", "are", "was", "were", "be", "been", "being",
  "have", "has", "had", "do", "does", "did", "will", "would", "could",
  "should", "can", "may", "might", "must", "shall", "to", "of", "in",
  "for", "on", "with", "at", "by", "from", "about", "as", "into", "like",
  "through", "after", "over", "between", "out", "against", "during",
  "without", "before", "under", "around", "among", "what", "which", "who",
  "whom", "whose", "when", "where", "why", "how", "all", "any", "both",
  "each", "few", "more", "most", "other", "some", "such", "no", "nor",
  "not", "only", "own", "same", "so", "than", "too", "very", "just",
  "and", "but", "if", "or", "because", "until", "while", "this", "that",
  "these", "those", "i", "me", "my", "we", "our", "you", "your", "he",
  "she", "it", "they", "them", "their", "tell", "please", "know", "want",
]);

function tokenize(text) {
  return (text || "")
    .toLowerCase()
    .replace(/[^a-z0-9\u0d00-\u0d7f\s]/g, " ")
    .split(/\s+/)
    .filter((t) => t.length > 1 && !STOP_WORDS.has(t));
}

function formatDateTime(iso) {
  if (!iso) return "";
  return new Date(iso).toLocaleDateString("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

function buildKnowledgeDocs(liveData, lang = "en") {
  const l = lang === "ml" ? "ml" : "en";
  const docs = [];

  // 1. About / Hero / Vision & Mission
  docs.push({
    id: "about",
    keywords: ["mind", "empowered", "about", "what", "organization", "ngo", "charity", "vision", "mission", "purpose", "goal", "meforyouth"],
    title: "About Mind Empowered",
    answer:
      `${translations.hero.title[l]} — "${translations.hero.subtitle[l]}"\n\n` +
      `• Vision: ${translations.visionMission.visionText[l]}\n` +
      `• Mission: ${translations.visionMission.missionText[l]}\n\n` +
      `Mind Empowered (ME) is a charitable, volunteer-driven initiative based in India, founded on October 10, 2020 (World Mental Health Day) to break mental health stigma and empower youth.`,
  });

  // 2. Story & Objectives
  docs.push({
    id: "story",
    keywords: ["story", "history", "started", "founded", "when", "lockdown", "2020", "october", "objectives", "awareness", "expression", "sufficiency", "origin"],
    title: "Our Story & Core Objectives",
    answer:
      `Mind Empowered was founded on October 10, 2020 (World Mental Health Day) by Maya Menon and Sreela Menon. During the lockdown, while teaching free Spoken English and Interview Skills classes to college students, they saw how deeply Gen-Z was struggling with anxiety, depression, loneliness, and cyberbullying.\n\n` +
      `Core Objectives:\n` +
      `• ${translations.story.obj1_title[l]}: ${translations.story.obj1_li1[l]}, ${translations.story.obj1_li2[l]}, ${translations.story.obj1_li3[l]}\n` +
      `• ${translations.story.obj2_title[l]}: ${translations.story.obj2_li1[l]}, ${translations.story.obj2_li2[l]}, ${translations.story.obj2_li3[l]}\n` +
      `• ${translations.story.obj3_title[l]}: ${translations.story.obj3_li1[l]}, ${translations.story.obj3_li2[l]}, ${translations.story.obj3_li3[l]}`,
  });

  // 3. All FAQ Accordions
  translations.accordions.forEach((acc, idx) => {
    docs.push({
      id: `faq_${idx}`,
      keywords: tokenize(`${acc.title.en} ${acc.data.en} ${acc.title.ml}`),
      title: acc.title[l],
      answer: acc.data[l],
    });
  });

  // 4. Flagship Programs: Dhriti, Starlet, Who Am I, Weekly Webinars
  docs.push({
    id: "dhriti",
    keywords: ["dhriti", "festival", "kochi", "fort", "flagship", "celebration", "1000", "art"],
    title: translations.dhritiHighlight.title[l],
    answer: `${translations.dhritiHighlight.description[l]} (Reached 1,000+ attendees with 50+ inclusive activities.)`,
  });

  docs.push({
    id: "starlet",
    keywords: ["starlet", "hackathon", "girls", "coding", "code", "sponsor", "assistive", "technology", "tech", "women"],
    title: translations.starletHighlight.title[l],
    answer: translations.sponsor.description[l],
  });

  docs.push({
    id: "whoami",
    keywords: ["who", "self", "discovery", "identity", "resilience"],
    title: translations.whoAmI.title[l],
    answer: translations.whoAmI.description[l],
  });

  // 5. Team Members (every single member)
  translations.teamMembers.forEach((m) => {
    docs.push({
      id: `team_${m.key}`,
      keywords: [
        ...tokenize(m.name.en),
        ...tokenize(m.role.en),
        ...tokenize(m.bio.en),
        m.key,
        "team",
        "member",
        "who",
      ],
      title: `${m.name[l]} — ${m.role[l]}`,
      answer: `${m.name[l]} (${m.role[l]})\n\n${m.bio[l]}`,
    });
  });

  // 6. Founders & Team overview
  docs.push({
    id: "team_overview",
    keywords: ["team", "founders", "founder", "coaches", "leadership", "staff", "members", "people", "49"],
    title: "Mind Empowered Team & Coaches",
    answer:
      `Mind Empowered is led by Founders Maya Menon and Sreela Menon, alongside our core team:\n` +
      translations.teamMembers
        .map((m) => `• ${m.name.en} — ${m.role.en}`)
        .join("\n") +
      `\n\nWe also have 49 dedicated ME Empowering Coaches across India and globally.`,
  });

  // 7. Contact & Socials
  const email = liveData?.siteSettings?.email || "Mindempowered2020@gmail.com";
  docs.push({
    id: "contact",
    keywords: ["contact", "email", "reach", "message", "instagram", "linkedin", "social", "phone", "address", "connect"],
    title: "Contact Mind Empowered",
    answer:
      `You can reach us anytime:\n` +
      `• Email: ${email}\n` +
      `• Instagram: @mind.empowered\n` +
      `• LinkedIn: Mind Empowered\n` +
      `• Or use the "Get In Touch" contact form at the bottom of the homepage.`,
    links: [{ label: `Email ${email}`, href: `mailto:${email}`, external: true }],
  });

  // 7b. Accessibility Functions
  docs.push({
    id: "accessibility",
    keywords: [
      "accessibility", "accessible", "assistive", "wheelchair", "font", "size",
      "contrast", "high", "motion", "reduced", "dyslexia", "readable", "links",
      "highlight", "images", "hide", "cursor", "big", "spacing", "line", "letter",
      "word", "scale", "zoom", "reset", "settings",
    ],
    title: "Accessibility Controls",
    answer:
      `You can customize the website's accessibility anytime by clicking the Accessibility (♿) button in the bottom-left corner of the screen:\n\n` +
      `• Font Size: Click A- or A+ (Small, Normal, Large, X-Large)\n` +
      `• Toggles (ON/OFF): High Contrast, Reduced Motion, Dyslexia Friendly font, Highlight Links, Background Music, Hide Images, and Big Cursor\n` +
      `• Spacing Sliders: Adjust Line Height, Letter Spacing, and Word Spacing\n` +
      `• Content Scale: Resize the page from 80% to 150% (- / +)\n` +
      `• Reset All: Restores all accessibility settings to default.`,
  });

  // 7c. Background Music / Sound
  docs.push({
    id: "music",
    keywords: [
      "music", "sound", "audio", "mute", "turn", "off", "stop", "pause",
      "background", "song", "volume", "noise", "quiet",
    ],
    title: "How to Turn Off Background Music",
    answer:
      `To turn off (or turn back on) the background music:\n` +
      `1. Click the Accessibility (♿) button in the bottom-left corner of the screen.\n` +
      `2. Find "Background Music" in the menu and click its button to toggle it OFF (or ON).\n\n` +
      `Your preference is saved automatically for future visits!`,
  });

  // 7d. Language Switching
  docs.push({
    id: "language",
    keywords: ["language", "malayalam", "english", "translate", "ml", "en", "switch"],
    title: "Change Website Language",
    answer:
      `You can switch between English and Malayalam (മലയാളം) anytime by clicking the "ML" / "EN" button in the top-right area of the navigation bar.`,
  });

  // 8. Live Events from Supabase
  const now = new Date();
  const upcomingEvents = (liveData?.events || []).filter(
    (e) => new Date(e.toDateTime || e.fromDateTime) >= now
  );
  const pastEvents = (liveData?.events || []).filter(
    (e) => new Date(e.toDateTime || e.fromDateTime) < now
  );

  if (upcomingEvents.length > 0) {
    docs.push({
      id: "upcoming_events",
      keywords: ["upcoming", "event", "events", "next", "schedule", "register", "registration", "when", "session", "calendar", "join"],
      title: "Upcoming Events",
      answer:
        `Here are our upcoming published events:\n\n` +
        upcomingEvents
          .slice(0, 5)
          .map(
            (e) =>
              `• ${e.title} (${formatDateTime(e.fromDateTime)})${e.venue ? ` — ${e.venue}` : ""}${e.female_only ? " [Female Only]" : ""}`
          )
          .join("\n"),
      links: upcomingEvents.slice(0, 3).map((e) => ({
        label: `View ${e.title}`,
        to: `/event/${e.eventID}`,
      })),
    });
  } else {
    docs.push({
      id: "upcoming_events",
      keywords: ["upcoming", "event", "events", "next", "schedule", "register", "registration", "when", "session", "calendar", "join"],
      title: "Upcoming Events & Weekly Sessions",
      answer:
        `We host free, anonymous mental health webinars every Saturday from 4:00 PM to 5:00 PM IST with experts!${
          pastEvents.length > 0
            ? `\n\nRecent event: ${pastEvents[pastEvents.length - 1].title} (${formatDateTime(pastEvents[pastEvents.length - 1].fromDateTime)}).`
            : ""
        }\n\nCheck the Event Calendar in the navbar or contact us at ${email} for the next session link.`,
    });
  }

  // Index individual published events
  (liveData?.events || []).forEach((e) => {
    docs.push({
      id: `event_${e.eventID}`,
      keywords: [...tokenize(e.title), ...tokenize(e.description), ...tokenize(e.agenda || ""), ...tokenize(e.venue || ""), "event"],
      title: e.title,
      answer:
        `${e.title}\n` +
        `• When: ${formatDateTime(e.fromDateTime)}${e.toDateTime ? ` – ${formatDateTime(e.toDateTime)}` : ""}\n` +
        (e.venue ? `• Venue: ${e.venue}\n` : "") +
        (e.description ? `\n${e.description}` : ""),
      links: [{ label: `Open ${e.title}`, to: `/event/${e.eventID}` }],
    });
  });

  // 9. Live Projects from Supabase
  const uniqueProjects = [];
  const seenProjectTitles = new Set();
  (liveData?.projects || []).forEach((p) => {
    if (!seenProjectTitles.has(p.title)) {
      seenProjectTitles.add(p.title);
      uniqueProjects.push(p);
    }
  });

  if (uniqueProjects.length > 0) {
    docs.push({
      id: "projects",
      keywords: ["project", "projects", "program", "programs", "initiative", "initiatives"],
      title: "Mind Empowered Projects",
      answer:
        `Active & published projects:\n` +
        uniqueProjects
          .slice(0, 5)
          .map((p) => `• ${p.title}${p.description ? ` — ${p.description.slice(0, 90)}...` : ""}`)
          .join("\n"),
      links: uniqueProjects.slice(0, 3).map((p) => ({
        label: `View ${p.title}`,
        to: `/project/${p.parent_project_id || p.eventID}`,
      })),
    });
  }

  // 10. Live Newsletters from Supabase
  const newsletters = liveData?.newsletters || [];
  if (newsletters.length > 0) {
    docs.push({
      id: "newsletters",
      keywords: ["newsletter", "newsletters", "magazine", "issue", "latest", "read", "subscribe", "updates"],
      title: "Published Newsletters",
      answer:
        `Here are our latest published newsletters:\n` +
        newsletters
          .slice(0, 5)
          .map((n) => `• ${MONTHS[(n.publish_month || 1) - 1]} ${n.publish_yr}`)
          .join("\n") +
        `\n\nYou can view them anytime using the Newsletter icon in the navbar or subscribe in the "Stay Informed" section.`,
    });
  } else {
    docs.push({
      id: "newsletters",
      keywords: ["newsletter", "newsletters", "magazine", "issue", "latest", "read", "subscribe", "updates"],
      title: "Newsletters",
      answer: translations.newsletter.formSubtitle[l],
    });
  }

  return docs;
}

/**
 * Answer a user's question using the full website & live Supabase knowledge base.
 */
export function answerQuestion(query, liveData, language = "en") {
  const q = (query || "").trim();
  const lower = q.toLowerCase();

  if (!q) {
    return {
      text: "Ask me anything about Mind Empowered — our founders, team, upcoming events, free Saturday webinars, volunteering, newsletters, or how to reach us!",
      links: [],
    };
  }

  // Greetings
  if (/^(hi|hello|hey|hai|namaste|good\s*(morning|afternoon|evening)|help)\b/i.test(lower) && q.split(/\s+/).length <= 4) {
    return {
      text: "Hi there! 👋 I'm the Mind Empowered assistant. Ask me about our upcoming events, free Saturday webinars, founders & team, Starlet, Dhriti, newsletters, volunteering, or how to contact us!",
      links: [],
    };
  }

  const docs = buildKnowledgeDocs(liveData, language);
  const queryTokens = tokenize(q);

  // Direct check for specific team member names first
  for (const m of translations.teamMembers) {
    const firstName = m.name.en.split(" ")[0].toLowerCase();
    if (lower.includes(firstName) || lower.includes(m.key)) {
      const doc = docs.find((d) => d.id === `team_${m.key}`);
      if (doc) return { text: doc.answer, links: doc.links || [] };
    }
  }

  // Direct intent boosts
  const intentBoosts = [
    { pattern: /\b(music|sound|audio|mute|song|volume|turn off.*music|stop.*music)\b/i, id: "music", boost: 8 },
    { pattern: /\b(accessibility|accessible|font size|high contrast|reduced motion|dyslexia|big cursor|hide images|highlight links|line height|letter spacing|word spacing|content scale)\b/i, id: "accessibility", boost: 7 },
    { pattern: /\b(language|malayalam|english|translate)\b/i, id: "language", boost: 6 },
    { pattern: /\b(upcoming|next event|events|schedule|register)\b/i, id: "upcoming_events", boost: 6 },
    { pattern: /\b(newsletter|newsletters|magazine|issue)\b/i, id: "newsletters", boost: 6 },
    { pattern: /\b(founder|founders|started|who founded)\b/i, id: "team_overview", boost: 4 },
    { pattern: /\b(contact|email|reach|instagram|linkedin)\b/i, id: "contact", boost: 5 },
    { pattern: /\b(volunteer|donate|donation|contribute)\b/i, id: "faq_7", boost: 5 },
    { pattern: /\b(free|cost|fee|price|charge|paid)\b/i, id: "faq_6", boost: 5 },
    { pattern: /\b(anonymous|anonymity|camera|mute|privacy|identity)\b/i, id: "faq_2", boost: 5 },
    { pattern: /\b(webinar|saturday|4\s*pm|4:00|session|help)\b/i, id: "faq_0", boost: 4 },
    { pattern: /\b(starlet|hackathon|sponsor|girl)\b/i, id: "starlet", boost: 6 },
    { pattern: /\b(dhriti|festival)\b/i, id: "dhriti", boost: 6 },
    { pattern: /\b(project|projects)\b/i, id: "projects", boost: 5 },
  ];

  let bestDoc = null;
  let bestScore = 0;

  for (const doc of docs) {
    let score = 0;
    const kwSet = new Set(doc.keywords);
    const titleLower = doc.title.toLowerCase();

    for (const tok of queryTokens) {
      if (kwSet.has(tok)) score += 2;
      if (titleLower.includes(tok)) score += 2.5;
      if (doc.answer.toLowerCase().includes(tok)) score += 0.5;
    }

    for (const rule of intentBoosts) {
      if (rule.id === doc.id && rule.pattern.test(lower)) {
        score += rule.boost;
      }
    }

    if (score > bestScore) {
      bestScore = score;
      bestDoc = doc;
    }
  }

  if (bestDoc && bestScore >= 2) {
    return {
      text: bestDoc.answer,
      links: bestDoc.links || [],
    };
  }

  return {
    text:
      "I'm not 100% sure about that specific detail, but I can help with:\n" +
      "• Mind Empowered's story, vision & mission\n" +
      "• Upcoming events & free Saturday webinars\n" +
      "• Founders & team members (Maya, Sreela, Sai, Abiram, etc.)\n" +
      "• Volunteering, donating & Sponsor a Girl (Starlet)\n" +
      "• Latest newsletters & contact details\n\n" +
      "Try asking one of those, or email us at Mindempowered2020@gmail.com!",
    links: [],
  };
}
