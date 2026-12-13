/* =========================================================
   NOBI NAGAR SPORTING CLUB - SCRIPT
   /* EDIT HERE */ to change text, links or the fallback images
   ========================================================= */

/* ---------- 1. LANGUAGE TEXTS (EDIT HERE) ----------
   Each key has [English, Bengali]. Change the words as you like. */
const translations = {
  "nav.home": ["Home", "হোম"],
  "nav.sports": ["Sports", "খেলা"],
  "nav.schedule": ["Schedule", "সূচি"],
  "nav.squad": ["Squad", "দল"],
  "nav.gallery": ["Gallery", "গ্যালারি"],
  "nav.join": ["Join Us", "যোগ দিন"],

  "hero.pill": ["Est. 2010 - Community Club", "প্রতিষ্ঠিত ২০১০ - কমিউনিটি ক্লাব"],
  "hero.tagline": [
    "One club, one family. We play cricket and football with heart - and everyone is welcome.",
    "একটি ক্লাব, একটি পরিবার। আমরা হৃদয় দিয়ে ক্রিকেট ও ফুটবল খেলি - সবাই আমাদের সঙ্গে আসতে পারেন।"
  ],
  "hero.join": ["Join Club", "ক্লাবে যোগ দিন"],
  "hero.schedule": ["Match Schedule", "ম্যাচের সূচি"],
  "hero.statMembers": ["Members", "সদস্য"],
  "hero.statMatches": ["Matches Played", "খেলা ম্যাচ"],
  "hero.statSports": ["Sports", "খেলা"],
  "hero.groundCap": ["Our Home Ground", "আমাদের মাঠ"],
  "hero.teamCap": ["Our Full Squad", "আমাদের পুরো দল"],

  "sports.title": ["Our Sports", "আমাদের খেলা"],
  "sports.sub": [
    "Two games, one team spirit. Cricket in the winter, football all year.",
    "দুটি খেলা, একটাই দলের মনোভাব। শীতে ক্রিকেট, সারা বছর ফুটবল।"
  ],
  "sports.cricketTitle": ["Cricket", "ক্রিকেট"],
  "sports.cricketText": [
    "Practice, league games and friendly matches for all ages.",
    "সব বয়সের জন্য প্র্যাকটিস, লিগ ম্যাচ ও বন্ধুত্বপূর্ণ ম্যাচ।"
  ],
  "sports.footballTitle": ["Football", "ফুটবল"],
  "sports.footballText": [
    "Weekly training, local cup and a strong youth group.",
    "সাপ্তাহিক অনুশীলন, স্থানীয় কাপ এবং শক্তিশালী তরুণ দল।"
  ],
  "sports.practice": ["Practice", "অনুশীলন"],
  "sports.ground": ["Ground", "মাঠ"],
  "sports.tournament": ["Tournaments", "টুর্নামেন্ট"],
  "sports.join": ["Join this team", "এই দলে যোগ দিন"],

  "schedule.title": ["Upcoming Matches & Practice", "আসন্ন ম্যাচ ও অনুশীলন"],
  "schedule.sub": [
    "Filter by sport. Come and cheer for the team.",
    "খেলা অনুযায়ী দেখুন। এসে দলকে উৎসাহ দিন।"
  ],
  "filter.all": ["All", "সব"],
  "filter.cricket": ["Cricket", "ক্রিকেট"],
  "filter.football": ["Football", "ফুটবল"],

  "squad.title": ["Squad & Captains", "দল ও অধিনায়ক"],
  "squad.sub": [
    "Meet the players who wear our colours.",
    "আমাদের রং পরা খেলোয়াড়দের সঙ্গে পরিচিত হোন।"
  ],
  "squad.captainCricket": ["Cricket Captain", "ক্রিকেট অধিনায়ক"],
  "squad.captainFootball": ["Football Captain", "ফুটবল অধিনায়ক"],
  "squad.keyPlayer": ["Key Player", "মূল খেলোয়াড়"],
  "squad.p1name": ["[Player Name]", "[খেলোয়াড়ের নাম]"],
  "squad.p2name": ["[Player Name]", "[খেলোয়াড়ের নাম]"],
  "squad.p3name": ["[Player Name]", "[খেলোয়াড়ের নাম]"],
  "squad.p4name": ["[Player Name]", "[খেলোয়াড়ের নাম]"],
  "squad.p1role": ["[All-Rounder]", "[অলরাউন্ডার]"],
  "squad.p2role": ["[Striker]", "[স্ট্রাইকার]"],
  "squad.p3role": ["[Bowler]", "[বোলার]"],
  "squad.p4role": ["[Goalkeeper]", "[গোলকিপার]"],

  "gallery.title": ["Photo Gallery", "ছবির গ্যালারি"],
  "gallery.sub": ["Match highlights and club moments.", "ম্যাচের সেরা মুহূর্ত ও ক্লাবের স্মৃতি।"],

  "join.title": ["Join Us", "আমাদের সঙ্গে যোগ দিন"],
  "join.sub": [
    "Players, supporters and visitors are all welcome. Fill in the form and we will call you back.",
    "খেলোয়াড়, সমর্থক ও দর্শনার্থী - সবাই স্বাগত। ফর্মটি পূরণ করুন, আমরা আপনাকে ফোন করব।"
  ],
  "join.address": ["[Club Address], Nobi Nagar", "[ক্লাবের ঠিকানা], নবীনগর"],
  "join.whatsapp": ["WhatsApp", "হোয়াটসঅ্যাপ"],
  "join.facebook": ["Facebook", "ফেসবুক"],

  "form.name": ["Name", "নাম"],
  "form.namePh": ["Your full name", "আপনার পুরো নাম"],
  "form.age": ["Age", "বয়স"],
  "form.agePh": ["e.g. 18", "যেমন ১৮"],
  "form.interest": ["Interest", "আগ্রহ"],
  "form.optCricket": ["Cricket", "ক্রিকেট"],
  "form.optFootball": ["Football", "ফুটবল"],
  "form.optBoth": ["Both", "দুটোই"],
  "form.optSupporter": ["Supporter", "সমর্থক"],
  "form.phone": ["Phone / WhatsApp", "ফোন / হোয়াটসঅ্যাপ"],
  "form.phonePh": ["01XXXXXXXXX", "০১XXXXXXXXX"],
  "form.submit": ["Send Request", "অনুরোধ পাঠান"],
  "form.success": [
    "Thank you, {name}! Your request is saved. We will call you soon - welcome to the Nobi Nagar family.",
    "ধন্যবাদ, {name}! আপনার অনুরোধ সংরক্ষিত হয়েছে। আমরা শীঘ্রই ফোন করব - নবীনগর পরিবারে স্বাগতম।"
  ],
  "form.error": [
    "Please fill in your name, age and phone number.",
    "অনুগ্রহ করে আপনার নাম, বয়স ও ফোন নম্বর দিন।"
  ],

  "footer.text": ["Play with heart. Play together.", "হৃদয় দিয়ে খেলুন। একসঙ্গে খেলুন।"],
  "footer.rights": ["All rights reserved.", "সর্বস্বত্ব সংরক্ষিত।"]
};

