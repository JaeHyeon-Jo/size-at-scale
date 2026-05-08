/* ─────────────────────────────────────────────────────────
   Device specs database
   All dimensions in millimeters (mm), weights in grams (g).
   Source: Apple's official tech specs.
   ──────────────────────────────────────────────────────── */

window.DEVICES = {
  iphone: [
    {
      id: "iphone-16",
      name: "iPhone 16",
      family: "iPhone",
      h: 147.6, w: 71.6, d: 7.80,
      display: 6.1,
      screenH: 145.0, screenW: 67.0,
      weight: 170,
      color: "#0a0a0a",
      hasIsland: true,
      year: 2024,
    },
    {
      id: "iphone-16-plus",
      name: "iPhone 16 Plus",
      family: "iPhone",
      h: 160.9, w: 77.8, d: 7.80,
      display: 6.7,
      screenH: 158.5, screenW: 73.2,
      weight: 199,
      color: "#0a0a0a",
      hasIsland: true,
      year: 2024,
    },
    {
      id: "iphone-16-pro",
      name: "iPhone 16 Pro",
      family: "iPhone",
      h: 149.6, w: 71.5, d: 8.25,
      display: 6.3,
      screenH: 147.5, screenW: 69.0,
      weight: 199,
      color: "#1f2937",
      hasIsland: true,
      year: 2024,
    },
    {
      id: "iphone-16-pro-max",
      name: "iPhone 16 Pro Max",
      family: "iPhone",
      h: 163.0, w: 77.6, d: 8.25,
      display: 6.9,
      screenH: 160.5, screenW: 75.2,
      weight: 227,
      color: "#1f2937",
      hasIsland: true,
      year: 2024,
    },
  ],

  ipad: [
    {
      id: "ipad-pro-11",
      name: "iPad Pro 11\"",
      family: "iPad Pro (M4)",
      h: 249.7, w: 177.5, d: 5.3,
      display: 11.0,
      screenH: 240.0, screenW: 168.0,
      weight: 444,
      year: 2024,
    },
    {
      id: "ipad-pro-13",
      name: "iPad Pro 13\"",
      family: "iPad Pro (M4)",
      h: 281.6, w: 215.5, d: 5.1,
      display: 13.0,
      screenH: 271.5, screenW: 205.5,
      weight: 579,
      year: 2024,
    },
    {
      id: "ipad-air-11",
      name: "iPad Air 11\"",
      family: "iPad Air (M2)",
      h: 247.6, w: 178.5, d: 6.1,
      display: 11.0,
      screenH: 238.0, screenW: 168.5,
      weight: 462,
      year: 2024,
    },
    {
      id: "ipad-air-13",
      name: "iPad Air 13\"",
      family: "iPad Air (M2)",
      h: 280.6, w: 214.9, d: 6.1,
      display: 13.0,
      screenH: 270.5, screenW: 205.0,
      weight: 617,
      year: 2024,
    },
  ],

  macbook: [
    {
      id: "mba-13",
      name: "MacBook Air 13\"",
      family: "MacBook Air (M3)",
      bodyW: 304.1, bodyH: 215.0, bodyD: 11.3,
      screenW: 292.9, screenH: 183.1,
      display: 13.6,
      weight: 1240,
      year: 2024,
    },
    {
      id: "mba-15",
      name: "MacBook Air 15\"",
      family: "MacBook Air (M3)",
      bodyW: 340.4, bodyH: 237.6, bodyD: 11.5,
      screenW: 329.5, screenH: 205.9,
      display: 15.3,
      weight: 1510,
      year: 2024,
    },
    {
      id: "mbp-14",
      name: "MacBook Pro 14\"",
      family: "MacBook Pro (M4)",
      bodyW: 312.6, bodyH: 221.2, bodyD: 15.5,
      screenW: 305.0, screenH: 191.0,
      display: 14.2,
      weight: 1550,
      year: 2024,
    },
    {
      id: "mbp-16",
      name: "MacBook Pro 16\"",
      family: "MacBook Pro (M4)",
      bodyW: 355.7, bodyH: 248.1, bodyD: 16.8,
      screenW: 346.5, screenH: 216.5,
      display: 16.2,
      weight: 2140,
      year: 2024,
    },
  ],
};

// flat lookup index
window.DEVICE_INDEX = {};
Object.keys(window.DEVICES).forEach(function (cat) {
  window.DEVICES[cat].forEach(function (d) {
    window.DEVICE_INDEX[d.id] = Object.assign({}, d, { category: cat });
  });
});
