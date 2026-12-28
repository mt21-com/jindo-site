// app.js — usually you won't need to edit this
(function () {
  const C = window.SITE_CONFIG;
  const $ = (id) => document.getElementById(id);
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

  // ---- basic text ----
  $("token-title").textContent = C.tokenName;
  $("tagline").textContent = pick(C.taglines);
  $("boof").textContent = pick(C.boofLines);
  $("disclaimer").textContent = C.disclaimer;
  $("chain").textContent = C.chain;

  // ---- images ----
  $("hero-pfp").src = C.image;
  $("favicon").href = C.image;

  // ---- links ----
  $("x-btn").href = C.xUrl;
  $("tg-btn").href = C.telegram;
  $("meme-btn").href = C.memeSubmitUrl;

  // ---- story ----
  $("story-title").textContent = C.story.title;
  const storyBody = $("story-body");
  C.story.paragraphs.forEach((text) => {
    const p = document.createElement("p");
    p.className = "prose";
    p.textContent = text;
    storyBody.appendChild(p);
  });

  const valueGrid = $("story-values");
  C.story.values.forEach((v) => {
    const card = document.createElement("div");
    card.className = "value-card";
    const h = document.createElement("h3");
    h.textContent = v.label;
    const p = document.createElement("p");
    p.textContent = v.text;
    card.append(h, p);
    valueGrid.appendChild(card);
  });

  // ---- giwa ----
  $("roof-title").textContent = C.roof.title;
  $("roof-text").textContent = C.roof.text;

  // ---- why ----
  $("why-title").textContent = C.why.title;
  const whyList = $("why-list");
  C.why.items.forEach((text) => {
    const li = document.createElement("li");
    li.textContent = text;
    whyList.appendChild(li);
  });

  // ---- rules ----
  $("rules-title").textContent = C.rules.title;
  const rulesList = $("rules-list");
  C.rules.items.forEach((text) => {
    const li = document.createElement("li");
    li.textContent = text;
    rulesList.appendChild(li);
  });

  // ---- contract address: the only token action ----
  const caEl = $("ca");
  const copyBtn = $("copy-btn");
  const isPlaceholder = /^0x0+$/i.test(C.contract || "");

  if (isPlaceholder) {
    caEl.textContent = "Address coming soon";
    copyBtn.disabled = true;
    copyBtn.style.opacity = ".5";
  } else {
    caEl.textContent = C.contract;
    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(C.contract);
      } catch (e) {
        const ta = document.createElement("textarea");
        ta.value = C.contract;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        ta.remove();
      }
      const t = $("toast");
      t.classList.add("show");
      setTimeout(() => t.classList.remove("show"), 1400);
    });
  }

  // ---- pet the dog ----
  const pfp = $("hero-pfp");
  const pet = () => {
    pfp.classList.add("pop");
    setTimeout(() => pfp.classList.remove("pop"), 260);
  };
  $("pet-btn").addEventListener("click", pet);
  pfp.addEventListener("click", pet);
})();
