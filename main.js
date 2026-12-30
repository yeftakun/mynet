const html = document.documentElement;
const themeToggle = document.getElementById("themeToggle");
const shareButton = document.getElementById("shareButton");
const toast = document.getElementById("toast");
const linkCards = document.querySelectorAll(".link-card");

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