/* Shared arcade juice: stars, mute, blips, sparkles, optional hero video. */
(function () {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const MUTE_KEY = "adam-arcade-mute";
  let muted = localStorage.getItem(MUTE_KEY) === "1";

  function beep(recipe) {
    if (muted) return;
    if (typeof zzfxX !== "undefined" && zzfxX.state === "suspended") zzfxX.resume();
    if (typeof zzfx === "function") zzfx(...recipe);
  }

  const hoverBlip = [0.12, 0.02, 880, 0.005, 0.02, 0.04, 1, 1.2];
  const clickBlip = [0.25, 0.04, 520, 0.01, 0.04, 0.08, 0, 1, 4];

  // Mute button
  const muteBtn = document.createElement("button");
  muteBtn.id = "muteBtn";
  muteBtn.type = "button";
  muteBtn.setAttribute("aria-pressed", muted ? "true" : "false");
  muteBtn.textContent = muted ? "SOUND OFF" : "SOUND ON";
  muteBtn.addEventListener("click", function () {
    muted = !muted;
    localStorage.setItem(MUTE_KEY, muted ? "1" : "0");
    muteBtn.textContent = muted ? "SOUND OFF" : "SOUND ON";
    muteBtn.setAttribute("aria-pressed", muted ? "true" : "false");
    if (!muted) beep(clickBlip);
  });
  document.body.appendChild(muteBtn);

  // CRT overlay
  if (!document.getElementById("scanlines")) {
    const scan = document.createElement("div");
    scan.id = "scanlines";
    scan.setAttribute("aria-hidden", "true");
    document.body.appendChild(scan);
  }

  // Starfield / parallax
  const canvas = document.createElement("canvas");
  canvas.id = "starfield";
  canvas.setAttribute("aria-hidden", "true");
  document.body.prepend(canvas);
  const ctx = canvas.getContext("2d");
  let stars = [];

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    stars = Array.from({ length: Math.floor((canvas.width * canvas.height) / 7000) }, function () {
      return {
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        z: 0.3 + Math.random() * 1.4,
        tw: Math.random() * Math.PI * 2
      };
    });
  }
  window.addEventListener("resize", resize);
  resize();

  function drawStars(t) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#070414";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    stars.forEach(function (s) {
      if (!reduceMotion) {
        s.y += s.z * 0.15;
        if (s.y > canvas.height) s.y = 0;
      }
      const a = reduceMotion ? 0.8 : 0.45 + Math.sin(t / 400 + s.tw) * 0.4;
      ctx.fillStyle = "rgba(255,255,255," + a + ")";
      ctx.fillRect(s.x, s.y, s.z, s.z);
    });
    if (!reduceMotion) requestAnimationFrame(drawStars);
  }
  drawStars(0);

  // Sparkles on click
  function sparkle(x, y) {
    if (reduceMotion) return;
    for (let i = 0; i < 10; i++) {
      const bit = document.createElement("span");
      bit.textContent = i % 2 ? "✦" : "•";
      bit.style.cssText = "position:fixed;left:" + x + "px;top:" + y + "px;z-index:60;pointer-events:none;color:" +
        (i % 2 ? "#ffe566" : "#ff4fd8") + ";font-size:" + (10 + Math.random() * 10) + "px;";
      document.body.appendChild(bit);
      const dx = (Math.random() - 0.5) * 80;
      const dy = (Math.random() - 0.5) * 80;
      bit.animate(
        [{ transform: "translate(0,0)", opacity: 1 }, { transform: "translate(" + dx + "px," + dy + "px)", opacity: 0 }],
        { duration: 500, easing: "ease-out" }
      ).onfinish = function () { bit.remove(); };
    }
  }

  document.addEventListener("pointerover", function (e) {
    if (e.target.closest("a, button, .player-card, .level")) beep(hoverBlip);
  });
  document.addEventListener("pointerdown", function (e) {
    beep(clickBlip);
    sparkle(e.clientX, e.clientY);
  });

  // Player cards: click for a louder sound. Stats are already on the card.
  document.querySelectorAll(".player-card").forEach(function (card) {
    card.addEventListener("click", function () {
      beep([0.4, 0.05, 660, 0.02, 0.08, 0.14, 1, 1.4]);
    });
  });
})();
