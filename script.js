// Theme: light unless the student has chosen dark before.

const themeToggle = document.getElementById("theme-toggle");

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  themeToggle.textContent = theme === "dark" ? "Light theme" : "Dark theme";
}

function savedTheme() {
  // Some browsers block storage in private mode; fall back to light.
  try {
    return localStorage.getItem("theme") === "dark" ? "dark" : "light";
  } catch {
    return "light";
  }
}

themeToggle.addEventListener("click", () => {
  const theme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  applyTheme(theme);
  try {
    localStorage.setItem("theme", theme);
  } catch {
    // The theme still changes; it just won't be remembered.
  }
});

applyTheme(savedTheme());
themeToggle.hidden = false;

// Sections: show one at a time. The part of the address after "#" says which,
// so the browser's Back button and links to a single lesson both work.

const sections = [...document.querySelectorAll("main > section")];
const linkRow = document.querySelector(".top-bar ul");
// In the same order as the sections.
const links = [...linkRow.querySelectorAll("a")];
const previousLink = document.getElementById("previous");
const nextLink = document.getElementById("next");

function setPagerLink(link, target) {
  link.hidden = !target;
  if (target) {
    link.href = target.hash;
    link.querySelector(".pager-label").textContent = target.textContent;
  }
}

function showCurrentSection() {
  const id = location.hash.slice(1);
  const index = Math.max(0, sections.findIndex((section) => section.id === id));
  const current = sections[index];

  // styles.css uses this to give the top bar the section's color.
  document.documentElement.dataset.section = current.id;

  sections.forEach((section) => {
    section.hidden = section !== current;
  });

  links.forEach((link) => {
    if (link.hash === "#" + current.id) {
      link.setAttribute("aria-current", "true");
      // Bring the current link into view on narrow screens.
      linkRow.scrollLeft = link.offsetLeft - linkRow.offsetLeft - 40;
    } else {
      link.removeAttribute("aria-current");
    }
  });

  setPagerLink(previousLink, links[index - 1]);
  setPagerLink(nextLink, links[index + 1]);
  window.scrollTo(0, 0);
  return current;
}

window.addEventListener("hashchange", () => {
  showCurrentSection().querySelector("h1, h2").focus({ preventScroll: true });
});

document.getElementById("pager").hidden = false;
showCurrentSection();
