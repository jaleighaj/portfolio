/* Story walkthrough: chapter rail, path explorer, progress cue, and scroll reveals.
   To add a later year, duplicate the SCENE TEMPLATE in index.html.
   Scene numbers are assigned from document order. SCENES is a checklist of the current cut. */

// Hero background loop. Leave mp4 and webm empty to use the Vimeo reel.
// To self-host later, set mp4 and/or webm to a file path and the embed is skipped.
const HERO_LOOP = {
  poster: "assets/images/bts-foyer-dolly.jpg",
  vimeoId: "953270788",
  mp4: "",
  webm: "",
};

// Add a company name here later. Do not add OVO Sound or Kinetic Content until asked.
const MARQUEE_COMPANIES = [
  "FX Networks",
  "Hulu",
  "HBO Max",
  "Tubi",
  "Buffalo 8",
  "Gray Area Productions",
];

const SCENES = [
  { year: "Reel", title: "Producer Reel" },
  { year: "2025", title: "Somebody Loves Me" },
  { year: "2024", title: "FX Networks" },
  { year: "2020", title: "Sunday Dinner" },
  { year: "Films", title: "Features, shorts and documentaries" },
  { year: "2014–2023", title: "How I got here" },
  { year: "Tools", title: "Tools of the trade" },
  { year: "Recap", title: "What I bring" },
];

// Swap a poster path or link here later. Leave href empty for a non-clickable card.
const FILMS = [
  { title: "Make Yourself At Home", poster: "assets/images/films/myah-card.jpg", href: "https://tubitv.com/movies/100053767/make-yourself-at-home" },
  { title: "Kobe: The Making of a Legend", poster: "assets/images/films/kobe-card.jpg", href: "https://www.cnn.com/videos/title-2545174" },
  { title: "Between You and Me", poster: "assets/images/films/between-card.jpg", href: "https://www.imdb.com/title/tt27132898/" },
  { title: "Last Straw", poster: "", href: "https://www.imdb.com/title/tt28328564/" },
  { title: "The Blouse", poster: "assets/images/films/blouse-card.jpg", href: "https://www.tiktok.com/t/YPJeFw6Ltq/" },
];

const CHAPTERS = {
  huntsville: {
    kicker: "Craft & Education",
    title: "Huntsville, TX",
    meta: "BA, Mass Communication / Media Studies · Sam Houston State University",
    copy: "B.A. from Sam Houston State University in 2016, in mass communication and media studies.",
    threads: ["Craft & Education"],
  },
  charlotte: {
    kicker: "Craft & Education · Audience & Strategy",
    title: "Charlotte, NC",
    meta: "M.A., Communication & Media Studies · Queens University of Charlotte · 2018–2019",
    copy: "Organizational communication for change, structure, employee engagement, and clear systems.",
    threads: ["Craft & Education", "Audience & Strategy"],
  },
  athens: {
    kicker: "Craft & Education · On Set & Producing",
    title: "Athens, GA",
    meta: "M.F.A., Film, Television & Digital Media · University of Georgia · 2021–2023",
    copy: "Rigorous, hands-on digital media and video production. In year two, selected to work on studio films, network with industry professionals, and join media organizations.",
    threads: ["Craft & Education", "On Set & Producing"],
  },
  "santa-monica": {
    kicker: "Studio & Network Dev · Audience & Strategy",
    title: "Santa Monica, CA",
    meta: "Creative Development Intern · Buffalo 8 · May 2022 – Dec 2022",
    copy: "Pitch meetings, writer sessions, notes on presentations, and a shared IMDb Pro database for team outreach.",
    threads: ["Studio & Network Dev", "Audience & Strategy"],
  },
  "los-angeles": {
    kicker: "Studio & Network Dev · Audience & Strategy · On Set & Producing",
    title: "Los Angeles, CA",
    meta: "Original Programming Intern · FX Networks · Jan 2024 – Jun 2024",
    copy: "Collaborated with writers, producers, and executives, and supported Shōgun, American Horror Story, and The Bear.",
    threads: ["Studio & Network Dev", "Audience & Strategy", "On Set & Producing"],
  },
  houston: {
    kicker: "On Set & Producing · Audience & Strategy",
    title: "Houston, TX",
    meta: "Creative Producer · Houston, TX & Los Angeles, CA · Apr 2020 – Present",
    copy: "Coordinates talent, crews, schedules, and creative partners, and works with post-production teams on visual direction and edits. Producing since 2014.",
    threads: ["On Set & Producing", "Audience & Strategy"],
  },
};

