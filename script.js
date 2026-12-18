/* =========================================================
   PositiveNote Website Script — Created by Sesimwon
   Handles:
   1. Interactive sticky-note preview (color switch & double-click collapse)
   2. Korean / English bilingual toggle
   3. Automatic GitHub Releases download link resolution
   ========================================================= */

(function () {
  // Default fallback GitHub repository (automatically overridden on *.github.io)
  const DEFAULT_REPO = 'Sesimwon/PositiveNote';

  function detectGitHubRepo() {
    const host = window.location.hostname || '';
    const path = window.location.pathname || '/';
    if (host.endsWith('.github.io')) {
      const user = host.replace('.github.io', '');
      const segments = path.split('/').filter(Boolean);
      const repo = segments.length > 0 ? segments[0] : `${user}.github.io`;
      return `${user}/${repo}`;
    }
    return DEFAULT_REPO;
  }

  function applyDownloadLinks() {
    const repo = detectGitHubRepo();
    const baseReleaseUrl = `https://github.com/${repo}/releases/latest/download`;
    const releasesPageUrl = `https://github.com/${repo}/releases`;

    document.querySelectorAll('[data-release-file]').forEach((el) => {
      const file = el.getAttribute('data-release-file');
      if (file) {
        el.setAttribute('href', `${baseReleaseUrl}/${file}`);
      }
    });

    document.querySelectorAll('[data-releases-page]').forEach((el) => {
      el.setAttribute('href', releasesPageUrl);
    });
  }

  // Interactive Sticky Note Demo
  function initStickyDemo() {
    const note = document.getElementById('stickyDemo');
    const header = document.getElementById('stickyHeader');
    const collapseIcon = document.getElementById('collapseIcon');
    if (!note || !header) return;

    const toggleCollapse = () => {
      note.classList.toggle('collapsed');
      if (collapseIcon) {
        collapseIcon.textContent = note.classList.contains('collapsed') ? '▸' : '▾';
      }
    };

    header.addEventListener('dblclick', toggleCollapse);
    if (collapseIcon) {
      collapseIcon.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleCollapse();
      });
    }

    document.querySelectorAll('.swatch').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const color = btn.getAttribute('data-color');
        if (color) {
          note.style.background = color;
          document.querySelectorAll('.swatch').forEach((s) => s.classList.remove('active'));
          btn.classList.add('active');
        }
      });
    });
  }

  // Korean / English Toggle
  function initLanguageToggle() {
    const langBtn = document.getElementById('langToggle');
    if (!langBtn) return;

    let currentLang = localStorage.getItem('positivenote_lang') || 'ko';

    function applyLang(lang) {
      currentLang = lang;
      localStorage.setItem('positivenote_lang', lang);
      document.documentElement.lang = lang;

      document.querySelectorAll('[data-ko][data-en]').forEach((el) => {
        const text = el.getAttribute(lang === 'ko' ? 'data-ko' : 'data-en');
        if (text !== null) {
          if (el.hasAttribute('data-html')) {
            el.innerHTML = text;
          } else {
            el.textContent = text;
          }
        }
      });

      langBtn.textContent = lang === 'ko' ? '🌐 EN' : '🌐 한국어';
    }

    applyLang(currentLang);

    langBtn.addEventListener('click', () => {
      applyLang(currentLang === 'ko' ? 'en' : 'ko');
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    applyDownloadLinks();
    initStickyDemo();
    initLanguageToggle();
  });
})();
