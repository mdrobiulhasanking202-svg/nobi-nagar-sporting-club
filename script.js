/* =========================================================
   NOBI NAGAR SPORTING CLUB - SCRIPT
   EDIT HERE to change text, links, players or fallback images
   ========================================================= */

/* ---------- 1. PLAYERS (EDIT HERE) ----------
   One block per player. Add or delete blocks as you like.
   Each text has [English, Bengali].
   "photo" is the file in the images folder.
   "sport" is "cricket" or "football". */
const players = [
  /* ---------- CRICKET TEAM ---------- */
  { sport: "cricket", num: 1, photo: "images/cricket1.jpg",
    name: ["[Player Name]", "[খেলোয়াড়ের নাম]"],
    role: ["Captain - Batsman", "অধিনায়ক - ব্যাটসম্যান"],
    info: ["Right-hand bat", "ডানহাতি ব্যাটসম্যান"] },

  { sport: "cricket", num: 2, photo: "images/cricket2.jpg",
    name: ["[Player Name]", "[খেলোয়াড়ের নাম]"],
    role: ["Vice Captain", "সহ-অধিনায়ক"],
    info: ["Add player info", "তথ্য যোগ করুন"] },

  { sport: "cricket", num: 3, photo: "images/cricket3.jpg",
    name: ["[Player Name]", "[খেলোয়াড়ের নাম]"],
    role: ["Batsman", "ব্যাটসম্যান"],
    info: ["Add player info", "তথ্য যোগ করুন"] },

  { sport: "cricket", num: 4, photo: "images/cricket4.jpg",
    name: ["[Player Name]", "[খেলোয়াড়ের নাম]"],
    role: ["Batsman", "ব্যাটসম্যান"],
    info: ["Add player info", "তথ্য যোগ করুন"] },

  { sport: "cricket", num: 5, photo: "images/cricket5.jpg",
    name: ["[Player Name]", "[খেলোয়াড়ের নাম]"],
    role: ["All-Rounder", "অলরাউন্ডার"],
    info: ["Add player info", "তথ্য যোগ করুন"] },

  { sport: "cricket", num: 6, photo: "images/cricket6.jpg",
    name: ["[Player Name]", "[খেলোয়াড়ের নাম]"],
    role: ["All-Rounder", "অলরাউন্ডার"],
    info: ["Add player info", "তথ্য যোগ করুন"] },

  { sport: "cricket", num: 7, photo: "images/cricket7.jpg",
    name: ["[Player Name]", "[খেলোয়াড়ের নাম]"],
    role: ["Wicketkeeper", "উইকেটকিপার"],
    info: ["Add player info", "তথ্য যোগ করুন"] },

  { sport: "cricket", num: 8, photo: "images/cricket8.jpg",
    name: ["[Player Name]", "[খেলোয়াড়ের নাম]"],
    role: ["Bowler", "বোলার"],
    info: ["Add player info", "তথ্য যোগ করুন"] },

  { sport: "cricket", num: 9, photo: "images/cricket9.jpg",
    name: ["[Player Name]", "[খেলোয়াড়ের নাম]"],
    role: ["Bowler", "বোলার"],
    info: ["Add player info", "তথ্য যোগ করুন"] },

  { sport: "cricket", num: 10, photo: "images/cricket10.jpg",
    name: ["[Player Name]", "[খেলোয়াড়ের নাম]"],
    role: ["Bowler", "বোলার"],
    info: ["Add player info", "তথ্য যোগ করুন"] },

  { sport: "cricket", num: 11, photo: "images/cricket11.jpg",
    name: ["[Player Name]", "[খেলোয়াড়ের নাম]"],
    role: ["Bowler", "বোলার"],
    info: ["Add player info", "তথ্য যোগ করুন"] },

  { sport: "cricket", num: 12, photo: "images/cricket12.jpg",
    name: ["[Player Name]", "[খেলোয়াড়ের নাম]"],
    role: ["Batsman", "ব্যাটসম্যান"],
    info: ["Add player info", "তথ্য যোগ করুন"] },

  { sport: "cricket", num: 13, photo: "images/cricket13.jpg",
    name: ["[Player Name]", "[খেলোয়াড়ের নাম]"],
    role: ["All-Rounder", "অলরাউন্ডার"],
    info: ["Add player info", "তথ্য যোগ করুন"] },

  { sport: "cricket", num: 14, photo: "images/cricket14.jpg",
    name: ["[Player Name]", "[খেলোয়াড়ের নাম]"],
    role: ["Bowler", "বোলার"],
    info: ["Add player info", "তথ্য যোগ করুন"] },

  { sport: "cricket", num: 15, photo: "images/cricket15.jpg",
    name: ["[Player Name]", "[খেলোয়াড়ের নাম]"],
    role: ["Batsman", "ব্যাটসম্যান"],
    info: ["Add player info", "তথ্য যোগ করুন"] },

  { sport: "cricket", num: 16, photo: "images/cricket16.jpg",
    name: ["[Player Name]", "[খেলোয়াড়ের নাম]"],
    role: ["Bowler", "বোলার"],
    info: ["Add player info", "তথ্য যোগ করুন"] },

  /* ---------- FOOTBALL TEAM ---------- */
  { sport: "football", num: 1, photo: "images/football1.jpg",
    name: ["[Player Name]", "[খেলোয়াড়ের নাম]"],
    role: ["Goalkeeper", "গোলকিপার"],
    info: ["Add player info", "তথ্য যোগ করুন"] },

  { sport: "football", num: 2, photo: "images/football2.jpg",
    name: ["[Player Name]", "[খেলোয়াড়ের নাম]"],
    role: ["Defender", "ডিফেন্ডার"],
    info: ["Add player info", "তথ্য যোগ করুন"] },

  { sport: "football", num: 3, photo: "images/football3.jpg",
    name: ["[Player Name]", "[খেলোয়াড়ের নাম]"],
    role: ["Defender", "ডিফেন্ডার"],
    info: ["Add player info", "তথ্য যোগ করুন"] },

  { sport: "football", num: 4, photo: "images/football4.jpg",
    name: ["[Player Name]", "[খেলোয়াড়ের নাম]"],
    role: ["Defender", "ডিফেন্ডার"],
    info: ["Add player info", "তথ্য যোগ করুন"] },

  { sport: "football", num: 5, photo: "images/football5.jpg",
    name: ["[Player Name]", "[খেলোয়াড়ের নাম]"],
    role: ["Defender", "ডিফেন্ডার"],
    info: ["Add player info", "তথ্য যোগ করুন"] },

  { sport: "football", num: 6, photo: "images/football6.jpg",
    name: ["[Player Name]", "[খেলোয়াড়ের নাম]"],
    role: ["Midfielder - Captain", "মিডফিল্ডার - অধিনায়ক"],
    info: ["Add player info", "তথ্য যোগ করুন"] },

  { sport: "football", num: 7, photo: "images/football7.jpg",
    name: ["[Player Name]", "[খেলোয়াড়ের নাম]"],
    role: ["Midfielder", "মিডফিল্ডার"],
    info: ["Add player info", "তথ্য যোগ করুন"] },

  { sport: "football", num: 8, photo: "images/football8.jpg",
    name: ["[Player Name]", "[খেলোয়াড়ের নাম]"],
    role: ["Midfielder", "মিডফিল্ডার"],
    info: ["Add player info", "তথ্য যোগ করুন"] },

  { sport: "football", num: 9, photo: "images/football9.jpg",
    name: ["[Player Name]", "[খেলোয়াড়ের নাম]"],
    role: ["Striker", "স্ট্রাইকার"],
    info: ["Add player info", "তথ্য যোগ করুন"] },

  { sport: "football", num: 10, photo: "images/football10.jpg",
    name: ["[Player Name]", "[খেলোয়াড়ের নাম]"],
    role: ["Striker", "স্ট্রাইকার"],
    info: ["Add player info", "তথ্য যোগ করুন"] },

  { sport: "football", num: 11, photo: "images/football11.jpg",
    name: ["[Player Name]", "[খেলোয়াড়ের নাম]"],
    role: ["Winger", "উইঙ্গার"],
    info: ["Add player info", "তথ্য যোগ করুন"] },

  { sport: "football", num: 12, photo: "images/football12.jpg",
    name: ["[Player Name]", "[খেলোয়াড়ের নাম]"],
    role: ["Goalkeeper", "গোলকিপার"],
    info: ["Add player info", "তথ্য যোগ করুন"] },

  { sport: "football", num: 13, photo: "images/football13.jpg",
    name: ["[Player Name]", "[খেলোয়াড়ের নাম]"],
    role: ["Defender", "ডিফেন্ডার"],
    info: ["Add player info", "তথ্য যোগ করুন"] },

  { sport: "football", num: 14, photo: "images/football14.jpg",
    name: ["[Player Name]", "[খেলোয়াড়ের নাম]"],
    role: ["Midfielder", "মিডফিল্ডার"],
    info: ["Add player info", "তথ্য যোগ করুন"] },

  { sport: "football", num: 15, photo: "images/football15.jpg",
    name: ["[Player Name]", "[খেলোয়াড়ের নাম]"],
    role: ["Striker", "স্ট্রাইকার"],
    info: ["Add player info", "তথ্য যোগ করুন"] },

  { sport: "football", num: 16, photo: "images/football16.jpg",
    name: ["[Player Name]", "[খেলোয়াড়ের নাম]"],
    role: ["Winger", "উইঙ্গার"],
    info: ["Add player info", "তথ্য যোগ করুন"] }
];

