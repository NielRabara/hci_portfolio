const projectFilesUrl =
  "https://malayancollegesmindanaoo365-my.sharepoint.com/:f:/g/personal/nrrabara_mcm_edu_ph/IgAxTtjI2XhJSKGqtNhBXOWuAf-xJS4bs2on-vZrJl3Gvgc?e=fpwaVb";

const projects = [
  {
    id: "wave",
    title: "W.A.V.E.",
    subtitle: "Flood Monitoring and Early Warning System",
    description:
      "A mobile-focused flood monitoring and early warning system combining IoT telemetry, environmental data, machine learning prediction, flood-risk visualization, and alert communication.",
    image: "assets/wave/ChatGPT Image Jun 26, 2026, 09_22_01 PM.png",
    technologies: ["React Native", "FastAPI", "Python", "Machine Learning", "XGBoost", "Random Forest", "IoT", "ESP32"],
    projectFilesUrl,
    caseStudyUrl: "#wave-case-study",
    featured: true
  },
  {
    id: "cinematch",
    title: "CineMatch",
    subtitle: "Movie Discovery Platform",
    description:
      "A modern movie discovery web application that helps users explore movies based on their preferences. It includes movie search, genre filtering, detailed movie information, and responsive design.",
    image: "assets/projects/CineMatch.png",
    technologies: ["HTML", "CSS", "JavaScript", "TMDB API"],
    liveUrl: "https://cinematch-ylkz-git-main-yatos-projects-d00bb8c9.vercel.app",
    repositoryUrl: "https://github.com/NielRabara/CINEMATCH.git"
  },
  {
    id: "pocket-piggy",
    title: "PocketPiggy",
    subtitle: "Budgeting App",
    description:
      "A personal and business financial management desktop application designed to support budgeting, financial tracking, savings, goals, bills, transactions, and business finance activities.",
    image: "assets/projects/PocketPiggy.png",
    technologies: ["C#", ".NET", "WinForms", "MVVM", "MySQL / MariaDB"],
    repositoryUrl: "https://github.com/NielRabara/pocket-piggy.git"
  },
  {
    id: "bookworm",
    title: "BookWorm",
    subtitle: "Library System",
    description:
      "A Java-based library management system designed to support common library operations and resource management.",
    image: "assets/projects/BookWorm.png",
    technologies: ["Java"]
  },
  {
    id: "finance-analyst",
    title: "Finance Analyst",
    subtitle: "Financial Data Analysis Tool",
    description: "A Python-based financial data analysis tool.",
    image: "assets/projects/FinanceAnalyst.png",
    technologies: ["Python"]
  }
];

const waveScreens = [
  "assets/wave/f8887972-45f6-4b8f-be00-d2b54496ddb5.jpg",
  "assets/wave/d4594c3e-0504-4749-83c4-e4b44898e374.jpg",
  "assets/wave/d3f829aa-7ed5-4163-b5ef-960ec310bf22.jpg",
  "assets/wave/bb32419f-bdc8-475a-81d1-938fc25c87c0.jpg",
  "assets/wave/92f30ed6-04e0-49cc-b069-fab0eba7d2f9.jpg",
  "assets/wave/605e536d-dde7-4ab6-b59d-2e1f00e5e257.jpg",
  "assets/wave/5cd9959a-eb2d-45d1-a281-87c9a0c6bda7.jpg"
];

const credentials = [
  {
    title: "Innovision Certificate",
    type: "Image Certificate",
    file: "assets/CERTIFICATES/Innovision Certificate.jpg"
  },
  {
    title: "Introduction to User Experience Design",
    type: "Coursera Certificate",
    file: "assets/CERTIFICATES/Coursera Introduction_to_User_Experience_Design.png"
  },
  {
    title: "Inputs and Interaction",
    type: "Coursera Certificate",
    file: "assets/CERTIFICATES/Coursera Inputs_and_Interaction.png"
  },
  {
    title: "Certificate of Participation",
    type: "Image Certificate",
    file: "assets/CERTIFICATES/Certificate of Participation.png"
  }
];

