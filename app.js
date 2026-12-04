const $ = (s) => document.querySelector(s),
  modal = $("dialog");
let state = { fa: navigator.language.startsWith("fa"), saved: [] },
  stored = true;
try {
  Object.assign(state, JSON.parse(localStorage.getItem("njk2")));
} catch {
  stored = false;
}
function save() {
  try {
    localStorage.setItem("njk2", JSON.stringify(state));
  } catch {
    stored = false;
  }
}
const t = (a, b) => (state.fa ? b : a);
const paths = {
  home: "M3 10l9-7 9 7v10H15v-7H9v7H3Z",
  courses: "M12 6Q8 3 2 4v15q6-1 10 2 4-3 10-2V4q-6-1-10 2v15",
  consultation: "M4 5h16v16H4zM4 10h16M8 3v4m8-4v4m-8 8 2 2 5-5",
  profile: "M8 7a4 4 0 1 0 8 0a4 4 0 1 0-8 0 M4 21a8 7 0 0 1 16 0",
  arrow: "M4 12h16m-7-7 7 7-7 7",
  globe: "M3 12a9 9 0 1 0 18 0a9 9 0 1 0-18 0h18M12 3Q4 12 12 21Q20 12 12 3",
  install: "M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5",
  close: "M6 6l12 12M18 6L6 18",
};
const icon = (n) =>
  `<svg class="${n === "arrow" ? n : ""}" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[n]}"/></svg>`;
const ids = ["home", "courses", "consultation", "profile"];
const coach = () => t("Nima Jahanpour", "نیما جهانپور"),
  role = () => t("English & IELTS coach", "مدرس زبان انگلیسی و آیلتس"),
  book = () => t("Book a consultation", "رزرو مشاوره");
const portrait = '<div class="photo"></div>';
const cta = () =>
  `<a class="primary" href="#consultation">${book()} ${icon("arrow")}</a>`;
const catalog = () =>
  t(
    [
      [
        "Everyday English",
        "Beginner · 8 sessions",
        "Build confidence in everyday conversations.",
        "Introducing yourself",
        "Making plans and requests",
        "Telling a short story",
      ],
      [
        "IELTS Speaking",
        "Intermediate · 6 sessions",
        "Practice all three parts of the speaking test.",
        "Giving natural short answers",
        "Organising a two-minute talk",
        "Defending an opinion",
      ],
      [
        "IELTS Academic Writing",
        "Upper intermediate · 8 sessions",
        "Learn to describe data and develop an argument.",
        "Selecting key trends",
        "Building an essay outline",
        "Revising for clarity",
      ],
      [
        "English for work",
        "Intermediate · 6 sessions",
        "Use English in meetings and professional correspondence.",
        "Writing a concise email",
        "Leading a meeting",
        "Presenting a proposal",
      ],
    ],
    [
      [
        "مکالمه روزمره",
        "مقدماتی · ۸ جلسه",
        "در گفت‌وگوهای روزمره با اعتمادبه‌نفس بیشتری صحبت کنید.",
        "معرفی خود",
        "قرار گذاشتن و درخواست کردن",
        "تعریف یک داستان کوتاه",
      ],
      [
        "اسپیکینگ آیلتس",
        "متوسط · ۶ جلسه",
        "هر سه بخش آزمون گفتاری آیلتس را تمرین کنید.",
        "پاسخ‌های کوتاه و طبیعی",
        "تنظیم یک صحبت دو دقیقه‌ای",
        "دفاع از دیدگاه خود",
      ],
      [
        "رایتینگ آیلتس آکادمیک",
        "بالاتر از متوسط · ۸ جلسه",
        "توصیف داده‌ها و استدلال در نوشتار را یاد بگیرید.",
        "انتخاب روندهای اصلی",
        "طراحی ساختار مقاله",
        "ویرایش برای شفافیت بیشتر",
      ],
      [
        "انگلیسی محیط کار",
        "متوسط · ۶ جلسه",
        "در جلسات و مکاتبات کاری از زبان انگلیسی استفاده کنید.",
        "نوشتن ایمیل کوتاه و روشن",
        "اداره جلسه",
        "ارائه پیشنهاد کاری",
      ],
    ],
  );
