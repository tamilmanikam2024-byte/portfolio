const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");
    });
  });
}

const backToHomeButton = document.querySelector(".site-header .nav-portfolio[href='index.html']");
if (backToHomeButton) {
  let isExiting = false;
  backToHomeButton.addEventListener("click", (event) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (isExiting) return;

    isExiting = true;
    backToHomeButton.classList.add("is-exiting");
    window.setTimeout(() => window.location.assign(backToHomeButton.href), 300);
  });
}

const year = document.getElementById("year");
if (year) {
  year.textContent = new Date().getFullYear();
}

document.documentElement.classList.add("js");
document.addEventListener("visibilitychange", () => {
  document.documentElement.classList.toggle("page-hidden", document.hidden);
});

const revealTargets = document.querySelectorAll(
  ".section-heading, .about-grid, .education-card, .tool-card, .technical-category, .project-card, .certificate-card, .workshop-card, .internship-card, .github-profile-card, .repository-card, .contact-inner"
);

revealTargets.forEach((element) => element.classList.add("reveal"));
document.querySelectorAll(".tool-card, .education-card, .project-card, .certificate-card, .technical-category").forEach((element, index) => {
  element.style.setProperty("--reveal-delay", `${(index % 4) * 70}ms`);
});

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  revealTargets.forEach((element) => revealObserver.observe(element));
} else {
  revealTargets.forEach((element) => element.classList.add("visible"));
}

const sections = document.querySelectorAll("main section[id]");
const navLinksList = document.querySelectorAll(".nav-links a[href^='#']");

if ("IntersectionObserver" in window) {
  const navObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        navLinksList.forEach((link) => {
          link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
        });
      });
    },
    { rootMargin: "-35% 0px -55%", threshold: 0 }
  );
  sections.forEach((section) => navObserver.observe(section));
}

const contactForm = document.getElementById("contactForm");

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(contactForm);
    const recipient = contactForm.dataset.recipient;
    const subject = `[Portfolio] ${formData.get("subject")}`;
    const body = [
      `Name: ${formData.get("name")}`,
      `Email: ${formData.get("email")}`,
      "",
      String(formData.get("message"))
    ].join("\n");
    const mailto = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    window.location.href = mailto;
  });
}

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const touchOrSmallScreen = window.matchMedia("(pointer: coarse), (max-width: 700px)").matches;

const motionSections = document.querySelectorAll("[data-motion]");
if ("IntersectionObserver" in window) {
  const motionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        entry.target.classList.toggle("motion-paused", !entry.isIntersecting);
      });
    },
    { rootMargin: "120px 0px 120px" }
  );
  motionSections.forEach((section) => motionObserver.observe(section));
}

const phaseOneLanding = document.querySelector(".phase-one .landing");
const phaseOnePortrait = document.querySelector(".phase-one .portrait-frame");
const hologram = document.querySelector(".ai-hologram");

if (!reducedMotion && !touchOrSmallScreen && phaseOneLanding && phaseOnePortrait && hologram) {
  let pointerX = 0;
  let pointerY = 0;
  let parallaxFrame = 0;

  phaseOneLanding.addEventListener("pointermove", (event) => {
    const bounds = phaseOneLanding.getBoundingClientRect();
    pointerX = (event.clientX - bounds.left) / bounds.width - 0.5;
    pointerY = (event.clientY - bounds.top) / bounds.height - 0.5;
    if (parallaxFrame) return;

    parallaxFrame = requestAnimationFrame(() => {
      phaseOnePortrait.style.setProperty("--tilt-x", `${pointerX * 5}deg`);
      phaseOnePortrait.style.setProperty("--tilt-y", `${pointerY * -5}deg`);
      hologram.style.transform = `translate3d(${pointerX * 14}px, ${pointerY * 14}px, 0)`;
      parallaxFrame = 0;
    });
  }, { passive: true });

  phaseOneLanding.addEventListener("pointerleave", () => {
    phaseOnePortrait.style.setProperty("--tilt-x", "0deg");
    phaseOnePortrait.style.setProperty("--tilt-y", "0deg");
    hologram.style.transform = "";
  });
}

