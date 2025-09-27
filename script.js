// Portfolio Interactive JavaScript
document.addEventListener("DOMContentLoaded", function () {
  // Custom Cursor
  initCustomCursor();

  // Navigation
  initNavigation();

  // Scroll Animations
  initScrollAnimations();

  // Hero Animations
  initHeroAnimations();

  // Skills Animation
  initSkillsAnimation();

  // Stats Counter
  initStatsCounter();

  // Form Handler
  initFormHandler();

  // Smooth Scrolling
  initSmoothScrolling();

  // Particle Animation
  initParticleAnimation();
});

// Custom Cursor
function initCustomCursor() {
  const cursor = document.querySelector(".cursor");
  const cursorFollower = document.querySelector(".cursor-follower");

  if (!cursor || !cursorFollower) return;

  let mouseX = 0;
  let mouseY = 0;
  let cursorX = 0;
  let cursorY = 0;
  let followerX = 0;
  let followerY = 0;

  // Mouse move event
  document.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  // Animation loop
  function animateCursor() {
    // Cursor position
    cursorX += (mouseX - cursorX) * 0.9;
    cursorY += (mouseY - cursorY) * 0.9;
    cursor.style.transform = `translate(${cursorX}px, ${cursorY}px)`;

    // Follower position
    followerX += (mouseX - followerX) * 0.1;
    followerY += (mouseY - followerY) * 0.1;
    cursorFollower.style.transform = `translate(${followerX}px, ${followerY}px)`;

    requestAnimationFrame(animateCursor);
  }

  animateCursor();

  // Hover effects
  const hoverElements = document.querySelectorAll(
    "a, button, .project-card, .skill-category, .social-link"
  );

  hoverElements.forEach((element) => {
    element.addEventListener("mouseenter", () => {
      cursor.style.width = "20px";
      cursor.style.height = "20px";
      cursorFollower.style.width = "60px";
      cursorFollower.style.height = "60px";
      cursorFollower.style.borderWidth = "1px";
    });

    element.addEventListener("mouseleave", () => {
      cursor.style.width = "8px";
      cursor.style.height = "8px";
      cursorFollower.style.width = "40px";
      cursorFollower.style.height = "40px";
      cursorFollower.style.borderWidth = "2px";
    });
  });
}

// Navigation
function initNavigation() {
  const nav = document.querySelector(".nav");
  const navToggle = document.querySelector(".nav-toggle");
  const navMenu = document.querySelector(".nav-menu");
  const navLinks = document.querySelectorAll(".nav-link");

  // Mobile menu toggle
  navToggle?.addEventListener("click", () => {
    navToggle.classList.toggle("active");
    navMenu.classList.toggle("active");
    document.body.style.overflow = navMenu.classList.contains("active")
      ? "hidden"
      : "";
  });

  // Close mobile menu on link click
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      navToggle.classList.remove("active");
      navMenu.classList.remove("active");
      document.body.style.overflow = "";
    });
  });

  // Navbar scroll effect
  let lastScroll = 0;
  window.addEventListener("scroll", () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 100) {
      nav.style.background = "rgba(0, 0, 0, 0.95)";
      nav.style.backdropFilter = "blur(20px)";
    } else {
      nav.style.background = "rgba(0, 0, 0, 0.9)";
      nav.style.backdropFilter = "blur(10px)";
    }

    // Hide/show navbar on scroll
    if (currentScroll > lastScroll && currentScroll > 100) {
      nav.style.transform = "translateY(-100%)";
    } else {
      nav.style.transform = "translateY(0)";
    }

    lastScroll = currentScroll;
  });
}

// Scroll Animations
function initScrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -100px 0px",
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const delay = entry.target.dataset.delay || 0;
        setTimeout(() => {
          entry.target.classList.add("animate");
        }, delay * 1000);
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Observe all elements with data-animate attribute
  document.querySelectorAll("[data-animate]").forEach((el) => {
    observer.observe(el);
  });
}

// Hero Animations
function initHeroAnimations() {
  // Typing animation
  const typingText = document.querySelector(".typing-text");
  if (typingText) {
    const text = typingText.dataset.text;
    let index = 0;

    function typeText() {
      if (index < text.length) {
        typingText.textContent = text.slice(0, index + 1);
        index++;
        setTimeout(typeText, 100);
      }
    }

    setTimeout(typeText, 1000);
  }

  // Glitch effect trigger
  const glitchElement = document.querySelector(".glitch");
  if (glitchElement) {
    setInterval(() => {
      if (Math.random() < 0.1) {
        glitchElement.style.animation = "none";
        setTimeout(() => {
          glitchElement.style.animation = "glitch 2s infinite";
        }, 100);
      }
    }, 3000);
  }
}

