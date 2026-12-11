(() => {
  const root = document.documentElement;
  const langToggle = document.getElementById("lang-toggle");
  const themeToggle = document.getElementById("theme-toggle");
  const abstractBtn = document.getElementById("toggle-abstract");
  const abstractDrawer = document.getElementById("abstract-drawer");
  const copyBibtexBtn = document.getElementById("copy-bibtex");
  const bibtexSource = document.getElementById("bibtex-source");

  // 1. Language Initialization (?lang=zh | localStorage | browser hint defaults to EN for global academic SEO)
  const params = new URLSearchParams(window.location.search);
  const urlLang = params.get("lang");
  const savedLang = localStorage.getItem("preferred-lang");
  const initialLang = (urlLang === "zh" || urlLang === "en")
    ? urlLang
    : (savedLang === "zh" || savedLang === "en" ? savedLang : "en");

  function setLang(lang) {
    root.setAttribute("data-lang", lang);
    root.setAttribute("lang", lang === "zh" ? "zh-CN" : "en");
    localStorage.setItem("preferred-lang", lang);
  }
  setLang(initialLang);

  if (langToggle) {
    langToggle.addEventListener("click", () => {
      const next = root.getAttribute("data-lang") === "en" ? "zh" : "en";
      setLang(next);
    });
  }

  // 2. Theme Initialization (light archival default; respects saved preference)
  const savedTheme = localStorage.getItem("preferred-theme");
  const initialTheme = (savedTheme === "dark" || savedTheme === "light") ? savedTheme : "light";

  function setTheme(theme) {
    root.setAttribute("data-theme", theme);
    localStorage.setItem("preferred-theme", theme);
  }
  setTheme(initialTheme);

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
      setTheme(next);
    });
  }

  // 3. Abstract Drawer Toggle
  if (abstractBtn && abstractDrawer) {
    abstractBtn.addEventListener("click", () => {
      const isOpen = !abstractDrawer.hidden;
      abstractDrawer.hidden = isOpen;
      abstractBtn.setAttribute("aria-expanded", String(!isOpen));
    });
  }

  // 4. One-Click BibTeX Copy
  if (copyBibtexBtn && bibtexSource) {
    const defaultEn = copyBibtexBtn.querySelector(".en-only")?.textContent || "Copy BibTeX";
    const defaultZh = copyBibtexBtn.querySelector(".zh-only")?.textContent || "复制 BibTeX";

    copyBibtexBtn.addEventListener("click", async () => {
      const text = bibtexSource.textContent.trim();
      try {
        await navigator.clipboard.writeText(text);
      } catch {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
      }

      const enSpan = copyBibtexBtn.querySelector(".en-only");
      const zhSpan = copyBibtexBtn.querySelector(".zh-only");
      if (enSpan) enSpan.textContent = copyBibtexBtn.dataset.copiedEn || "Copied ✓";
      if (zhSpan) zhSpan.textContent = copyBibtexBtn.dataset.copiedZh || "已复制 ✓";

      window.setTimeout(() => {
        if (enSpan) enSpan.textContent = defaultEn;
        if (zhSpan) zhSpan.textContent = defaultZh;
      }, 1800);
    });
  }

  // 5. Left-Rail Scroll Spy
  const tocLinks = Array.from(document.querySelectorAll(".toc-link"));
  const sections = tocLinks
    .map((link) => document.getElementById(link.dataset.section))
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          const id = visible[0].target.id;
          tocLinks.forEach((l) => l.classList.toggle("is-active", l.dataset.section === id));
        }
      },
      { rootMargin: "-18% 0px -65% 0px", threshold: 0.01 }
    );
    sections.forEach((sec) => observer.observe(sec));
  }
})();