/* ---------- 2. LANGUAGE TEXTS (EDIT HERE) ----------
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
  "squad.cricketTeam": ["Cricket Team", "ক্রিকেট দল"],
  "squad.footballTeam": ["Football Team", "ফুটবল দল"],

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

/* ---------- 3. LANGUAGE SWITCH ---------- */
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

  renderSquad();

  try { localStorage.setItem(LANG_KEY, lang); } catch(e) {}
}

/* ---------- 4. FALLBACK IMAGES (EDIT HERE) ----------
   If a photo file is missing, a coloured placeholder appears. */
function svgPlaceholder(title, from, to){
  const svg =
    '<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800">' +
      '<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">' +
        '<stop offset="0" stop-color="' + from + '"/><stop offset="1" stop-color="' + to + '"/>' +
      '</linearGradient></defs>' +
      '<rect width="1200" height="800" fill="url(#g)"/>' +
      '<circle cx="600" cy="330" r="95" fill="rgba(255,255,255,0.18)"/>' +
      '<text x="600" y="580" font-family="Poppins,Arial,sans-serif" font-size="58" font-weight="700" ' +
        'text-anchor="middle" fill="#ffffff">' + title + '</text>' +
    '</svg>';
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}

const fallbacks = {
  logo:    function(){ return svgPlaceholder("NNS", "#0e9f6e", "#0b7d56"); },
  ground:  function(){ return svgPlaceholder("Our Home Ground", "#0e9f6e", "#0b7d56"); },
  team:    function(){ return svgPlaceholder("Our Team", "#2aa9e0", "#0e9f6e"); },
  player:  function(){ return svgPlaceholder("Player Photo", "#ffc233", "#ff7a1a"); },
  gallery: function(){ return svgPlaceholder("Club Photo", "#ff7a1a", "#ffc233"); }
};