function show(title, body) {
  modal.innerHTML = `<div class="row"><h2 id="heading">${title}</h2><button class="close" aria-label="${t("Close", "بستن")}" onclick="modal.close()">${icon("close")}</button></div>${body}`;
  modal.setAttribute("aria-labelledby", "heading");
  modal.showModal();
}
function courseRow(i) {
  const [title, meta] = catalog()[i];
  return `<button class="row item" onclick="detail(${i})">${artwork(i)}<span><span class="title">${title}</span><small>${meta}</small></span>${icon("arrow")}</button>`;
}
function detail(i) {
  const [title, meta, intro, ...topics] = catalog()[i],
    saved = state.saved.includes(i);
  show(
    title,
    `${artwork(i)}<small>${t("Sample course", "دوره نمونه")} · ${meta}</small><p>${intro}</p><ul>${topics.map((x) => "<li>" + x + "</li>").join("")}</ul><div class="actions">${cta()}<button class="secondary" id="keep">${saved ? t("Unsave", "حذف از ذخیره‌ها") : t("Save course", "ذخیره دوره")}</button></div>`,
  );
  $("#keep").onclick = () => {
    state.saved = saved
      ? state.saved.filter((x) => x !== i)
      : [...state.saved, i];
    save();
    render();
    detail(i);
  };
}
const artwork = (i) => `<span aria-hidden="true" class="art art${i}"></span>`;
function covers() {
  return `<div class="covers">${catalog()
    .map(
      ([name, meta], i) =>
        `<button class="cover" onclick="detail(${i})">${artwork(i)}<strong>${name}</strong><small>${meta}</small></button>`,
    )
    .join("")}</div>`;
}
const bookingAction = () =>
  state.booking ? t("View reservation", "مشاهده رزرو") : book();
function home() {
  return `<div class="landing">
 <div class="banner"><div class="scene"></div>
 <h1>${t("English<br>with Nima.", "انگلیسی<br>با نیما")}</h1>
 <a href="#consultation" class="primary">${bookingAction()} ${icon("arrow")}</a></div>
 <a href="#profile" class="byline row">${portrait}<span><strong>${coach()}</strong><small>${role()}</small></span><span class="more">${t("Meet Nima", "درباره نیما")} ${icon("arrow")}</span></a>
 <div class="row shelf"><h2>${t("Explore courses", "دوره‌های آموزشی")}</h2><a class="more" href="#courses">${t("View all", "همه دوره‌ها")} ${icon("arrow")}</a></div>
 ${covers()}</div>`;
}
function courses() {
  return `<div class="library"><h1>${t("Courses", "دوره‌ها")}</h1><p class="intro">${t("Choose a sample course to see what you’ll learn.", "برای دیدن سرفصل‌ها یکی از دوره‌های نمونه را انتخاب کنید.")}</p>${covers()}</div>`;
}
function profile() {
  return `<div class="profile">
 <div class="backdrop"></div>
 <div class="identity">${portrait}
 <div class="social">
 <a aria-label="${t("Instagram", "اینستاگرام")}" href="https://www.instagram.com/njk.media/" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".5"/></svg></a>
 <a aria-label="${t("Telegram", "تلگرام")}" href="https://t.me/Power_Talks" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="M2 11L22 3l-4 18-8-6 7-7-10 6Z"/></svg></a>
 </div></div>
 <h1>${coach()}</h1><p>${t("English coach & simultaneous interpreter", "مدرس زبان انگلیسی و مترجم هم‌زمان")}</p>
 <div class="credentials"><div><b>${t("8.5", "۸٫۵")}</b><small>${t("Academic IELTS score", "نمره آیلتس آکادمیک")}</small></div><div><b>IDP</b><small>${t("Certified IELTS instructor", "گواهی تدریس آیلتس")}</small></div></div>
 <small>${t("Source ·", "منبع ·")} <bdi>@njk.media</bdi></small>
 <section><h2>${t("My consultation", "مشاوره من")}</h2>${state.booking ? summary() : `<p>${session()}</p>${cta()}`}</section>
 <section><h2>${t("Saved courses", "دوره‌های ذخیره‌شده")}</h2>${state.saved.map(courseRow).join("") || `<a class="more" href="#courses">${t("Explore courses", "مشاهده دوره‌ها")} ${icon("arrow")}</a>`}</section></div>`;
}
const zone = "Asia/Tehran";
const date = (ms, opts) =>
  new Intl.DateTimeFormat(t("en-GB", "fa-IR"), {
    timeZone: zone,
    ...opts,
  }).format(ms);
