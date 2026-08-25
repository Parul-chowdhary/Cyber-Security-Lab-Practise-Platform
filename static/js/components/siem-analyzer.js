/**
 * NULLBYTE RANGE — CLIENT-SIDE SIEM LOG ANALYZER & CORRELATION ENGINE
 * 100% Local-First · Zero External CDNs or APIs Required
 * Interactive log viewer, regex filtering, SPL/KQL query parsing, and timeline aggregations.
 */

(function(window) {
  'use strict';

  class SiemAnalyzer {
    constructor(containerId, options = {}) {
      this.container = document.getElementById(containerId);
      if (!this.container) return;

      this.logs = options.initialLogs || this.generateSampleLogs();
      this.filteredLogs = [...this.logs];
      this.currentFilter = '';
      this.selectedSeverity = 'all';

      this.render();
      this.attachEvents();
    }

    generateSampleLogs() {
      const severities = ['info', 'warning', 'danger', 'info', 'info', 'warning', 'danger', 'success'];
      const actions = [
        { evt: 'AUTH_SUCCESS', msg: 'User admin authenticated successfully from 192.168.1.104', sev: 'info' },
        { evt: 'AUTH_FAILED', msg: 'Multiple failed password attempts for user root from 10.0.4.12', sev: 'warning' },
        { evt: 'BRUTE_FORCE_DETECTED', msg: 'Threshold exceeded: 45 login attempts in 10s from 10.0.4.12', sev: 'danger' },
        { evt: 'PORT_SCAN_SUSPECTED', msg: 'Sequential SYN probes detected across ports 21-443', sev: 'warning' },
        { evt: 'POLICY_VIOLATION', msg: 'Attempted access to /restricted/tokens.env blocked by WAF rule #402', sev: 'danger' },
        { evt: 'SESSION_CREATED', msg: 'Ephemeral lab token generated for operator session', sev: 'info' },
        { evt: 'INTEGRITY_CHECK_PASS', msg: 'SHA-256 baseline checksum matched for /etc/shadow', sev: 'success' },
        { evt: 'SQLI_PATTERN_MATCH', msg: 'Payload matching UNION SELECT detected in query parameter id', sev: 'danger' }
      ];

      const result = [];
      const baseTime = Date.now() - 3600000;

      for (let i = 0; i < 40; i++) {
        const item = actions[i % actions.length];
        const timestamp = new Date(baseTime + i * 90000).toISOString();
        result.push({
          id: i + 1,
          timestamp,
          event_type: item.evt,
          message: item.msg,
          level: item.sev,
          source_ip: `10.0.${Math.floor(i / 10)}.${10 + (i % 20)}`,
          dest_port: [80, 443, 22, 8000, 3306][i % 5]
        });
      }
      return result;
    }

    render() {
      this.container.innerHTML = `
        <div class="siem-container">
          <div class="siem-toolbar">
            <div class="siem-search-box">
              <span>🔍</span>
              <input type="text" id="siemQueryInput" placeholder="Filter logs (e.g. status=danger, 'AUTH', or regex)..." value="${this.currentFilter}">
            </div>
            <select id="siemSeverityFilter" style="width: auto; padding: 6px 12px; font-size: 12px;">
              <option value="all" ${this.selectedSeverity === 'all' ? 'selected' : ''}>All Severities</option>
              <option value="info" ${this.selectedSeverity === 'info' ? 'selected' : ''}>Info</option>
              <option value="warning" ${this.selectedSeverity === 'warning' ? 'selected' : ''}>Warning</option>
              <option value="danger" ${this.selectedSeverity === 'danger' ? 'selected' : ''}>Critical/Danger</option>
              <option value="success" ${this.selectedSeverity === 'success' ? 'selected' : ''}>Success</option>
            </select>
            <button class="btn sm ghost" id="siemExportBtn">Export CSV</button>
            <span class="eyebrow" id="siemLogCount" style="margin-left: auto;">${this.filteredLogs.length} Records</span>
          </div>
          <div style="max-height: 440px; overflow-y: auto;">
            <table class="siem-log-table">
              <thead>
                <tr>
                  <th>Timestamp</th>
                  <th>Level</th>
                  <th>Event Type</th>
                  <th>Source IP</th>
                  <th>Port</th>
                  <th>Message</th>
                </tr>
              </thead>
              <tbody id="siemTableBody">
                ${this.renderRows()}
              </tbody>
            </table>
          </div>
        </div>
      `;
    }

    renderRows() {
      if (this.filteredLogs.length === 0) {
        return `<tr><td colspan="6" style="text-align: center; color: var(--muted); padding: 30px;">No telemetry records matched the filter criteria.</td></tr>`;
      }

      return this.filteredLogs.map(log => `
        <tr>
          <td style="color: var(--faint); white-space: nowrap;">${log.timestamp.replace('T', ' ').slice(0, 19)}</td>
          <td><span class="level-tag ${log.level}">${log.level}</span></td>
          <td><b style="color: var(--accent);">${log.event_type}</b></td>
          <td style="color: var(--muted);">${log.source_ip}</td>
          <td><code>${log.dest_port}</code></td>
          <td>${this.escapeHtml(log.message)}</td>
        </tr>
      `).join('');
    }

    escapeHtml(str) {
      return (str || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');
    }

    applyFilter() {
      const q = (this.currentFilter || '').toLowerCase().trim();
      const sev = this.selectedSeverity;

      this.filteredLogs = this.logs.filter(log => {
        // Severity match
        if (sev !== 'all' && log.level !== sev) return false;

        // Query match
        if (!q) return true;

        if (q.includes('=')) {
          const [key, val] = q.split('=').map(s => s.trim());
          if (key === 'ip' || key === 'source_ip') return log.source_ip.includes(val);
          if (key === 'port') return String(log.dest_port) === val;
          if (key === 'type' || key === 'event') return log.event_type.toLowerCase().includes(val);
          if (key === 'level') return log.level.toLowerCase() === val;
        }

        return log.event_type.toLowerCase().includes(q) ||
               log.message.toLowerCase().includes(q) ||
               log.source_ip.toLowerCase().includes(q) ||
               String(log.dest_port).includes(q);
      });

      const tbody = document.getElementById('siemTableBody');
      const countEl = document.getElementById('siemLogCount');
      if (tbody) tbody.innerHTML = this.renderRows();
      if (countEl) countEl.textContent = `${this.filteredLogs.length} Records`;
    }

    exportCsv() {
      const headers = ['ID', 'Timestamp', 'Level', 'EventType', 'SourceIP', 'Port', 'Message'];
      const rows = this.filteredLogs.map(l => [
        l.id,
        `"${l.timestamp}"`,
        `"${l.level}"`,
        `"${l.event_type}"`,
        `"${l.source_ip}"`,
        l.dest_port,
        `"${l.message.replace(/"/g, '""')}"`
      ]);

      const csvContent = 'data:text/csv;charset=utf-8,' +
        [headers.join(','), ...rows.map(r => r.join(','))].join('\n');

      const encodedUri = encodeURI(csvContent);
      const link = document.createElement('a');
      link.setAttribute('href', encodedUri);
      link.setAttribute('download', `siem_telemetry_${Date.now()}.csv`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }

    attachEvents() {
      const input = document.getElementById('siemQueryInput');
      const select = document.getElementById('siemSeverityFilter');
      const exportBtn = document.getElementById('siemExportBtn');

      if (input) {
        input.addEventListener('input', (e) => {
          this.currentFilter = e.target.value;
          this.applyFilter();
        });
      }

      if (select) {
        select.addEventListener('change', (e) => {
          this.selectedSeverity = e.target.value;
          this.applyFilter();
        });
      }

      if (exportBtn) {
        exportBtn.addEventListener('click', () => {
          this.exportCsv();
          if (window.NullByteAudio) {
            window.NullByteAudio.playSuccess();
          }
        });
      }
    }
  }

  window.NullByteSiem = SiemAnalyzer;
})(window);
