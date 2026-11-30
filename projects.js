/** @typedef {{title:string, category:string, note:string, details:string, mark:string, color:string, repo?:string}} Project */
/** @type {Project[]} */
const portfolioProjects = [
  {
    title: "Tunnel exploration robot",
    category: "Embedded systems",
    note: "A camera-equipped rover for inspecting confined spaces.",
    details:
      "I worked with a three-person team at Government Engineering College Idukki. An Arduino Mega reads the sensors and drives the motors through an L298N. A UART link connects it to an ESP32-CAM, which streams video and serves the web controls.",
    mark: "UART",
    color: "#ff6747",
    repo: "s6miniproject",
  },
  {
    title: "Crown & Shadow",
    category: "Game development · In development",
    note: "A fantasy chess game with two illustrated factions and animated captures.",
    details:
      "The React and TypeScript interface uses chess.js to enforce legal moves. A minimax worker calculates computer moves while a canvas animation engine stages encounters between the pieces.",
    mark: "♞",
    color: "#b6a7da",
    repo: "crown_chess",
  },
  {
    title: "Udaya Library",
    category: "Library software",
    note: "A bilingual catalogue for the physical book collection at Udaya Vayanasala.",
    details:
      "A React and TypeScript interface connects to FastAPI and SQLite. Librarians register each copy separately, search in Malayalam or English, and review suggested metadata before saving. The first phase supports editing and soft deletion.",
    mark: "U",
    color: "#b0c2a3",
    repo: "UdyaLibrary",
  },
  {
    title: "AMD person detector",
    category: "Computer vision · In development",
    note: "An ongoing person-detection project for AMD graphics hardware.",
    details:
      "I trained a PyTorch detector from scratch on an AMD GPU using DirectML. Indoor webcam tests revealed a clear limitation with distant people. The detector is the first step in a planned navigation aid.",
    mark: "AI",
    color: "#adcde0",
    repo: "custom_build_person_detector_ai_for_amdgraphicscard",
  },
  {
    title: "Sensor interface PCB",
    category: "Electronics design",
    note: "A regulated supply and sensor interface for an Arduino Mega.",
    details:
      "I designed the schematic and PCB layout using KiCad and EasyEDA, added digital GPIO connections for sensors, tested the regulated output and partially assembled the board.",
    mark: "GPIO",
    color: "#e6af8e",
  },
];

function renderPortfolioProjects(root = document.querySelector("#projects")) {
  if (!root || root.dataset.projectReady) return;
  root.dataset.projectReady = "true";
  const source = (p) =>
    p.repo
      ? '<a class="pj-source" href="https://github.com/amaroo74/' +
        p.repo +
        '">View repository</a>'
      : "";
  root.innerHTML =
    '<div class="pj-head"><p class="pj-label">Project library</p><h2>Selected work<span>.</span></h2></div><div class="pj-exhibit"><div class="pj-stage"><button class="pj-book" aria-label="Open featured case study"><span class="pj-cover"><small>AM / ENGINEERING JOURNAL</small><i aria-hidden="true"></i><strong></strong></span></button></div><div class="pj-description"><p class="pj-label"></p><h3></h3><p class="pj-note"></p><button class="pj-open">Read project notes</button><div class="pj-controls"><button aria-label="Previous project">‹</button><span></span><button aria-label="Next project">›</button><button class="pj-play">Play</button></div></div></div><div class="pj-index"><h3>Project notes</h3>' +
    portfolioProjects
      .map(
        (p, i) =>
          '<details id="project-note-' +
          i +
          '"><summary><span>' +
          p.title +
          "</span><small>" +
          p.category +
          "</small></summary><div><p>" +
          p.note +
          " " +
          p.details +
          "</p>" +
          source(p) +
          "</div></details>",
      )
      .join("") +
    "</div>";
  const q = (s) => root.querySelector(s);
  const book = q(".pj-book"),
    stage = q(".pj-stage"),
    controls = q(".pj-controls"),
    play = q(".pj-play");
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  let index = 0,
    timer = 0,
    visible = false;
  function display(i) {
    index = (i + portfolioProjects.length) % portfolioProjects.length;
    const p = portfolioProjects[index];
    stage.style.setProperty("--jacket", p.color);
    q(".pj-cover strong").textContent = p.title;
    book.setAttribute(
      "aria-label",
      "AM / ENGINEERING JOURNAL " + p.title + " — open project notes",
    );
    q(".pj-cover i").textContent = p.mark;
    q(".pj-description h3").textContent = p.title;
    q(".pj-description .pj-label").textContent = p.category;
    q(".pj-note").textContent = p.note;
    q(".pj-controls span").textContent =
      index + 1 + " / " + portfolioProjects.length;
  }
  function stop() {
    clearInterval(timer);
    timer = 0;
    play.textContent = "Play";
    play.setAttribute("aria-label", "Play project slideshow");
  }
  play.onclick = () => {
    if (timer) {
      stop();
      return;
    }
    timer = setInterval(() => {
      if (visible && !document.hidden) display(index + 1);
    }, 6500);
    play.textContent = "Pause";
    play.setAttribute("aria-label", "Pause project slideshow");
  };
  controls.firstElementChild.onclick = () => {
    stop();
    display(index - 1);
  };
  controls.children[2].onclick = () => {
    stop();
    display(index + 1);
  };
  book.onclick = q(".pj-open").onclick = () => {
    stop();
    const note = q("#project-note-" + index);
    note.open = true;
    note.querySelector("summary").focus({ preventScroll: true });
    note.scrollIntoView({
      block: "center",
      behavior: motion.matches ? "instant" : "smooth",
    });
  };
  stage.onpointermove = (e) => {
    if (e.pointerType !== "mouse" || motion.matches) return;
    const r = stage.getBoundingClientRect();
    book.style.setProperty(
      "--turn",
      ((e.clientX - r.left) / r.width) * 16 - 18 + "deg",
    );
  };
  stage.onpointerleave = () => book.style.removeProperty("--turn");
  new IntersectionObserver((entries) => {
    visible = entries[0].isIntersecting;
  }).observe(stage);
  stop();
  display(0);
}
window.renderPortfolioProjects = renderPortfolioProjects;
renderPortfolioProjects();
