const html = document.documentElement;
const themeToggle = document.getElementById("themeToggle");
const shareButton = document.getElementById("shareButton");
const toast = document.getElementById("toast");
const linkCards = document.querySelectorAll(".link-card");
const sectionTabs = [...document.querySelectorAll(".section-tab")];
const appModal = document.getElementById("appModal");
const appModalDialog = appModal.querySelector(".app-modal");
const appCards = document.querySelectorAll(".app-card");
const getFreeButton = document.getElementById("getFreeButton");
const galleryCount = document.getElementById("galleryCount");
const appPreview = document.getElementById("appPreview");

const savedTheme = localStorage.getItem("theme");

if (savedTheme) {
  html.setAttribute("data-theme", savedTheme);
  updateThemeColor(savedTheme);
}

themeToggle.addEventListener("click", () => {
  const current = html.getAttribute("data-theme");
  const next = current === "dark" ? "light" : "dark";

  html.setAttribute("data-theme", next);
  localStorage.setItem("theme", next);
  updateThemeColor(next);
});

function updateThemeColor(theme) {
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (!metaTheme) return;

  metaTheme.setAttribute(
    "content",
    theme === "dark" ? "#111111" : "#f2f2ee"
  );
}

shareButton.addEventListener("click", async () => {
  const shareData = {
    title: document.title,
    text: "Check out my links",
    url: window.location.href
  };

  try {
    if (navigator.share) {
      await navigator.share(shareData);
      return;
    }

    await navigator.clipboard.writeText(window.location.href);
    showToast("Link copied");
  } catch (error) {
    console.log(error);
  }
});

linkCards.forEach((card) => {
  const url = card.dataset.url;
  const title = card.dataset.title;
  const copyButton = card.querySelector('[data-action="copy"]');

  card.addEventListener("click", (event) => {
    if (event.target.closest(".link-copy")) return;
    openLink(url);
  });

  card.addEventListener("keydown", (event) => {
    if (event.target.closest(".link-copy")) return;
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openLink(url);
    }
  });

  copyButton.addEventListener("click", async (event) => {
    event.stopPropagation();

    try {
      await navigator.clipboard.writeText(url);
      showToast(`${title} link copied`);
    } catch (error) {
      console.log(error);
    }
  });
});


sectionTabs.forEach((tab) => {
  tab.addEventListener("click", () => activateTab(tab));
  tab.addEventListener("keydown", (event) => {
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    const index = sectionTabs.indexOf(tab);
    const nextIndex = event.key === "Home" ? 0 : event.key === "End" ? sectionTabs.length - 1 : (index + (event.key === "ArrowRight" ? 1 : -1) + sectionTabs.length) % sectionTabs.length;
    activateTab(sectionTabs[nextIndex]);
    sectionTabs[nextIndex].focus();
  });
});

function activateTab(tab) {
  sectionTabs.forEach((item) => {
    const selected = item === tab;
    item.classList.toggle("active", selected);
    item.setAttribute("aria-selected", String(selected));
    item.tabIndex = selected ? 0 : -1;
    document.getElementById(item.getAttribute("aria-controls")).hidden = !selected;
  });
}

