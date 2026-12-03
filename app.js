const $ = (s) => document.querySelector(s),
  dialog = $("dialog");
const paths = {
  Today: "M3 10l9-8 9 8v11h-6v-7H9v7H3Z",
  Practice: "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",
  Progress: "M5 20v-7m7 7V4m7 16V9",
  Coach: "M8 7a4 4 0 1 0 8 0a4 4 0 1 0-8 0 M4 21a8 7 0 0 1 16 0",
  Speaking:
    "M9 5a3 3 0 0 1 6 0v6a3 3 0 0 1-6 0zM5 10v1a7 7 0 0 0 14 0v-1M12 18v4m-3 0h6",
  Writing: "M4 16L17 3q1-1 2 0l2 2q1 1 0 2L8 20l-5 1zM15 5l4 4m-6 12h8",
  Reading: "M12 6Q8 3 2 4v15q6-1 10 2 4-3 10-2V4q-6-1-10 2v15",
  Vocabulary: "M7 3h14v16H7zM3 7v15h14M10 15l4-8 4 8m-6-3h4",
  arrow: "M4 12h16m-7-7 7 7-7 7",
  next: "M9 5l7 7-7 7",
  install: "M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5",
  fire: "M12 2c1 6-7 8-7 13a7 7 0 0 0 14 0q0-4-3-7 0 3-2 4Q16 6 12 2Z",
  close: "M6 6l12 12M18 6L6 18",
  sound: "M3 10v4m5-8v12m5-16v20m5-16v12m4-8v4",
};
const icon = (n) =>
  `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[n]}"/></svg>`;
const skills = ["Speaking", "Writing", "Reading", "Vocabulary"],
  pages = ["Today", "Practice", "Progress", "Coach"];
let data = { log: [], draft: "" },
  persistent = true;
try {
  Object.assign(data, JSON.parse(localStorage.getItem("njk-v1")));
} catch {
  persistent = false;
}
function save() {
  try {
    localStorage.setItem("njk-v1", JSON.stringify(data));
  } catch {
    persistent = false;
  }
}
function day() {
  let d = new Date();
  return Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000;
}
const practiced = (d) => data.log.some((x) => x.day === d);
function streak() {
  let d = day() - (practiced(day()) ? 0 : 1),
    n = 0;
  while (practiced(d - n)) n++;
  return n;
}
const cards = `<div class="grid">${skills.map((s, i) => `<button class="tile" onclick="lesson(${i})"><div class="row"><span class="badge" style="--bg:${["#f5e3e5", "#e0eae2", "#e2e8f4", "#f6eace"][i]};--fg:${["#85223b", "#306651", "#365987", "#87541d"][i]}">${icon(s)}</span>${icon("next")}</div><h3>${s}</h3><small>${["7 cue cards", "Opinion paragraph", "Short passage", "6 phrase cards"][i]}</small></button>`).join("")}</div>`;
const portrait =
  '<div class="avatar" role="img" aria-label="Nima Jahanpour"></div>';