// Skills Animation
function initSkillsAnimation() {
  const skillBars = document.querySelectorAll(".skill-progress");

  const skillsObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const skillBar = entry.target;
          const targetWidth = skillBar.dataset.width;

          setTimeout(() => {
            skillBar.style.width = `${targetWidth}%`;
          }, Math.random() * 500);

          skillsObserver.unobserve(skillBar);
        }
      });
    },
    { threshold: 0.5 }
  );

  skillBars.forEach((bar) => skillsObserver.observe(bar));
}

// Stats Counter
function initStatsCounter() {
  const statNumbers = document.querySelectorAll(".stat-number");

  const statsObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const stat = entry.target;
          const target = parseInt(stat.dataset.count);
          let current = 0;

          const increment = target / 50;
          const timer = setInterval(() => {
            current += increment;
            stat.textContent = Math.floor(current);

            if (current >= target) {
              stat.textContent = target;
              clearInterval(timer);
            }
          }, 40);

          statsObserver.unobserve(stat);
        }
      });
    },
    { threshold: 0.5 }
  );

  statNumbers.forEach((stat) => statsObserver.observe(stat));
}

// Form Handler
function initFormHandler() {
  const contactForm = document.querySelector(".contact-form");
  const formInputs = document.querySelectorAll(".form-input");

  // Input animation and validation
  formInputs.forEach((input) => {
    input.addEventListener("focus", () => {
      input.parentElement.classList.add("focused");
    });

    input.addEventListener("blur", () => {
      if (!input.value) {
        input.parentElement.classList.remove("focused");
      }
    });

    input.addEventListener("input", () => {
      if (input.value) {
        input.classList.add("valid");
      } else {
        input.classList.remove("valid");
      }
    });
  });

  // Form submission
  contactForm?.addEventListener("submit", (e) => {
    e.preventDefault();

    // Add loading state
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = "Sending...";
    submitBtn.disabled = true;

    // Simulate form submission
    setTimeout(() => {
      // Reset form
      contactForm.reset();
      formInputs.forEach((input) => {
        input.classList.remove("valid");
        input.parentElement.classList.remove("focused");
      });

      // Reset button
      submitBtn.textContent = "Message Sent!";
      submitBtn.style.background = "var(--neon-green)";
      submitBtn.style.color = "var(--primary-black)";

      setTimeout(() => {
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
        submitBtn.style.background = "";
        submitBtn.style.color = "";
      }, 3000);
    }, 2000);
  });
}

// Smooth Scrolling
function initSmoothScrolling() {
  // Scroll to section function
  window.scrollToSection = function (sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
      const offsetTop = section.offsetTop - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: "smooth",
      });
    }
  };

  // Navigation links smooth scroll
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute("href"));
      if (target) {
        const offsetTop = target.offsetTop - 80;
        window.scrollTo({
          top: offsetTop,
          behavior: "smooth",
        });
      }
    });
  });
}

// Particle Animation
function initParticleAnimation() {
  const particles = document.querySelector(".particles");
  if (!particles) return;

  // Create floating particles
  for (let i = 0; i < 50; i++) {
    const particle = document.createElement("div");
    particle.className = "particle";
    particle.style.cssText = `
            position: absolute;
            width: ${Math.random() * 4 + 1}px;
            height: ${Math.random() * 4 + 1}px;
            background: var(--neon-green);
            border-radius: 50%;
            opacity: ${Math.random() * 0.5 + 0.2};
            animation: particleMove ${Math.random() * 20 + 10}s linear infinite;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
        `;
    particles.appendChild(particle);
  }

  // Add particle animation keyframes
  const style = document.createElement("style");
  style.textContent = `
        @keyframes particleMove {
            0% {
                transform: translateY(0) translateX(0);
                opacity: 0;
            }
            10% {
                opacity: 1;
            }
            90% {
                opacity: 1;
            }
            100% {
                transform: translateY(-100vh) translateX(${
                  Math.random() * 200 - 100
                }px);
                opacity: 0;
            }
        }
    `;
  document.head.appendChild(style);
}

// Additional Interactive Features

// Parallax effect
window.addEventListener("scroll", () => {
  const scrolled = window.pageYOffset;
  const parallaxElements = document.querySelectorAll(
    ".hero-visual, .code-block"
  );

  parallaxElements.forEach((element) => {
    const speed = 0.5;
    element.style.transform = `translateY(${scrolled * speed}px)`;
  });
});

