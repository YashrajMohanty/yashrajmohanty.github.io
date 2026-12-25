import React from "https://esm.sh/react@18.3.1";
import { createRoot } from "https://esm.sh/react-dom@18.3.1/client";

const track = document.querySelector("#project-track");
const h = React.createElement;
const resumeSection = document.querySelector("#contact");
resumeSection.id = "resume";
resumeSection.classList.replace("contact", "resume");
resumeSection.querySelector(".contact-backdrop").classList.replace("contact-backdrop", "resume-backdrop");
const resumePanel = resumeSection.querySelector(".contact-console");
resumePanel.classList.replace("contact-console", "dossier");
const resumeRail = resumePanel.querySelector(".contact-side-mark");
const resumeInsignia = resumeRail.querySelector(".insignia");
resumeRail.classList.replace("contact-side-mark", "dossier-rail");
resumeRail.replaceChildren(
  Object.assign(document.createElement("span"), { textContent: "IDENTITY / 003" }),
  resumeInsignia,
  Object.assign(document.createElement("span"), { textContent: "ON FILE" })
);
resumePanel.querySelector(".contact-content").classList.replace("contact-content", "dossier-body");
resumePanel.querySelector("#contact-title").id = "resume-title";
resumePanel.querySelector(".contact-copy").classList.replace("contact-copy", "resume-copy");
resumePanel.insertAdjacentHTML("beforeend", '<div class="dossier-index"><span>NO.</span><strong>003</strong><span>ARCHIVE</span></div>');
const resumeNavLink = document.querySelector('nav a[href="#resume"], nav a[href="#contact"]');
if (resumeNavLink) {
  resumeNavLink.href = "#resume";
  resumeNavLink.textContent = "RESUME";
}

function ProjectCard({ project, index }) {
  return h("article", { className: "project-card" },
    h("div", { className: "card-topline" }, h("span", null, `FIELD ITEM / ${String(index + 1).padStart(2, "0")}`), h("span", { className: "card-cross" }, "×")),
    h("div", { className: "card-emblem", "aria-hidden": true }, h("svg", { className: "insignia", viewBox: "0 0 100 100" }, h("circle", { cx: 50, cy: 50, r: 38 }), h("circle", { cx: 50, cy: 50, r: 26 }), h("path", { d: "M50 5v90M5 50h90M18 18l64 64M82 18 18 82" })), h("span", null, String(index + 1).padStart(2, "0"))),
    h("p", { className: "card-type" }, project.type), h("h3", null, project.name), h("p", { className: "card-description" }, project.description),
    h("a", { className: "card-link", href: project.link, target: "_blank", rel: "noreferrer" }, "VIEW PROJECT ", h("span", null, "↗")));
}