/* ---------- 2. LANGUAGE SWITCH ---------- */
const LANG_KEY = "nns-club-lang";
let currentLang = "en";

function applyLanguage(lang){
  currentLang = lang;
  document.documentElement.lang = lang;

  document.querySelectorAll("[data-i18n]").forEach(function(el){
    const pair = translations[el.dataset.i18n];
    if (pair) el.textContent = pair[lang === "bn" ? 1 : 0];
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach(function(el){
    const pair = translations[el.dataset.i18nPlaceholder];
    if (pair) el.placeholder = pair[lang === "bn" ? 1 : 0];
  });

  const label = document.getElementById("langLabel");
  if (label) label.textContent = lang === "bn" ? "English" : "বাংলা";

  try { localStorage.setItem(LANG_KEY, lang); } catch(e) {}
}

/* ---------- 3. FALLBACK IMAGES (EDIT HERE) ----------
   If images/xxx.jpg is missing, a coloured placeholder appears. */
function svgPlaceholder(title, from, to, icon){
  const svg =
    '<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800">' +
      '<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">' +
        '<stop offset="0" stop-color="' + from + '"/><stop offset="1" stop-color="' + to + '"/>' +
      '</linearGradient></defs>' +
      '<rect width="1200" height="800" fill="url(#g)"/>' +
      '<circle cx="600" cy="360" r="120" fill="rgba(255,255,255,0.16)"/>' +
      '<text x="600" y="410" font-family="Poppins,Arial,sans-serif" font-size="120" ' +
        'text-anchor="middle" fill="#ffffff">' + icon + '</text>' +
      '<text x="600" y="580" font-family="Poppins,Arial,sans-serif" font-size="58" font-weight="700" ' +
        'text-anchor="middle" fill="#ffffff">' + title + '</text>' +
    '</svg>';
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}

const fallbacks = {
  ground:  function(){ return svgPlaceholder("Our Home Ground", "#0e9f6e", "#0b7d56", "*"); },
  team:    function(){ return svgPlaceholder("Our Full Squad", "#2aa9e0", "#0e9f6e", "*"); },
  player:  function(){ return svgPlaceholder("Player Photo", "#ffc233", "#ff7a1a", "*"); },
  gallery: function(){ return svgPlaceholder("Club Photo", "#ff7a1a", "#ffc233", "*"); }
};

function attachFallbacks(){
  document.querySelectorAll("img[data-fallback]").forEach(function(img){
    img.addEventListener("error", function(){
      const make = fallbacks[img.dataset.fallback] || fallbacks.gallery;
      img.src = make();
      img.onerror = null;
    });
    if (img.complete && img.naturalWidth === 0) {
      img.dispatchEvent(new Event("error"));
    }
  });
}

/* ---------- 4. MOBILE NAV ---------- */
function initNav(){
  const toggle = document.getElementById("navToggle");
  const links  = document.getElementById("navLinks");
  if (!toggle || !links) return;

  toggle.addEventListener("click", function(){
    const open = links.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
  });

  links.querySelectorAll("a").forEach(function(a){
    a.addEventListener("click", function(){ links.classList.remove("open"); });
  });
}

/* ---------- 5. SCHEDULE FILTER ---------- */
function initFilter(){
  const buttons = document.querySelectorAll(".filter-btn");
  const cards   = document.querySelectorAll(".match-card");

  buttons.forEach(function(btn){
    btn.addEventListener("click", function(){
      buttons.forEach(function(b){ b.classList.remove("is-active"); });
      btn.classList.add("is-active");

      const want = btn.dataset.filter;
      cards.forEach(function(card){
        const show = (want === "all" || card.dataset.sport === want);
        card.classList.toggle("is-hidden", !show);
      });
    });
  });
}

/* ---------- 6. JOIN FORM ---------- */
function initForm(){
  const form    = document.getElementById("joinForm");
  const message = document.getElementById("formMessage");
  if (!form || !message) return;

  form.addEventListener("submit", function(e){
    e.preventDefault();

    const name  = form.name.value.trim();
    const age   = form.age.value.trim();
    const phone = form.phone.value.trim();

    if (!name || !age || !phone){
      message.className = "form-message show error";
      message.textContent = translations["form.error"][currentLang === "bn" ? 1 : 0];
      return;
    }

    const tpl = translations["form.success"][currentLang === "bn" ? 1 : 0];
    message.className = "form-message show";
    message.textContent = tpl.replace("{name}", name);

    form.reset();

    /* NOTE: this form does not send data anywhere.
       Connect Google Forms, Formspree or WhatsApp to collect requests. */
  });
}

/* ---------- 7. START ---------- */
document.addEventListener("DOMContentLoaded", function(){
  let saved = "en";
  try { saved = localStorage.getItem(LANG_KEY) || "en"; } catch(e) {}

  applyLanguage(saved);

  const toggle = document.getElementById("langToggle");
  if (toggle) toggle.addEventListener("click", function(){
    applyLanguage(currentLang === "en" ? "bn" : "en");
  });

  attachFallbacks();
  initNav();
  initFilter();
  initForm();
});
