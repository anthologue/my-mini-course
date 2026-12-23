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

// Final quiz. The questions, correct answers, and explanations are in index.html.

const quizForm = document.getElementById("quiz-form");
const questions = [...quizForm.querySelectorAll("fieldset")];
const quizResult = document.getElementById("quiz-result");
const quizReminder = document.getElementById("quiz-reminder");
const checkButton = document.getElementById("quiz-check");
const retryButton = document.getElementById("quiz-retry");

const chosenInput = (question) => question.querySelector("input:checked");

function resultMessage(score) {
  if (score === questions.length) return "You understood every idea. Well done!";
  if (score >= 3) return "Good work. Read the explanations for the ones you missed.";
  return "Look back at the lessons named below, then try again.";
}

quizForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const unanswered = questions.filter((question) => !chosenInput(question));
  if (unanswered.length > 0) {
    const numbers = unanswered.map((question) => questions.indexOf(question) + 1);
    quizReminder.textContent =
      "Still to answer: question" + (numbers.length > 1 ? "s " : " ") + numbers.join(", ") + ".";
    unanswered[0].querySelector("input").focus();
    return;
  }
  quizReminder.textContent = "";

  let score = 0;
  questions.forEach((question) => {
    const isCorrect = chosenInput(question).value === question.dataset.answer;
    if (isCorrect) score += 1;
    question.classList.add("checked");
    question.querySelectorAll("input").forEach((input) => {
      input.disabled = true;
      input.parentElement.classList.toggle("correct", input.value === question.dataset.answer);
    });
    question.querySelector(".verdict").textContent = isCorrect ? "Correct!" : "Not quite.";
    question.querySelector(".feedback").hidden = false;
  });

  quizResult.querySelector("p").textContent =
    score + " out of " + questions.length + ". " + resultMessage(score);
  quizResult.hidden = false;
  checkButton.hidden = true;
  retryButton.hidden = false;
  quizResult.focus();
});

// "Try again" is a reset button, so the browser clears the choices itself.
quizForm.addEventListener("reset", () => {
  questions.forEach((question) => {
    question.classList.remove("checked");
    question.querySelectorAll("input").forEach((input) => {
      input.disabled = false;
      input.parentElement.classList.remove("correct");
    });
    question.querySelector(".feedback").hidden = true;
  });
  quizReminder.textContent = "";
  quizResult.hidden = true;
  checkButton.hidden = false;
  retryButton.hidden = true;
  questions[0].querySelector("input").focus();
});
