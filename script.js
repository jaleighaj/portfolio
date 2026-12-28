/* Portfolio interactions: nav, story-map filters, chapter details, and light motion. */

const CHAPTERS = {
  huntsville: {
    kicker: "Craft & Education",
    title: "Huntsville, TX",
    meta: "BA, Mass Communication / Media Studies · Sam Houston State University",
    copy: "BA, Mass Communication / Media Studies at Sam Houston State University in Huntsville, TX.",
    threads: ["Craft & Education"],
  },
  charlotte: {
    kicker: "Craft & Education · Audience & Strategy",
    title: "Charlotte, NC",
    meta: "MA, Communication and Media Studies · Queens University of Charlotte",
    copy: "MA, Communication and Media Studies at Queens University of Charlotte in Charlotte, NC.",
    threads: ["Craft & Education", "Audience & Strategy"],
  },
  athens: {
    kicker: "Craft & Education · On Set & Producing",
    title: "Athens, GA",
    meta: "MFA, Film, Television, and Digital Media · The University of Georgia",
    copy: "MFA, Film, Television, and Digital Media at The University of Georgia in Athens, GA.",
    threads: ["Craft & Education", "On Set & Producing"],
  },
  "santa-monica": {
    kicker: "Studio & Network Dev · Audience & Strategy",
    title: "Santa Monica, CA",
    meta: "Creative Development Intern · Buffalo 8 · May 2022 – Dec 2022",
    copy: "Script coverage for original content; evaluated story concepts, production feasibility, budgets, and market positioning for network/studio packages; participated in pitch meetings and writer sessions; built and maintained an internal studio/network/contact database (IMDb Pro) to streamline outreach and partnerships.",
    threads: ["Studio & Network Dev", "Audience & Strategy"],
  },
  "los-angeles": {
    kicker: "Studio & Network Dev · Audience & Strategy · On Set & Producing",
    title: "Los Angeles, CA",
    meta: "Original Programming Intern · FX Networks · Jan 2024 – Jun 2024",
    copy: "Supported creative development and programming for FX and Hulu; evaluated story concepts for brand alignment and cultural relevance; researched viewer trends and audience growth opportunities; selected to collaborate on top productions including Shōgun, American Horror Story, and The Bear. Los Angeles remains one of her current bases alongside Houston.",
    threads: ["Studio & Network Dev", "Audience & Strategy", "On Set & Producing"],
  },
  houston: {
    kicker: "On Set & Producing · Audience & Strategy",
    title: "Houston, TX",
    meta: "Creative Producer — Independent · Houston, TX & Los Angeles, CA · Apr 2020 – Present",
    copy: "Shapes story concepts, messaging, and visual direction; writes scripts and coordinates with post-production teams; spearheads multiplatform content and promotional strategies to drive discovery, views, engagement, and audience reach.",
    threads: ["On Set & Producing", "Audience & Strategy"],
  },
};

(() => {
  const navToggle = document.querySelector(".nav-toggle");
  const siteNav = document.querySelector(".site-nav");
  const threadButtons = [...document.querySelectorAll(".thread-btn")];
  const storyMap = document.querySelector(".story-map");
  const nodes = [...document.querySelectorAll(".node")];
  const cards = [...document.querySelectorAll(".chapter-card")];
  const panelKicker = document.getElementById("panel-kicker");
  const panelTitle = document.getElementById("panel-title");
  const panelMeta = document.getElementById("panel-meta");
  const panelCopy = document.getElementById("panel-copy");
  const panelThreads = document.getElementById("panel-threads");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const closeNav = () => {
    siteNav?.classList.remove("is-open");
    navToggle?.setAttribute("aria-expanded", "false");
  };

  navToggle?.addEventListener("click", () => {
    const open = siteNav.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(open));
  });

  siteNav?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeNav);
  });

  const chapterMatches = (el, thread) => {
    if (thread === "all") return true;
    return (el.dataset.threads || "").split(/\s+/).includes(thread);
  };

  const setThread = (thread) => {
    storyMap.dataset.thread = thread;
    threadButtons.forEach((btn) => {
      const active = btn.dataset.thread === thread;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    nodes.forEach((node) => {
      node.classList.toggle("is-dimmed", !chapterMatches(node, thread));
    });

    cards.forEach((card) => {
      card.classList.toggle("is-dimmed", !chapterMatches(card, thread));
    });
  };

  const selectChapter = (id) => {
    const chapter = CHAPTERS[id];
    if (!chapter) return;

    panelKicker.textContent = chapter.kicker;
    panelTitle.textContent = chapter.title;
    panelMeta.textContent = chapter.meta;
    panelCopy.textContent = chapter.copy;
    panelThreads.innerHTML = chapter.threads.map((thread) => `<li>${thread}</li>`).join("");

    nodes.forEach((node) => node.classList.toggle("is-selected", node.dataset.chapter === id));
    cards.forEach((card) => card.classList.toggle("is-selected", card.dataset.chapter === id));
  };

  threadButtons.forEach((btn) => {
    btn.addEventListener("click", () => setThread(btn.dataset.thread));
  });

  const openFromControl = (el) => {
    const id = el.dataset.chapter;
    selectChapter(id);
  };

  nodes.forEach((node) => {
    node.addEventListener("click", () => openFromControl(node));
    node.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openFromControl(node);
      }
    });
  });

  cards.forEach((card) => {
    card.addEventListener("click", () => openFromControl(card));
  });

  selectChapter("houston");
  setThread("all");

  const sections = [...document.querySelectorAll("main section[id]")];
  const navLinks = [...document.querySelectorAll(".site-nav a")];

  const updateActiveNav = () => {
    const nearBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 16;
    let current = sections[0]?.id;
    if (nearBottom) {
      current = "contact";
    } else {
      const fromTop = window.scrollY + 120;
      sections.forEach((section) => {
        if (section.offsetTop <= fromTop) current = section.id;
      });
    }
    navLinks.forEach((link) => {
      link.classList.toggle("is-active", link.getAttribute("href") === `#${current}`);
    });
  };

  window.addEventListener("scroll", updateActiveNav, { passive: true });
  updateActiveNav();

  if (!reduceMotion) {
    const revealTargets = document.querySelectorAll(".section-head, .about-grid, .work-card, .credit-card, .experience-card, .education-card, .craft-grid, .chapter-card");
    revealTargets.forEach((el) => el.classList.add("reveal"));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.16 }
    );
    revealTargets.forEach((el) => observer.observe(el));
  }
})();