const isSafeProjectLink = value => {
  try {
    const url = new URL(value);
    return url.protocol === "https:" && !url.username && !url.password;
  } catch {
    return false;
  }
};
const isProject = project => project && ["name", "type", "description", "link"].every(key => typeof project[key] === "string") && isSafeProjectLink(project.link);
async function loadPortfolio() {
  const errorMessage = document.querySelector("#content-error");
  try {
    const response = await fetch(new URL("./portfolio.json", import.meta.url), { cache: "no-store" });
    if (!response.ok) throw new Error(`Portfolio data request failed (${response.status})`);
    const data = await response.json();
    if (typeof data.name !== "string" || !data.name.trim() ||
        !Array.isArray(data.bio) || !data.bio.every(paragraph => typeof paragraph === "string") ||
        !Array.isArray(data.tags) || !data.tags.every(tag => typeof tag === "string") ||
        !Array.isArray(data.projects) || !data.projects.every(isProject) ||
        typeof data.resumePdf !== "string" || !/^[^/\\\\]+\.pdf$/i.test(data.resumePdf)) {
      throw new Error("Portfolio data has an invalid structure");
    }

    const name = data.name.trim();
    const [firstName, ...remainingName] = name.split(/\s+/);
    document.title = `${name} — Field Dossier`;
    document.querySelector("#page-description").content = `A field dossier and project garage for ${name}.`;
    createRoot(document.querySelector("#hero-name")).render(h(React.Fragment, null,
      firstName, h("br"), h("em", null, remainingName.join(" "))
    ));
    createRoot(document.querySelector("#bio-copy")).render(h(React.Fragment, null,
      ...data.bio.map((paragraph, index) => h("p", { key: `bio-${index}` }, paragraph.replaceAll("{{name}}", name))),
      h("div", { className: "dossier-tags" },
        data.tags.map((tag, index) => h("span", { key: `${tag}-${index}` }, tag)))
    ));
    createRoot(track).render(h(React.Fragment, null,
      data.projects.map((project, index) => h(ProjectCard, { project, index, key: `${project.name}-${index}` }))
    ));
    const projectTotal = String(data.projects.length).padStart(2, "0");
    document.querySelector("#project-count").textContent = projectTotal;
    document.querySelector(".track-foot span:nth-child(2)").textContent = `01 — ${projectTotal}`;
    document.querySelector("#resume-link").href = data.resumePdf;
    errorMessage.hidden = true;
    requestAnimationFrame(syncScrollbar);
  } catch (error) {
    console.error("Could not load portfolio content.", error);
    errorMessage.hidden = false;
    track.replaceChildren();
  }
}
loadPortfolio();
const header = document.querySelector("#site-header");
let compactHeader = false;
const updateHeader = () => {
  if (!compactHeader && window.scrollY > 88) compactHeader = true;
  else if (compactHeader && window.scrollY < 28) compactHeader = false;
  header.classList.toggle("is-compact", compactHeader);
};
window.addEventListener("scroll", updateHeader, { passive: true });
updateHeader();

document.querySelectorAll("[data-scroll]").forEach(button => button.addEventListener("click", () => {
  track.scrollBy({ left: Number(button.dataset.scroll) * Math.min(track.clientWidth * .78, 600), behavior: "smooth" });
}));

const scrollbar = document.querySelector("#project-scrollbar");
const scrollThumb = scrollbar.querySelector("span");
let thumbWidth = 0;
const syncScrollbar = () => {
  const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
  const visibleRatio = track.scrollWidth ? track.clientWidth / track.scrollWidth : 1;
  thumbWidth = Math.min(scrollbar.clientWidth, Math.max(28, scrollbar.clientWidth * visibleRatio));
  const maxThumbTravel = Math.max(0, scrollbar.clientWidth - thumbWidth);
  const progress = maxScroll ? track.scrollLeft / maxScroll : 0;
  scrollThumb.style.width = `${thumbWidth}px`;
  scrollThumb.style.transform = `translateX(${progress * maxThumbTravel}px)`;
  scrollbar.setAttribute("aria-valuenow", String(Math.round(progress * 100)));
};
track.addEventListener("scroll", syncScrollbar, { passive: true });
window.addEventListener("resize", syncScrollbar, { passive: true });
if ("ResizeObserver" in window) new ResizeObserver(syncScrollbar).observe(track);
requestAnimationFrame(syncScrollbar);
const setScrollFromPointer = clientX => {
  const bounds = scrollbar.getBoundingClientRect();
  const progress = Math.max(0, Math.min(1, (clientX - bounds.left - thumbWidth / 2) / Math.max(1, bounds.width - thumbWidth)));
  track.scrollLeft = progress * Math.max(0, track.scrollWidth - track.clientWidth);
};
scrollbar.addEventListener("pointerdown", event => {
  scrollbar.setPointerCapture(event.pointerId);
  setScrollFromPointer(event.clientX);
});
scrollbar.addEventListener("pointermove", event => {
  if (scrollbar.hasPointerCapture(event.pointerId)) setScrollFromPointer(event.clientX);
});
scrollbar.addEventListener("keydown", event => {
  const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
  if (event.key === "ArrowRight") track.scrollLeft += 120;
  else if (event.key === "ArrowLeft") track.scrollLeft -= 120;
  else if (event.key === "Home") track.scrollLeft = 0;
  else if (event.key === "End") track.scrollLeft = maxScroll;
  else return;
  event.preventDefault();
});

