# CLAUDE.md

## Tech Stack

- Plain HTML, CSS, and JavaScript only.
- No frameworks and no build step: files run in the browser exactly as written.

## Project Structure

Everything is at the top level. Update this list as files are added.

- `index.html`: the page and all lesson text
- `styles.css`: layout and both color themes
- `script.js`: theme toggle, switching between sections, and the final quiz
- `fonts/`: the two fonts and their licenses
- `CLAUDE.md`: this file

## Key Requirements

1. Every page must be responsive and work on desktop, tablet, and phone.
2. Users can toggle between a light and a dark theme. The default is the light theme.

## Feature Plan

A mini-course for school or college students, built once from 3-5 slides.
The goal: students can explain the main ideas in their own words.

### Site structure

One page that shows one section at a time, in this order:

1. **Top bar**: course title, links to each section, theme toggle
2. **Introduction**: what the course covers and what students will learn
3. **Lessons**: normally one per slide, each with a short explanation, a simple example, and a key idea
4. **Final quiz**: about 5 multiple-choice questions

JavaScript switches between sections. Students use the Previous and Next links,
or the top bar links to jump to any section. The top bar stays visible while
they scroll. Nothing is locked.

### Phases

**Phase 1: The course, built from the slides**
- Ask the user for the slides (PDF or PowerPoint) before building anything.
- Confirm the lesson outline with the user, then build the top bar, introduction, and lessons.
- Slides set the topics and order. Add short explanations and examples, and list every addition for the user to check.

**Phase 2: The final quiz**
- Show a score, an explanation for each answer, and a "try again" button.
- Scores are not saved.

**Phase 3: Final checks**
- Test on phone, tablet, and desktop sizes, in both themes.
- Compare the lessons with the slides and fix any problems.

Not planned: visitor uploads, accounts, saved scores.

## Design: Citrus pop

- Each section has its own bright band color, shared by the top bar, labels, and key idea.
- Text on a band is always dark ink, in both themes.
- Headings use Bricolage Grotesque; other text uses Figtree.
- Pictures are simple flat shapes drawn as SVG (images written as code).

## Rules for Claude

- Explain technical terms in plain language.
- Ask before making big changes.
- Ask rather than guess when something is unclear.