const apps = {
  lapboard: {
    name: "Assetto Corsa Lap Board",
    summary: "Public lap time archive for Assetto Corsa.",
    description: "A public lap time archive template for Assetto Corsa. Browse and keep track of lap time records for the sim.",
    url: "https://github.com/yeftakun/ac-lapboard",
    category: "Open source template",
    platform: "Web page · template",
    images: ["./assets/apps/lapboard-1.png", "./assets/apps/lapboard-2.png"]
  },
  gamepadtweaks: {
    name: "GamepadTweaks",
    summary: "Trigger response and vibration tuning for Assetto Corsa.",
    description: "An in-game tool for tuning trigger response and vibration in Assetto Corsa, including Hall trigger deadzone fixes and haptic feedback options.",
    url: "https://www.overtake.gg/downloads/gamepad-tweaks-hall-trigger-deadzone-fix-haptic-feedback.86222/",
    category: "In-game tool",
    platform: "Assetto Corsa · CSP mod/script",
    images: ["./assets/apps/gamepadtweaks-1.png", "./assets/apps/gamepadtweaks-2.png", "./assets/apps/gamepadtweaks-3.png", "./assets/apps/gamepadtweaks-4.png"]
  },
  displayunit: {
    name: "AC Display Unit",
    summary: "A customizable telemetry dashboard for a second screen.",
    description: "A customizable telemetry dashboard for Assetto Corsa, designed to show useful driving information on a second screen.",
    url: "https://yeftakun.github.io/ac-hud",
    category: "Desktop software / web app",
    platform: "Windows",
    images: ["./assets/apps/displayunit-1.png", "./assets/apps/displayunit-2.png", "./assets/apps/displayunit-3.png"]
  },
  keyptz: {
    name: "keyPTZ-desktop",
    summary: "Keyboard-to-controller mapping for PTZ camera control in vMix.",
    description: "A desktop utility that maps keyboard input to controller actions for controlling PTZ cameras in vMix.",
    url: "https://yeftakun.github.io/keyptz-desktop/",
    category: "Desktop software",
    platform: "Windows",
    images: ["./assets/apps/keyptz-1.png", "./assets/apps/keyptz-2.png", "./assets/apps/keyptz-3.png", "./assets/apps/keyptz-4.png"]
  },
  hallconfig: {
    name: "Hall Config",
    summary: "Gamepad signal smoothing and routing for sim racing.",
    description: "A sim racing utility for configuring gamepad signal smoothing and routing.",
    url: "https://github.com/yeftakun/hall-config/releases/tag/1.3.0",
    category: "Desktop software",
    platform: "Windows",
    images: ["./assets/apps/hallconfig-1.png"]
  }
};

let galleryIndex = 0;
let currentApp = null;
function setGallery(index) {
  const galleryTotal = currentApp.images.length;
  galleryIndex = (index + galleryTotal) % galleryTotal;
  appPreview.classList.remove("changing");
  void appPreview.offsetWidth;
  appPreview.src = currentApp.images[galleryIndex];
  appPreview.alt = `${currentApp.name} screenshot ${galleryIndex + 1} of ${galleryTotal}`;
  appPreview.classList.add("changing");
  galleryCount.textContent = `${galleryIndex + 1} / ${galleryTotal}`;
  galleryCount.hidden = galleryTotal < 2;
  document.querySelectorAll(".gallery-control").forEach((control) => { control.hidden = galleryTotal < 2; });
}

appCards.forEach((card) => {
  card.addEventListener("click", () => {
    const app = apps[card.dataset.appId];
    if (!app) return;
    modalReturnFocus = card;
    currentApp = app;
    document.getElementById("appModalTitle").textContent = app.name;
    document.getElementById("appModalDescription").textContent = app.description;
    document.querySelector(".app-category").textContent = app.category;
    document.getElementById("appPlatform").textContent = app.platform;
    getFreeButton.dataset.url = app.url;
    appModal.hidden = false;
    document.body.classList.add("modal-open");
    setGallery(0);
    appModalDialog.focus();
  });
});

getFreeButton.addEventListener("click", () => {
  const url = getFreeButton.dataset.url;
  if (url) window.open(url, "_blank", "noopener,noreferrer");
});

document.querySelector(".gallery-prev").addEventListener("click", () => setGallery(galleryIndex - 1));
document.querySelector(".gallery-next").addEventListener("click", () => setGallery(galleryIndex + 1));

function closeAppModal() {
  if (appModal.hidden || appModal.classList.contains("closing")) return;
  appModal.classList.add("closing");
  appModalDialog.addEventListener("animationend", () => {
    appModal.hidden = true;
    appModal.classList.remove("closing");
    document.body.classList.remove("modal-open");
    modalReturnFocus?.focus();
  }, { once: true });
}

document.querySelector(".app-modal-close").addEventListener("click", closeAppModal);
appModal.addEventListener("click", (event) => {
  if (event.target === appModal) closeAppModal();
});
appModal.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    event.preventDefault();
    closeAppModal();
  }
  if (event.key === "Tab") {
    const focusables = [...appModal.querySelectorAll('button:not(:disabled), a[href]')];
    if (focusables.length === 1) { event.preventDefault(); focusables[0].focus(); return; }
    const first = focusables[0], last = focusables[focusables.length - 1];
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
  }
});

function openLink(url) {
  window.open(url, "_blank", "noopener,noreferrer");
}

let toastTimeout;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(toastTimeout);

  toastTimeout = setTimeout(() => {
    toast.classList.remove("show");
  }, 1800);
}