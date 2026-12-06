// =============================================================
//  BẢNG GHÉP ÂM: phụ âm + nguyên âm + 6 thanh
//  c → a → ca cá cà cả cã cạ
//  Chạm vào ô nào thì hiện thẻ học: chữ tách phụ âm / vần, hình (nếu có),
//  dòng đánh vần, nghe – đánh vần – bé đọc.
// =============================================================

const PHONICS_ONSETS = ["b", "c", "d", "đ", "g", "h", "k", "l", "m", "n", "r", "s", "t", "v", "x",
  "ch", "gh", "gi", "kh", "ng", "ngh", "nh", "ph", "qu", "th", "tr"];

// Nguyên âm được ghép với từng phụ âm (theo luật chính tả)
const PHONICS_VOWELS = (onset) => {
  if (onset === "c" || onset === "g" || onset === "ng") return ["a", "o", "ô", "ơ", "u", "ư"];
  if (onset === "k" || onset === "gh" || onset === "ngh") return ["e", "ê", "i"];
  if (onset === "qu") return ["a", "e", "ê", "ơ", "y"];
  if (onset === "gi") return ["a", "e", "ê", "o", "ô", "ơ", "u", "ư"];
  return ["a", "e", "ê", "i", "o", "ô", "ơ", "u", "ư"];
};

// Hình minh hoạ cho những tiếng là từ có nghĩa quen thuộc
const PHONICS_PICS = {
  "ba": "👨", "bà": "👵", "bé": "👶", "bò": "🐄", "bơ": "🥑", "bố": "👨", "bí": "🎃",
  "cá": "🐟", "cà": "🍆", "cô": "👩‍🏫", "cờ": "🚩", "cú": "🦉", "cổ": "🦒",
  "dê": "🐐", "dế": "🦗", "dù": "☂️", "đá": "🪨", "đỗ": "🫘",
  "gà": "🐔", "gỗ": "🪵", "ghế": "🪑", "giỏ": "🧺", "gió": "🌬️",
  "hổ": "🐯", "hồ": "🏞️", "kê": "🌾", "lá": "🍃", "lê": "🍐", "lọ": "🫙",
  "mẹ": "👩", "mũ": "🧢", "mè": "🌱", "mì": "🍜", "nơ": "🎀", "nụ": "🌷",
  "rổ": "🧺", "rễ": "🌱", "su": "🥒", "sò": "🐚", "tô": "🥣", "tre": "🎋", "tủ": "🗄️",
  "vé": "🎫", "vẽ": "🎨", "vở": "📒", "vó": "🐎", "xe": "🚗", "xô": "🪣", "xí": "🚽",
  "chó": "🐕", "chè": "🍵", "chú": "👨", "khỉ": "🐒", "ngô": "🌽", "ngõ": "🏘️",
  "nghé": "🐃", "nhà": "🏠", "phở": "🍜", "phố": "🏙️", "quà": "🎁", "quê": "🌾",
  "thỏ": "🐇", "thư": "✉️", "trà": "🍵", "trê": "🐟", "tù": "🎺", "sư": "🧘",
};

const TONE_CLASSES = ["t0", "t1", "t2", "t3", "t4", "t5"]; // ngang, huyền, sắc, hỏi, ngã, nặng
// Thứ tự giống bảng dạy: ngang – sắc – huyền – hỏi – ngã – nặng
const TONE_ORDER = [0, 2, 1, 3, 4, 5];

function phonicsSyllable(onset, vowel, tone) {
  return onset + VN.TONE_TABLE[vowel][tone];
}

// ---------- Màn 1: chọn phụ âm ----------
routes.ghepAm = () => {
  $app.appendChild(topbar("Bảng ghép âm", "vietMenu"));
  const wrap = h(`<div class="ph-pick">
    <p class="hint center">Bé chọn một phụ âm để ghép với nguyên âm và 6 dấu thanh nhé!</p>
    <div class="ph-onsets">${PHONICS_ONSETS.map((o) => `<button class="ph-on" data-o="${o}">${o}</button>`).join("")}</div>
  </div>`);
  wrap.querySelectorAll(".ph-on").forEach((b) => (b.onclick = () => { Sfx.tap(); go("ghepAmBang", b.dataset.o); }));
  $app.appendChild(wrap);
};

