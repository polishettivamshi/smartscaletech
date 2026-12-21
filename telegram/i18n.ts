import type { SupportedLanguage } from './types.js';
import { BOT_CONFIG } from './config.js';

export interface FaqEntry {
  id: string;
  question: string;
  answer: string;
}

export interface TranslationPack {
  langName: string;
  welcome: string;
  unknownFallback: string;
  privacyUploadNotice: string;
  helpText: string;
  languageTitle: string;
  languageUpdated: string;
  contactHeader: string;
  packageBuilderText: string;
  consultationScopeNote: string;
  buttons: {
    career: string;
    business: string;
    education: string;
    tools: string;
    pricing: string;
    packageBuilder: string;
    consultation: string;
    faq: string;
    contact: string;
    language: string;
    visitWebsite: string;
    back: string;
    mainMenu: string;
    viewAllServices: string;
    requestService: string;
    freeConsultation: string;
    addToPackage: string;
    viewFullDetails: string;
    careerPricing: string;
    businessPricing: string;
    coursePricing: string;
    launchPackageBuilder: string;
    explorePricing: string;
    submitInquiry: string;
    contactEmail: string;
    viewSyllabus: string;
    viewCourseFee: string;
    requestEnrollment: string;
    viewCourseDetails: string;
    viewMoreDetails: string;
  };
  headings: {
    career: string;
    business: string;
    education: string;
    allServices: string;
    tools: string;
    pricing: string;
    offers: string;
    consultation: string;
    faq: string;
    courses: string;
  };
  faqs: FaqEntry[];
}

