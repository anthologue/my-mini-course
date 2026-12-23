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
const links = [...linkRow.querySelectorAll("a")];
const previousLink = document.getElementById("previous");
const nextLink = document.getElementById("next");

function setPagerLink(link, section, label) {
  link.hidden = !section;
  if (section) {
    link.href = "#" + section.id;
    link.textContent = label + ": " + section.querySelector("h1, h2").textContent;
  }
}

function showCurrentSection() {
  const id = location.hash.slice(1);
  const index = Math.max(0, sections.findIndex((section) => section.id === id));
  const current = sections[index];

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

  setPagerLink(previousLink, sections[index - 1], "Previous");
  setPagerLink(nextLink, sections[index + 1], "Next");
  window.scrollTo(0, 0);
  return current;
}

window.addEventListener("hashchange", () => {
  showCurrentSection().querySelector("h1, h2").focus({ preventScroll: true });
});

document.getElementById("pager").hidden = false;
showCurrentSection();
