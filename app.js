// app.js — usually you won't need to edit this
(function () {
  const C = window.SITE_CONFIG;

  const $ = (id) => document.getElementById(id);
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

  // text
  $("token-title").textContent = C.tokenName;
  $("tagline").textContent = pick(C.taglines);
  $("boof").textContent = pick(C.boofLines);
  $("disclaimer").textContent = C.disclaimer;
  $("chain").textContent = C.chain;

  // images
  $("hero-pfp").src = C.image;
  $("favicon").href = C.image;

  // links
  $("x-btn").href = C.xUrl;
  $("tg-btn").href = C.telegram;
  $("meme-btn").href = C.memeSubmitUrl;

  // contract address — the only token action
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

  // pet the dog
  const pfp = $("hero-pfp");
  const pet = () => {
    pfp.classList.add("pop");
    setTimeout(() => pfp.classList.remove("pop"), 260);
  };
  $("pet-btn").addEventListener("click", pet);
  pfp.addEventListener("click", pet);
})();