// ---------- Màn 2: bảng ghép của một phụ âm ----------
routes.ghepAmBang = (onset) => {
  const vowels = PHONICS_VOWELS(onset);
  const onsetName = VN.analyzeSyllable(onset + "a").onsetName || onset;
  $app.appendChild(topbar(`Ghép âm: ${onset}`, "ghepAm"));
  const rows = vowels.map((v) => `<div class="ph-row">
      <button class="ph-vowel" data-v="${v}" aria-label="Nghe cả hàng ${v}">${v}<small>🔊</small></button>
      ${TONE_ORDER.map((t) => {
        const s = phonicsSyllable(onset, v, t);
        const len = [...s].length;
        return `<button class="ph-cell ${TONE_CLASSES[t]} ${len >= 4 ? "len4" : len === 3 ? "len3" : ""}" data-s="${s}">${s}</button>`;
      }).join("")}
    </div>`).join("");
  const wrap = h(`<div class="ph-board">
    <div class="ph-head"><button class="ph-big-onset ${onset.length >= 3 ? "len3" : onset.length === 2 ? "len2" : ""}">${onset}</button>
      <p>Phụ âm <b>${onset}</b> đọc là “${onsetName}”. Chạm ô vàng để nghe cả hàng, chạm từng ô để học nhé!</p></div>
    <div class="ph-legend">${TONE_ORDER.map((t) => `<span class="${TONE_CLASSES[t]}">${t === 0 ? "ngang" : VN.TONE_NAMES[t]}</span>`).join("")}</div>
    <div class="ph-tree"><div class="ph-rows">${rows}</div></div>
  </div>`);
  $app.appendChild(wrap);

  wrap.querySelector(".ph-big-onset").onclick = () => Speech.speak(onsetName);
  // Chạm nguyên âm: đọc nguyên âm rồi đọc cả hàng ca – cá – cà – cả – cã – cạ (ô đang đọc sáng lên)
  let reading = false;
  wrap.querySelectorAll(".ph-vowel").forEach((b) => (b.onclick = async () => {
    if (reading) return; reading = true;
    const v = b.dataset.v;
    b.classList.add("playing");
    await Speech.speak(v === "y" ? "i" : v);
    b.classList.remove("playing");
    for (const c of b.parentElement.querySelectorAll(".ph-cell")) {
      c.classList.add("playing");
      await Speech.speak(c.dataset.s);
      c.classList.remove("playing");
    }
    reading = false;
  }));
  wrap.querySelectorAll(".ph-cell").forEach((b) => (b.onclick = () => { Sfx.tap(); openPhonicsCard(b.dataset.s, onset); }));
};

// ---------- Thẻ học một tiếng ----------
function openPhonicsCard(syl, onset) {
  const a = VN.analyzeSyllable(syl);
  const n = a.onset.length;
  const pic = PHONICS_PICS[syl];
  const plan = VN.spellPlan(syl);
  const el = h(`<div class="ph-modal" role="dialog">
    <div class="ph-card">
      <button class="ph-close" aria-label="Đóng">✕</button>
      <div class="ph-word">${esc(syl)}</div>
      <div class="ph-split">
        <span class="ph-part on">${esc(syl.slice(0, n))}</span><span class="ph-part rh">${esc(syl.slice(n))}</span>
        ${pic ? `<span class="ph-pic">${pic}</span>` : ""}
      </div>
      <div class="spell-area"><div class="spell-line">${plan.map((p) => `<span class="step">${esc(p.show)}</span>`).join('<span class="dash">–</span>')}</div></div>
      <div class="actions three">
        <button class="act listen"><span>🔊</span>Nghe</button>
        <button class="act spell"><span>🐢</span>Đánh vần</button>
        <button class="act mic"><span>🎤</span>Bé đọc</button>
      </div>
      <div class="heard"></div>
      <div class="parent-check ${Speech.canListen ? "hidden" : ""}"><p>Bố mẹ nghe bé đọc rồi chấm nhé:</p>
        <button class="pc-ok">✓ Bé đọc đúng</button><button class="pc-no">✗ Chưa đúng</button></div>
    </div></div>`);
  document.body.appendChild(el);
  const parts = el.querySelectorAll(".ph-part");
  const steps = [...el.querySelectorAll(".step")];
  let busy = false;
  const close = () => { Speech.stop(); Speech.stopListening(); el.remove(); };
  el.querySelector(".ph-close").onclick = close;
  el.onclick = (e) => { if (e.target === el) close(); };

  async function spell() {
    if (busy) return; busy = true;
    await Speech.speakSteps(plan.map((p) => p.say), (k) => {
      steps.forEach((s, j) => s.classList.toggle("hl", j === k));
      const part = k >= 0 ? plan[k].part : "";
      parts[0].classList.toggle("lit", part === "on");
      parts[1].classList.toggle("lit", part === "rh");
    });
    busy = false;
  }
  el.querySelector(".listen").onclick = () => Speech.speak(syl);
  el.querySelector(".spell").onclick = spell;
  const heard = el.querySelector(".heard");
  const good = () => { Sfx.good(); const m = pick(PRAISES); showFeedback(true, m); Speech.speak(m); };
  const bad = async (m) => { Sfx.bad(); showFeedback(false, m); await Speech.speak(m); spell(); };
  el.querySelector(".pc-ok").onclick = good;
  el.querySelector(".pc-no").onclick = () => bad(pick(RETRY_MSGS));
  const mic = el.querySelector(".mic");
  mic.onclick = async () => {
    if (!Speech.canListen) { el.querySelector(".parent-check").classList.remove("hidden"); return; }
    mic.classList.add("listening"); mic.innerHTML = "<span>👂</span>Đang nghe";
    try {
      const alts = await Speech.listen();
      const r = VN.evaluate(syl, alts);
      heard.innerHTML = `Máy nghe được: <b>“${esc(r.heard || alts[0])}”</b>`;
      if (r.status === "correct") good();
      else bad(r.status === "tone" ? `Gần đúng rồi! Tiếng “${syl}” ${a.tone ? "có dấu " + a.toneName : "không có dấu"} nhé.` : pick(RETRY_MSGS));
    } catch (e) {
      heard.textContent = "Máy chưa nghe thấy, bé đọc to hơn nhé!";
    }
    mic.classList.remove("listening"); mic.innerHTML = "<span>🎤</span>Bé đọc";
  };
  // mở thẻ: đọc tiếng rồi đánh vần
  Speech.speak(syl).then(() => setTimeout(spell, 250));
}