const components = [
  {
    id: "iot",
    label: "IoT Telemetry",
    x: "50%",
    y: "17%",
    angle: -90,
    length: 170,
    description:
      "Collects sensor-driven water and environment readings that inform the flood monitoring workflow.",
    technologies: ["ESP32", "Sensors", "Telemetry"]
  },
  {
    id: "environmental",
    label: "Environmental Data",
    x: "78%",
    y: "29%",
    angle: -32,
    length: 190,
    description:
      "Adds weather and flood-related context so the app can reason about current and expected conditions.",
    technologies: ["Weather Data", "Rainfall", "Flood Context"]
  },
  {
    id: "cloud",
    label: "Cloud Processing",
    x: "79%",
    y: "68%",
    angle: 34,
    length: 198,
    description:
      "Processes incoming data and coordinates the backend flow between app screens, data services, and predictions.",
    technologies: ["FastAPI", "Python", "APIs"]
  },
  {
    id: "ml",
    label: "Machine Learning",
    x: "50%",
    y: "84%",
    angle: 90,
    length: 190,
    description:
      "Supports flood-risk prediction and route decision logic through model-based analysis.",
    technologies: ["XGBoost", "Random Forest", "Prediction"]
  },
  {
    id: "visualization",
    label: "Flood Risk Visualization",
    x: "21%",
    y: "68%",
    angle: 146,
    length: 198,
    description:
      "Presents route risk, flood indicators, map markers, and recommended safer route details in the mobile app.",
    technologies: ["React Native", "Maps", "Risk UI"]
  },
  {
    id: "alerts",
    label: "Alert Delivery",
    x: "22%",
    y: "29%",
    angle: -146,
    length: 190,
    description:
      "Communicates risk levels, warnings, and route feedback so users can respond before flood conditions become dangerous.",
    technologies: ["Notifications", "Warnings", "Safety Messaging"]
  }
];

function createButton(label, href, variant = "") {
  const link = document.createElement("a");
  link.className = `button ${variant}`.trim();
  link.href = href;
  link.textContent = label;
  if (!href.startsWith("#") && !href.startsWith("mailto:")) {
    link.target = "_blank";
    link.rel = "noreferrer";
  }
  return link;
}

function renderProjects() {
  const grid = document.querySelector("#project-grid");
  projects.forEach((project) => {
    const card = document.createElement("article");
    card.className = `project-card ${project.featured ? "featured" : ""}`;

    const mediaLink = project.liveUrl || project.projectFilesUrl || project.repositoryUrl || project.caseStudyUrl;
    const media = document.createElement(mediaLink ? "a" : "div");
    media.className = "project-media";
    if (mediaLink) {
      media.href = mediaLink;
      if (!mediaLink.startsWith("#")) {
        media.target = "_blank";
        media.rel = "noreferrer";
      }
    }
    media.innerHTML = `<img src="${project.image}" alt="${project.title} project image">`;

    const body = document.createElement("div");
    body.className = "project-body";
    body.innerHTML = `
      <p class="project-kicker">${project.featured ? "Flagship Project" : project.subtitle}</p>
      <h3>${project.title}${project.featured ? "" : `: ${project.subtitle}`}</h3>
      <p>${project.description}</p>
      <div class="tech-stack">${project.technologies.map((tech) => `<span>${tech}</span>`).join("")}</div>
    `;

    const actions = document.createElement("div");
    actions.className = "project-actions";
    if (project.caseStudyUrl) actions.append(createButton("View Case Study", project.caseStudyUrl, "primary"));
    if (project.liveUrl) actions.append(createButton("Live Demo", project.liveUrl, "primary"));
    if (project.repositoryUrl) actions.append(createButton("Source Code", project.repositoryUrl));
    if (project.projectFilesUrl) actions.append(createButton("View Project Files", project.projectFilesUrl));
    if (actions.children.length) body.append(actions);

    card.append(media, body);
    grid.append(card);
  });
}

function renderScreens() {
  const phone = document.querySelector("#phone-screen");
  const selector = document.querySelector("#screen-selector");
  waveScreens.forEach((screen, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = index === 0 ? "active" : "";
    button.setAttribute("aria-label", `Show W.A.V.E. screen ${index + 1}`);
    button.innerHTML = `<img src="${screen}" alt="">`;
    button.addEventListener("click", () => {
      phone.src = screen;
      selector.querySelectorAll("button").forEach((item) => item.classList.remove("active"));
      button.classList.add("active");
    });
    selector.append(button);
  });
}