let renderedDay;
function render() {
  renderedDay = day();
  const page =
    pages.find((s) => "#" + s.toLowerCase() === location.hash) || "Today";
  $("nav").innerHTML = pages
    .map(
      (s) =>
        `<a href="#${s.toLowerCase()}" ${s === page ? 'aria-current="page"' : ""}>${icon(s)}${s}</a>`,
    )
    .join("");
  const done = data.log.some((x) => x.day === day() && x.topic === day() % 7);
  const views = {
    Today: `<div class="row"><div><div class="kicker">${new Date().toLocaleDateString("en-US", { weekday: "long", month: "short", day: "numeric" })}</div><h1>Daily practice</h1></div><a class="pill" href="#progress">${icon("fire")}${streak()}<b>day streak</b></a></div>
 <section class="hero"><img src="mic.svg" alt=""><div class="kicker">${icon("sound")} ${done ? "Completed today" : "Daily challenge"} · Speaking</div><h2>Tell a <em>great story.</em></h2><p>One IELTS cue card. Two minutes to speak.</p><button class="primary" onclick="lesson(0)">${done ? "Practice again" : "Start challenge"} ${icon("arrow")}</button></section>
 <a class="coach" href="#coach">${portrait}<div><div class="kicker">Your coach</div><strong>Nima Jahanpour</strong><span class="sub">IDP Certified IELTS Instructor</span></div><span class="end"><span class="desktop">Meet Nima</span>${icon("next")}</span></a>
 <h2 class="section">Practice by skill</h2>${cards}`,
    Practice: `<h1>Practice library</h1><p>Choose an exercise. Each one includes a Persian guide.</p>${cards}<h2 class="section">Speaking topics</h2>${topics.map(([s], i) => `<button class="option" onclick="speak(${i})">${s} ${data.log.some((x) => x.topic === i) ? "✓" : icon("next")}</button>`).join("")}`,
    Progress: `<div class="narrow"><h1>Your progress</h1><p>${data.log.length} completed sessions · ${streak()} day streak</p><div class="box"><h3>Last seven days</h3><p></p><div class="row week">${Array.from(
      { length: 7 },
      (_, i) => {
        let d = day() - 6 + i;
        return `<div class="day"><small>${new Date(d * 86400000).toLocaleDateString("en", { weekday: "short", timeZone: "UTC" })}</small><div class="dot ${practiced(d) ? "done" : ""}">${practiced(d) ? "✓" : "·"}</div></div>`;
      },
    ).join(
      "",
    )}</div></div><h2>Sessions by skill</h2>${skills.map((s, i) => `<button class="option" onclick="lesson(${i})">${icon(s)} ${s}<span class="end">${data.log.filter((x) => x.skill === i).length} ${icon("next")}</span></button>`).join("")}<p class="sub">${persistent ? "Saved in this browser only." : "Storage unavailable. Progress lasts until you reload."}</p></div>`,
    Coach: `<div class="profile narrow"><div class="box">${portrait}<div class="kicker">English & IELTS coach</div><h1>Nima Jahanpour</h1><p>IDP Certified IELTS Instructor<br>Simultaneous interpreter · IELTS Academic 8.5</p><small>Credentials from Nima’s @njk.media profile.</small></div><h2>Connect with Nima</h2><p>Ask about coaching on Instagram or explore Power Talks on Telegram.</p><div class="actions"><a class="primary" href="https://www.instagram.com/njk.media/" target="_blank" rel="noopener">Instagram ↗</a><a class="secondary" href="https://t.me/Power_Talks" target="_blank" rel="noopener">Telegram ↗</a></div><p class="sub">Sample lessons by Alpha Agency. Independent of IDP and IELTS.</p></div>`,
  };
  $("main").innerHTML = views[page];
}
let clean = () => {};
function reset() {
  clean();
  clean = () => {};
}
function show(label, body) {
  reset();
  $("#sheet").innerHTML =
    `<div class="row"><div class="kicker">${label}</div><button class="close" aria-label="Close" onclick="dialog.close()">${icon("close")}</button></div>${body}`;
  dialog.setAttribute("aria-label", label);
  dialog.showModal();
  dialog.scrollTop = 0;
}
dialog.onclose = () => {
  if (!dialog.open) reset();
};
const fa = (t) =>
  `<details dir="rtl" lang="fa"><summary>راهنمای فارسی</summary>${t}</details>`;
