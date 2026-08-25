/**
 * NULLBYTE RANGE — CLIENT-SIDE PACKET INSPECTOR & PROTOCOL DISASSEMBLER
 * 100% Local-First · Zero External CDNs or APIs Required
 * Disassembles binary frames, hex dumps, and protocol headers (Ethernet/IP/TCP/HTTP/DNS).
 */

(function(window) {
  'use strict';

  class PacketInspector {
    constructor(containerId, options = {}) {
      this.container = document.getElementById(containerId);
      if (!this.container) return;

      this.packets = options.packets || this.generateSamplePackets();
      this.selectedPacketIndex = 0;

      this.render();
      this.attachEvents();
    }

    generateSamplePackets() {
      return [
        {
          id: 1,
          time: '0.000124',
          src: '192.168.1.45',
          dst: '10.0.0.1',
          proto: 'TCP',
          len: 74,
          info: '54321 → 443 [SYN] Seq=0 Win=64240 Len=0 MSS=1460 SACK_PERM=1',
          layers: {
            'Frame 1': '74 bytes on wire, 74 bytes captured',
            'Ethernet II': 'Src: Realtek_12:34:56 (00:e0:4c:12:34:56), Dst: Cisco_ab:cd:ef (00:00:0c:ab:cd:ef)',
            'Internet Protocol Version 4': 'Src: 192.168.1.45, Dst: 10.0.0.1, TTL: 64, ID: 0x4f21, Header Length: 20 bytes',
            'Transmission Control Protocol': 'Src Port: 54321, Dst Port: 443, Seq: 0, Flags: [SYN], Window: 64240, Checksum: 0x8a21'
          },
          hex: '00 00 0c ab cd ef 00 e0 4c 12 34 56 08 00 45 00 00 3c 4f 21 40 00 40 06 9c 31 c0 a8 01 2d 0a 00 00 01 d4 31 01 bb 00 00 00 00 a0 02 fa f0 8a 21 00 00 02 04 05 b4 04 02 08 0a 12 34 56 78 00 00 00 00 01 03 03 07'
        },
        {
          id: 2,
          time: '0.000340',
          src: '10.0.0.1',
          dst: '192.168.1.45',
          proto: 'TCP',
          len: 74,
          info: '443 → 54321 [SYN, ACK] Seq=0 Ack=1 Win=65160 Len=0 MSS=1460',
          layers: {
            'Frame 2': '74 bytes on wire, 74 bytes captured',
            'Ethernet II': 'Src: Cisco_ab:cd:ef (00:00:0c:ab:cd:ef), Dst: Realtek_12:34:56 (00:e0:4c:12:34:56)',
            'Internet Protocol Version 4': 'Src: 10.0.0.1, Dst: 192.168.1.45, TTL: 128, ID: 0x1102, Header Length: 20 bytes',
            'Transmission Control Protocol': 'Src Port: 443, Dst Port: 54321, Seq: 0, Ack: 1, Flags: [SYN, ACK], Window: 65160'
          },
          hex: '00 e0 4c 12 34 56 00 00 0c ab cd ef 08 00 45 00 00 3c 11 02 40 00 80 06 da 50 0a 00 00 01 c0 a8 01 2d 01 bb d4 31 00 00 00 00 00 00 00 01 a0 12 fe 88 12 f9 00 00 02 04 05 b4 01 01 04 02 01 03 03 07'
        },
        {
          id: 3,
          time: '0.001850',
          src: '192.168.1.45',
          dst: '10.0.0.1',
          proto: 'HTTP/1.1',
          len: 236,
          info: 'GET /api/v1/auth/session HTTP/1.1 (Host: range.nullbyte.local)',
          layers: {
            'Frame 3': '236 bytes on wire, 236 bytes captured',
            'Ethernet II': 'Src: 00:e0:4c:12:34:56, Dst: 00:00:0c:ab:cd:ef',
            'Internet Protocol Version 4': 'Src: 192.168.1.45, Dst: 10.0.0.1, TTL: 64, Protocol: TCP (6)',
            'Transmission Control Protocol': 'Src Port: 54321, Dst Port: 80, Seq: 1, Ack: 1, Flags: [PSH, ACK], Len: 182',
            'Hypertext Transfer Protocol': 'GET /api/v1/auth/session HTTP/1.1\\r\\nHost: range.nullbyte.local\\r\\nUser-Agent: NullByteAnalyst/2.0\\r\\nAccept: application/json\\r\\nAuthorization: Bearer nb_tok_9918231\\r\\n\\r\\n'
          },
          hex: '47 45 54 20 2f 61 70 69 2f 76 31 2f 61 75 74 68 2f 73 65 73 73 69 6f 6e 20 48 54 54 50 2f 31 2e 31 0d 0a 48 6f 73 74 3a 20 72 61 6e 67 65 2e 6e 75 6c 6c 62 79 74 65 2e 6c 6f 63 61 6c 0d 0a 55 73 65 72 2d 41 67 65 6e 74 3a 20 4e 75 6c 6c 42 79 74 65 41 6e 61 6c 79 73 74 2f 32 2e 30 0d 0a'
        }
      ];
    }

    render() {
      const p = this.packets[this.selectedPacketIndex] || this.packets[0];

      this.container.innerHTML = `
        <div style="display: flex; flex-direction: column; gap: 14px;">
          <!-- Packet Table Header -->
          <div class="panel" style="padding: 0; overflow: hidden;">
            <div style="padding: 10px 16px; background: var(--hover); border-bottom: 1px solid var(--line); font-family: var(--mono); font-size: 11px; color: var(--accent); font-weight: 800;">
              CAPTURE STREAM INSPECTOR · PCAP DECODER
            </div>
            <div style="max-height: 180px; overflow-y: auto;">
              <table class="siem-log-table" style="font-size: 11px;">
                <thead>
                  <tr>
                    <th>No.</th>
                    <th>Time</th>
                    <th>Source</th>
                    <th>Destination</th>
                    <th>Protocol</th>
                    <th>Length</th>
                    <th>Info</th>
                  </tr>
                </thead>
                <tbody>
                  ${this.packets.map((pkt, idx) => `
                    <tr class="pkt-row ${idx === this.selectedPacketIndex ? 'selected' : ''}" data-index="${idx}" style="cursor: pointer; ${idx === this.selectedPacketIndex ? 'background: var(--hover);' : ''}">
                      <td>${pkt.id}</td>
                      <td>${pkt.time}</td>
                      <td>${pkt.src}</td>
                      <td>${pkt.dst}</td>
                      <td><span class="hud-badge info">${pkt.proto}</span></td>
                      <td>${pkt.len}</td>
                      <td style="color: var(--text);">${pkt.info}</td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          </div>

          <!-- Protocol Tree & Hex Dump Panes -->
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 14px;">
            <!-- Tree -->
            <div class="panel" style="padding: 16px; display: flex; flex-direction: column; gap: 10px;">
              <span class="eyebrow">PROTOCOL TREE (FRAME #${p.id})</span>
              <div style="font-family: var(--mono); font-size: 12px; display: flex; flex-direction: column; gap: 6px;">
                ${Object.entries(p.layers).map(([layer, desc]) => `
                  <details open style="border: 1px solid var(--line); border-radius: 6px; padding: 6px 10px; background: var(--solid);">
                    <summary style="cursor: pointer; font-weight: 700; color: var(--accent);">${layer}</summary>
                    <div style="padding: 6px 0 2px 14px; color: var(--muted); font-size: 11px; white-space: pre-wrap;">${desc}</div>
                  </details>
                `).join('')}
              </div>
            </div>

            <!-- Hex Dump -->
            <div class="panel" style="padding: 16px; display: flex; flex-direction: column; gap: 10px;">
              <span class="eyebrow">RAW PAYLOAD (HEX DUMP)</span>
              <pre class="hex-dump" style="margin: 0; flex: 1;">${this.formatHexDump(p.hex)}</pre>
            </div>
          </div>
        </div>
      `;
    }

    formatHexDump(hexStr) {
      const bytes = hexStr.split(' ');
      const lines = [];
      for (let i = 0; i < bytes.length; i += 16) {
        const chunk = bytes.slice(i, i + 16);
        const offset = ('00000000' + i.toString(16)).slice(-8);
        const hex = chunk.join(' ').padEnd(48, ' ');
        const ascii = chunk.map(b => {
          const val = parseInt(b, 16);
          return (val >= 32 && val <= 126) ? String.fromCharCode(val) : '.';
        }).join('');
        lines.push(`${offset}  ${hex}  |${ascii}|`);
      }
      return lines.join('\n');
    }

    attachEvents() {
      const rows = this.container.querySelectorAll('.pkt-row');
      rows.forEach(row => {
        row.addEventListener('click', () => {
          const idx = parseInt(row.dataset.index, 10);
          this.selectedPacketIndex = idx;
          if (window.NullByteAudio) {
            window.NullByteAudio.playKeyClick();
          }
          this.render();
          this.attachEvents();
        });
      });
    }
  }

  window.NullBytePacketInspector = PacketInspector;
})(window);
