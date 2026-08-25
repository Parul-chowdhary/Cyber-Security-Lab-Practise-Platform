/**
 * NULLBYTE RANGE — ADVANCED PRACTICE ARENA CONTROLLER
 * 100% Local-First · Zero External CDNs or APIs Required
 * Coordinates Virtual Terminal, Multi-Tabbed Workspace, SIEM analyzer,
 * PCAP inspector, Matrix digital rain, audio synthesizer, and flag validation.
 */

(function(window, document) {
  'use strict';

  const page = document.querySelector('[data-session]');
  if (!page) return;

  const sessionId = page.dataset.session;
  const timerEl = document.getElementById('sessionTimer');
  const streamEl = document.getElementById('eventStream');
  const formEl = document.getElementById('terminalForm');
  const inputEl = document.getElementById('terminalInput');
  const outputEl = document.getElementById('terminalOutput');
  const csrfToken = formEl ? formEl.querySelector('[name=csrfmiddlewaretoken]')?.value : '';

  // --------------------------------------------------------------------------
  // 1. Initialize Virtual Terminal Engine
  // --------------------------------------------------------------------------
  let termEngine = null;
  if (window.NullByteTerminal && outputEl && inputEl && formEl) {
    termEngine = new window.NullByteTerminal({
      outputEl,
      inputEl,
      formEl,
      sessionId,
      csrfToken
    });
  }

  // Quick Command Action Buttons
  document.querySelectorAll('.quick-cmd-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const cmd = btn.dataset.cmd;
      if (cmd && termEngine) {
        // Switch to terminal tab if not already active
        activateTab('tab-terminal');
        termEngine.execute(cmd);
      }
    });
  });

  // Clear Terminal Button
  const clearBtn = document.getElementById('clearTermBtn');
  if (clearBtn && outputEl) {
    clearBtn.addEventListener('click', () => {
      outputEl.innerHTML = '<div style="color: var(--faint); font-size: 11px;">[Terminal buffer cleared]</div>';
      if (window.NullByteAudio) window.NullByteAudio.playKeyClick();
    });
  }

  // --------------------------------------------------------------------------
  // 2. Multi-Tabbed Workspace Controller
  // --------------------------------------------------------------------------
  let siemInitialized = false;
  let packetInitialized = false;
  let topologyInitialized = false;

  function activateTab(tabId) {
    document.querySelectorAll('.workspace-tab-pane').forEach(pane => {
      pane.style.display = (pane.id === tabId) ? 'flex' : 'none';
      if (pane.id === tabId && pane.classList.contains('panel')) {
        pane.style.display = 'block';
      }
    });

    document.querySelectorAll('.workspace-tab-btn').forEach(btn => {
      const isActive = btn.dataset.tab === tabId;
      btn.classList.toggle('primary', isActive);
      btn.classList.toggle('ghost', !isActive);
    });

    if (window.NullByteAudio) window.NullByteAudio.playKeyClick();

    // Lazy load sub-components on first tab click
    if (tabId === 'tab-siem' && !siemInitialized && window.NullByteSiem) {
      new window.NullByteSiem('simSiemWorkbench');
      siemInitialized = true;
    } else if (tabId === 'tab-packet' && !packetInitialized && window.NullBytePacketInspector) {
      new window.NullBytePacketInspector('simPacketWorkbench');
      packetInitialized = true;
    } else if (tabId === 'tab-topology' && !topologyInitialized && window.NullByteNetworkGraph) {
      new window.NullByteNetworkGraph('simTopologyCanvas');
      topologyInitialized = true;
    }
  }

  document.querySelectorAll('.workspace-tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      activateTab(btn.dataset.tab);
    });
  });

  // --------------------------------------------------------------------------
  // 3. Matrix Digital Rain Visual FX Canvas
  // --------------------------------------------------------------------------
  const matrixCanvas = document.getElementById('matrixCanvas');
  let matrixActive = false;
  let matrixInterval = null;

  function initMatrixRain() {
    if (!matrixCanvas) return;
    const ctx = matrixCanvas.getContext('2d');

    const resize = () => {
      matrixCanvas.width = window.innerWidth;
      matrixCanvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const chars = '01ABCDEF0123456789NULLBYTERANGE<>/{}+-*#%';
    const fontSize = 14;
    const columns = Math.floor(matrixCanvas.width / fontSize);
    const drops = new Array(columns).fill(1);

    function drawMatrix() {
      ctx.fillStyle = 'rgba(3, 10, 12, 0.08)';
      ctx.fillRect(0, 0, matrixCanvas.width, matrixCanvas.height);

      ctx.fillStyle = '#77f2c7';
      ctx.font = `${fontSize}px monospace`;

      for (let i = 0; i < drops.length; i++) {
        const text = chars.charAt(Math.floor(Math.random() * chars.length));
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);

        if (drops[i] * fontSize > matrixCanvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i]++;
      }
    }

    const toggleBtn = document.getElementById('toggleMatrixBtn');
    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => {
        matrixActive = !matrixActive;
        matrixCanvas.style.opacity = matrixActive ? '0.22' : '0';
        toggleBtn.classList.toggle('primary', matrixActive);

        if (matrixActive && !matrixInterval) {
          matrixInterval = setInterval(drawMatrix, 45);
        } else if (!matrixActive && matrixInterval) {
          clearInterval(matrixInterval);
          matrixInterval = null;
        }
        if (window.NullByteAudio) window.NullByteAudio.playKeyClick();
      });
    }
  }
  initMatrixRain();

  // --------------------------------------------------------------------------
  // 4. CRT Phosphor Screen Glow Toggle
  // --------------------------------------------------------------------------
  const toggleCrtBtn = document.getElementById('toggleCrtBtn');
  if (toggleCrtBtn && outputEl) {
    let crtActive = true;
    toggleCrtBtn.addEventListener('click', () => {
      crtActive = !crtActive;
      outputEl.classList.toggle('crt-glow', crtActive);
      toggleCrtBtn.classList.toggle('primary', crtActive);
      if (window.NullByteAudio) window.NullByteAudio.playKeyClick();
    });
  }

  // --------------------------------------------------------------------------
  // 5. Flag Verification Modal Drawer
  // --------------------------------------------------------------------------
  const flagModal = document.getElementById('flagModalBackdrop');
  const openFlagBtn = document.getElementById('openFlagModalBtn');
  const closeFlagBtn = document.getElementById('closeFlagModalBtn');
  const modalFlagInput = document.getElementById('modalFlagInput');

  if (openFlagBtn && flagModal) {
    openFlagBtn.addEventListener('click', () => {
      flagModal.classList.add('active');
      setTimeout(() => modalFlagInput?.focus(), 100);
      if (window.NullByteAudio) window.NullByteAudio.playKeyClick();
    });
  }

  if (closeFlagBtn && flagModal) {
    closeFlagBtn.addEventListener('click', () => {
      flagModal.classList.remove('active');
    });
  }

  if (flagModal) {
    flagModal.addEventListener('click', (e) => {
      if (e.target === flagModal) flagModal.classList.remove('active');
    });
  }

  // --------------------------------------------------------------------------
  // 6. Telemetry Events Stream & Level Filters
  // --------------------------------------------------------------------------
  let currentTelemetryFilter = 'all';
  let cachedEvents = [];

  function renderTelemetryEvents() {
    if (!streamEl) return;
    streamEl.innerHTML = '';

    const filtered = cachedEvents.filter(evt => {
      if (currentTelemetryFilter === 'all') return true;
      return (evt.level || '').toLowerCase() === currentTelemetryFilter;
    });

    if (filtered.length === 0) {
      streamEl.innerHTML = `<div style="color: var(--muted); font-size: 11px; padding: 8px;">No matching telemetry events.</div>`;
      return;
    }

    filtered.forEach(evt => {
      const article = document.createElement('article');
      article.className = `event ${evt.level || 'info'}`;
      
      const time = document.createElement('small');
      time.textContent = new Date(evt.created_at).toLocaleTimeString();
      
      const type = document.createElement('b');
      type.textContent = evt.event_type;
      
      const msg = document.createElement('p');
      msg.textContent = evt.message;
      
      article.append(time, type, msg);
      streamEl.appendChild(article);
    });
  }

  document.querySelectorAll('.telemetry-filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.telemetry-filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentTelemetryFilter = btn.dataset.filter;
      renderTelemetryEvents();
      if (window.NullByteAudio) window.NullByteAudio.playKeyClick();
    });
  });

  async function fetchSessionEvents() {
    try {
      const res = await fetch(`/api/sessions/${sessionId}/events/`);
      if (!res.ok) return;
      const data = await res.json();
      cachedEvents = data.events || [];
      renderTelemetryEvents();
    } catch (_) {}
  }

  // --------------------------------------------------------------------------
  // 7. Session Heartbeat & Timer
  // --------------------------------------------------------------------------
  async function checkSessionStatus() {
    try {
      const res = await fetch(`/api/sessions/${sessionId}/status/`);
      if (!res.ok) return;
      const data = await res.json();
      const remaining = +data.remaining_seconds || 0;

      const mins = Math.floor(remaining / 60);
      const secs = remaining % 60;
      if (timerEl) {
        timerEl.textContent = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
        if (remaining < 300) {
          timerEl.style.color = 'var(--danger)';
        }
      }

      if (data.state !== 'running' && inputEl) {
        inputEl.disabled = true;
        inputEl.placeholder = `Session ${data.state}.`;
      }
    } catch (_) {}
  }

  // --------------------------------------------------------------------------
  // 8. Notes Autosave
  // --------------------------------------------------------------------------
  const notesTextarea = document.getElementById('arenaNotesTextarea');
  const notesStatus = document.getElementById('notesAutoSaveStatus');
  if (notesTextarea) {
    const storageKey = `nb-notes-${page.dataset.session}`;
    const saved = localStorage.getItem(storageKey);
    if (saved && !notesTextarea.value) {
      notesTextarea.value = saved;
    }

    notesTextarea.addEventListener('input', () => {
      localStorage.setItem(storageKey, notesTextarea.value);
      if (notesStatus) {
        notesStatus.textContent = '✓ Autosaved to local store';
        notesStatus.style.opacity = '1';
      }
    });
  }

  // Initial calls
  checkSessionStatus();
  fetchSessionEvents();
  setInterval(checkSessionStatus, 10000);
  setInterval(fetchSessionEvents, 5000);

  if (window.NullByteAudio) {
    window.NullByteAudio.playBootSweep();
  }

})(window, document);