// Mobile Navigation Toggle & Scroll Reveal
document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".nav-links");

  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      nav.classList.toggle("open");
      const expanded = nav.classList.contains("open");
      toggle.setAttribute("aria-expanded", expanded);
    });
  }

  // Subtle scroll reveal
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && reveals.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    reveals.forEach((el) => observer.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("is-visible"));
  }

  // Interactive Growth System Tabs
  const tabs = document.querySelectorAll(".pillar-tab");
  const panels = document.querySelectorAll(".pillar-panel");
  if (tabs.length && panels.length) {
    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const target = tab.getAttribute("data-target");
        tabs.forEach((t) => t.classList.remove("active"));
        panels.forEach((p) => p.classList.remove("active"));
        tab.classList.add("active");
        const activePanel = document.getElementById(target);
        if (activePanel) activePanel.classList.add("active");
      });
    });
  }

  // Client Modal Popup
  const modal = document.getElementById("client-modal");
  const modalTitle = document.getElementById("modal-client-title");
  const modalIndustry = document.getElementById("modal-client-industry");
  const modalNotes = document.getElementById("modal-client-notes");
  const modalClose = document.getElementById("modal-close-btn");

  if (modal && modalTitle && modalIndustry && modalNotes) {
    document.querySelectorAll(".client-slide").forEach((card) => {
      card.style.cursor = "pointer";
      card.addEventListener("click", () => {
        const name = card.getAttribute("data-client") || card.querySelector("h4")?.textContent || "";
        const industry = card.getAttribute("data-industry") || card.querySelector(".work-meta")?.textContent || "";
        const notes = card.getAttribute("data-notes") || "[Placeholder: Short project notes, challenge, approach, and results for " + name + ".]";
        modalTitle.textContent = name;
        modalIndustry.textContent = industry;
        modalNotes.textContent = notes;
        modal.classList.add("open");
      });
    });

    const closeModal = () => modal.classList.remove("open");
    if (modalClose) modalClose.addEventListener("click", closeModal);
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeModal();
    });
  }

  // Testimonial Slider (auto-slides every 2s, pauses on hover)
  const tSlider = document.querySelector(".testimonial-slider");
  const tTrack = document.getElementById("testimonial-track");
  const tPrev = document.getElementById("t-prev");
  const tNext = document.getElementById("t-next");
  if (tTrack && tPrev && tNext) {
    let tIndex = 0;
    const totalSlides = tTrack.children.length;
    const updateSlider = () => {
      tTrack.style.transform = `translateX(-${tIndex * 100}%)`;
    };
    const nextSlide = () => {
      tIndex = (tIndex + 1) % totalSlides;
      updateSlider();
    };
    tNext.addEventListener("click", nextSlide);
    tPrev.addEventListener("click", () => {
      tIndex = (tIndex - 1 + totalSlides) % totalSlides;
      updateSlider();
    });

    let autoSlide = setInterval(nextSlide, 2000);
    if (tSlider) {
      tSlider.addEventListener("mouseenter", () => clearInterval(autoSlide));
      tSlider.addEventListener("mouseleave", () => {
        autoSlide = setInterval(nextSlide, 2000);
      });
    }
  }

  // Contact form handler (static preview)
  const form = document.getElementById("scalesy-contact-form");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const status = document.getElementById("form-status");
      if (status) {
        status.textContent =
          "Thank you for reaching out. Your enquiry has been recorded — we will respond shortly.";
        status.style.display = "block";
      }
      form.reset();
    });
  }
});
