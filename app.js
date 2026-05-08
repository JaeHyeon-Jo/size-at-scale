/* ─────────────────────────────────────────────────────────
   Shared calibration + rendering utilities
   ──────────────────────────────────────────────────────── */

(function () {
  const CARD_W_MM = 85.6;
  const CARD_H_MM = 53.98;
  const CAL_KEY = "size-cal-px";   // shared across all pages
  const DEFAULT_PX = 324;
  const MIN_PX = 180;
  const MAX_PX = 800;

  window.SizeApp = {
    getPxPerMM: getPxPerMM,
    getCalPx: getCalPx,
    setCalPx: setCalPx,
    initCalibrator: initCalibrator,
    initCalBanner: initCalBanner,
    renderDevice: renderDevice,
    formatDim: formatDim,
    formatWeight: formatWeight,
  };

  function getCalPx() {
    try {
      const saved = localStorage.getItem(CAL_KEY);
      if (saved) {
        const v = parseFloat(saved);
        if (!isNaN(v) && v >= MIN_PX && v <= MAX_PX) return v;
      }
    } catch (e) {}
    return DEFAULT_PX;
  }

  function setCalPx(px) {
    try { localStorage.setItem(CAL_KEY, String(px)); } catch (e) {}
  }

  function getPxPerMM() {
    return getCalPx() / CARD_W_MM;
  }

  function initCalibrator(opts) {
    const card = opts.card;
    const slider = opts.slider;
    const pxOut = opts.pxOut;
    const ratioOut = opts.ratioOut;
    const savePulse = opts.savePulse;

    slider.min = MIN_PX;
    slider.max = MAX_PX;
    slider.value = getCalPx();

    let saveTimer = null;

    function update() {
      const px = parseFloat(slider.value);
      const pxPerMM = px / CARD_W_MM;
      card.style.width = px + "px";
      card.style.height = Math.round(CARD_H_MM * pxPerMM) + "px";
      pxOut.textContent = Math.round(px);
      ratioOut.textContent = pxPerMM.toFixed(2);

      if (saveTimer) clearTimeout(saveTimer);
      saveTimer = setTimeout(function () {
        setCalPx(px);
        if (savePulse) {
          savePulse.classList.add("show");
          setTimeout(function () { savePulse.classList.remove("show"); }, 1400);
        }
      }, 350);
    }

    slider.addEventListener("input", update);
    update();
    return update;
  }

  function initCalBanner(rootSelector) {
    const root = document.querySelector(rootSelector);
    if (!root) return;
    const px = getCalPx();
    const pxPerMM = px / CARD_W_MM;
    const text = root.querySelector(".cal-banner-text");
    if (text) {
      text.innerHTML = "현재 보정값: <strong>" + Math.round(px) + "px</strong> = 85.6mm "
        + "(1mm ≈ " + pxPerMM.toFixed(2) + "px)";
    }
  }

  function renderDevice(device, opts) {
    opts = opts || {};
    const view = opts.view || "front";
    const cat = device.category;

    if (cat === "iphone") return renderIphone(device);
    if (cat === "ipad")   return renderIpad(device);
    if (cat === "macbook") {
      if (view === "body") return renderMacBookBody(device);
      return renderMacBookScreen(device);
    }
    return document.createElement("div");
  }

  function renderIphone(d) {
    const pxPerMM = getPxPerMM();
    const bezelXmm = (d.w - d.screenW) / 2;
    const bezelYmm = (d.h - d.screenH) / 2;
    const bodyRmm = 12;
    const screenRmm = Math.max(0, bodyRmm - (bezelXmm + bezelYmm) / 2);
    const el = document.createElement("div");
    el.className = "device iphone-body";
    el.style.width = (d.w * pxPerMM) + "px";
    el.style.height = (d.h * pxPerMM) + "px";
    el.style.padding = (bezelYmm * pxPerMM) + "px " + (bezelXmm * pxPerMM) + "px";
    el.style.borderRadius = (bodyRmm * pxPerMM) + "px";
    el.innerHTML =
      '<div class="iphone-screen" style="border-radius:' + (screenRmm * pxPerMM) + 'px;">' +
        (d.hasIsland ? '<div class="iphone-island"></div>' : '') +
        '<div class="iphone-label">' + d.display + '"</div>' +
        '<div class="iphone-sub">' + d.name.toUpperCase() + '</div>' +
      '</div>';
    return el;
  }

  function renderIpad(d) {
    const pxPerMM = getPxPerMM();
    const bezelXmm = (d.w - d.screenW) / 2;
    const bezelYmm = (d.h - d.screenH) / 2;
    const bodyRmm = 12;
    const screenRmm = Math.max(0, bodyRmm - (bezelXmm + bezelYmm) / 2);
    const el = document.createElement("div");
    el.className = "device ipad-body";
    el.style.width = (d.w * pxPerMM) + "px";
    el.style.height = (d.h * pxPerMM) + "px";
    el.style.padding = (bezelYmm * pxPerMM) + "px " + (bezelXmm * pxPerMM) + "px";
    el.style.borderRadius = (bodyRmm * pxPerMM) + "px";
    el.innerHTML =
      '<div class="ipad-screen" style="border-radius:' + (screenRmm * pxPerMM) + 'px;">' +
        '<div class="ipad-camera"></div>' +
        '<div class="iphone-label">' + d.display + '"</div>' +
        '<div class="iphone-sub">' + d.name.toUpperCase() + '</div>' +
      '</div>';
    return el;
  }

  function renderMacBookScreen(d) {
    const pxPerMM = getPxPerMM();
    const screenWpx = d.screenW * pxPerMM;
    const screenHpx = d.screenH * pxPerMM;
    const bezelX = 7 * pxPerMM;
    const bezelY = 12 * pxPerMM;
    const lidWpx = screenWpx + bezelX * 2;
    const lidHpx = screenHpx + bezelY * 2;

    const el = document.createElement("div");
    el.className = "device macbook-screen-body";
    el.style.width = lidWpx + "px";
    el.style.height = lidHpx + "px";
    el.style.padding = bezelY + "px " + bezelX + "px";
    el.innerHTML =
      '<div class="macbook-notch"></div>' +
      '<div class="macbook-screen-display" style="width:' + screenWpx + 'px;height:' + screenHpx + 'px;">' +
        '<div class="macbook-label">' + d.display + '"</div>' +
        '<div class="macbook-sub">' + d.name.toUpperCase() + '</div>' +
      '</div>';
    return el;
  }

  function renderMacBookBody(d) {
    const pxPerMM = getPxPerMM();
    const el = document.createElement("div");
    el.className = "device macbook-body-closed";
    el.style.width = (d.bodyW * pxPerMM) + "px";
    el.style.height = (d.bodyH * pxPerMM) + "px";
    el.innerHTML =
      '<svg class="apple-mark" viewBox="0 0 384 512" fill="rgba(0,0,0,0.4)" aria-hidden="true">' +
        '<path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z"/>' +
      '</svg>';
    return el;
  }

  function formatDim(mm, decimals) {
    if (decimals == null) decimals = 1;
    return (mm / 10).toFixed(decimals) + " cm";
  }

  function formatWeight(g) {
    if (g >= 1000) return (g / 1000).toFixed(2) + " kg";
    return g + " g";
  }
})();