function attachFallbacks(){
  document.querySelectorAll("img[data-fallback]").forEach(function(img){
    if (img.dataset.fallbackDone) return;
    img.dataset.fallbackDone = "1";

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

/* ---------- 5. PLAYER CARDS ---------- */
function renderSquad(){
  const boxes = {
    cricket:  document.getElementById("cricketSquad"),
    football: document.getElementById("footballSquad")
  };
  if (!boxes.cricket && !boxes.football) return;

  Object.keys(boxes).forEach(function(key){
    if (boxes[key]) boxes[key].innerHTML = "";
  });

  const langIndex = currentLang === "bn" ? 1 : 0;

  players.forEach(function(p){
    const box = boxes[p.sport];
    if (!box) return;

    const card = document.createElement("article");
    card.className = "player-card";

    const avatar = document.createElement("div");
    avatar.className = "avatar";
    const img = document.createElement("img");
    img.src = p.photo;
    img.alt = p.name[langIndex];
    img.setAttribute("data-fallback", "player");
    avatar.appendChild(img);

    const jersey = document.createElement("p");
    jersey.className = "jersey";
    jersey.textContent = "#" + p.num;

    const name = document.createElement("h3");
    name.textContent = p.name[langIndex];

    const role = document.createElement("p");
    role.className = "role";
    role.textContent = p.role[langIndex];

    const info = document.createElement("p");
    info.className = "role-sub";
    info.textContent = p.info[langIndex];

    card.appendChild(avatar);
    card.appendChild(jersey);
    card.appendChild(name);
    card.appendChild(role);
    card.appendChild(info);
    box.appendChild(card);
  });

  attachFallbacks();
}

/* ---------- 6. MOBILE NAV ---------- */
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

/* ---------- 7. SCHEDULE FILTER ---------- */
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

/* ---------- 8. JOIN FORM ---------- */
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
  });
}

/* ---------- 9. START ---------- */
document.addEventListener("DOMContentLoaded", function(){
  let saved = "en";
  try { saved = localStorage.getItem(LANG_KEY) || "en"; } catch(e) {}

  applyLanguage(saved);

  const toggle = document.getElementById("langToggle");
  if (toggle) toggle.addEventListener("click", function(){
    applyLanguage(currentLang === "en" ? "bn" : "en");
  });

  initNav();
  initFilter();
  initForm();
});
