/**
 * NULLBYTE RANGE — CLIENT-SIDE THREAT RADAR VISUALIZER
 * 100% Local-First · Zero External CDNs or APIs Required
 * Canvas-based radar HUD visualizing synthetic threat telemetry vectors.
 */

(function(window) {
  'use strict';

  class ThreatRadar {
    constructor(canvasId) {
      this.canvas = document.getElementById(canvasId);
      if (!this.canvas) return;

      this.ctx = this.canvas.getContext('2d');
      this.angle = 0;
      this.targets = this.generateTargets();
      this.running = true;

      this.resize();
      window.addEventListener('resize', () => this.resize());
      this.animate();
    }

    resize() {
      const rect = this.canvas.parentElement.getBoundingClientRect();
      const size = Math.min(rect.width, 420);
      this.canvas.width = size;
      this.canvas.height = size;
      this.centerX = size / 2;
      this.centerY = size / 2;
      this.radius = size / 2 - 16;
    }

    generateTargets() {
      const tgts = [];
      const labels = ['SYN_FLOOD', 'C2_BEACON', 'SQLI_ATTEMPT', 'CRED_STUFFING', 'PORT_SCAN'];
      for (let i = 0; i < 7; i++) {
        const dist = 0.2 + Math.random() * 0.7;
        const ang = Math.random() * Math.PI * 2;
        tgts.push({
          x: Math.cos(ang) * dist,
          y: Math.sin(ang) * dist,
          label: labels[i % labels.length],
          severity: ['warning', 'danger', 'info'][i % 3],
          alpha: 0,
          pingTime: 0
        });
      }
      return tgts;
    }

    draw() {
      const { ctx, centerX, centerY, radius, angle } = this;
      ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

      // Radar Concentric Circles
      ctx.save();
      ctx.translate(centerX, centerY);

      ctx.strokeStyle = 'rgba(119, 242, 199, 0.18)';
      ctx.lineWidth = 1;

      for (let r = 1; r <= 4; r++) {
        ctx.beginPath();
        ctx.arc(0, 0, (radius / 4) * r, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Crosshairs
      ctx.beginPath();
      ctx.moveTo(-radius, 0);
      ctx.lineTo(radius, 0);
      ctx.moveTo(0, -radius);
      ctx.lineTo(0, radius);
      ctx.stroke();

      // Radar Sweep Line & Gradient Cone
      const grad = ctx.createConicGradient(angle, 0, 0);
      grad.addColorStop(0, 'rgba(119, 242, 199, 0.35)');
      grad.addColorStop(0.15, 'rgba(119, 242, 199, 0.05)');
      grad.addColorStop(0.2, 'rgba(119, 242, 199, 0)');
      grad.addColorStop(1, 'rgba(119, 242, 199, 0)');

      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(0, 0, radius, 0, Math.PI * 2);
      ctx.fill();

      // Sweep Leading Edge
      ctx.strokeStyle = 'rgba(119, 242, 199, 0.9)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(Math.cos(angle) * radius, Math.sin(angle) * radius);
      ctx.stroke();

      // Draw Targets
      this.targets.forEach(tgt => {
        const tx = tgt.x * radius;
        const ty = tgt.y * radius;
        const targetAngle = (Math.atan2(ty, tx) + Math.PI * 2) % (Math.PI * 2);
        const diff = Math.abs(angle - targetAngle);

        if (diff < 0.08) {
          tgt.alpha = 1.0;
        } else {
          tgt.alpha = Math.max(0.08, tgt.alpha - 0.006);
        }

        ctx.fillStyle = tgt.severity === 'danger'
          ? `rgba(255, 107, 125, ${tgt.alpha})`
          : `rgba(119, 242, 199, ${tgt.alpha})`;

        ctx.beginPath();
        ctx.arc(tx, ty, 4, 0, Math.PI * 2);
        ctx.fill();

        if (tgt.alpha > 0.4) {
          ctx.font = '10px monospace';
          ctx.fillText(tgt.label, tx + 8, ty - 4);
        }
      });

      ctx.restore();
    }

    animate() {
      if (!this.running) return;
      this.angle = (this.angle + 0.025) % (Math.PI * 2);
      this.draw();
      requestAnimationFrame(() => this.animate());
    }

    destroy() {
      this.running = false;
    }
  }

  window.NullByteThreatRadar = ThreatRadar;
})(window);