const explorePortfolioButton = document.getElementById("explorePortfolio");
const loadingScreen = document.getElementById("loadingScreen");

if (explorePortfolioButton && loadingScreen) {
  const loadingMessage = document.getElementById("loadingMessage");
  const loadingProgressBar = document.getElementById("loadingProgressBar");
  const loadingPercentage = document.getElementById("loadingPercentage");
  const loadingProgress = loadingScreen.querySelector('[role="progressbar"]');
  const messages = [
    "Welcome to my digital space...",
    "Exploring my journey...",
    "Loading my portfolio...",
    "Almost ready..."
  ];
  let isTransitioning = false;

  explorePortfolioButton.addEventListener("click", () => {
    if (isTransitioning) return;
    isTransitioning = true;
    explorePortfolioButton.disabled = true;
    explorePortfolioButton.setAttribute("aria-busy", "true");
    loadingScreen.hidden = false;
    loadingScreen.setAttribute("aria-hidden", "false");
    document.body.classList.add("is-loading");

    const duration = reducedMotion ? 2600 : 5200;
    const messageInterval = duration / messages.length;
    const startTime = performance.now();
    let lastMessageIndex = -1;

    const update = (time) => {
      const elapsed = Math.max(0, Math.min(duration, time - startTime));
      const progress = elapsed / duration;
      const easedProgress = 1 - Math.pow(1 - progress, 2);
      const percentage = Math.min(100, Math.floor(easedProgress * 100));
      const messageIndex = Math.min(messages.length - 1, Math.floor(elapsed / messageInterval));

      loadingProgressBar.style.transform = `scaleX(${easedProgress})`;
      loadingPercentage.textContent = String(percentage).padStart(2, "0");
      loadingProgress.setAttribute("aria-valuenow", String(percentage));

      if (messageIndex !== lastMessageIndex) {
        loadingMessage.classList.remove("is-visible");
        window.setTimeout(() => {
          loadingMessage.textContent = messages[messageIndex];
          loadingMessage.classList.add("is-visible");
        }, 100);
        lastMessageIndex = messageIndex;
      }

      if (progress < 1) {
        window.requestAnimationFrame(update);
        return;
      }

      loadingProgressBar.style.transform = "scaleX(1)";
      loadingPercentage.textContent = "100";
      loadingProgress.setAttribute("aria-valuenow", "100");
      document.body.classList.add("phase-exit");
      window.setTimeout(() => window.location.assign("portfolio.html"), 520);
    };

    window.requestAnimationFrame(update);
  });
}

const typingTarget = document.querySelector("[data-typing]");
if (typingTarget) {
  const words = typingTarget.dataset.words.split(",");
  const reducedTypingMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!reducedTypingMotion && words.length > 1) {
    let wordIndex = 0;
    let characterIndex = words[0].length;
    let deleting = true;

    const typeNextCharacter = () => {
      const word = words[wordIndex];
      characterIndex += deleting ? -1 : 1;
      typingTarget.textContent = word.slice(0, characterIndex);

      let delay = deleting ? 42 : 82;
      if (characterIndex === 0) {
        deleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        delay = 300;
      } else if (characterIndex === words[wordIndex].length) {
        deleting = true;
        delay = 1500;
      }
      window.setTimeout(typeNextCharacter, delay);
    };

    window.setTimeout(typeNextCharacter, 1700);
  }
}

const scrollProgress = document.createElement("div");
scrollProgress.className = "scroll-progress";
scrollProgress.setAttribute("aria-hidden", "true");
document.body.append(scrollProgress);