function renderCogSystem() {
  const system = document.querySelector("#cog-system");
  const panel = document.querySelector("#component-panel");

  components.forEach((component) => {
    const connection = document.createElement("div");
    connection.className = "connection";
    connection.dataset.id = component.id;
    connection.style.setProperty("--angle", `${component.angle}deg`);
    connection.style.setProperty("--length", `${component.length}px`);
    system.append(connection);
  });

  const core = document.createElement("button");
  core.type = "button";
  core.className = "cog-node core-node active";
  core.style.setProperty("--x", "50%");
  core.style.setProperty("--y", "50%");
  core.innerHTML = '<span class="cog-wheel"></span><span class="cog-label">W.A.V.E. CORE</span>';
  system.append(core);

  function activate(component) {
    system.querySelectorAll(".cog-node").forEach((node) => node.classList.remove("active", "neighbor"));
    system.querySelectorAll(".connection").forEach((line) => line.classList.remove("active"));
    const node = system.querySelector(`[data-id="${component.id}"]`);
    const line = system.querySelector(`.connection[data-id="${component.id}"]`);
    node.classList.add("active");
    core.classList.add("neighbor");
    line.classList.add("active");
    panel.innerHTML = `
      <p class="eyebrow">Active Component</p>
      <h3>${component.label}</h3>
      <p>${component.description}</p>
      <div class="panel-tech">${component.technologies.map((tech) => `<span>${tech}</span>`).join("")}</div>
    `;
  }

  components.forEach((component) => {
    const node = document.createElement("button");
    node.type = "button";
    node.className = "cog-node";
    node.dataset.id = component.id;
    node.style.setProperty("--x", component.x);
    node.style.setProperty("--y", component.y);
    node.style.setProperty("--size", "104px");
    node.innerHTML = `<span class="cog-wheel"></span><span class="cog-label">${component.label}</span>`;
    node.addEventListener("mouseenter", () => {
      node.classList.add("neighbor");
      system.querySelector(`.connection[data-id="${component.id}"]`).classList.add("active");
      core.classList.add("neighbor");
    });
    node.addEventListener("mouseleave", () => {
      if (!node.classList.contains("active")) {
        node.classList.remove("neighbor");
        system.querySelector(`.connection[data-id="${component.id}"]`).classList.remove("active");
        if (!system.querySelector(".cog-node.active:not(.core-node)")) core.classList.remove("neighbor");
      }
    });
    node.addEventListener("click", () => activate(component));
    node.addEventListener("focus", () => {
      system.querySelector(`.connection[data-id="${component.id}"]`).classList.add("active");
    });
    node.addEventListener("blur", () => {
      if (!node.classList.contains("active")) {
        system.querySelector(`.connection[data-id="${component.id}"]`).classList.remove("active");
      }
    });
    system.append(node);
  });
}

function renderCredentials() {
  const grid = document.querySelector("#credential-grid");
  credentials.forEach((credential) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "credential-card";
    card.innerHTML = `
      <div class="credential-thumb"><img src="${credential.file}" alt="${credential.title} preview"></div>
      <div class="credential-body">
        <h3>${credential.title}</h3>
        <p>${credential.type}</p>
      </div>
    `;
    card.addEventListener("click", () => openLightbox(credential));
    grid.append(card);
  });
}

let zoomLevel = 1;
let lastFocusedElement = null;

function openLightbox(credential) {
  const lightbox = document.querySelector("#lightbox");
  const image = document.querySelector("#lightbox-image");
  const open = document.querySelector("#lightbox-open");
  lastFocusedElement = document.activeElement;
  zoomLevel = 1;
  image.src = credential.file;
  image.alt = credential.title;
  image.style.setProperty("--zoom", zoomLevel);
  open.href = credential.file;
  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  document.querySelector(".lightbox-close").focus();
}

function closeLightbox() {
  const lightbox = document.querySelector("#lightbox");
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  if (lastFocusedElement) lastFocusedElement.focus();
}

function setupLightbox() {
  document.querySelector(".lightbox-close").addEventListener("click", closeLightbox);
  document.querySelector("#lightbox").addEventListener("click", (event) => {
    if (event.target.id === "lightbox") closeLightbox();
  });
  document.querySelectorAll("[data-zoom]").forEach((button) => {
    button.addEventListener("click", () => {
      const action = button.dataset.zoom;
      if (action === "in") zoomLevel = Math.min(2.4, zoomLevel + 0.2);
      if (action === "out") zoomLevel = Math.max(0.6, zoomLevel - 0.2);
      if (action === "reset") zoomLevel = 1;
      document.querySelector("#lightbox-image").style.setProperty("--zoom", zoomLevel);
    });
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && document.querySelector("#lightbox").classList.contains("open")) {
      closeLightbox();
    }
  });
}

function setupNavigation() {
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector("#site-nav");
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
}

renderProjects();
renderScreens();
renderCogSystem();
renderCredentials();
setupLightbox();
setupNavigation();
