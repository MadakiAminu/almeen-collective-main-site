(() => {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  document.documentElement.classList.add("js-ready");

  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");
  const closeMenu = () => {
    menuButton?.setAttribute("aria-expanded", "false");
    menuButton?.setAttribute("aria-label", "Open navigation");
    nav?.classList.remove("is-open");
  };

  menuButton?.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
    nav?.classList.toggle("is-open", !isOpen);
  });
  nav?.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
  window.addEventListener("resize", () => {
    if (window.innerWidth > 760) closeMenu();
  });

  const progress = document.querySelector("#scroll-progress");
  const updateProgress = () => {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const amount = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
    if (progress) progress.style.width = `${amount}%`;
  };
  window.addEventListener("scroll", updateProgress, { passive: true });
  updateProgress();

  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reducedMotion.matches) {
    const observer = new IntersectionObserver((entries, activeObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          activeObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });
    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  }

  const serviceInfo = {
    humanitarian: {
      kicker: "01 / PEOPLE & IMPACT",
      title: "Humanitarian consulting",
      description: "We partner with humanitarian and development organisations to turn local knowledge into stronger programmes, clearer decisions and better outcomes for the people they serve.",
      list: ["Humanitarian research and needs assessments", "Documentation, learning and evaluation", "Documentary productions rooted in lived experience"],
      request: "Humanitarian consulting & documentation"
    },
    research: {
      kicker: "02 / INSIGHT & DISCOVERY",
      title: "Research & development",
      description: "We investigate what is changing, what is missing and where a new approach can create value, then help turn those findings into something teams can use.",
      list: ["Research design and discovery", "Learning, evaluation and documentation", "Practical innovation and development"],
      request: "Research & development"
    },
    media: {
      kicker: "03 / STORY & CULTURE",
      title: "Advertising & media",
      description: "From first spark to final frame, we make media with a point of view for artists, producers, cinemas, health, government, and public and private enterprises.",
      list: ["Brand campaigns and advertising", "Film, video and documentary production", "Music, podcasts and artist promotion"],
      request: "Advertising, media & artist promotion"
    },
    digital: {
      kicker: "04 / SYSTEMS & CONNECTION",
      title: "Digital solutions",
      description: "We design digital experiences and learning platforms that help people access knowledge, build skills and take their next step.",
      list: ["Learning platforms and digital learning", "Digital content and knowledge products", "Interactive digital experiences"],
      request: "Digital solutions & learning platforms"
    },
    academy: {
      kicker: "05 / LEARNING & GROWTH",
      title: "Training academy",
      description: "A flexible learning hub for creative minds, changemakers and organisations ready to grow through practical sessions and purposeful content.",
      list: ["Workshops and masterclasses", "Digital learning programmes", "Team training and development"],
      request: "Training academy & team learning"
    },
    ip: {
      kicker: "06 / ORIGINAL & IMAGINED",
      title: "Creative IP & storytelling",
      description: "We create stories and formats with the heart to connect and the imagination to travel across media.",
      list: ["Novels and motivational books", "Comics and character universes", "Original songs, podcasts, media videos and documentary productions"],
      request: "Original IP, books, comics & storytelling"
    }
  };

  const dialog = document.querySelector("#service-dialog");
  const dialogKicker = document.querySelector("#dialog-kicker");
  const dialogTitle = document.querySelector("#dialog-title");
  const dialogDescription = document.querySelector("#dialog-description");
  const dialogList = document.querySelector("#dialog-list");
  const dialogCta = document.querySelector("#dialog-cta");
  const closeDialog = () => dialog?.close();

  document.querySelectorAll("[data-open-service]").forEach((button) => {
    button.addEventListener("click", () => {
      const item = serviceInfo[button.dataset.openService];
      if (!item || !dialog) return;
      dialogKicker.textContent = item.kicker;
      dialogTitle.textContent = item.title;
      dialogDescription.textContent = item.description;
      dialogList.replaceChildren(...item.list.map((text) => {
        const li = document.createElement("li");
        li.textContent = text;
        return li;
      }));
      dialogCta.dataset.prefill = item.request;
      if (typeof dialog.showModal === "function") dialog.showModal();
    });
  });
  document.querySelector("#dialog-close")?.addEventListener("click", closeDialog);
  dialog?.addEventListener("click", (event) => {
    if (event.target === dialog) closeDialog();
  });
  dialogCta?.addEventListener("click", closeDialog);

  document.addEventListener("click", (event) => {
    const link = event.target.closest("[data-prefill]");
    if (!link) return;
    const select = document.querySelector("#service-request select[name='service']");
    const wanted = link.dataset.prefill;
    if (!select || !wanted) return;
    const match = [...select.options].find((option) => option.value === wanted || option.textContent.trim() === wanted);
    if (match) select.value = match.value;
  });

  document.querySelectorAll("[data-filter]").forEach((button) => {
    button.addEventListener("click", () => {
      const filter = button.dataset.filter;
      document.querySelectorAll("[data-filter]").forEach((candidate) => {
        const active = candidate === button;
        candidate.classList.toggle("is-active", active);
        candidate.setAttribute("aria-pressed", String(active));
      });
      document.querySelectorAll(".project-card[data-category]").forEach((card) => {
        card.hidden = filter !== "all" && card.dataset.category !== filter;
      });
    });
  });

  const form = document.querySelector("#service-request");
  const result = document.querySelector("#form-result");
  const message = document.querySelector("#form-message");
  let requestText = "";

  form?.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const fields = new FormData(form);
    const organisation = fields.get("organization")?.toString().trim();
    const lines = [
      "ALMEEN COLLECTIVE — PROJECT REQUEST",
      "",
      `Name: ${fields.get("name")}`,
      `Work email: ${fields.get("email")}`,
      ...(organisation ? [`Organisation: ${organisation}`] : []),
      `Service: ${fields.get("service")}`,
      "",
      "Project brief:",
      fields.get("brief")?.toString().trim() || ""
    ];
    requestText = lines.join("\n");
    result.hidden = false;
    message.textContent = "Your project brief is ready. Copy it or download it from this device.";
    result.scrollIntoView({ behavior: reducedMotion.matches ? "auto" : "smooth", block: "nearest" });
  });

  document.querySelector("#copy-brief")?.addEventListener("click", async (event) => {
    if (!requestText) return;
    const button = event.currentTarget;
    try {
      await navigator.clipboard.writeText(requestText);
      button.textContent = "Copied to clipboard";
    } catch {
      const temporary = document.createElement("textarea");
      temporary.value = requestText;
      temporary.setAttribute("readonly", "");
      temporary.style.position = "fixed";
      temporary.style.opacity = "0";
      document.body.append(temporary);
      temporary.select();
      const copied = document.execCommand("copy");
      temporary.remove();
      button.textContent = copied ? "Copied to clipboard" : "Select and copy manually";
    }
  });

  document.querySelector("#download-brief")?.addEventListener("click", () => {
    if (!requestText) return;
    const file = new Blob([requestText], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(file);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "almeen-project-request.txt";
    anchor.click();
    URL.revokeObjectURL(url);
  });

  if (window.matchMedia("(hover: hover) and (pointer: fine)").matches && !reducedMotion.matches) {
    const cursorGlow = document.querySelector(".cursor-glow");
    window.addEventListener("pointermove", (event) => {
      cursorGlow?.style.setProperty("left", `${event.clientX}px`);
      cursorGlow?.style.setProperty("top", `${event.clientY}px`);
    }, { passive: true });
    const visual = document.querySelector(".hero-visual");
    const frame = visual?.querySelector(".hero-image-frame");
    visual?.addEventListener("pointermove", (event) => {
      const bounds = visual.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - .5;
      const y = (event.clientY - bounds.top) / bounds.height - .5;
      frame?.style.setProperty("--tilt-x", `${-y * 4}deg`);
      frame?.style.setProperty("--tilt-y", `${x * 5}deg`);
    });
    visual?.addEventListener("pointerleave", () => {
      frame?.style.setProperty("--tilt-x", "0deg");
      frame?.style.setProperty("--tilt-y", "0deg");
    });
  }

  const year = document.querySelector("#year");
  if (year) year.textContent = String(new Date().getFullYear());
})();