(() => {
  const navToggle = document.querySelector(".nav-toggle");
  const chapterRail = document.querySelector(".chapter-rail");
  const threadButtons = [...document.querySelectorAll(".thread-btn")];
  const storyMap = document.querySelector(".story-map");
  const nodes = [...document.querySelectorAll(".node")];
  const cards = [...document.querySelectorAll(".chapter-card")];
  const panelKicker = document.getElementById("panel-kicker");
  const panelTitle = document.getElementById("panel-title");
  const panelMeta = document.getElementById("panel-meta");
  const panelCopy = document.getElementById("panel-copy");
  const panelThreads = document.getElementById("panel-threads");
  const progressBar = document.getElementById("scroll-progress-bar");
  const railLinks = [...document.querySelectorAll(".rail-inner a")];
  const chapters = [...document.querySelectorAll("main section[id]")];
  const themeSections = [...document.querySelectorAll("[data-theme-section]")];
  const filmScenes = [...document.querySelectorAll(".film-scene")].filter((scene) => scene.id !== "opening" && scene.id !== "connect");
  const themeColor = document.querySelector('meta[name="theme-color"]');
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const THEME_COLORS = {
    opening: "#140c12",
    reel: "#140c12",
    story: "#d9b0b4",
    visuals: "#1c1018",
    rooms: "#3a1826",
    craft: "#f3eee8",
    connect: "#1a1016",
  };

  const setTheme = (theme) => {
    if (!theme || document.body.dataset.theme === theme) return;
    document.body.dataset.theme = theme;
    if (themeColor && THEME_COLORS[theme]) themeColor.setAttribute("content", THEME_COLORS[theme]);
  };

  const closeRail = () => {
    chapterRail?.classList.remove("is-open");
    navToggle?.setAttribute("aria-expanded", "false");
  };

  navToggle?.addEventListener("click", () => {
    const open = chapterRail.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(open));
  });

  railLinks.forEach((link) => {
    link.addEventListener("click", closeRail);
  });

  const chapterMatches = (el, thread) => {
    if (thread === "all") return true;
    return (el.dataset.threads || "").split(/\s+/).includes(thread);
  };

  const setThread = (thread) => {
    if (!storyMap) return;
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
    if (!chapter || !panelTitle) return;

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

  const openFromControl = (el) => selectChapter(el.dataset.chapter);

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

  filmScenes.forEach((scene, index) => {
    const kicker = scene.querySelector(".scene-kicker");
    if (kicker && /^Scene\b/i.test(kicker.textContent.trim())) {
      kicker.textContent = `Scene ${String(index + 1).padStart(2, "0")}`;
    }
    const year = scene.querySelector(".scene-year");
    if (year && !scene.querySelector(".scene-year-bg")) {
      const bg = document.createElement("span");
      bg.className = "scene-year-bg";
      bg.setAttribute("aria-hidden", "true");
      bg.textContent = year.textContent.trim();
      scene.prepend(bg);
    }
  });

  if (storyMap) {
    selectChapter("houston");
    setThread("all");
  }

  const filmsTrack = document.getElementById("films-track");
  const filmsCount = document.getElementById("films-count");
  if (filmsTrack) {
    const cards = [...filmsTrack.querySelectorAll(".film-card")];
    const scrollFilms = (direction) => {
      const card = cards[0];
      const step = card ? card.getBoundingClientRect().width + 22 : 280;
      filmsTrack.scrollBy({ left: direction * step, behavior: reduceMotion ? "auto" : "smooth" });
    };
    const updateFilmsCount = () => {
      if (!filmsCount || !cards.length) return;
      const card = cards[0];
      const step = card.getBoundingClientRect().width + 22;
      const index = Math.min(cards.length, Math.max(1, Math.round(filmsTrack.scrollLeft / step) + 1));
      filmsCount.textContent = `${String(index).padStart(2, "0")} — ${String(cards.length).padStart(2, "0")} / Films`;
    };
    document.querySelectorAll("[data-films-dir]").forEach((button) => {
      button.addEventListener("click", () => scrollFilms(Number(button.dataset.filmsDir)));
    });
    filmsTrack.addEventListener("keydown", (event) => {
      if (event.key === "ArrowRight") {
        event.preventDefault();
        scrollFilms(1);
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        scrollFilms(-1);
      }
    });
    filmsTrack.addEventListener("scroll", updateFilmsCount, { passive: true });
    updateFilmsCount();
  }

  const heroMedia = document.getElementById("hero-media");
  const saveData = Boolean(navigator.connection && navigator.connection.saveData);
  if (heroMedia && !reduceMotion && !saveData) {
    const markPlaying = () => heroMedia.classList.add("is-playing");
    const failLoop = (node) => {
      node?.remove();
      heroMedia.classList.remove("is-playing");
    };

    if (HERO_LOOP.mp4 || HERO_LOOP.webm) {
      const video = document.createElement("video");
      video.className = "hero-loop";
      video.muted = true;
      video.defaultMuted = true;
      video.loop = true;
      video.playsInline = true;
      video.autoplay = true;
      video.controls = false;
      video.setAttribute("muted", "");
      video.setAttribute("playsinline", "");
      video.poster = HERO_LOOP.poster;
      if (HERO_LOOP.webm) {
        const webm = document.createElement("source");
        webm.src = HERO_LOOP.webm;
        webm.type = "video/webm";
        video.appendChild(webm);
      }
      if (HERO_LOOP.mp4) {
        const mp4 = document.createElement("source");
        mp4.src = HERO_LOOP.mp4;
        mp4.type = "video/mp4";
        video.appendChild(mp4);
      }
      video.addEventListener("playing", markPlaying);
      video.addEventListener("error", () => failLoop(video));
      heroMedia.appendChild(video);
      video.play().catch(() => failLoop(video));
    } else if (HERO_LOOP.vimeoId) {
      const frame = document.createElement("iframe");
      frame.className = "hero-loop hero-loop-frame";
      frame.src = `https://player.vimeo.com/video/${HERO_LOOP.vimeoId}?background=1&autoplay=1&muted=1&loop=1&controls=0&playsinline=1`;
      frame.title = "Producer reel background";
      frame.allow = "autoplay; fullscreen; picture-in-picture";
      frame.referrerPolicy = "strict-origin-when-cross-origin";
      frame.tabIndex = -1;
      let settled = false;
      const timer = window.setTimeout(() => {
        if (!settled) {
          window.removeEventListener("message", onMessage);
          failLoop(frame);
        }
      }, 12000);
      const tellPlayer = (method, value) => {
        frame.contentWindow?.postMessage(JSON.stringify(value ? { method, value } : { method }), "*");
      };
      const onMessage = (event) => {
        if (!String(event.origin).includes("vimeo.com")) return;
        let data = event.data;
        if (typeof data === "string") {
          try { data = JSON.parse(data); } catch { return; }
        }
        if (!data || typeof data !== "object") return;
        if (data.event === "ready") {
          tellPlayer("addEventListener", "play");
          tellPlayer("addEventListener", "playing");
          tellPlayer("addEventListener", "playProgress");
          tellPlayer("play");
        }
        if (data.event === "play" || data.event === "playing" || data.event === "playProgress") {
          settled = true;
          window.clearTimeout(timer);
          window.removeEventListener("message", onMessage);
          markPlaying();
        }
      };
      window.addEventListener("message", onMessage);
      frame.addEventListener("load", () => {
        tellPlayer("addEventListener", "play");
        tellPlayer("addEventListener", "playing");
        tellPlayer("addEventListener", "playProgress");
        tellPlayer("play");
      });
      frame.addEventListener("error", () => {
        settled = true;
        window.clearTimeout(timer);
        window.removeEventListener("message", onMessage);
        failLoop(frame);
      });
      heroMedia.appendChild(frame);
    }
  }

  const marqueeTrack = document.querySelector(".marquee-track");
  if (marqueeTrack && MARQUEE_COMPANIES.length) {
    const marks = MARQUEE_COMPANIES.map((name) => `<span>${name}</span>`).join("");
    marqueeTrack.innerHTML = marks + marks;
  }

  const updateChrome = () => {
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const progress = maxScroll > 0 ? (window.scrollY / maxScroll) * 100 : 0;
    if (progressBar) progressBar.style.width = `${progress}%`;

    const nearBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 16;
    let current = "story";
    if (nearBottom) {
      current = "connect";
    } else {
      const marker = 168;
      chapters.forEach((section) => {
        if (section.getBoundingClientRect().top <= marker) {
          current = section.dataset.rail || (section.id === "opening" ? "story" : section.id);
        }
      });
    }

    railLinks.forEach((link) => {
      link.classList.toggle("is-active", link.getAttribute("href") === `#${current}`);
    });
  };

  window.addEventListener("scroll", updateChrome, { passive: true });
  window.addEventListener("resize", updateChrome);
  updateChrome();

  const syncThemeFromViewport = () => {
    const marker = window.innerHeight * 0.38;
    let chosen = themeSections[0];
    themeSections.forEach((section) => {
      const rect = section.getBoundingClientRect();
      if (rect.top <= marker && rect.bottom > marker) chosen = section;
    });
    if (chosen) {
      const ground = chosen.dataset.ground;
      setTheme(ground === "blush" ? (chosen.dataset.themeSection === "craft" ? "craft" : "story") : "visuals");
    }
  };

  const themeObserver = new IntersectionObserver(
    () => {
      syncThemeFromViewport();
    },
    { threshold: [0, 0.01, 0.1, 0.25, 0.5, 0.75, 1] }
  );
  themeSections.forEach((section) => themeObserver.observe(section));
  window.addEventListener("scroll", syncThemeFromViewport, { passive: true });
  window.addEventListener("resize", syncThemeFromViewport);
  syncThemeFromViewport();

  const mountPlayer = (host, embed, title) => {
    if (!host || host.querySelector("iframe")) return;
    const frame = document.createElement("iframe");
    frame.src = embed;
    frame.title = title || "Video player";
    frame.loading = "lazy";
    frame.allow = "autoplay; fullscreen; picture-in-picture";
    frame.allowFullscreen = true;
    frame.referrerPolicy = "strict-origin-when-cross-origin";
    host.querySelector(".player-facade")?.remove();
    host.appendChild(frame);
  };

  document.querySelectorAll(".player").forEach((player) => {
    player.querySelector(".player-facade")?.addEventListener("click", () => {
      mountPlayer(player, player.dataset.embed, player.dataset.title);
    });
  });

  const lightbox = document.getElementById("lightbox");
  const lightboxStage = document.getElementById("lightbox-stage");
  const lightboxTitle = document.getElementById("lightbox-title");
  const lightboxWatch = document.getElementById("lightbox-watch");

  const closeLightbox = () => {
    if (!lightbox) return;
    lightbox.hidden = true;
    if (lightboxStage) lightboxStage.innerHTML = "";
    document.body.style.overflow = "";
  };

  document.querySelectorAll(".screen-tile[data-embed]").forEach((tile) => {
    tile.addEventListener("click", () => {
      if (!lightbox || !lightboxStage) return;
      lightbox.hidden = false;
      document.body.style.overflow = "hidden";
      if (lightboxTitle) lightboxTitle.textContent = tile.dataset.title || "Screening";
      if (lightboxWatch) lightboxWatch.href = tile.dataset.watch || "#";
      lightboxStage.innerHTML = "";
      const frame = document.createElement("iframe");
      frame.src = tile.dataset.embed;
      frame.title = tile.dataset.title || "Video player";
      frame.allow = "autoplay; fullscreen; picture-in-picture";
      frame.allowFullscreen = true;
      lightboxStage.appendChild(frame);
    });
  });

  document.querySelector(".lightbox-close")?.addEventListener("click", closeLightbox);
  lightbox?.addEventListener("click", (event) => {
    if (event.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeLightbox();
  });

  if (!reduceMotion) {
    document.documentElement.classList.add("motion");

    const heroName = document.getElementById("hero-name");
    if (heroName && !heroName.querySelector(".name-mask")) {
      const words = heroName.textContent.trim().split(/\s+/);
      heroName.textContent = "";
      words.forEach((word, index) => {
        const mask = document.createElement("span");
        mask.className = "name-mask";
        const inner = document.createElement("span");
        inner.className = "name-word";
        inner.textContent = word;
        mask.appendChild(inner);
        heroName.appendChild(mask);
        if (index < words.length - 1) heroName.appendChild(document.createTextNode(" "));
      });
    }

    const wrapHeading = (heading) => {
      if (!heading || heading.querySelector(".reveal-mask")) return;
      const mask = document.createElement("span");
      mask.className = "reveal-mask";
      const inner = document.createElement("span");
      inner.className = "reveal-mask-inner";
      while (heading.firstChild) inner.appendChild(heading.firstChild);
      mask.appendChild(inner);
      heading.appendChild(mask);
    };

    document.querySelectorAll(".film-scene h2, .act-card h2, .chapter h2").forEach(wrapHeading);

    requestAnimationFrame(() => {
      window.setTimeout(() => document.documentElement.classList.add("is-opened"), 180);
    });

    const motionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-in");
          motionObserver.unobserve(entry.target);
        });
      },
      { threshold: 0.01, rootMargin: "0px 0px -6% 0px" }
    );

    document.querySelectorAll(".film-scene, .act-card, .scene-visual, .player, .bts-photo, .treatment-page").forEach((el) => {
      motionObserver.observe(el);
    });
  }
})();
