
const data = window.portfolio;
const main = document.querySelector("main");
const page = main.dataset.page;
const resumePdf = data.resumePdf?.trim();

function add(parent, tag, text, className) {
  const element = document.createElement(tag);
  if (text) element.textContent = text;
  if (className) element.className = className;
  parent.append(element);
  return element;
}

function link(parent, label, href, className) {
  const anchor = add(parent, "a", label, className);
  anchor.href = href;
  return anchor;
}

function skills(parent, items) {
  const list = add(parent, "ul", "", "skills");
  for (const item of items) add(list, "li", item);
}

function section(parent, title, text) {
  const block = add(parent, "section", "", "section");
  add(block, "h2", title);
  if (text) add(block, "p", text);
  return block;
}

function figure(parent, project, withCaption = false) {
  const frame = add(parent, "figure", "", "figure");
  if (project.image) {
    const img = add(frame, "img");
    img.alt = withCaption ? project.alt : "";
    img.src = project.image;
    img.addEventListener("error", () => {
      img.remove();
      add(frame, "div", "Project image unavailable", "placeholder");
    });
    if (withCaption && project.caption) add(frame, "figcaption", project.caption);
  } else {
    add(frame, "div", "Project image placeholder", "placeholder");
  }
}

function printButton(parent, label) {
  const button = add(parent, "button", label);
  button.type = "button";
  button.addEventListener("click", () => window.print());
}

function renderHome() {
  const hero = add(main, "section", "", "hero");
  hero.id = "about";
  const bio = add(hero, "div", "", "home-bio");
  add(bio, "h1", data.name);
  add(bio, "p", data.field, "field");
  add(bio, "p", data.about, "intro");
  if (data.personalNote) add(bio, "p", data.personalNote, "personal-note");
  const actions = add(bio, "div", "", "actions");
  link(actions, "View portfolio →", "portfolio.html", "button primary");
  link(actions, "Resume", resumePdf || "resume.html", "home-resume");
  if (data.email) link(actions, "Say hello", "mailto:" + data.email);
  const portrait = add(hero, "div", "", "portrait");
  if (data.portrait) {
    const img = add(portrait, "img");
    img.alt = data.portraitAlt || data.name;
    img.addEventListener("error", () => {
      img.remove();
      add(portrait, "span", "Photo unavailable", "portrait-label");
    });
    img.src = data.portrait;
  } else {
    add(portrait, "span", "Photo placeholder", "portrait-label");
  }
}

function renderPortfolio() {
  document.title = "Portfolio | " + data.name;
  add(main, "h1", "Portfolio");
  const grid = add(main, "div", "", "grid");
  data.projects.forEach((project, index) => {
    const card = add(grid, "article", "", "card");
    figure(card, project);
    const body = add(card, "div", "", "card-body");
    const heading = add(body, "h2");
    const projectLink = link(heading, project.title, "project.html?id=" + (index + 1));
    const arrow = add(projectLink, "span", "↗", "preview-arrow");
    arrow.setAttribute("aria-hidden", "true");
    if (project.category) add(body, "p", project.category, "category");
    add(body, "p", project.summary);
    if (project.skills?.length) skills(body, project.skills);
  });
}

function renderProject() {
  const id = new URLSearchParams(location.search).get("id") ?? "1";
  const project = /^[1-9]\d*$/.test(id) ? data.projects[Number(id) - 1] : undefined;
  link(main, "← All projects", "portfolio.html", "back");
  if (!project) {
    add(main, "h1", "Project unavailable");
    return;
  }

  document.title = project.title + " | " + data.name;
  add(main, "h1", project.title);
  if (project.category) add(main, "p", project.category, "field");
  add(main, "p", project.summary, "intro");
  const contribution = section(main, "My contribution", project.role);
  contribution.classList.add("contribution");
  if (project.skills?.length) skills(contribution, project.skills);
  figure(main, project, true);

  const [approach, evidence, takeaway] = project.format === "IMRD"
    ? ["Methods", "Results", "Discussion"]
    : ["Design", "Evaluation", "Conclusion"];
  section(main, "Introduction", project.introduction);
  section(main, approach, project.approach);
  section(main, evidence, project.evidence);
  if (project.takeaway) section(main, takeaway, project.takeaway);
}

function renderResume() {
  document.title = "Resume | " + data.name;
  if (resumePdf) {
    link(main, "Open resume PDF ↗", resumePdf, "button resume-pdf");
  } else {
    printButton(main, "Print / save PDF");
  }
  const documentBody = add(main, "article", "", "paper");
  add(documentBody, "p", "Resume", "eyebrow");
  add(documentBody, "h1", data.name);
  if (data.resumeSections) {
    for (const entry of data.resumeSections) {
      const block = section(documentBody, entry.title);
      const list = add(block, "ul");
      for (const line of entry.entries) {
        add(list, "li", line);
      }
    }
    return;
  }
  add(documentBody, "p", data.field, "field");
  if (data.resumeIntro) add(documentBody, "p", data.resumeIntro, "intro");
  const contact = add(documentBody, "p", data.location, "contact");
  if (data.email) {
    if (data.location) contact.append(" · ");
    link(contact, data.email, "mailto:" + data.email);
  }

  skills(section(documentBody, "Skills"), data.skills);
  const education = section(documentBody, "Education");
  add(education, "h3", data.education.degree);
  add(education, "p", [data.education.school, data.education.date].filter(Boolean).join(" · "));
  if (data.education.details) add(education, "p", data.education.details);

  if (!data.experience?.length) return;
  const experience = section(documentBody, "Work Experience");
  for (const entry of data.experience) {
    add(experience, "h3", entry.role);
    add(experience, "p", [entry.organization, entry.date].filter(Boolean).join(" · "));
    const bullets = add(experience, "ul");
    for (const bullet of entry.bullets) add(bullets, "li", bullet);
  }
}

function renderMemo() {
  document.title = "Justification Memo | " + data.name;
  printButton(main, "Print / save PDF");
  const documentBody = add(main, "article", "", "paper");
  add(documentBody, "h1", "Justification Memo");
  const fields = add(documentBody, "dl", "", "memo-fields");
  const memo = data.memo;
  for (const [label, value] of [
    ["To", memo.to], ["From", data.name], ["Date", memo.date],
    ["Subject", "Engineering Portfolio Design"], ["Portfolio", memo.url]
  ]) {
    add(fields, "dt", label);
    const description = add(fields, "dd", label === "Portfolio" ? "" : value);
    if (label === "Portfolio") {
      if (/^https?:\/\//i.test(value)) link(description, value, value);
      else link(description, "Local portfolio preview", "portfolio.html");
    }
  }
  section(documentBody, "Target employer and skills", memo.audience);
  section(documentBody, "Content choices", memo.choices);
  section(documentBody, "Layout and visual design", memo.design);
}

for (const element of document.querySelectorAll("[data-name]")) {
  element.textContent = data.name;
}

if (resumePdf) {
  document.querySelector('nav a[href="resume.html"]').href = resumePdf;
}

if (data.email) {
  const contact = document.querySelector("#contact");
  contact.textContent = "";
  link(contact, data.email, "mailto:" + data.email);
}

if (page === "home") {
  document.title = data.name + " | Home";
  renderHome();
}
if (page === "portfolio") renderPortfolio();
if (page === "project") renderProject();
if (page === "resume") renderResume();
if (page === "memo") renderMemo();