export const TRANSLATIONS: Record<SupportedLanguage, TranslationPack> = {
  en: {
    langName: 'English',
    welcome:
      '👋 <b>Welcome to SmartScaleTech!</b>\n\n' +
      'Your Digital Engineering &amp; Career Growth Partner.\n\n' +
      'We empower students, professionals, startups and businesses through career development, technology solutions and digital growth services.\n\n' +
      'Explore our professional services, discover pricing, access free career tools or connect directly with our team.\n\n' +
      'How can we help you today?',
    unknownFallback:
      'Thank you for contacting SmartScaleTech. Please select one of the options below so we can assist you better.',
    privacyUploadNotice:
      '🔒 <b>Privacy Reminder:</b> Please do not upload resumes, phone numbers, email addresses, or sensitive personal information directly inside Telegram.\n\n' +
      'Use our free browser-based ATS Resume Checker or our secure website inquiry form instead.',
    helpText:
      'ℹ️ <b>SmartScaleTech Assistant Help</b>\n\n' +
      'Use the inline buttons below or send any command:\n' +
      '• /start — Main menu\n' +
      '• /services — All 19 studio services\n' +
      '• /career — Career solutions\n' +
      '• /business — Business solutions\n' +
      '• /courses — Education &amp; Python training\n' +
      '• /tools — 5 free career &amp; pricing tools\n' +
      '• /pricing — Service &amp; bundle pricing\n' +
      '• /offers — Current startup offers\n' +
      '• /package — Custom Package Builder\n' +
      '• /consultation — Free initial consultations\n' +
      '• /faq — Frequently asked questions\n' +
      '• /contact — Connect with our team\n' +
      '• /language — English / తెలుగు / हिन्दी\n' +
      '• /website — Visit SmartScaleTech website\n\n' +
      '<i>Note: This assistant uses rule-based navigation connected directly to the official SmartScaleTech catalog (no generative AI).</i>',
    languageTitle: '🌍 <b>Choose Your Language / భాషను ఎంచుకోండి / भाषा चुनें</b>\n\nSelect your preferred language:',
    languageUpdated: '✅ Language set to <b>English</b>.',
    contactHeader:
      `<b>${BOT_CONFIG.companyName}</b>\n` +
      'Digital Engineering &amp; Career Studio\n\n' +
      `Founder: ${BOT_CONFIG.founderName}\n` +
      `Location: ${BOT_CONFIG.location}\n` +
      `Email: ${BOT_CONFIG.email}\n` +
      `Website: ${BOT_CONFIG.websiteUrl}/\n` +
      `Official Telegram: ${BOT_CONFIG.botUrl}\n\n` +
      'Use the buttons below to submit an inquiry or request a free initial consultation.',
    packageBuilderText:
      '📦 <b>Build Your Package</b>\n\n' +
      'Build your own personalized SmartScaleTech package. Select the services you need and view the applicable pricing and discounts.\n\n' +
      '• 1 item: 0% discount\n' +
      '• 2 distinct items: 10% discount\n' +
      '• 3–4 distinct items: 15% discount\n' +
      '• 5+ distinct items: 20% discount\n\n' +
      '<i>All pricing calculations, add-ons, and checkout happen on the official website Custom Package Builder.</i>',
    consultationScopeNote:
      '<b>What is free vs. paid:</b> Initial consultations include high-level feedback, structural pointers, and scope estimation. Full resume rewrites, profile makeovers, UI/UX design, website engineering, and automation builds are delivered as scoped paid engagements.',
    buttons: {
      career: '💼 Career Solutions',
      business: '🌐 Business Solutions',
      education: '🎓 Education & Training',
      tools: '🛠️ Free Career Tools',
      pricing: '💰 Pricing & Offers',
      packageBuilder: '📦 Build Your Package',
      consultation: '🎁 Free Consultation',
      faq: '❓ Frequently Asked Questions',
      contact: '👤 Connect with Our Team',
      language: '🌍 Change Language',
      visitWebsite: '🌐 Visit Website',
      back: '⬅️ Back',
      mainMenu: '🏠 Main Menu',
      viewAllServices: '📋 View All Services',
      requestService: '📝 Request This Service',
      freeConsultation: '🎁 Free Consultation',
      addToPackage: '📦 Add to Your Package',
      viewFullDetails: '🌐 View Full Details',
      careerPricing: '💼 Career Pricing',
      businessPricing: '🌐 Business Pricing',
      coursePricing: '🎓 Course Pricing',
      launchPackageBuilder: '📦 Launch Package Builder',
      explorePricing: '💰 Explore Pricing',
      submitInquiry: '📝 Submit an Inquiry',
      contactEmail: '📧 Contact by Email',
      viewSyllabus: '📚 View Full Syllabus',
      viewCourseFee: '💰 View Course Fee',
      requestEnrollment: '📝 Request Enrollment',
      viewCourseDetails: '🌐 View Course Details',
      viewMoreDetails: '🌐 View More Details',
    },
    headings: {
      career: '💼 <b>Career Solutions</b>\n\nSelect a service to view official pricing, deliverables, timelines, and scope:',
      business: '🌐 <b>Business Solutions</b>\n\nSelect a service to view official pricing, deliverables, timelines, and scope:',
      education: '🎓 <b>Education &amp; Training</b>\n\nExplore our instructor-led program and final year project support:',
      allServices: '📋 <b>All SmartScaleTech Studio Services (19)</b>\n\nSelect any service below for details and pricing:',
      tools: '🛠️ <b>Free Career &amp; Pricing Tools (5)</b>\n\nAll tools run on our official website with zero login required. Select a tool to learn more:',
      pricing: '💰 <b>Pricing &amp; Offers</b>\n\nOfficial transparent INR pricing synced directly from the SmartScaleTech website catalog:',
      offers: '🏷️ <b>Current Offers &amp; Bundle Discounts</b>\n\nOfficial startup offers and multi-service package tiers currently active on SmartScaleTech:',
      consultation: '🎁 <b>Free Initial Consultations (4)</b>\n\nSelect a consultation option to see what is included for free vs. scoped paid work:',
      faq: '❓ <b>Frequently Asked Questions</b>\n\nSelect a question below:',
      courses: '🎓 <b>Python Backend Development &amp; Courses</b>',
    },
    faqs: [
      {
        id: 'services',
        question: 'What services does SmartScaleTech offer?',
        answer:
          'SmartScaleTech (SST) offers 19 studio services across Career Solutions (ATS Resume Writing, LinkedIn/Naukri/Indeed Optimization, Interview Coaching, GitHub Audit, Cover Letter, Salary Negotiation, Personal Portfolios), Business Solutions (Web Development, UI/UX Design, AI Integration, API Development, Cloud & DevOps, SEO & Growth, Content Strategy, Ad Campaigns, Brand Identity), Education (Final Year Projects), plus the live Python Backend Development program.',
      },
      {
        id: 'resume-cost',
        question: 'How much does resume writing cost?',
        answer:
          'ATS Resume Writing is ₹239 in the Exclusive Startup Launch Offer (save ₹60 off ₹299) with Word + PDF delivery, 24–48 hrs first draft, and unlimited revisions. It is also included in the Career Starter bundle (₹899, save ₹147 off ₹1,046).',
      },
      {
        id: 'ats-free',
        question: 'Is the ATS Resume Checker free?',
        answer:
          'Yes. Both the ATS Resume Checker and Resume & Job Description Matcher run free in your browser with no account required. Note that diagnostic scores are internal estimates, not employer ATS scores or hiring guarantees.',
      },
      {
        id: 'bundle-discounts',
        question: 'How do bundle discounts work?',
        answer:
          'Inside our Custom Package Builder: 1 item = 0% discount, 2 distinct items = 10% off, 3–4 distinct items = 15% off, and 5+ distinct items = 20% off. Naukri & Indeed share one combined ₹239 estimator item (18 estimator items covering all 19 studio services).',
      },
      {
        id: 'consultation',
        question: 'Can I request a free consultation?',
        answer:
          'Yes. We offer 4 free initial options: Free Initial Resume Review, Free LinkedIn Profile Audit, Free Business Website Consultation, and Free AI Automation Consultation. They cover high-level feedback and scope estimation; full execution is delivered as a scoped paid engagement.',
      },
      {
        id: 'web-timeline',
        question: 'How long does website development take?',
        answer: BOT_CONFIG.approvedWebDevTimeline,
      },
      {
        id: 'interview-coaching',
        question: 'What does interview coaching include?',
        answer:
          '1-on-1 Interview Coaching is ₹479 (save ₹120 off ₹599) and includes 2 personalized 1-on-1 mock interviews (1 Technical Interview + 1 HR Interview) at 45 minutes per session — 2 scheduled sessions · 90 minutes total — plus an actionable feedback and improvement report, personalized answer frameworks, and interview preparation guidance.',
      },
      {
        id: 'python-enroll',
        question: 'How can I enroll in the Python course?',
        answer:
          'The Python Backend Development program (3 months / 12 weeks / 180 planned hours, INR 30,000 vs market fee INR 40,000 — 25% off) has its first batch start date pending. Visit the course page on our website to download the brochure and register interest for first-batch updates. Employment or placement is not guaranteed.',
      },
      {
        id: 'contact',
        question: 'How can I contact SmartScaleTech?',
        answer:
          `Email: ${BOT_CONFIG.email}\nWebsite: ${BOT_CONFIG.websiteUrl}/\nInquiry Form: ${BOT_CONFIG.websiteUrl}/request-service\nFounder: ${BOT_CONFIG.founderName} (${BOT_CONFIG.location})\nOfficial Telegram: ${BOT_CONFIG.botUrl}`,
      },
    ],
  },
  te: {
    langName: 'తెలుగు',
    welcome:
      '👋 <b>SmartScaleTech కు స్వాగతం!</b>\n\n' +
      'మీ డిజిటల్ ఇంజనీరింగ్ &amp; కెరీర్ గ్రోత్ పార్ట్‌నర్.\n\n' +
      'విద్యార్థులు, ఉద్యోగార్ధులు, స్టార్టప్‌లు మరియు వ్యాపారాలకు కెరీర్ అభివృద్ధి, టెక్నాలజీ సొల్యూషన్స్ మరియు డిజిటల్ గ్రోత్ సేవలను మేము అందిస్తాము.\n\n' +
      'మా సేవలు, ధరలు, ఉచిత కెరీర్ టూల్స్ లేదా మా బృందంతో నేరుగా సంప్రదించడానికి కింది ఆప్షన్లను ఉపయోగించండి.\n\n' +
      'ఈరోజు మేము మీకు ఎలా సహాయం చేయగలము?',
    unknownFallback:
      'SmartScaleTech ను సంప్రదించినందుకు ధన్యవాదాలు. మీకు మెరుగ్గా సహాయం చేయడానికి దయచేసి కింది ఆప్షన్లలో ఒకదాన్ని ఎంచుకోండి.',
    privacyUploadNotice:
      '🔒 <b>గోప్యతా గమనిక:</b> దయచేసి మీ రెస్యూమ్, ఫోన్ నంబర్, ఇమెయిల్ లేదా వ్యక్తిగత వివరాలను నేరుగా Telegram లో అప్‌లోడ్ చేయవద్దు.\n\n' +
      'మా ఉచిత వెబ్‌సైట్ ATS Resume Checker లేదా సురక్షిత విచారణ ఫారం (Inquiry Form) ఉపయోగించండి.',
    helpText:
      'ℹ️ <b>SmartScaleTech సహాయ సూచిక</b>\n\n' +
      'కింది బటన్లను లేదా కమాండ్లను ఉపయోగించండి:\n' +
      '• /start — ప్రధాన మెను\n' +
      '• /services — అన్ని సేవలు (19)\n' +
      '• /career — కెరీర్ సేవలు\n' +
      '• /business — బిజినెస్ సేవలు\n' +
      '• /courses — Python కోర్సు &amp; శిక్షణ\n' +
      '• /tools — 5 ఉచిత కెరీర్ టూల్స్\n' +
      '• /pricing — ధరలు &amp; బండిల్స్\n' +
      '• /offers — ప్రస్తుత ఆఫర్లు\n' +
      '• /package — కస్టమ్ ప్యాకేజీ బిల్డర్\n' +
      '• /consultation — ఉచిత కన్సల్టేషన్\n' +
      '• /faq — తరచుగా అడిగే ప్రశ్నలు\n' +
      '• /contact — మా బృందాన్ని సంప్రదించండి\n' +
      '• /language — భాష మార్చండి (English / తెలుగు / हिन्दी)\n' +
      '• /website — వెబ్‌సైట్ సందర్శించండి',
    languageTitle: '🌍 <b>భాషను ఎంచుకోండి / Choose Your Language</b>',
    languageUpdated: '✅ భాష <b>తెలుగు</b> కు మార్చబడింది.',
    contactHeader:
      `<b>${BOT_CONFIG.companyName}</b>\n` +
      'డిజిటల్ ఇంజనీరింగ్ &amp; కెరీర్ స్టూడియో\n\n' +
      `వ్యవస్థాపకులు: ${BOT_CONFIG.founderName}\n` +
      `స్థానం: ${BOT_CONFIG.location}\n` +
      `ఇమెయిల్: ${BOT_CONFIG.email}\n` +
      `వెబ్‌సైట్: ${BOT_CONFIG.websiteUrl}/\n` +
      `అధికారిక Telegram: ${BOT_CONFIG.botUrl}`,
    packageBuilderText:
      '📦 <b>మీ స్వంత ప్యాకేజీని రూపొందించండి</b>\n\n' +
      'మీ అవసరాలకు సరిపోయే సేవలను ఎంచుకుని, ధరలు మరియు ఆటోమేటిక్ డిస్కౌంట్లను చూడండి:\n' +
      '• 1 సేవ: 0% తగ్గింపు\n' +
      '• 2 సేవలు: 10% తగ్గింపు\n' +
      '• 3–4 సేవలు: 15% తగ్గింపు\n' +
      '• 5+ సేవలు: 20% తగ్గింపు\n\n' +
      '<i>అన్ని ధర లెక్కింపులు మా అధికారిక వెబ్‌సైట్ Custom Package Builder లో జరుగుతాయి.</i>',
    consultationScopeNote:
      '<b>ఉచితం vs చెల్లింపు:</b> ప్రాథమిక కన్సల్టేషన్‌లో ప్రాథమిక సూచనలు మరియు ప్రాజెక్ట్ స్కోప్ అంచనా మాత్రమే ఉంటాయి. పూర్తి రెస్యూమ్ రైటింగ్, ప్రొఫైల్ మార్పులు, UI/UX, వెబ్‌సైట్ డెవలప్‌మెంట్ మరియు AI బిల్డ్‌లు చెల్లింపు సేవలు.',
    buttons: {
      career: '💼 కెరీర్ సేవలు',
      business: '🌐 బిజినెస్ సేవలు',
      education: '🎓 విద్య & శిక్షణ',
      tools: '🛠️ ఉచిత కెరీర్ టూల్స్',
      pricing: '💰 ధరలు & ఆఫర్లు',
      packageBuilder: '📦 ప్యాకేజీ రూపొందించండి',
      consultation: '🎁 ఉచిత కన్సల్టేషన్',
      faq: '❓ తరచుగా అడిగే ప్రశ్నలు',
      contact: '👤 మా బృందాన్ని సంప్రదించండి',
      language: '🌍 భాష మార్చండి',
      visitWebsite: '🌐 వెబ్‌సైట్ సందర్శించండి',
      back: '⬅️ వెనుకకు',
      mainMenu: '🏠 ప్రధాన మెను',
      viewAllServices: '📋 అన్ని సేవలు చూడండి',
      requestService: '📝 ఈ సేవను కోరండి',
      freeConsultation: '🎁 ఉచిత కన్సల్టేషన్',
      addToPackage: '📦 ప్యాకేజీలో జోడించండి',
      viewFullDetails: '🌐 పూర్తి వివరాలు చూడండి',
      careerPricing: '💼 కెరీర్ ధరలు',
      businessPricing: '🌐 బిజినెస్ ధరలు',
      coursePricing: '🎓 కోర్సు ఫీజు',
      launchPackageBuilder: '📦 ప్యాకేజీ బిల్డర్ తెరవండి',
      explorePricing: '💰 ధరలు చూడండి',
      submitInquiry: '📝 విచారణ పంపండి',
      contactEmail: '📧 ఇమెయిల్ ద్వారా సంప్రదించండి',
      viewSyllabus: '📚 పూర్తి సిలబస్',
      viewCourseFee: '💰 కోర్సు ఫీజు చూడండి',
      requestEnrollment: '📝 నమోదు అభ్యర్థన',
      viewCourseDetails: '🌐 కోర్సు వివరాలు',
      viewMoreDetails: '🌐 మరిన్ని వివరాలు',
    },
    headings: {
      career: '💼 <b>కెరీర్ సేవలు</b>\n\nఅధికారిక ధరలు, డెలివరబుల్స్ మరియు వివరాల కోసం ఒక సేవను ఎంచుకోండి:',
      business: '🌐 <b>బిజినెస్ సేవలు</b>\n\nఅధికారిక ధరలు మరియు స్కోప్ కోసం ఒక సేవను ఎంచుకోండి:',
      education: '🎓 <b>విద్య &amp; శిక్షణ</b>\n\nమా Python ప్రోగ్రామ్ మరియు ఫైనల్ ఇయర్ ప్రాజెక్టులను చూడండి:',
      allServices: '📋 <b>అన్ని SmartScaleTech సేవలు (19)</b>\n\nవివరాల కోసం ఏదైనా సేవను ఎంచుకోండి:',
      tools: '🛠️ <b>ఉచిత కెరీర్ &amp; ప్రైసింగ్ టూల్స్ (5)</b>\n\nలాగిన్ అవసరం లేకుండా వెబ్‌సైట్‌లో ఉపయోగించండి:',
      pricing: '💰 <b>ధరలు &amp; ఆఫర్లు</b>\n\nSmartScaleTech వెబ్‌సైట్ ఆధారంగా అధికారిక INR ధరలు:',
      offers: '🏷️ <b>ప్రస్తుత ఆఫర్లు &amp; బండిల్ డిస్కౌంట్లు</b>',
      consultation: '🎁 <b>ఉచిత ప్రాథమిక కన్సల్టేషన్లు (4)</b>',
      faq: '❓ <b>తరచుగా అడిగే ప్రశ్నలు</b>',
      courses: '🎓 <b>Python Backend Development &amp; కోర్సులు</b>',
    },
    faqs: [
      {
        id: 'services',
        question: 'SmartScaleTech ఏయే సేవలను అందిస్తుంది?',
        answer:
          'SmartScaleTech (SST) 19 స్టూడియో సేవలను (ATS Resume, LinkedIn/Naukri/Indeed, Interview Coaching, GitHub Audit, Portfolio, Web Development, UI/UX, AI Integration, APIs, Cloud/DevOps, SEO, Content, Ads, Brand Identity, Final Year Projects) మరియు Python Backend Development కోర్సును అందిస్తుంది.',
      },
      {
        id: 'resume-cost',
        question: 'ATS రెస్యూమ్ రైటింగ్ ధర ఎంత?',
        answer:
          'Exclusive Startup Launch Offer లో ATS Resume Writing ధర ₹239 (సాధారణ ధర ₹299, ₹60 ఆదా). 24–48 గంటల్లో మొదటి డ్రాఫ్ట్, Word + PDF ఫైళ్లు మరియు అపరిమిత సవరణలు ఉంటాయి.',
      },
      {
        id: 'ats-free',
        question: 'ATS Resume Checker ఉచితమా?',
        answer:
          'అవును, ATS Resume Checker మరియు Resume & JD Matcher రెండూ పూర్తిగా ఉచితం. స్కోర్లు అంతర్గత అంచనాలు మాత్రమే, నియామక హామీ కాదు.',
      },
      {
        id: 'bundle-discounts',
        question: 'బండిల్ డిస్కౌంట్లు ఎలా పనిచేస్తాయి?',
        answer:
          'Custom Package Builder లో: 1 సేవ = 0%, 2 సేవలు = 10%, 3–4 సేవలు = 15%, 5+ సేవలు = 20% తగ్గింపు.',
      },
      {
        id: 'consultation',
        question: 'నేను ఉచిత కన్సల్టేషన్ కోరవచ్చా?',
        answer:
          'అవును: Free Initial Resume Review, LinkedIn Profile Audit, Business Website Consultation మరియు AI Automation Consultation అందుబాటులో ఉన్నాయి.',
      },
      {
        id: 'web-timeline',
        question: 'వెబ్‌సైట్ డెవలప్‌మెంట్‌కు ఎంత సమయం పడుతుంది?',
        answer: BOT_CONFIG.approvedWebDevTimeline,
      },
      {
        id: 'interview-coaching',
        question: 'ఇంటర్వ్యూ కోచింగ్‌లో ఏమి ఉంటాయి?',
        answer:
          '₹479 (₹599 పై ₹120 ఆదా): 2 వ్యక్తిగత 1-on-1 మాక్ ఇంటర్వ్యూలు (1 టెక్నికల్ + 1 HR, ఒక్కోటి 45 నిమిషాలు — మొత్తం 90 నిమిషాలు), ఫీడ్‌బ్యాక్ రిపోర్ట్ మరియు ఆన్సర్ ఫ్రేమ్‌వర్క్స్.',
      },
      {
        id: 'python-enroll',
        question: 'Python కోర్సులో ఎలా చేరాలి?',
        answer:
          'Python Backend Development (3 నెలలు / 12 వారాలు / 180 గంటలు, INR 30,000, మార్కెట్ ఫీజు INR 40,000). మొదటి బ్యాచ్ తేదీ ఇంకా ఖరారు కాలేదు; వెబ్‌సైట్‌లో ఆసక్తిని నమోదు చేయండి. ఉద్యోగ హామీ ఇవ్వబడదు.',
      },
      {
        id: 'contact',
        question: 'SmartScaleTech ను ఎలా సంప్రదించాలి?',
        answer:
          `ఇమెయిల్: ${BOT_CONFIG.email}\nవెబ్‌సైట్: ${BOT_CONFIG.websiteUrl}/\nవిచారణ ఫారం: ${BOT_CONFIG.websiteUrl}/request-service`,
      },
    ],
  },
  hi: {
    langName: 'हिन्दी',
    welcome:
      '👋 <b>SmartScaleTech में आपका स्वागत है!</b>\n\n' +
      'आपका डिजिटल इंजीनियरिंग और करियर ग्रोथ पार्टनर।\n\n' +
      'हम छात्रों, प्रोफेशनल्स, स्टार्टअप्स और व्यवसायों को करियर डेवलपमेंट, टेक्नोलॉजी सॉल्यूशंस और डिजिटल ग्रोथ सेवाओं के माध्यम से सशक्त बनाते हैं।\n\n' +
      'हमारी सेवाएं, कीमतें, मुफ्त करियर टूल्स देखें या हमारी टीम से जुड़ें।\n\n' +
      'आज हम आपकी कैसे मदद कर सकते हैं?',
    unknownFallback:
      'SmartScaleTech से संपर्क करने के लिए धन्यवाद। बेहतर सहायता के लिए कृपया नीचे दिए गए विकल्पों में से चुनें।',
    privacyUploadNotice:
      '🔒 <b>गोपनीयता सूचना:</b> कृपया Telegram पर सीधे अपना रेज़्यूमे, फोन नंबर, ईमेल या संवेदनशील जानकारी अपलोड न करें।\n\n' +
      'कृपया हमारे मुफ्त वेबसाइट ATS Resume Checker या सुरक्षित इंक्वायरी फ़ॉर्म का उपयोग करें।',
    helpText:
      'ℹ️ <b>SmartScaleTech सहायता</b>\n\n' +
      'नीचे दिए गए बटन या कमांड का उपयोग करें:\n' +
      '• /start — मुख्य मेनू\n' +
      '• /services — सभी 19 सेवाएं\n' +
      '• /career — करियर समाधान\n' +
      '• /business — बिज़नेस समाधान\n' +
      '• /courses — शिक्षा और Python प्रशिक्षण\n' +
      '• /tools — 5 मुफ्त करियर टूल्स\n' +
      '• /pricing — कीमतें और बंडल\n' +
      '• /offers — वर्तमान ऑफ़र\n' +
      '• /package — कस्टम पैकेज बिल्डर\n' +
      '• /consultation — मुफ्त परामर्श\n' +
      '• /faq — अक्सर पूछे जाने वाले प्रश्न\n' +
      '• /contact — हमारी टीम से जुड़ें\n' +
      '• /language — भाषा बदलें (English / తెలుగు / हिन्दी)\n' +
      '• /website — वेबसाइट देखें',
    languageTitle: '🌍 <b>अपनी भाषा चुनें / Choose Your Language</b>',
    languageUpdated: '✅ भाषा <b>हिन्दी</b> पर सेट कर दी गई है।',
    contactHeader:
      `<b>${BOT_CONFIG.companyName}</b>\n` +
      'डिजिटल इंजीनियरिंग और करियर स्टूडियो\n\n' +
      `संस्थापक: ${BOT_CONFIG.founderName}\n` +
      `स्थान: ${BOT_CONFIG.location}\n` +
      `ईमेल: ${BOT_CONFIG.email}\n` +
      `वेबसाइट: ${BOT_CONFIG.websiteUrl}/\n` +
      `आधिकारिक Telegram: ${BOT_CONFIG.botUrl}`,
    packageBuilderText:
      '📦 <b>अपना पैकेज बनाएं</b>\n\n' +
      'अपनी ज़रूरत की सेवाएं चुनें और लाइव कीमत व छूट देखें:\n' +
      '• 1 सेवा: 0% छूट\n' +
      '• 2 सेवाएं: 10% छूट\n' +
      '• 3–4 सेवाएं: 15% छूट\n' +
      '• 5+ सेवाएं: 20% छूट\n\n' +
      '<i>सभी मूल्य गणनाएं आधिकारिक वेबसाइट Custom Package Builder पर की जाती हैं।</i>',
    consultationScopeNote:
      '<b>मुफ्त बनाम भुगतान:</b> शुरुआती परामर्श में केवल उच्च-स्तरीय सुझाव और स्कोप अनुमान शामिल है। पूरा रेज़्यूमे राइटिंग, प्रोफ़ाइल मेकओवर, UI/UX, वेबसाइट और AI निर्माण भुगतान आधारित सेवाएं हैं।',
    buttons: {
      career: '💼 करियर समाधान',
      business: '🌐 बिज़नेस समाधान',
      education: '🎓 शिक्षा और प्रशिक्षण',
      tools: '🛠️ मुफ्त करियर टूल्स',
      pricing: '💰 कीमतें और ऑफ़र',
      packageBuilder: '📦 अपना पैकेज बनाएं',
      consultation: '🎁 मुफ्त परामर्श',
      faq: '❓ अक्सर पूछे जाने वाले प्रश्न',
      contact: '👤 हमारी टीम से जुड़ें',
      language: '🌍 भाषा बदलें',
      visitWebsite: '🌐 वेबसाइट देखें',
      back: '⬅️ वापस',
      mainMenu: '🏠 मुख्य मेनू',
      viewAllServices: '📋 सभी सेवाएं देखें',
      requestService: '📝 इस सेवा का अनुरोध करें',
      freeConsultation: '🎁 मुफ्त परामर्श',
      addToPackage: '📦 पैकेज में जोड़ें',
      viewFullDetails: '🌐 पूरा विवरण देखें',
      careerPricing: '💼 करियर कीमतें',
      businessPricing: '🌐 बिज़नेस कीमतें',
      coursePricing: '🎓 कोर्स फीस',
      launchPackageBuilder: '📦 पैकेज बिल्डर खोलें',
      explorePricing: '💰 कीमतें देखें',
      submitInquiry: '📝 पूछताछ भेजें',
      contactEmail: '📧 ईमेल से संपर्क करें',
      viewSyllabus: '📚 पूरा सिलेबस देखें',
      viewCourseFee: '💰 कोर्स फीस देखें',
      requestEnrollment: '📝 नामांकन अनुरोध',
      viewCourseDetails: '🌐 कोर्स विवरण देखें',
      viewMoreDetails: '🌐 अधिक विवरण देखें',
    },
    headings: {
      career: '💼 <b>करियर समाधान</b>\n\nआधिकारिक कीमत, डिलीवरेबल्स और समयसीमा के लिए कोई सेवा चुनें:',
      business: '🌐 <b>बिज़नेस समाधान</b>\n\nआधिकारिक कीमत और स्कोप के लिए कोई सेवा चुनें:',
      education: '🎓 <b>शिक्षा और प्रशिक्षण</b>\n\nहमारा Python कोर्स और फाइनल ईयर प्रोजेक्ट देखें:',
      allServices: '📋 <b>सभी SmartScaleTech सेवाएं (19)</b>\n\nविवरण के लिए किसी भी सेवा को चुनें:',
      tools: '🛠️ <b>मुफ्त करियर और प्राइसिंग टूल्स (5)</b>\n\nबिना लॉगिन हमारी वेबसाइट पर उपयोग करें:',
      pricing: '💰 <b>कीमतें और ऑफ़र</b>\n\nSmartScaleTech वेबसाइट के अनुसार आधिकारिक INR कीमतें:',
      offers: '🏷️ <b>वर्तमान ऑफ़र और बंडल छूट</b>',
      consultation: '🎁 <b>मुफ्त शुरुआती परामर्श (4)</b>',
      faq: '❓ <b>अक्सर पूछे जाने वाले प्रश्न</b>',
      courses: '🎓 <b>Python Backend Development और कोर्स</b>',
    },
    faqs: [
      {
        id: 'services',
        question: 'SmartScaleTech कौन सी सेवाएं प्रदान करता है?',
        answer:
          'SmartScaleTech (SST) 19 स्टूडियो सेवाएं (ATS Resume, LinkedIn/Naukri/Indeed, Interview Coaching, GitHub Audit, Portfolio, Web Development, UI/UX, AI Integration, APIs, Cloud/DevOps, SEO, Content, Ads, Brand Identity, Final Year Projects) और Python Backend Development प्रोग्राम प्रदान करता है।',
      },
      {
        id: 'resume-cost',
        question: 'रेज़्यूमे राइटिंग की कीमत क्या है?',
        answer:
          'Exclusive Startup Launch Offer में ATS Resume Writing ₹239 (₹299 पर ₹60 की बचत) है, जिसमें Word + PDF, 24–48 घंटे में पहला ड्राफ्ट और अनलिमिटेड रिवीज़न शामिल हैं।',
      },
      {
        id: 'ats-free',
        question: 'क्या ATS Resume Checker मुफ्त है?',
        answer:
          'हां, ATS Resume Checker और Resume & JD Matcher दोनों बिना लॉगिन के मुफ्त हैं। स्कोर केवल आंतरिक अनुमान हैं, न कि नियोक्ता ATS स्कोर या नौकरी की गारंटी।',
      },
      {
        id: 'bundle-discounts',
        question: 'बंडल छूट कैसे काम करती है?',
        answer:
          'Custom Package Builder में: 1 सेवा = 0%, 2 सेवाएं = 10%, 3–4 सेवाएं = 15%, 5+ सेवाएं = 20% छूट।',
      },
      {
        id: 'consultation',
        question: 'क्या मैं मुफ्त परामर्श का अनुरोध कर सकता/सकती हूं?',
        answer:
          'हां: Free Initial Resume Review, LinkedIn Profile Audit, Business Website Consultation और AI Automation Consultation उपलब्ध हैं।',
      },
      {
        id: 'web-timeline',
        question: 'वेबसाइट बनने में कितना समय लगता है?',
        answer: BOT_CONFIG.approvedWebDevTimeline,
      },
      {
        id: 'interview-coaching',
        question: 'इंटरव्यू कोचिंग में क्या शामिल है?',
        answer:
          '₹479 (₹599 पर ₹120 की बचत): 2 व्यक्तिगत 1-on-1 मॉक इंटरव्यू (1 टेक्निकल + 1 HR, 45 मिनट प्रति सत्र — कुल 90 मिनट), फ़ीडबैक रिपोर्ट और उत्तर फ़्रेमवर्क।',
      },
      {
        id: 'python-enroll',
        question: 'Python कोर्स में नामांकन कैसे करें?',
        answer:
          'Python Backend Development (3 महीने / 12 सप्ताह / 180 घंटे, INR 30,000, मार्केट फीस INR 40,000)। पहले बैच की तारीख अभी लंबित है; वेबसाइट पर रुचि पंजीकृत करें। नौकरी/प्लेसमेंट की गारंटी नहीं है।',
      },
      {
        id: 'contact',
        question: 'SmartScaleTech से संपर्क कैसे करें?',
        answer:
          `ईमेल: ${BOT_CONFIG.email}\nवेबसाइट: ${BOT_CONFIG.websiteUrl}/\nइंक्वायरी फ़ॉर्म: ${BOT_CONFIG.websiteUrl}/request-service`,
      },
    ],
  },
};

export function getLang(raw: string | undefined): SupportedLanguage {
  if (raw === 'te' || raw === 'hi') return raw;
  return 'en';
}

export function getTranslations(lang: SupportedLanguage): TranslationPack {
  return TRANSLATIONS[lang] ?? TRANSLATIONS.en;
}