// Dynamic theme accent
function createDynamicAccent() {
  let hue = 120; // Starting hue for green

  setInterval(() => {
    hue = (hue + 1) % 360;
    const newColor = `hsl(${hue}, 100%, 50%)`;

    // Only change if it's still in the green spectrum
    if (hue >= 100 && hue <= 140) {
      document.documentElement.style.setProperty("--neon-green", newColor);
    }
  }, 100);
}

// Mouse trail effect
function createMouseTrail() {
  const trail = [];
  const maxTrailLength = 20;

  document.addEventListener("mousemove", (e) => {
    trail.push({ x: e.clientX, y: e.clientY, life: maxTrailLength });

    if (trail.length > maxTrailLength) {
      trail.shift();
    }

    // Update existing trail points
    trail.forEach((point) => {
      point.life--;
    });

    // Remove dead trail points
    for (let i = trail.length - 1; i >= 0; i--) {
      if (trail[i].life <= 0) {
        trail.splice(i, 1);
      }
    }

    renderTrail();
  });

  function renderTrail() {
    // Remove existing trail elements
    document.querySelectorAll(".trail-point").forEach((el) => el.remove());

    trail.forEach((point, index) => {
      const trailPoint = document.createElement("div");
      trailPoint.className = "trail-point";
      trailPoint.style.cssText = `
                position: fixed;
                width: ${point.life / 2}px;
                height: ${point.life / 2}px;
                background: var(--neon-green);
                border-radius: 50%;
                left: ${point.x}px;
                top: ${point.y}px;
                opacity: ${point.life / maxTrailLength};
                pointer-events: none;
                z-index: 9998;
                transform: translate(-50%, -50%);
            `;
      document.body.appendChild(trailPoint);
    });
  }
}

// Initialize additional features
setTimeout(() => {
  // Only enable on non-mobile devices
  if (window.innerWidth > 768) {
    createMouseTrail();
  }
}, 1000);

// Project card 3D effect
document.querySelectorAll(".project-card").forEach((card) => {
  card.addEventListener("mousemove", (e) => {
    if (window.innerWidth <= 768) return;

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = (y - centerY) / 10;
    const rotateY = (centerX - x) / 10;

    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(10px)`;
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform =
      "perspective(1000px) rotateX(0) rotateY(0) translateZ(0)";
  });
});

// Code block syntax highlighting animation
function animateCodeSyntax() {
  const codeElements = document.querySelectorAll(".code-content code");

  codeElements.forEach((code) => {
    const text = code.innerHTML;
    code.innerHTML = "";

    let i = 0;
    function typeCode() {
      if (i < text.length) {
        code.innerHTML = text.slice(0, i + 1);
        i++;
        setTimeout(typeCode, 50);
      }
    }

    // Start typing when code block comes into view
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setTimeout(typeCode, 1000);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );

    observer.observe(code);
  });
}

// Initialize code animation
animateCodeSyntax();

// Window resize handler
window.addEventListener("resize", () => {
  // Reinitialize cursor on mobile/desktop switch
  if (window.innerWidth <= 768) {
    document.querySelectorAll(".trail-point").forEach((el) => el.remove());
  }
});

// Easter egg - Konami code
let konamiCode = "";
const konamiSequence =
  "ArrowUpArrowUpArrowDownArrowDownArrowLeftArrowRightArrowLeftArrowRightKeyBKeyA";

document.addEventListener("keydown", (e) => {
  konamiCode += e.code;

  if (konamiCode.length > konamiSequence.length) {
    konamiCode = konamiCode.slice(-konamiSequence.length);
  }

  if (konamiCode === konamiSequence) {
    // Activate party mode
    document.body.style.animation = "rainbow 2s infinite";

    const style = document.createElement("style");
    style.textContent = `
            @keyframes rainbow {
                0% { filter: hue-rotate(0deg); }
                100% { filter: hue-rotate(360deg); }
            }
        `;
    document.head.appendChild(style);

    setTimeout(() => {
      document.body.style.animation = "";
      style.remove();
    }, 10000);

    konamiCode = "";
  }
});

// Performance optimization
function optimizeAnimations() {
  let ticking = false;

  function updateAnimations() {
    // Batch DOM updates here
    ticking = false;
  }

  window.addEventListener("scroll", () => {
    if (!ticking) {
      requestAnimationFrame(updateAnimations);
      ticking = true;
    }
  });
}

optimizeAnimations();