function finish(skill, topic = null, result = "") {
  data.log.push({ day: day(), skill, topic });
  save();
  render();
  show(
    skills[skill],
    `<h2>Session complete</h2><p>${result} ${persistent ? "Added to your progress." : "Storage unavailable. This session will disappear on reload."}</p><button class="primary" onclick="dialog.close();location.hash='progress'">View progress ${icon("arrow")}</button>`,
  );
}
function lesson(i) {
  [() => speak(day() % 7), write, read, words][i]();
}
const topics = [
  [
    "A journey you remember",
    "Where did you go? Who went with you? What made the journey memorable?",
    "سفری به‌یادماندنی",
  ],
  [
    "A time you helped someone",
    "Who needed help? What did you do? How did they react?",
    "وقتی به کسی کمک کردی",
  ],
  [
    "A skill you learned",
    "Why did you start? What was difficult? When did you notice an improvement?",
    "مهارتی که یاد گرفتی",
  ],
  [
    "A surprising conversation",
    "Who did you meet? What did they say? How did it change your thinking?",
    "گفت‌وگویی غیرمنتظره",
  ],
  [
    "A change of plans",
    "What was the plan? Why did it change? What happened instead?",
    "زمانی که برنامه‌ات عوض شد",
  ],
  [
    "A celebration you enjoyed",
    "What was the occasion? Who was there? Which moment stands out?",
    "جشنی که از آن لذت بردی",
  ],
  [
    "A difficult decision",
    "What were your options? How did you choose? What happened next?",
    "تصمیمی دشوار",
  ],
];
function speak(i) {
  const [title, prompt, hint] = topics[i];
  const cue = `<h2>${title}</h2><p>${prompt}</p>`;
  show(
    "Speaking · Part 2 practice",
    cue +
      fa(
        hint +
          " را توصیف کن. یک دقیقه برای فکر کردن وقت بگذار، بعد تا دو دقیقه انگلیسی صحبت کن. ضبط صدا اختیاری است.",
      ) +
      `<p>Take a minute to plan. Pick one detail your listener could picture.</p><div class="big">2:00</div><small>Recording stays here and disappears when you leave this exercise.</small><div class="actions"><button class="primary" id="rec">${icon("Speaking")} Record</button><button class="secondary" id="timer">Timer only</button></div><p role="status" id="msg"></p>`,
  );
  const rec = $("#rec"),
    timer = $("#timer");
  let active = true,
    stream,
    r,
    interval,
    url,
    chunks = [];
  const release = () => stream?.getTracks().forEach((t) => t.stop());
  clean = () => {
    active = false;
    clearInterval(interval);
    if (r?.state === "recording") r.stop();
    release();
    if (url) URL.revokeObjectURL(url);
  };
  function review() {
    if (!active || !dialog.open) return;
    clearInterval(interval);
    release();
    if (chunks.length)
      url = URL.createObjectURL(new Blob(chunks, { type: chunks[0].type }));
    $("#msg").innerHTML =
      `${url ? '<audio controls src="' + url + '"></audio>' : r ? "No audio captured." : ""}<p>Did you cover all three questions? Where could you add a more specific detail?</p><small>Finishing or retrying clears the recording.</small>`;
    timer.textContent = "Try again";
    timer.onclick = () => speak(i);
    timer.disabled = false;
    rec.hidden = false;
    rec.disabled = false;
    rec.textContent = "Finish session";
    rec.onclick = () => finish(0, i);
  }
  function start(recording) {
    rec.hidden = true;
    timer.textContent = "Stop & review";
    $("#msg").textContent = recording
      ? "Recording…"
      : "Timer running. Microphone off.";
    timer.onclick = () => {
      clearInterval(interval);
      timer.disabled = true;
      if (recording && r.state === "recording") r.stop();
      else review();
    };
    const end = Date.now() + 120000;
    interval = setInterval(() => {
      let s = Math.max(0, Math.ceil((end - Date.now()) / 1000));
      $("#sheet .big").textContent =
        Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
      if (!s) timer.click();
    }, 200);
  }
  timer.onclick = () => {
    start(false);
  };
  rec.onclick = async () => {
    rec.disabled = true;
    $("#msg").textContent = "Waiting for microphone permission…";
    try {
      const input = await navigator.mediaDevices.getUserMedia({ audio: true });
      if (
        !active ||
        !dialog.open ||
        rec.hidden ||
        timer.textContent !== "Timer only"
      ) {
        input.getTracks().forEach((t) => t.stop());
        return;
      }
      stream = input;
      r = new MediaRecorder(stream);
      r.ondataavailable = (e) => {
        if (e.data.size) chunks.push(e.data);
      };
      r.onstop = review;
      r.start();
      start(true);
    } catch {
      release();
      if (active && timer.textContent === "Timer only") {
        rec.disabled = false;
        $("#msg").textContent =
          "Microphone unavailable. Check permission or use Timer only.";
      }
    }
  };
}