const time = (ms) =>
  date(ms, { hour: "2-digit", minute: "2-digit", hourCycle: "h23" });
const when = (ms) => date(ms, { dateStyle: "full" }) + " · " + time(ms);
const notice = () =>
  t(
    "Demo only. Times are examples. Nothing is sent to Nima.",
    "این نسخه نمایشی است. زمان‌ها نمونه‌اند و درخواستی برای نیما ارسال نمی‌شود.",
  );
const session = () =>
  t("30 minutes · Online · Tehran time", "۳۰ دقیقه · آنلاین · به وقت تهران");
let draft = null;
function summary() {
  return `<p><bdi id="person"></bdi><br>${when(state.booking.ms)}<br>${session()}</p><p>${notice()}</p><div class="actions"><button class="secondary" onclick="edit()">${t("Reschedule", "تغییر زمان")}</button><button class="link" onclick="cancelBooking()">${t("Cancel reservation", "لغو رزرو")}</button></div>`;
}
function edit() {
  draft = { ...state.booking };
  if (location.hash === "#consultation") render();
  else location.hash = "consultation";
}
function cancelBooking() {
  show(
    t("Cancel this reservation?", "این رزرو لغو شود؟"),
    `<p>${when(state.booking.ms)}</p><button class="primary wide" id="remove">${t("Yes, cancel", "بله، لغو شود")}</button>`,
  );
  $("#remove").onclick = () => {
    state.booking = null;
    draft = null;
    save();
    modal.close();
    render();
  };
}
function consultation() {
  if (state.booking && !draft)
    return `<h1>${t("Demo reservation", "رزرو نمایشی")}</h1>${summary()}`;
  draft ??= { name: "" };
  const today = new Intl.DateTimeFormat("sv-SE", { timeZone: zone }).format(
    Date.now(),
  );
  const base = Date.parse(today + "T10:00:00+03:30");
  const days = Array.from({ length: 5 }, (_, i) => base + (i + 1) * 86400000);
  if (!days.includes(draft.day)) {
    draft.day = days[0];
    draft.ms = null;
  }
  const slots = [0, 4, 8].map((h) => draft.day + h * 3600000);
  const btn = (key, x, label) =>
    `<button type="button" class="slot" aria-pressed="${draft[key] === x}" onclick="choose('${key}',${x})">${label}</button>`;
  return `<h1>${book()}</h1><p class="intro">${session()}</p>
 <form novalidate><fieldset><legend>${t("Date", "تاریخ")}</legend><div class="slots">${days.map((d) => btn("day", d, `<span>${date(d, { weekday: "short" })}</span>${date(d, { day: "numeric" })}<span>${date(d, { month: "short" })}</span>`)).join("")}</div></fieldset>
 <fieldset><legend>${t("Time", "ساعت")}</legend><div class="slots times">${slots.map((s) => btn("ms", s, time(s))).join("")}</div></fieldset>
 <label for="personName">${t("Your name", "نام شما")}</label><input dir="auto" id="personName" maxlength="60" required oninput="draft.name=this.value">
 <p role="alert" id="error"></p><p style="margin-top:15px"><small>${notice()}</small></p><button class="primary wide">${t("Review reservation", "بررسی رزرو")}</button>
 ${state.booking ? `<button type="button" class="link" onclick="draft=null;render()">${t("Keep current time", "حفظ زمان قبلی")}</button>` : ""}</form>`;
}
function choose(key, x) {
  if (key === "day" && draft.day !== x) draft.ms = null;
  draft[key] = x;
  render();
  $(
    key === "ms" ? ".times [aria-pressed=true]" : ".slots [aria-pressed=true]",
  ).focus({ preventScroll: true });
}
function review(e) {
  e.preventDefault();
  if (!draft.ms || !draft.name.trim()) {
    $("#error").textContent = t(
      "Choose a time and enter your name.",
      "ساعت را انتخاب کنید و نامتان را بنویسید.",
    );
    return;
  }
  show(
    t("Review reservation", "بررسی رزرو"),
    `<p><bdi id="reviewName"></bdi><br>${when(draft.ms)}<br>${session()}</p><p>${t("Saved in this browser only.", "فقط در همین مرورگر ذخیره می‌شود.")} ${notice()}</p><button id="confirm" class="primary wide">${t("Save demo reservation", "ثبت رزرو نمایشی")}</button>`,
  );
  $("#reviewName").textContent = draft.name;
  $("#confirm").onclick = () => {
    modal.close();
    if (draft.ms <= Date.now()) {
      render();
      $("#error").textContent = t(
        "Choose a future time.",
        "زمان جدیدی انتخاب کنید.",
      );
      return;
    }
    state.booking = draft;
    draft = null;
    save();
    render();
    scrollTo(0, 0);
  };
}
const lang = $("#lang"),
  install = $("#install");
