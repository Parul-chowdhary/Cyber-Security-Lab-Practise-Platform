/**
 * NULLBYTE RANGE — CORE CLIENT PLATFORM APPLICATION DRIVER
 * 100% Local-First · Zero External CDNs or APIs Required
 * Coordinates themes, Command Palette (Ctrl+K), Audio FX, and UI reactivity.
 */

(function(window, document) {
  'use strict';

  // Helper query utilities
  const q = s => document.querySelector(s);
  const qa = s => [...document.querySelectorAll(s)];

  // Preserving legacy API contract for backward compatibility
  window.NullByte = {
    cookie: (n) => {
      return document.cookie
        .split(';')
        .map(x => x.trim())
        .find(x => x.startsWith(n + '='))
        ?.split('=')
        .slice(1)
        .join('=') || '';
    },
    toast: (msg, type = 'info') => {
      let c = q('.toasts');
      if (!c) {
        c = document.createElement('div');
        c.className = 'toasts';
        document.body.appendChild(c);
      }
      const t = document.createElement('div');
      t.className = `toast ${type}`;
      t.textContent = msg;
      c.appendChild(t);
      if (window.NullByteAudio) {
        if (type === 'success') window.NullByteAudio.playSuccess();
        else if (type === 'error') window.NullByteAudio.playError();
      }
      setTimeout(() => {
        t.style.opacity = '0';
        t.style.transform = 'translateY(-10px)';
        setTimeout(() => t.remove(), 300);
      }, 4000);
    }
  };

  // --------------------------------------------------------------------------
  // Stable Theme Lock
  // --------------------------------------------------------------------------
  // Keep one consistent industrial theme across all pages. Previous builds
  // could restore a saved theme from localStorage or switch themes through
  // hidden controls. That made the interface appear to change colors at
  // random while navigating between labs.
  const LOCKED_THEME = 'dark';

  function enforceStableTheme() {
    document.documentElement.dataset.theme = LOCKED_THEME;
    localStorage.removeItem('nb-theme');
  }

  function initTheme() {
    enforceStableTheme();

    // Guard against any legacy/custom script attempting to change data-theme.
    const observer = new MutationObserver(() => {
      if (document.documentElement.dataset.theme !== LOCKED_THEME) {
        document.documentElement.dataset.theme = LOCKED_THEME;
      }
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme']
    });
  }

  // --------------------------------------------------------------------------
  // Audio FX Toggle Button Handler
  // --------------------------------------------------------------------------
  function initAudioControls() {
    const audioBtn = q('[data-audio-toggle]');
    if (audioBtn && window.NullByteAudio) {
      const updateState = () => {
        const active = window.NullByteAudio.isEnabled();
        audioBtn.classList.toggle('active', active);
        audioBtn.innerHTML = active ? '🔊 <small>SFX ON</small>' : '🔈 <small>SFX OFF</small>';
      };
      updateState();
      audioBtn.addEventListener('click', () => {
        window.NullByteAudio.toggle();
        updateState();
      });
    }
  }

  // --------------------------------------------------------------------------
  // Command Palette (Ctrl+K / Cmd+K)
  // --------------------------------------------------------------------------
  function initCommandPalette() {
    let backdrop = q('.palette-backdrop');
    if (!backdrop) {
      backdrop = document.createElement('div');
      backdrop.className = 'palette-backdrop';
      backdrop.innerHTML = `
        <div class="palette-modal">
          <div class="palette-search">
            <span style="color: var(--accent); font-family: var(--mono); font-weight: bold;">&gt;</span>
            <input type="text" id="paletteInput" placeholder="Type a command or jump to lab (e.g. 'theme', 'catalog', 'dashboard')..." autocomplete="off">
            <span class="palette-shortcut">ESC to close</span>
          </div>
          <div class="palette-results" id="paletteResults"></div>
          <div class="palette-footer">
            <span>NullByte Range Command Palette</span>
            <span><span class="palette-shortcut">↑</span> <span class="palette-shortcut">↓</span> to navigate · <span class="palette-shortcut">↵</span> to select</span>
          </div>
        </div>
      `;
      document.body.appendChild(backdrop);
    }

    const input = backdrop.querySelector('#paletteInput');
    const results = backdrop.querySelector('#paletteResults');

    const commands = [
      { label: 'Browse Lab Catalog', url: '/catalog/', cat: 'Navigation' },
      { label: 'Operator Command Center', url: '/dashboard/', cat: 'Navigation' },
      { label: 'Global Leaderboard', url: '/leaderboard/', cat: 'Navigation' },
      { label: 'Operator Settings & Profile', url: '/profile/', cat: 'Account' },
      { label: 'Toggle Sound Synthesizer', action: () => window.NullByteAudio?.toggle(), cat: 'Audio' }
    ];

    function renderResults(filterText = '') {
      const qText = filterText.toLowerCase().trim();
      const filtered = commands.filter(c => c.label.toLowerCase().includes(qText) || c.cat.toLowerCase().includes(qText));
      
      if (filtered.length === 0) {
        results.innerHTML = `<div style="padding: 20px; text-align: center; color: var(--muted); font-size: 13px;">No commands matched "${filterText}".</div>`;
        return;
      }

      results.innerHTML = filtered.map((c, idx) => `
        <div class="palette-item ${idx === 0 ? 'selected' : ''}" data-index="${idx}">
          <div>
            <b>${c.label}</b>
          </div>
          <small>${c.cat}</small>
        </div>
      `).join('');

      qa('.palette-item').forEach((item, idx) => {
        item.addEventListener('click', () => {
          executePaletteItem(filtered[idx]);
        });
      });
    }

    function executePaletteItem(item) {
      if (!item) return;
      closePalette();
      if (item.url) {
        window.location.href = item.url;
      } else if (item.action) {
        item.action();
      }
    }

    function openPalette() {
      backdrop.classList.add('active');
      input.value = '';
      renderResults();
      setTimeout(() => input.focus(), 50);
      if (window.NullByteAudio) window.NullByteAudio.playKeyClick();
    }

    function closePalette() {
      backdrop.classList.remove('active');
    }

    // Keyboard Shortcuts
    document.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        if (backdrop.classList.contains('active')) closePalette();
        else openPalette();
      } else if (e.key === 'Escape' && backdrop.classList.contains('active')) {
        closePalette();
      }
    });

    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closePalette();
    });

    input.addEventListener('input', (e) => {
      renderResults(e.target.value);
    });
  }

  // --------------------------------------------------------------------------
  // Counter Animations & Scroll Reveals
  // --------------------------------------------------------------------------
  function initVisualEffects() {
    // Scroll Reveal Observer
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.05 });

    qa('.reveal').forEach(el => observer.observe(el));

    // Animated Count Up Numbers
    qa('[data-count]').forEach(el => {
      const target = +el.dataset.count || 0;
      const startTime = performance.now();
      const duration = 1000;

      const step = (now) => {
        const progress = Math.min(1, (now - startTime) / duration);
        const easeOut = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.round(target * easeOut).toLocaleString();
        if (progress < 1) {
          requestAnimationFrame(step);
        }
      };
      requestAnimationFrame(step);
    });
  }

  // --------------------------------------------------------------------------
  // DOM Ready Initializer
  // --------------------------------------------------------------------------
  document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initAudioControls();
    initCommandPalette();
    initVisualEffects();
  });

})(window, document);