function write() {
  show(
    "Writing · Build an argument",
    `<h2>Should cities make buses free?</h2><p>Write at least 40 words. State your view, give a reason and add a concrete example.</p>${fa("در حداقل ۴۰ کلمه نظرت را درباره رایگان شدن اتوبوس‌های شهری بنویس. یک دلیل و یک مثال مشخص بیاور.")}<textarea aria-label="Your paragraph" rows="6" placeholder="I think cities should…"></textarea><small id="count"></small><details><summary>Compare with a sample</summary>I would make buses free for students first. Even a modest fare can be a barrier when you pay it twice a day. For example, a student living outside the city centre could attend evening classes without worrying about the cost of an extra trip.</details><button id="submit" class="primary" onclick="finish(1)">Finish session</button>`,
  );
  let box = $("textarea");
  box.value = data.draft;
  box.oninput = () => {
    data.draft = box.value;
    save();
    let n = (box.value.match(/[a-z]+(?:['’-][a-z]+)*/gi) || []).length;
    $("#count").textContent =
      n +
      " / 40 words · " +
      (persistent ? "Draft saved on this browser" : "Storage unavailable");
    $("#submit").disabled = n < 40;
    $("#submit").style.opacity = n < 40 ? 0.5 : 1;
  };
  box.oninput();
}
function read(i = 0, score = 0) {
  const [q, a, why] = [
    [
      "The library opened earlier every day.",
      1,
      "Only weekday opening times changed.",
    ],
    [
      "More people visited before work during the trial.",
      0,
      "The survey found a rise in visits before work.",
    ],
    [
      "The library hired two new staff members.",
      2,
      "The passage gives no information about hiring.",
    ],
  ][i];
  show(
    "Reading · " + (i + 1) + " / 3",
    `<h2>Early opening</h2><p>During a six-week trial, a city library opened an hour earlier on weekdays. Weekend hours stayed the same. A survey found that more people came in before work, although total weekly visits barely changed. The library will review costs before making the change permanent.</p>${fa("فقط بر اساس متن جواب بده. اگر متن ادعا را نه تأیید می‌کند نه رد، گزینهٔ Not given را انتخاب کن.")}<b>${q}</b>${["True", "False", "Not given"].map((t) => '<button class="option">' + t + "</button>").join("")}<p id="why" role="status"></p><button hidden class="primary" id="next">${i === 2 ? "See result" : "Next question"}</button>`,
  );
  const opts = dialog.querySelectorAll(".option");
  opts.forEach(
    (b, j) =>
      (b.onclick = () => {
        opts.forEach((o) => (o.disabled = true));
        opts[a].classList.add("good");
        if (j === a) score++;
        else b.classList.add("bad");
        $("#why").textContent =
          (j === a ? "Correct. " : "Answer — " + opts[a].textContent + ". ") +
          why;
        $("#next").hidden = false;
        $("#next").onclick = () =>
          i === 2
            ? finish(2, null, score + " of 3 correct.")
            : read(i + 1, score);
        $("#next").scrollIntoView({ block: "nearest" });
      }),
  );
}
const deck = [
  [
    "Out of the blue",
    "ناگهان، بی‌مقدمه",
    "An old friend called me out of the blue.",
  ],
  ["At first glance", "در نگاه اول", "At first glance, the map looked simple."],
  [
    "Lose track of time",
    "متوجه گذر زمان نشدن",
    "I lose track of time when I paint.",
  ],
  ["Take a chance", "ریسک کردن", "I decided to take a chance and apply."],
  [
    "A turning point",
    "نقطهٔ عطف",
    "Moving abroad was a turning point in my career.",
  ],
  [
    "In hindsight",
    "حالا که به گذشته نگاه می‌کنم",
    "In hindsight, I should have asked for help.",
  ],
];
function words(queue = deck.slice()) {
  const [phrase, meaning, example] = queue[0];
  show(
    "Vocabulary · " + queue.length + " left",
    `<progress max="6" value="${6 - queue.length}"></progress><h2>${phrase}</h2><p>Say a sentence using this phrase.</p>${fa("با این عبارت جمله بساز. اگر نیاز به مرور داری، Review again را بزن تا کارت به انتهای دسته برگردد.")}<button class="primary" onclick="this.hidden=true;this.nextElementSibling.hidden=false">Reveal meaning</button><div hidden><p lang="fa" dir="rtl">${meaning}</p><p>${example}</p><div class="actions"><button class="primary" id="know">Got it</button><button class="secondary" id="again">Review again</button></div></div>`,
  );
  $("#know").onclick = () =>
    queue.length === 1 ? finish(3) : words(queue.slice(1));
  $("#again").onclick = () => {
    queue.push(queue.shift());
    words(queue);
  };
}
let promptInstall;
const install = $("#install");
install.innerHTML = icon("install") + "Install app";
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
    "Install NJK",
    "<h2>Add NJK to your home screen</h2><p><b>iPhone or iPad</b><br>Open this page in Safari, tap Share, then Add to Home Screen.</p><p><b>Android or desktop</b><br>Open your browser menu in Chrome or Edge and choose Install app or Add to Home Screen, if available.</p>" +
      fa(
        "در آیفون، در سافاری روی اشتراک‌گذاری بزن و Add to Home Screen را انتخاب کن. در اندروید از منوی کروم گزینهٔ نصب برنامه را بزن.",
      ) +
      '<small id="cacheStatus">Offline lessons require a complete first load.</small>',
  );
  navigator.serviceWorker?.ready.then(() => {
    if ($("#cacheStatus"))
      $("#cacheStatus").textContent =
        "Lessons are ready offline. Social links require internet.";
  });
};
window.onhashchange = () => {
  dialog.close();
  render();
  window.scrollTo(0, 0);
};
window.onpagehide = () => {
  dialog.close();
  reset();
};
document.addEventListener("visibilitychange", () => {
  if (!document.hidden && day() !== renderedDay) render();
  if (document.hidden && $("#timer")?.textContent === "Stop & review")
    $("#timer").click();
});
render();
if ("serviceWorker" in navigator)
  navigator.serviceWorker.register("./sw.js").catch(console.warn);