function render() {
  const page = Math.max(0, ids.indexOf(location.hash.slice(1)));
  const labels = t(
    ["Home", "Courses", "Consultation", "Profile"],
    ["خانه", "دوره‌ها", "مشاوره", "پروفایل"],
  );
  document.documentElement.lang = t("en", "fa");
  document.documentElement.dir = t("ltr", "rtl");
  document.title = "NJK · " + labels[page];
  lang.innerHTML = icon("globe") + t("فارسی", "English");
  install.title = t("Install NJK", "نصب NJK");
  install.setAttribute("aria-label", install.title);
  $("nav").style.setProperty("--tab", state.fa ? 3 - page : page);
  $("nav").innerHTML = ids
    .map(
      (id, i) =>
        `<a href="#${id}" ${page === i ? 'aria-current="page"' : ""}>${icon(id)}${labels[i]}</a>`,
    )
    .join("");
  $("main").innerHTML = [home, courses, consultation, profile][page]();
  if ($("#person")) $("#person").textContent = state.booking.name;
  if ($("form")) {
    $("#personName").value = draft.name;
    $("form").onsubmit = review;
  }
  if (!stored)
    $("main").prepend(
      t(
        "Storage unavailable. Changes last until reload.",
        "ذخیره‌سازی ممکن نیست. تغییرات تا بارگذاری مجدد باقی می‌مانند.",
      ),
    );
}
lang.onclick = () => {
  state.fa = !state.fa;
  save();
  render();
};
window.onhashchange = () => {
  modal.close();
  if (state.booking && location.hash !== "#consultation") draft = null;
  render();
  scrollTo(0, 0);
};
let promptInstall;
install.innerHTML = icon("install");
install.hidden =
  matchMedia("(display-mode: standalone)").matches || !!navigator.standalone;
window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  promptInstall = e;
});
window.addEventListener("appinstalled", () => (install.hidden = true));
install.onclick = async () => {
  if (promptInstall) {
    const p = promptInstall;
    promptInstall = null;
    try {
      await p.prompt();
      return;
    } catch {}
  }
  show(
    install.title,
    t(
      "<p>On iPhone, open Safari’s Share menu and choose Add to Home Screen.</p><p>On Android or desktop, choose Install app in the browser menu if available.</p>",
      "<p>در آیفون، از منوی اشتراک‌گذاری سافاری گزینهٔ افزودن به صفحه اصلی (Add to Home Screen) را بزنید.</p><p>در اندروید یا رایانه، از منوی مرورگر گزینهٔ نصب برنامه را انتخاب کنید.</p>",
    ),
  );
};
render();
if ("serviceWorker" in navigator)
  navigator.serviceWorker.register("./sw.js").catch(console.warn);
