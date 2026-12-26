/* Best-Office — scripted site assistant. Self-contained: no backend, no third-party calls. */
(function () {
  if (window.__boaAssistant) return;
  window.__boaAssistant = true;

  var WA = "https://wa.me/201275705444?text=" + encodeURIComponent("أهلاً ومرحباً 👋 جاي من موقع Best-Office وعايز أستفسر عن الأسعار والمعاينة");
  var QUOTE = "https://ibest-office.neocities.org/quote";
  var FORM = "https://docs.google.com/forms/d/e/1FAIpQLSc7BQtWK7hRZ-M4S-8PEBepQvkIaaCUlm67sXtBCxvmrp1_5A/viewform";
  var MAP = "https://maps.app.goo.gl/tHXfTCzH5iSEv5C78";

  var HAND = {
    wa: { t: "كلّمنا على واتساب", h: WA, cls: "boa-b-wa" },
    quote: { t: "اطلب عرض سعر", h: QUOTE, cls: "boa-b-q" },
    form: { t: "اطلب صيانة", h: FORM, cls: "boa-b-f" },
    map: { t: "افتح اللوكيشن", h: MAP, cls: "boa-b-f" }
  };

  var T = [
    { id: "services", label: "الخدمات",
      keys: ["خدمات", "بتعملوا", "بتقدموا", "شغل المكتب"],
      text: "بنشتغل في: كاميرات مراقبة (توريد وتركيب وصيانة)، شبكات وواي فاي، إنتركم مرئي IP، أقفال ذكية وأنظمة أمن، أنظمة صوت، دش مركزي، صيانة لابتوب وكمبيوتر، وعقود صيانة شهرية وسنوية.",
      links: [["كل الخدمات", "/services/"]], hand: ["wa", "quote"] },
    { id: "cams", label: "كاميرات المراقبة",
      keys: ["كاميرا", "كاميرات", "مراقبه", "ديفي", "دفايفر", "nvr", "dvr"],
      text: "كاميرات المراقبة: توريد وتركيب للمنازل والمحلات والشركات، مع مشاهدة على الموبايل. ولو عندك نظام شغال ومحتاج صيانة، بنفحصه ونقولك العيب والسعر قبل ما نصلّح.",
      links: [["تركيب كاميرات", "/services/tarkib-kamirat-muraqaba/"], ["صيانة كاميرات", "/services/siyanat-kamirat-muraqaba/"]], hand: ["wa", "quote"] },
    { id: "net", label: "شبكات وواي فاي",
      keys: ["شبكه", "شبكات", "واي فاي", "wifi", "راوتر", "روتر", "انترنت", "كابل"],
      text: "شبكات وإنترنت: تأسيس الشبكة، وضبط الراوتر، وتقوية الواي فاي.",
      links: [["شبكات وإنترنت", "/services/shabakat-w-internet/"]], hand: ["wa", "quote"] },
    { id: "intercom", label: "إنتركم وأقفال",
      keys: ["انتركم", "انتركام", "انترفون", "قفل", "اقفال", "سمارت لوك", "بصمه", "كارت", "باب"],
      text: "الإنتركم المرئي IP: شوف اللي على الباب وكلّمه وافتحله من مكانك. والأقفال الذكية: فتح بالموبايل أو البصمة أو الكارت، وممكن نربطها بالكاميرا.",
      links: [["إنتركم مرئي", "/services/interkom-murai-ip/"], ["أقفال ذكية", "/services/smart-lock-abwab/"], ["أنظمة أمن", "/services/anzimat-amn-w-indhar/"]], hand: ["wa", "quote"] },
    { id: "sound", label: "أنظمة صوت ودش",
      keys: ["صوت", "سماعات", "سماعه", "نداء", "دش", "طبق", "رسيفر", "ستالايت"],
      text: "أنظمة الصوت: سماعات موزعة، وتشغيل من الموبايل، ونداء داخلي. والدش المركزي: طبق واحد للعمارة أو الفيلا، وكل شقة برسيفرها.",
      links: [["أنظمة صوت", "/services/anzimat-sawt/"], ["دش مركزي", "/services/dash-markazi/"]], hand: ["wa", "quote"] },
    { id: "pc", label: "لابتوب وكمبيوتر",
      keys: ["لابتوب", "لاب توب", "كمبيوتر", "ويندوز", "رامات", "ssd", "هارد", "بطيء"],
      text: "صيانة لابتوب وكمبيوتر: فحص الأعطال، ويندوز وبرامج، وترقية رامات وSSD.",
      links: [["صيانة لابتوب وكمبيوتر", "/services/siyanat-laptop-wa-komputer/"]], hand: ["wa", "quote"] },
    { id: "contract", label: "عقود صيانة",
      keys: ["عقد", "عقود", "صيانه دوريه", "اشتراك", "متابعه"],
      text: "عقود الصيانة الشهرية والسنوية: زيارة دورية ومتابعة للنظام قبل ما يعطل.",
      links: [["عقود صيانة", "/services/oqoud-siyana/"]], hand: ["wa", "form"] },
    { id: "areas", label: "مناطق الخدمة",
      keys: ["مناطق", "منطقه", "بتشتغلوا", "تشتغلوا", "بتخدموا", "فين بتشتغلوا", "زايد", "اكتوبر", "جيزه", "جيزة", "حدايق"],
      text: "بنشتغل في: حدائق أكتوبر، الشيخ زايد، 6 أكتوبر، والجيزة. ومن الكمبوندات: نيو جيزة، بالم هيلز، دريم لاند، ماونتن فيو آي سيتي، بادية، أو ويست، هايد بارك، بيفرلي هيلز، أليجريا، ويستاون، زايد ديونز.",
      links: [["حدائق أكتوبر", "/areas/hadayek-october/"], ["الشيخ زايد", "/areas/sheikh-zayed/"], ["6 أكتوبر", "/areas/6-october/"]], hand: ["wa"] },
    { id: "hours", label: "مواعيد العمل",
      keys: ["مواعيد", "ميعاد", "بتفتحوا", "فاتحين", "ساعات", "امتى", "الجمعه", "بالليل"],
      text: "مواعيد العمل: كل يوم من ١١ الصبح لـ١١ بالليل.",
      links: [], hand: ["wa"] },
    { id: "address", label: "العنوان واللوكيشن",
      keys: ["عنوان", "مكانكم", "لوكيشن", "خريطه", "فرع"],
      text: "العنوان: حدائق أكتوبر، شارع المنتزه، مول كمبوند المنتزه، الدور الأول.",
      links: [], hand: ["map", "wa"] },
    { id: "phones", label: "أرقام التليفون",
      keys: ["رقم", "ارقام", "تليفون", "موبايل", "واتس", "واتساب", "اتصل", "كلمكم"],
      text: "الأرقام: 01275705444 و 01123242020 — الاتنين على واتساب.",
      links: [], hand: ["wa"] },
    { id: "price", label: "الأسعار",
      keys: ["سعر", "اسعار", "بكام", "تكلفه", "كام", "فلوس", "ميزانيه", "تمن", "ثمن"],
      text: "السعر بيختلف حسب المكان وعدد الكاميرات أو الأجهزة ونوعها، فمش بنقدر نحدد رقم من غير ما نشوف المكان. بنعمل معاينة مجانية، وبعدها بيوصلك عرض سعر مكتوب.",
      links: [], hand: ["wa", "quote"] },
    { id: "warranty", label: "الضمان",
      keys: ["ضمان", "ضمانه", "بضمان"],
      text: "الضمان بيتحدد حسب الجهاز والتركيب، وبيتكتب في الإيصال.",
      links: [], hand: ["wa"] },
    { id: "duration", label: "مدة التركيب",
      keys: ["مده", "هياخد وقت", "كام يوم", "يخلص", "التنفيذ"],
      text: "مدة التركيب بتختلف حسب عدد الكاميرات ومساحة المكان ونوع التركيب. بعد المعاينة بنقولك المدة المتوقعة.",
      links: [], hand: ["wa"] },
    { id: "repair", label: "طلب صيانة",
      keys: ["صيانه", "عطل", "باظ", "مش شغال", "مشغال", "اصلاح", "تصليح"],
      text: "لو عندك جهاز أو نظام محتاج صيانة، ابعتلنا الطلب من الاستمارة أو كلّمنا واتساب.",
      links: [], hand: ["form", "wa"] },
    { id: "who", label: "مين بترد عليّا",
      keys: ["انت مين", "بوت", "روبوت", "انسان", "موظف"],
      text: "أنا مساعد آلي على موقع Best-Office، بجاوب على الأسئلة الشائعة. مش موظف، ولو محتاج حد من الفريق كلّمنا على واتساب.",
      links: [], hand: ["wa"] },
    { id: "hello", label: "سلام",
      keys: ["سلام عليكم", "ازيك", "اهلا", "هاي", "مرحبا", "صباح", "مساء"],
      text: "أهلاً بيك في Best-Office 👋 اختار سؤال من اللي تحت، أو اكتب سؤالك.",
      links: [], hand: ["wa"] },
    { id: "thanks", label: "شكراً",
      keys: ["شكرا", "متشكر", "تسلم", "تمام", "اوك"],
      text: "العفو. لو محتاج حاجة تانية أنا هنا.",
      links: [], hand: ["wa"] }
  ];

  var CHIPS = ["الخدمات", "الأسعار", "مناطق الخدمة", "مواعيد العمل", "العنوان واللوكيشن", "الضمان", "مدة التركيب", "طلب صيانة"];
  var FALLBACK = "مش فاهم السؤال ده. أقدر أجاوب على: الخدمات، الأسعار، مناطق الخدمة، المواعيد، العنوان، الأرقام، الضمان، ومدة التركيب. ولو سؤالك مختلف، كلّمنا على واتساب.";

  var CSS = ""
    + ".boa-launch{position:fixed;inset-inline-end:16px;bottom:18px;z-index:60;width:58px;height:58px;border:0;border-radius:50%;background:linear-gradient(145deg,#1c5fa8,#0b1220 70%);color:#fff;cursor:pointer;display:grid;place-items:center;box-shadow:0 12px 28px rgba(11,18,32,.35),inset 0 0 0 1px rgba(255,255,255,.14);transition:transform .18s ease}"
    + ".boa-launch:hover{transform:translateY(-2px)}.boa-launch:focus-visible{outline:3px solid #f5a15c;outline-offset:3px}"
    + ".boa-launch svg{width:26px;height:26px;pointer-events:none}"
    + ".boa-dot{position:absolute;top:1px;inset-inline-start:1px;width:13px;height:13px;border-radius:50%;background:#f5a15c;border:2px solid #fff}"
    + ".boa-panel{position:fixed;inset-inline-end:12px;bottom:86px;z-index:61;width:calc(100vw - 24px);max-width:366px;max-height:min(76vh,560px);display:none;flex-direction:column;background:#fff;border:1px solid #e3eaf4;border-radius:18px;overflow:hidden;box-shadow:0 18px 44px rgba(11,18,32,.24);font-family:'Segoe UI',Tahoma,Arial,sans-serif;direction:rtl;text-align:right}"
    + ".boa-panel.boa-open{display:flex}"
    + ".boa-head{display:flex;align-items:center;gap:10px;padding:11px 13px;background:linear-gradient(135deg,#0b1220,#1c5fa8);color:#fff;flex:0 0 auto}"
    + ".boa-head .boa-logo{width:34px;height:34px;border-radius:10px;background:rgba(255,255,255,.12);display:grid;place-items:center;flex:0 0 auto}"
    + ".boa-head .boa-logo svg{width:20px;height:20px}"
    + ".boa-htxt{display:flex;flex-direction:column;line-height:1.35;min-width:0}"
    + ".boa-htxt b{font-size:.95rem;font-weight:700}.boa-htxt span{font-size:.72rem;color:#b9cdea}"
    + ".boa-close{margin-inline-start:auto;background:rgba(255,255,255,.12);border:0;color:#fff;width:30px;height:30px;border-radius:50%;font-size:1.15rem;line-height:1;cursor:pointer;flex:0 0 auto}"
    + ".boa-close:focus-visible{outline:2px solid #f5a15c;outline-offset:2px}"
    + ".boa-log{flex:1 1 auto;overflow-y:auto;padding:12px 12px 6px;background:#f5f8fd;-webkit-overflow-scrolling:touch}"
    + ".boa-msg{margin:0 0 10px;max-width:92%;width:-moz-fit-content;width:fit-content}"
    + ".boa-bot{background:#fff;border:1px solid #e3eaf4;border-radius:14px 14px 4px 14px;padding:10px 12px;box-shadow:0 3px 10px rgba(11,18,32,.05)}"
    + ".boa-me{margin-inline-start:auto;background:#1c5fa8;color:#fff;border-radius:14px 14px 14px 4px;padding:9px 12px;font-size:.92rem}"
    + ".boa-txt{margin:0;font-size:.92rem;line-height:1.65;color:#0b1220}"
    + ".boa-links{display:flex;flex-wrap:wrap;gap:6px;margin-top:9px}"
    + ".boa-links a{font-size:.8rem;color:#1c5fa8;background:#eef5ff;border:1px solid #d6e6fb;border-radius:999px;padding:4px 10px;text-decoration:none;font-weight:600}"
    + ".boa-links a:hover{background:#e2eefc}"
    + ".boa-hand{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px;padding-top:9px;border-top:1px dashed #e3eaf4}"
    + ".boa-hand a{font-size:.82rem;font-weight:700;border-radius:10px;padding:7px 11px;text-decoration:none;border:1px solid transparent;display:inline-block}"
    + ".boa-b-wa{background:#25d366;color:#07310f}.boa-b-wa:hover{background:#1fbe5b}"
    + ".boa-b-q{background:#f5a15c;color:#3a1f06}.boa-b-q:hover{background:#ef9346}"
    + ".boa-b-f{background:#eef5ff;color:#1c5fa8;border-color:#d6e6fb}.boa-b-f:hover{background:#e2eefc}"
    + ".boa-chips{display:flex;gap:6px;overflow-x:auto;padding:8px 12px;background:#fff;border-top:1px solid #eef2f8;flex:0 0 auto}"
    + ".boa-chips button{flex:0 0 auto;font-size:.8rem;font-family:inherit;color:#1c3a5e;background:#f5f8fd;border:1px solid #dbe6f4;border-radius:999px;padding:6px 11px;cursor:pointer;white-space:nowrap}"
    + ".boa-chips button:hover{background:#eaf2fc;border-color:#bcd6f2}"
    + ".boa-form{display:flex;gap:7px;padding:9px 10px;background:#fff;border-top:1px solid #eef2f8;flex:0 0 auto}"
    + ".boa-in{flex:1 1 auto;min-width:0;font-family:inherit;font-size:.9rem;padding:9px 12px;border:1px solid #dbe6f4;border-radius:999px;background:#f8fbff;color:#0b1220}"
    + ".boa-in:focus{outline:none;border-color:#3b8ee0;box-shadow:0 0 0 3px rgba(59,142,224,.15)}"
    + ".boa-send{flex:0 0 auto;width:40px;height:40px;border:0;border-radius:50%;background:#1c5fa8;color:#fff;cursor:pointer;display:grid;place-items:center}"
    + ".boa-send:disabled{opacity:.5;cursor:default}.boa-send svg{width:18px;height:18px}"
    + ".boa-note{font-size:.72rem;color:#5a6b85;margin:0;padding:0 2px 4px}"
    + "@media (max-width:420px){.boa-panel{inset-inline:10px;width:auto;bottom:80px;max-height:78vh}.boa-launch{width:54px;height:54px;bottom:14px;inset-inline-end:12px}}"
    + "@media (prefers-reduced-motion:reduce){.boa-launch,.boa-panel{transition:none}}";

  var LENS = "<svg viewBox='0 0 64 64' aria-hidden='true'><circle cx='24' cy='24' r='9' fill='none' stroke='#7fc0ff' stroke-width='5'/><path d='M31 31l13 13' stroke='#f5a15c' stroke-width='6' stroke-linecap='round'/></svg>";
  var BUBBLE = "<svg viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round' aria-hidden='true'><path d='M21 11.5a8.4 8.4 0 0 1-9 8.4 9.6 9.6 0 0 1-2.8-.4L4 21l1.4-4a8.2 8.2 0 0 1-1.4-4.5 8.4 8.4 0 0 1 8.5-8.4 8.4 8.4 0 0 1 8.5 8.4z'/></svg>";
  var SEND = "<svg viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round' aria-hidden='true'><path d='M20 4L9.5 20l-2-7.5L20 4z'/></svg>";

  function norm(s) {
    return (s || "").toLowerCase()
      .replace(/[\u064B-\u0652\u0670\u0640]/g, "")
      .replace(/[أإآٱ]/g, "ا").replace(/ى/g, "ي").replace(/ؤ/g, "و").replace(/ئ/g, "ي").replace(/ة/g, "ه")
      .replace(/[^\u0600-\u06FFa-z0-9\s]/g, " ")
      .replace(/\s+/g, " ").trim();
  }

  function match(input) {
    var q = " " + norm(input) + " ";
    var best = null, bestScore = 0;
    for (var i = 0; i < T.length; i++) {
      var score = 0;
      for (var j = 0; j < T[i].keys.length; j++) {
        var k = norm(T[i].keys[j]);
        if (!k) continue;
        if (q.indexOf(" " + k + " ") > -1) score += k.length + 3;
        else if (q.indexOf(k) > -1 && k.length > 3) score += k.length;
      }
      if (score > bestScore) { bestScore = score; best = T[i]; }
    }
    return best;
  }

  var panel, log, input, sendBtn, launcher;

  function el(tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  }

  function scrollDown() { if (log) log.scrollTop = log.scrollHeight; }

  function addBot(topic) {
    var wrap = el("div", "boa-msg boa-bot");
    wrap.appendChild(el("p", "boa-txt", topic.text));
    if (topic.links && topic.links.length) {
      var lk = el("div", "boa-links");
      for (var i = 0; i < topic.links.length; i++) {
        var a = el("a", null, topic.links[i][0]);
        a.href = topic.links[i][1];
        lk.appendChild(a);
      }
      wrap.appendChild(lk);
    }
    var hs = topic.hand || ["wa"];
    var hb = el("div", "boa-hand");
    for (var j = 0; j < hs.length; j++) {
      var h = HAND[hs[j]];
      if (!h) continue;
      var b = el("a", h.cls, h.t);
      b.href = h.h;
      if (h.h.indexOf("http") === 0) { b.target = "_blank"; b.rel = "noopener"; }
      hb.appendChild(b);
    }
    wrap.appendChild(hb);
    log.appendChild(wrap);
    scrollDown();
  }

  function addMe(text) {
    log.appendChild(el("div", "boa-msg boa-me", null)).textContent = text;
    scrollDown();
  }

  function ask(text) {
    text = (text || "").trim();
    if (!text) return;
    addMe(text);
    var t = match(text);
    setTimeout(function () { addBot(t || { text: FALLBACK, hand: ["wa"] }); }, 180);
  }

  function open() {
    panel.classList.add("boa-open");
    launcher.setAttribute("aria-expanded", "true");
    var dot = launcher.querySelector(".boa-dot");
    if (dot) dot.parentNode.removeChild(dot);
    setTimeout(function () { if (input && window.innerWidth > 700) input.focus({ preventScroll: true }); }, 60);
  }

  function close() {
    panel.classList.remove("boa-open");
    launcher.setAttribute("aria-expanded", "false");
    launcher.focus({ preventScroll: true });
  }

  function build() {
    var st = document.createElement("style");
    st.textContent = CSS;
    document.head.appendChild(st);

    launcher = el("button", "boa-launch", BUBBLE + "<span class='boa-dot'></span>");
    launcher.type = "button";
    launcher.setAttribute("aria-label", "افتح المساعد — أسئلة وأجوبة");
    launcher.setAttribute("aria-expanded", "false");
    launcher.setAttribute("aria-controls", "boa-panel");
    document.body.appendChild(launcher);

    panel = el("div", "boa-panel");
    panel.id = "boa-panel";
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-label", "مساعد Best-Office");
    panel.innerHTML =
      "<div class='boa-head'><span class='boa-logo'>" + LENS + "</span>" +
      "<span class='boa-htxt'><b>Best-Office</b><span>مساعد آلي — مش موظف</span></span>" +
      "<button type='button' class='boa-close' aria-label='اقفل المساعد'>×</button></div>" +
      "<div class='boa-log' role='log' aria-live='polite' aria-atomic='false'></div>" +
      "<div class='boa-chips' aria-label='أسئلة شائعة'></div>" +
      "<form class='boa-form' novalidate><input class='boa-in' type='text' autocomplete='off' placeholder='اكتب سؤالك هنا…' aria-label='اكتب سؤالك'><button class='boa-send' type='submit' aria-label='ابعت'>" + SEND + "</button></form>";
    document.body.appendChild(panel);

    log = panel.querySelector(".boa-log");
    input = panel.querySelector(".boa-in");
    sendBtn = panel.querySelector(".boa-send");

    var chips = panel.querySelector(".boa-chips");
    for (var i = 0; i < CHIPS.length; i++) {
      (function (label) {
        var b = el("button", null, label);
        b.type = "button";
        b.addEventListener("click", function () { ask(label); });
        chips.appendChild(b);
      })(CHIPS[i]);
    }

    launcher.addEventListener("click", function () {
      if (panel.classList.contains("boa-open")) close(); else open();
    });
    panel.querySelector(".boa-close").addEventListener("click", close);
    panel.addEventListener("keydown", function (e) {
      if (e.key === "Escape") { e.stopPropagation(); close(); }
    });
    panel.querySelector(".boa-form").addEventListener("submit", function (e) {
      e.preventDefault();
      var v = input.value;
      input.value = "";
      ask(v);
    });

    addBot({ text: "أهلاً بيك في Best-Office 👋 أنا مساعد آلي على الموقع وبجاوب على الأسئلة الشائعة. مفيش أسعار ولا مواعيد نهائية هنا. اختار سؤال من اللي تحت، أو اكتب سؤالك في الخانة.", hand: ["wa"] });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", build);
  else build();
})();