let progressFrame = 0;
const updateScrollProgress = () => {
  if (progressFrame) return;
  progressFrame = requestAnimationFrame(() => {
    const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollableHeight > 0 ? window.scrollY / scrollableHeight : 0;
    scrollProgress.style.transform = `scaleX(${progress})`;
    progressFrame = 0;
  });
};
window.addEventListener("scroll", updateScrollProgress, { passive: true });
updateScrollProgress();

if (window.matchMedia("(hover: hover) and (pointer: fine) and (min-width: 900px)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const cursorGlow = document.createElement("div");
  cursorGlow.className = "cursor-glow";
  cursorGlow.setAttribute("aria-hidden", "true");
  document.body.append(cursorGlow);

  window.addEventListener("pointermove", (event) => {
    cursorGlow.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`;
    cursorGlow.classList.add("cursor-glow-visible");
  }, { passive: true });
  document.addEventListener("pointerleave", () => cursorGlow.classList.remove("cursor-glow-visible"));
  document.querySelectorAll("a, button").forEach((element) => {
    element.addEventListener("pointerenter", () => cursorGlow.classList.add("cursor-glow-active"));
    element.addEventListener("pointerleave", () => cursorGlow.classList.remove("cursor-glow-active"));
  });
}

document.querySelectorAll(".particle-portrait").forEach((canvas) => {
  const frame = canvas.closest(".portrait-frame");
  const image = frame && frame.querySelector("img");
  if (!frame || !image) return;

  const context = canvas.getContext("2d", { alpha: true });
  if (!context) return;

  let particles = [];
  let width = 0;
  let height = 0;
  let pixelRatio = 1;
  let animationFrame = 0;
  let startTime = 0;
  let pointerX = -1000;
  let pointerY = -1000;
  let isVisible = !("IntersectionObserver" in window);

  const preparePortrait = () => {
    if (!image.complete || !image.naturalWidth) return;
    const bounds = frame.getBoundingClientRect();
    if (!bounds.width || !bounds.height) return;

    width = bounds.width;
    height = bounds.height;
    pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = Math.round(width * pixelRatio);
    canvas.height = Math.round(height * pixelRatio);

    const sampleCanvas = document.createElement("canvas");
    const sampleContext = sampleCanvas.getContext("2d", { willReadFrequently: true });
    if (!sampleContext) return;
    const sampleWidth = touchOrSmallScreen ? 90 : 140;
    const sampleHeight = Math.round(sampleWidth * height / width);
    sampleCanvas.width = sampleWidth;
    sampleCanvas.height = sampleHeight;

    const sourceRatio = image.naturalWidth / image.naturalHeight;
    const targetRatio = width / height;
    let sx = 0;
    let sy = 0;
    let sw = image.naturalWidth;
    let sh = image.naturalHeight;
    if (sourceRatio > targetRatio) {
      sw = image.naturalHeight * targetRatio;
      sx = (image.naturalWidth - sw) / 2;
    } else {
      sh = image.naturalWidth / targetRatio;
      sy = (image.naturalHeight - sh) * 0.18;
    }

    sampleContext.drawImage(image, sx, sy, sw, sh, 0, 0, sampleWidth, sampleHeight);
    const { data } = sampleContext.getImageData(0, 0, sampleWidth, sampleHeight);
    particles = [];
    const step = 4;
    for (let y = 0; y < sampleHeight; y += step) {
      for (let x = 0; x < sampleWidth; x += step) {
        const pixel = (y * sampleWidth + x) * 4;
        const luminance = (data[pixel] * 0.2126 + data[pixel + 1] * 0.7152 + data[pixel + 2] * 0.0722) / 255;
        const seed = Math.sin((x + 1) * 127.1 + (y + 1) * 311.7) * 43758.5453;
        particles.push({
          x: (x + 0.5) * width / sampleWidth,
          y: (y + 0.5) * height / sampleHeight,
          radius: 0.55 + luminance * (touchOrSmallScreen ? 1.05 : 1.35),
          alpha: 0.1 + luminance * 0.88,
          offsetX: ((seed - Math.floor(seed)) - 0.5) * 100,
          offsetY: ((Math.sin(seed) + 1) / 2 - 0.5) * 100
        });
      }
    }
    frame.classList.add("canvas-active");
    startTime = performance.now();
    drawPortrait(startTime);
  };

  const drawPortrait = (time) => {
    context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    context.clearRect(0, 0, width, height);
    const assembly = reducedMotion ? 1 : Math.min(1, (time - startTime) / 1350);
    const ease = 1 - Math.pow(1 - assembly, 3);
    const shimmer = reducedMotion ? 1 : 0.94 + Math.sin(time / 730) * 0.06;
    const interaction = !touchOrSmallScreen && assembly >= 1;

    for (const particle of particles) {
      let x = particle.x + particle.offsetX * (1 - ease);
      let y = particle.y + particle.offsetY * (1 - ease);
      if (interaction) {
        const dx = x - pointerX;
        const dy = y - pointerY;
        const distance = Math.sqrt(dx * dx + dy * dy);
        if (distance > 0 && distance < 95) {
          const force = (1 - distance / 95) * 8;
          x += dx / distance * force;
          y += dy / distance * force;
        }
      }
      context.beginPath();
      context.fillStyle = `rgba(91, ${Math.round(147 + particle.alpha * 70)}, 255, ${particle.alpha * shimmer})`;
      context.arc(x, y, particle.radius, 0, Math.PI * 2);
      context.fill();
    }

    if (interaction && pointerX > -900) {
      const glow = context.createRadialGradient(pointerX, pointerY, 0, pointerX, pointerY, 92);
      glow.addColorStop(0, "rgba(6,182,212,.12)");
      glow.addColorStop(1, "rgba(6,182,212,0)");
      context.fillStyle = glow;
      context.fillRect(pointerX - 92, pointerY - 92, 184, 184);
    }
    if (!reducedMotion && !document.hidden && isVisible) animationFrame = requestAnimationFrame(drawPortrait);
  };

  if (!touchOrSmallScreen) {
    frame.addEventListener("pointermove", (event) => {
      const bounds = frame.getBoundingClientRect();
      pointerX = event.clientX - bounds.left;
      pointerY = event.clientY - bounds.top;
    });
    frame.addEventListener("pointerleave", () => {
      pointerX = -1000;
      pointerY = -1000;
    });
  }

  image.addEventListener("load", preparePortrait, { once: true });
  if (image.complete) preparePortrait();

  if ("IntersectionObserver" in window) {
    const portraitObserver = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
      if (isVisible && !reducedMotion && !document.hidden && particles.length) {
        animationFrame = requestAnimationFrame(drawPortrait);
      } else {
        cancelAnimationFrame(animationFrame);
        animationFrame = 0;
      }
    });
    portraitObserver.observe(frame);
  }

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      cancelAnimationFrame(animationFrame);
      animationFrame = 0;
    } else if (!reducedMotion && isVisible && particles.length) {
      animationFrame = requestAnimationFrame(drawPortrait);
    }
  });
  window.addEventListener("resize", () => {
    cancelAnimationFrame(animationFrame);
    preparePortrait();
  });
});

if (!reducedMotion && !touchOrSmallScreen) {
  document.querySelectorAll(".project-card").forEach((card) => {
    card.addEventListener("pointermove", (event) => {
      const bounds = card.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - 0.5;
      const y = (event.clientY - bounds.top) / bounds.height - 0.5;
      card.style.setProperty("--pointer-x", `${(x + 0.5) * 100}%`);
      card.style.setProperty("--pointer-y", `${(y + 0.5) * 100}%`);
      card.style.transform = `perspective(900px) rotateY(${x * 5}deg) rotateX(${-y * 5}deg) translateY(-3px)`;
    });
    card.addEventListener("pointerleave", () => {
      card.style.transform = "";
      card.style.removeProperty("--pointer-x");
      card.style.removeProperty("--pointer-y");
    });
  });
}
