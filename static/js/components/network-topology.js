/**
 * NULLBYTE RANGE — ADVANCED NETWORK TOPOLOGY VISUALIZATION SYSTEM
 * High-performance network topology visualization with real-time traffic analysis
 * Features: 3D visualization, traffic simulation, threat detection, interactive controls
 * 100% Local-First · Zero External Dependencies
 */

(function(window) {
  'use strict';

  /**
   * Advanced Network Topology Visualizer
   * Comprehensive network visualization with traffic analysis and security monitoring
   */
  class AdvancedNetworkTopology {
    constructor(canvasId, options = {}) {
      this.canvas = document.getElementById(canvasId);
      if (!this.canvas) {
        console.error('Network topology canvas not found:', canvasId);
        return;
      }

      this.options = {
        enable3D: true,
        enableTrafficAnimation: true,
        enableThreatDetection: true,
        enableRealTimeAnalysis: true,
        maxNodes: 100,
        maxLinks: 200,
        trafficSpeed: 1.0,
        cameraDistance: 500,
        rotationSpeed: 0.001,
        ...options
      };

      this.ctx = this.canvas.getContext('2d');
      this.nodes = [];
      this.links = [];
      this.trafficPackets = [];
      this.securityEvents = [];
      this.networkMetrics = {
        totalBandwidth: 0,
        activeConnections: 0,
        threatLevel: 'low',
        packetLoss: 0,
        latency: 0
      };

      this.camera = {
        x: 0,
        y: 0,
        z: this.options.cameraDistance,
        rotationX: 0.3,
        rotationY: 0.5,
        zoom: 1.0
      };

      this.selectedNode = null;
      this.hoveredNode = null;
      this.draggedNode = null;
      this.isDragging = false;
      this.lastMousePosition = { x: 0, y: 0 };

      this.nodeTypes = {
        firewall: { color: '#ff6b7d', icon: '🛡️', size: 25, description: 'Network Firewall' },
        server: { color: '#64b5ff', icon: '🖥️', size: 20, description: 'Application Server' },
        router: { color: '#ffd37a', icon: '🔀', size: 18, description: 'Network Router' },
        switch: { color: '#77f2c7', icon: '🔌', size: 16, description: 'Network Switch' },
        workstation: { color: '#c084fc', icon: '💻', size: 15, description: 'User Workstation' },
        database: { color: '#ff9f43', icon: '🗄️', size: 22, description: 'Database Server' },
        load_balancer: { color: '#54a0ff', icon: '⚖️', size: 18, description: 'Load Balancer' },
        intrusion_detection: { color: '#ff6b6b', icon: '🚨', size: 20, description: 'IDS/IPS System' },
        vpn_gateway: { color: '#5f27cd', icon: '🔐', size: 18, description: 'VPN Gateway' },
        cloud_storage: { color: '#00d2d3', icon: '☁️', size: 24, description: 'Cloud Storage' }
      };

      this.threatLevels = {
        none: { color: '#00d2d3', priority: 0 },
        low: { color: '#54a0ff', priority: 1 },
        medium: { color: '#ffd37a', priority: 2 },
        high: { color: '#ff6b7d', priority: 3 },
        critical: { color: '#ff0000', priority: 4 }
      };

      this.trafficTypes = {
        normal: { color: '#00d2d3', speed: 1.0 },
        encrypted: { color: '#54a0ff', speed: 0.8 },
        malicious: { color: '#ff6b7d', speed: 1.5 },
        suspicious: { color: '#ffd37a', speed: 1.2 }
      };

      this.initialize();
    }

    initialize() {
      // Setup canvas
      this.resize();
      window.addEventListener('resize', () => this.resize());

      // Generate default network topology
      this.generateDefaultTopology();

      // Setup interaction handlers
      this.setupInteractionHandlers();

      // Start animation loop
      this.startAnimation();

      // Start real-time analysis
      if (this.options.enableRealTimeAnalysis) {
        this.startRealTimeAnalysis();
      }

      console.log('Advanced Network Topology initialized');
    }

    resize() {
      const rect = this.canvas.parentElement.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      
      this.canvas.width = rect.width * dpr;
      this.canvas.height = 450 * dpr;
      this.canvas.style.width = rect.width + 'px';
      this.canvas.style.height = '450px';
      
      this.ctx.scale(dpr, dpr);
      this.width = rect.width;
      this.height = 450;
    }

    generateDefaultTopology() {
      // Create realistic network topology
      const topology = {
        layers: [
          {
            name: 'Internet',
            nodes: [
              { id: 'internet', type: 'cloud_storage', x: 0, y: -200, z: 0, label: 'Internet' }
            ]
          },
          {
            name: 'DMZ',
            nodes: [
              { id: 'firewall_ext', type: 'firewall', x: 0, y: -100, z: 0, label: 'External Firewall' },
              { id: 'web_server', type: 'server', x: -100, y: -50, z: 50, label: 'Web Server' },
              { id: 'mail_server', type: 'server', x: 100, y: -50, z: -50, label: 'Mail Server' }
            ]
          },
          {
            name: 'Internal Network',
            nodes: [
              { id: 'firewall_int', type: 'firewall', x: 0, y: 0, z: 0, label: 'Internal Firewall' },
              { id: 'load_balancer', type: 'load_balancer', x: 0, y: 50, z: 0, label: 'Load Balancer' },
              { id: 'app_server_1', type: 'server', x: -80, y: 100, z: 30, label: 'App Server 1' },
              { id: 'app_server_2', type: 'server', x: 80, y: 100, z: -30, label: 'App Server 2' },
              { id: 'database', type: 'database', x: 0, y: 150, z: 0, label: 'Database' }
            ]
          },
          {
            name: 'Management Network',
            nodes: [
              { id: 'ids', type: 'intrusion_detection', x: -150, y: 50, z: 100, label: 'IDS/IPS' },
              { id: 'vpn', type: 'vpn_gateway', x: 150, y: 50, z: -100, label: 'VPN Gateway' },
              { id: 'admin_console', type: 'workstation', x: -200, y: 100, z: 50, label: 'Admin Console' }
            ]
          },
          {
            name: 'User Network',
            nodes: [
              { id: 'switch_1', type: 'switch', x: -100, y: 200, z: 80, label: 'Switch 1' },
              { id: 'switch_2', type: 'switch', x: 100, y: 200, z: -80, label: 'Switch 2' },
              { id: 'workstation_1', type: 'workstation', x: -150, y: 250, z: 60, label: 'Workstation 1' },
              { id: 'workstation_2', type: 'workstation', x: -50, y: 250, z: 100, label: 'Workstation 2' },
              { id: 'workstation_3', type: 'workstation', x: 50, y: 250, z: -100, label: 'Workstation 3' },
              { id: 'workstation_4', type: 'workstation', x: 150, y: 250, z: -60, label: 'Workstation 4' }
            ]
          }
        ],
        connections: [
          { source: 'internet', target: 'firewall_ext' },
          { source: 'firewall_ext', target: 'web_server' },
          { source: 'firewall_ext', target: 'mail_server' },
          { source: 'web_server', target: 'firewall_int' },
          { source: 'mail_server', target: 'firewall_int' },
          { source: 'firewall_int', target: 'load_balancer' },
          { source: 'firewall_int', target: 'ids' },
          { source: 'firewall_int', target: 'vpn' },
          { source: 'load_balancer', target: 'app_server_1' },
          { source: 'load_balancer', target: 'app_server_2' },
          { source: 'app_server_1', target: 'database' },
          { source: 'app_server_2', target: 'database' },
          { source: 'ids', target: 'firewall_int' },
          { source: 'vpn', target: 'firewall_int' },
          { source: 'admin_console', target: 'ids' },
          { source: 'switch_1', target: 'firewall_int' },
          { source: 'switch_2', target: 'firewall_int' },
          { source: 'switch_1', target: 'workstation_1' },
          { source: 'switch_1', target: 'workstation_2' },
          { source: 'switch_2', target: 'workstation_3' },
          { source: 'switch_2', target: 'workstation_4' }
        ]
      };

      // Create nodes
      topology.layers.forEach(layer => {
        layer.nodes.forEach(nodeData => {
          const nodeType = this.nodeTypes[nodeData.type];
          this.nodes.push({
            id: nodeData.id,
            label: nodeData.label,
            type: nodeData.type,
            x: nodeData.x,
            y: nodeData.y,
            z: nodeData.z,
            vx: 0,
            vy: 0,
            vz: 0,
            size: nodeType.size,
            color: nodeType.color,
            icon: nodeType.icon,
            description: nodeType.description,
            threatLevel: 'none',
            connections: 0,
            trafficLoad: 0,
            status: 'active',
            lastActivity: Date.now(),
            metadata: {
              layer: layer.name,
              ip: this.generateIPAddress(),
              mac: this.generateMACAddress(),
              os: this.randomOS(),
              services: this.generateServices(nodeData.type)
            }
          });
        });
      });

      // Create links
      topology.connections.forEach(linkData => {
        const sourceNode = this.nodes.find(n => n.id === linkData.source);
        const targetNode = this.nodes.find(n => n.id === linkData.target);
        
        if (sourceNode && targetNode) {
          this.links.push({
            source: sourceNode,
            target: targetNode,
            bandwidth: Math.random() * 1000 + 100,
            latency: Math.random() * 50 + 1,
            packetLoss: Math.random() * 2,
            status: 'active',
            trafficType: 'normal',
            utilization: 0
          });
          
          sourceNode.connections++;
          targetNode.connections++;
        }
      });

      // Calculate initial network metrics
      this.calculateNetworkMetrics();
    }

    generateIPAddress() {
      return `192.168.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`;
    }

    generateMACAddress() {
      return 'XX:XX:XX:XX:XX:XX'.replace(/X/g, () => 
        '0123456789ABCDEF'[Math.floor(Math.random() * 16)]
      );
    }

    randomOS() {
      const operatingSystems = ['Linux', 'Windows Server', 'macOS', 'FreeBSD', 'Cisco IOS'];
      return operatingSystems[Math.floor(Math.random() * operatingSystems.length)];
    }

    generateServices(nodeType) {
      const serviceMap = {
        firewall: ['SSH', 'HTTP', 'HTTPS'],
        server: ['HTTP', 'HTTPS', 'SSH', 'FTP'],
        router: ['SSH', 'SNMP', 'BGP'],
        switch: ['SSH', 'SNMP', 'LLDP'],
        workstation: ['SSH', 'RDP', 'HTTP'],
        database: ['MySQL', 'PostgreSQL', 'Redis'],
        load_balancer: ['HTTP', 'HTTPS', 'TCP'],
        intrusion_detection: ['SSH', 'HTTP', 'SNMP'],
        vpn_gateway: ['OpenVPN', 'IPSec', 'SSH'],
        cloud_storage: ['S3', 'FTP', 'WebDAV']
      };
      return serviceMap[nodeType] || ['SSH', 'HTTP'];
    }

    setupInteractionHandlers() {
      // Mouse events for 3D navigation
      this.canvas.addEventListener('mousedown', (e) => this.handleMouseDown(e));
      this.canvas.addEventListener('mousemove', (e) => this.handleMouseMove(e));
      this.canvas.addEventListener('mouseup', () => this.handleMouseUp());
      this.canvas.addEventListener('wheel', (e) => this.handleWheel(e));
      this.canvas.addEventListener('click', (e) => this.handleClick(e));
      this.canvas.addEventListener('contextmenu', (e) => this.handleContextMenu(e));

      // Touch events for mobile
      this.canvas.addEventListener('touchstart', (e) => this.handleTouchStart(e));
      this.canvas.addEventListener('touchmove', (e) => this.handleTouchMove(e));
      this.canvas.addEventListener('touchend', () => this.handleTouchEnd());
    }

    handleMouseDown(e) {
      const rect = this.canvas.getBoundingClientRect();
      const mouseX = e.clientX - rect.left;
      const mouseY = e.clientY - rect.top;

      // Check if clicking on a node
      const clickedNode = this.findNodeAtPosition(mouseX, mouseY);
      
      if (clickedNode) {
        this.draggedNode = clickedNode;
        this.selectedNode = clickedNode;
      } else {
        this.isDragging = true;
        this.lastMousePosition = { x: mouseX, y: mouseY };
      }
    }

    handleMouseMove(e) {
      const rect = this.canvas.getBoundingClientRect();
      const mouseX = e.clientX - rect.left;
      const mouseY = e.clientY - rect.top;

      // Update hovered node
      this.hoveredNode = this.findNodeAtPosition(mouseX, mouseY);

      if (this.draggedNode) {
        // Drag node in 3D space (simplified)
        const dx = (mouseX - this.lastMousePosition.x) * 0.5;
        const dy = (mouseY - this.lastMousePosition.y) * 0.5;
        
        this.draggedNode.x += dx;
        this.draggedNode.y += dy;
        
        this.lastMousePosition = { x: mouseX, y: mouseY };
      } else if (this.isDragging) {
        // Rotate camera
        const dx = mouseX - this.lastMousePosition.x;
        const dy = mouseY - this.lastMousePosition.y;
        
        this.camera.rotationY += dx * this.options.rotationSpeed;
        this.camera.rotationX += dy * this.options.rotationSpeed;
        
        // Clamp vertical rotation
        this.camera.rotationX = Math.max(-Math.PI / 2, Math.min(Math.PI / 2, this.camera.rotationX));
        
        this.lastMousePosition = { x: mouseX, y: mouseY };
      }
    }

    handleMouseUp() {
      this.draggedNode = null;
      this.isDragging = false;
    }

    handleWheel(e) {
      e.preventDefault();
      const zoomSpeed = 0.001;
      this.camera.zoom *= (1 - e.deltaY * zoomSpeed);
      this.camera.zoom = Math.max(0.1, Math.min(5, this.camera.zoom));
    }

    handleClick(e) {
      const rect = this.canvas.getBoundingClientRect();
      const mouseX = e.clientX - rect.left;
      const mouseY = e.clientY - rect.top;

      const clickedNode = this.findNodeAtPosition(mouseX, mouseY);
      if (clickedNode) {
        this.showNodeDetails(clickedNode);
      }
    }

    handleContextMenu(e) {
      e.preventDefault();
      const rect = this.canvas.getBoundingClientRect();
      const mouseX = e.clientX - rect.left;
      const mouseY = e.clientY - rect.top;

      const clickedNode = this.findNodeAtPosition(mouseX, mouseY);
      if (clickedNode) {
        this.showNodeContextMenu(clickedNode, e.clientX, e.clientY);
      }
    }

    handleTouchStart(e) {
      if (e.touches.length === 1) {
        const touch = e.touches[0];
        const rect = this.canvas.getBoundingClientRect();
        const mouseX = touch.clientX - rect.left;
        const mouseY = touch.clientY - rect.top;

        this.lastMousePosition = { x: mouseX, y: mouseY };
        this.isDragging = true;
      }
    }

    handleTouchMove(e) {
      if (e.touches.length === 1 && this.isDragging) {
        const touch = e.touches[0];
        const rect = this.canvas.getBoundingClientRect();
        const mouseX = touch.clientX - rect.left;
        const mouseY = touch.clientY - rect.top;

        const dx = mouseX - this.lastMousePosition.x;
        const dy = mouseY - this.lastMousePosition.y;

        this.camera.rotationY += dx * this.options.rotationSpeed;
        this.camera.rotationX += dy * this.options.rotationSpeed;

        this.lastMousePosition = { x: mouseX, y: mouseY };
      }
    }

    handleTouchEnd() {
      this.isDragging = false;
    }

    findNodeAtPosition(mouseX, mouseY) {
      // Project all nodes to 2D and check distance
      for (const node of this.nodes) {
        const projected = this.project3DTo2D(node.x, node.y, node.z);
        const dx = projected.x - mouseX;
        const dy = projected.y - mouseY;
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        if (distance < node.size * this.camera.zoom + 10) {
          return node;
        }
      }
      return null;
    }

    project3DTo2D(x, y, z) {
      // Apply camera rotation
      const cosX = Math.cos(this.camera.rotationX);
      const sinX = Math.sin(this.camera.rotationX);
      const cosY = Math.cos(this.camera.rotationY);
      const sinY = Math.sin(this.camera.rotationY);

      // Rotate around Y axis
      const x1 = x * cosY - z * sinY;
      const z1 = x * sinY + z * cosY;

      // Rotate around X axis
      const y2 = y * cosX - z1 * sinX;
      const z2 = y * sinX + z1 * cosX;

      // Apply camera distance and zoom
      const scale = this.camera.zoom * (this.camera.z / (this.camera.z + z2));
      
      return {
        x: this.width / 2 + x1 * scale,
        y: this.height / 2 + y2 * scale,
        scale: scale,
        z: z2
      };
    }

    startAnimation() {
      const animate = () => {
        this.update();
        this.render();
        requestAnimationFrame(animate);
      };
      animate();
    }

    update() {
      // Update traffic packets
      this.updateTrafficPackets();

      // Update network metrics
      this.calculateNetworkMetrics();

      // Generate random security events
      if (Math.random() < 0.01) {
        this.generateSecurityEvent();
      }

      // Update node statuses
      this.updateNodeStatuses();
    }

    updateTrafficPackets() {
      // Generate new traffic packets
      if (this.trafficPackets.length < 50 && Math.random() < 0.1) {
        const randomLink = this.links[Math.floor(Math.random() * this.links.length)];
        if (randomLink && randomLink.status === 'active') {
          this.trafficPackets.push({
            link: randomLink,
            progress: 0,
            speed: this.options.trafficSpeed * (0.5 + Math.random() * 0.5),
            type: this.determineTrafficType(),
            size: Math.random() * 100 + 10
          });
        }
      }

      // Update existing packets
      this.trafficPackets = this.trafficPackets.filter(packet => {
        packet.progress += packet.speed * 0.02;
        return packet.progress < 1;
      });
    }

    determineTrafficType() {
      const rand = Math.random();
      if (rand < 0.7) return 'normal';
      if (rand < 0.85) return 'encrypted';
      if (rand < 0.95) return 'suspicious';
      return 'malicious';
    }

    calculateNetworkMetrics() {
      let totalBandwidth = 0;
      let activeConnections = 0;
      let totalLatency = 0;
      let totalPacketLoss = 0;

      this.links.forEach(link => {
        if (link.status === 'active') {
          totalBandwidth += link.bandwidth * link.utilization;
          activeConnections++;
          totalLatency += link.latency;
          totalPacketLoss += link.packetLoss;
        }
      });

      this.networkMetrics = {
        totalBandwidth: totalBandwidth,
        activeConnections: activeConnections,
        threatLevel: this.calculateOverallThreatLevel(),
        packetLoss: activeConnections > 0 ? totalPacketLoss / activeConnections : 0,
        latency: activeConnections > 0 ? totalLatency / activeConnections : 0
      };
    }

    calculateOverallThreatLevel() {
      const threatCounts = { none: 0, low: 0, medium: 0, high: 0, critical: 0 };
      
      this.nodes.forEach(node => {
        threatCounts[node.threatLevel]++;
      });

      this.trafficPackets.forEach(packet => {
        if (packet.type === 'malicious') threatCounts.high++;
        if (packet.type === 'suspicious') threatCounts.medium++;
      });

      if (threatCounts.critical > 0) return 'critical';
      if (threatCounts.high > 2) return 'high';
      if (threatCounts.medium > 5) return 'medium';
      if (threatCounts.low > 3) return 'low';
      return 'none';
    }

    generateSecurityEvent() {
      const eventTypes = [
        { type: 'port_scan', severity: 'medium', message: 'Port scanning detected' },
        { type: 'brute_force', severity: 'high', message: 'Brute force attack attempt' },
        { type: 'ddos', severity: 'critical', message: 'DDoS attack pattern detected' },
        { type: 'malware', severity: 'high', message: 'Malware communication detected' },
        { type: 'data_exfiltration', severity: 'critical', message: 'Potential data exfiltration' },
        { type: 'unauthorized_access', severity: 'high', message: 'Unauthorized access attempt' }
      ];

      const eventType = eventTypes[Math.floor(Math.random() * eventTypes.length)];
      const targetNode = this.nodes[Math.floor(Math.random() * this.nodes.length)];

      const event = {
        id: Date.now(),
        type: eventType.type,
        severity: eventType.severity,
        message: eventType.message,
        targetNode: targetNode.id,
        timestamp: Date.now(),
        resolved: false
      };

      this.securityEvents.push(event);
      
      // Update node threat level
      if (targetNode) {
        const currentThreatPriority = this.threatLevels[targetNode.threatLevel].priority;
        const newThreatPriority = this.threatLevels[eventType.severity].priority;
        
        if (newThreatPriority > currentThreatPriority) {
          targetNode.threatLevel = eventType.severity;
        }
      }

      // Keep only recent events
      if (this.securityEvents.length > 100) {
        this.securityEvents.shift();
      }
    }

    updateNodeStatuses() {
      this.nodes.forEach(node => {
        // Random status changes for simulation
        if (Math.random() < 0.001) {
          node.status = Math.random() < 0.9 ? 'active' : 'warning';
        }

        // Update traffic load
        node.trafficLoad = Math.max(0, node.trafficLoad * 0.95 + Math.random() * 0.05);
      });
    }

    render() {
      const ctx = this.ctx;
      ctx.clearRect(0, 0, this.width, this.height);

      // Draw background grid
      this.drawGrid();

      // Draw links
      this.drawLinks();

      // Draw traffic packets
      this.drawTrafficPackets();

      // Draw nodes
      this.drawNodes();

      // Draw UI overlay
      this.drawUIOverlay();
    }

    drawGrid() {
      const ctx = this.ctx;
      ctx.strokeStyle = 'rgba(119, 242, 199, 0.05)';
      ctx.lineWidth = 1;

      const gridSize = 50;
      const gridCount = 20;

      for (let i = -gridCount; i <= gridCount; i++) {
        // Vertical lines
        const x1 = this.width / 2 + (i * gridSize - this.camera.x) * this.camera.zoom;
        ctx.beginPath();
        ctx.moveTo(x1, 0);
        ctx.lineTo(x1, this.height);
        ctx.stroke();

        // Horizontal lines
        const y1 = this.height / 2 + (i * gridSize - this.camera.y) * this.camera.zoom;
        ctx.beginPath();
        ctx.moveTo(0, y1);
        ctx.lineTo(this.width, y1);
        ctx.stroke();
      }
    }

    drawLinks() {
      const ctx = this.ctx;

      this.links.forEach(link => {
        const source = this.project3DTo2D(link.source.x, link.source.y, link.source.z);
        const target = this.project3DTo2D(link.target.x, link.target.y, link.target.z);

        if (source.scale > 0 && target.scale > 0) {
          // Draw link line
          const threatLevel = this.threatLevels[this.networkMetrics.threatLevel];
          const baseColor = link.status === 'active' ? 
            `rgba(119, 242, 199, ${0.2 + link.utilization * 0.3})` : 
            'rgba(255, 107, 125, 0.3)';

          ctx.strokeStyle = baseColor;
          ctx.lineWidth = 2 * Math.min(source.scale, target.scale);
          ctx.beginPath();
          ctx.moveTo(source.x, source.y);
          ctx.lineTo(target.x, target.y);
          ctx.stroke();

          // Draw utilization indicator
          if (link.utilization > 0.7) {
            const midX = (source.x + target.x) / 2;
            const midY = (source.y + target.y) / 2;
            
            ctx.fillStyle = this.threatLevels.high.color;
            ctx.beginPath();
            ctx.arc(midX, midY, 4 * Math.min(source.scale, target.scale), 0, Math.PI * 2);
            ctx.fill();
          }
        }
      });
    }

    drawTrafficPackets() {
      const ctx = this.ctx;

      this.trafficPackets.forEach(packet => {
        const source = this.project3DTo2D(packet.link.source.x, packet.link.source.y, packet.link.source.z);
        const target = this.project3DTo2D(packet.link.target.x, packet.link.target.y, packet.link.target.z);

        if (source.scale > 0 && target.scale > 0) {
          const x = source.x + (target.x - source.x) * packet.progress;
          const y = source.y + (target.y - source.y) * packet.progress;
          const scale = Math.min(source.scale, target.scale);

          const trafficType = this.trafficTypes[packet.type];
          ctx.fillStyle = trafficType.color;
          ctx.beginPath();
          ctx.arc(x, y, 3 * scale, 0, Math.PI * 2);
          ctx.fill();

          // Draw packet glow
          ctx.shadowColor = trafficType.color;
          ctx.shadowBlur = 10;
          ctx.fill();
          ctx.shadowBlur = 0;
        }
      });
    }

    drawNodes() {
      const ctx = this.ctx;

      // Sort nodes by Z for proper depth rendering
      const sortedNodes = [...this.nodes].sort((a, b) => {
        const projA = this.project3DTo2D(a.x, a.y, a.z);
        const projB = this.project3DTo2D(b.x, b.y, b.z);
        return projB.z - projA.z;
      });

      sortedNodes.forEach(node => {
        const projected = this.project3DTo2D(node.x, node.y, node.z);
        
        if (projected.scale > 0) {
          const size = node.size * projected.scale;
          const isSelected = this.selectedNode === node;
          const isHovered = this.hoveredNode === node;

          // Draw node glow
          if (isSelected || isHovered) {
            ctx.shadowColor = node.color;
            ctx.shadowBlur = isSelected ? 20 : 15;
          } else {
            ctx.shadowColor = node.color;
            ctx.shadowBlur = 10;
          }

          // Draw node body
          ctx.fillStyle = node.color;
          ctx.beginPath();
          ctx.arc(projected.x, projected.y, size, 0, Math.PI * 2);
          ctx.fill();

          // Draw threat indicator
          if (node.threatLevel !== 'none') {
            const threatColor = this.threatLevels[node.threatLevel].color;
            ctx.strokeStyle = threatColor;
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.arc(projected.x, projected.y, size + 2, 0, Math.PI * 2);
            ctx.stroke();
          }

          // Draw status indicator
          if (node.status === 'warning') {
            ctx.fillStyle = '#ffd37a';
            ctx.beginPath();
            ctx.arc(projected.x + size - 3, projected.y - size + 3, 4, 0, Math.PI * 2);
            ctx.fill();
          }

          ctx.shadowBlur = 0;

          // Draw node icon
          ctx.font = `${Math.max(10, size * 0.8)}px Arial`;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(node.icon, projected.x, projected.y);

          // Draw node label
          if (projected.scale > 0.5) {
            ctx.font = '11px monospace';
            ctx.fillStyle = '#edf8f5';
            ctx.fillText(node.label, projected.x, projected.y + size + 12);

            // Draw IP address
            ctx.font = '9px monospace';
            ctx.fillStyle = '#83a39e';
            ctx.fillText(node.metadata.ip, projected.x, projected.y + size + 24);
          }
        }
      });
    }

    drawUIOverlay() {
      const ctx = this.ctx;

      // Draw network metrics
      this.drawNetworkMetrics();

      // Draw legend
      this.drawLegend();

      // Draw controls hint
      this.drawControlsHint();
    }

    drawNetworkMetrics() {
      const ctx = this.ctx;
      const metrics = this.networkMetrics;
      const threatLevel = this.threatLevels[metrics.threatLevel];

      // Background panel
      ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
      ctx.fillRect(10, 10, 200, 120);
      ctx.strokeStyle = threatLevel.color;
      ctx.lineWidth = 2;
      ctx.strokeRect(10, 10, 200, 120);

      // Metrics text
      ctx.font = '12px monospace';
      ctx.fillStyle = '#edf8f5';
      ctx.textAlign = 'left';
      
      let y = 30;
      ctx.fillText(`Threat Level: ${metrics.threatLevel.toUpperCase()}`, 20, y);
      y += 20;
      ctx.fillText(`Bandwidth: ${metrics.totalBandwidth.toFixed(1)} Mbps`, 20, y);
      y += 20;
      ctx.fillText(`Connections: ${metrics.activeConnections}`, 20, y);
      y += 20;
      ctx.fillText(`Latency: ${metrics.latency.toFixed(1)} ms`, 20, y);
      y += 20;
      ctx.fillText(`Packet Loss: ${metrics.packetLoss.toFixed(2)}%`, 20, y);
    }

    drawLegend() {
      const ctx = this.ctx;
      const legendX = this.width - 150;
      const legendY = 10;

      // Background
      ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
      ctx.fillRect(legendX, legendY, 140, 180);
      ctx.strokeStyle = 'rgba(119, 242, 199, 0.5)';
      ctx.lineWidth = 1;
      ctx.strokeRect(legendX, legendY, 140, 180);

      // Title
      ctx.font = 'bold 12px monospace';
      ctx.fillStyle = '#edf8f5';
      ctx.textAlign = 'center';
      ctx.fillText('Node Types', legendX + 70, legendY + 20);

      // Legend items
      let y = legendY + 40;
      ctx.textAlign = 'left';
      ctx.font = '10px monospace';

      Object.entries(this.nodeTypes).forEach(([type, config]) => {
        ctx.fillStyle = config.color;
        ctx.beginPath();
        ctx.arc(legendX + 15, y, 6, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#edf8f5';
        ctx.fillText(`${config.icon} ${type}`, legendX + 30, y + 3);
        y += 16;
      });
    }

    drawControlsHint() {
      const ctx = this.ctx;
      const hintX = this.width - 150;
      const hintY = this.height - 60;

      ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
      ctx.fillRect(hintX, hintY, 140, 50);
      ctx.strokeStyle = 'rgba(119, 242, 199, 0.5)';
      ctx.strokeRect(hintX, hintY, 140, 50);

      ctx.font = '10px monospace';
      ctx.fillStyle = '#edf8f5';
      ctx.textAlign = 'left';
      
      let y = hintY + 15;
      ctx.fillText('🖱️ Drag to rotate', hintX + 10, y);
      y += 12;
      ctx.fillText('🔍 Scroll to zoom', hintX + 10, y);
      y += 12;
      ctx.fillText('👆 Click for details', hintX + 10, y);
    }

    showNodeDetails(node) {
      const details = `
Node Details:
============
ID: ${node.id}
Label: ${node.label}
Type: ${node.type}
IP: ${node.metadata.ip}
MAC: ${node.metadata.mac}
OS: ${node.metadata.os}
Status: ${node.status}
Threat Level: ${node.threatLevel}
Connections: ${node.connections}
Traffic Load: ${(node.trafficLoad * 100).toFixed(1)}%
Services: ${node.metadata.services.join(', ')}

Description: ${node.description}
      `;
      
      console.log(details);
      // You could show this in a modal or tooltip
    }

    showNodeContextMenu(node, screenX, screenY) {
      // Context menu implementation would go here
      console.log('Context menu for node:', node.id);
    }

    startRealTimeAnalysis() {
      setInterval(() => {
        this.performRealTimeAnalysis();
      }, 5000);
    }

    performRealTimeAnalysis() {
      // Simulate real-time network analysis
      this.links.forEach(link => {
        // Simulate traffic utilization changes
        link.utilization = Math.max(0, Math.min(1, link.utilization + (Math.random() - 0.5) * 0.1));
        
        // Simulate latency changes
        link.latency = Math.max(1, link.latency + (Math.random() - 0.5) * 2);
      });

      // Check for anomalous patterns
      this.detectAnomalies();
    }

    detectAnomalies() {
      // Simple anomaly detection
      this.links.forEach(link => {
        if (link.utilization > 0.9) {
          console.warn(`High utilization on link: ${link.source.id} -> ${link.target.id}`);
        }
        if (link.latency > 100) {
          console.warn(`High latency on link: ${link.source.id} -> ${link.target.id}`);
        }
      });
    }

    // Public API methods
    addNode(nodeData) {
      const nodeType = this.nodeTypes[nodeData.type] || this.nodeTypes.server;
      const newNode = {
        id: nodeData.id || `node_${Date.now()}`,
        label: nodeData.label || 'New Node',
        type: nodeData.type,
        x: nodeData.x || 0,
        y: nodeData.y || 0,
        z: nodeData.z || 0,
        vx: 0, vy: 0, vz: 0,
        size: nodeType.size,
        color: nodeType.color,
        icon: nodeType.icon,
        description: nodeType.description,
        threatLevel: 'none',
        connections: 0,
        trafficLoad: 0,
        status: 'active',
        lastActivity: Date.now(),
        metadata: {
          ip: nodeData.ip || this.generateIPAddress(),
          mac: this.generateMACAddress(),
          os: nodeData.os || this.randomOS(),
          services: nodeData.services || this.generateServices(nodeData.type)
        }
      };

      this.nodes.push(newNode);
      return newNode;
    }

    addLink(sourceId, targetId, linkData = {}) {
      const sourceNode = this.nodes.find(n => n.id === sourceId);
      const targetNode = this.nodes.find(n => n.id === targetId);

      if (sourceNode && targetNode) {
        const newLink = {
          source: sourceNode,
          target: targetNode,
          bandwidth: linkData.bandwidth || 1000,
          latency: linkData.latency || 10,
          packetLoss: linkData.packetLoss || 0,
          status: 'active',
          trafficType: 'normal',
          utilization: 0
        };

        this.links.push(newLink);
        sourceNode.connections++;
        targetNode.connections++;
        return newLink;
      }

      return null;
    }

    removeNode(nodeId) {
      const index = this.nodes.findIndex(n => n.id === nodeId);
      if (index !== -1) {
        // Remove associated links
        this.links = this.links.filter(link => 
          link.source.id !== nodeId && link.target.id !== nodeId
        );
        // Remove node
        this.nodes.splice(index, 1);
      }
    }

    removeLink(sourceId, targetId) {
      this.links = this.links.filter(link =>
        !(link.source.id === sourceId && link.target.id === targetId)
      );
    }

    setNodeThreatLevel(nodeId, threatLevel) {
      const node = this.nodes.find(n => n.id === nodeId);
      if (node && this.threatLevels[threatLevel]) {
        node.threatLevel = threatLevel;
      }
    }

    getNetworkMetrics() {
      return this.networkMetrics;
    }

    getSecurityEvents() {
      return this.securityEvents;
    }

    resolveSecurityEvent(eventId) {
      const event = this.securityEvents.find(e => e.id === eventId);
      if (event) {
        event.resolved = true;
      }
    }

    resetCamera() {
      this.camera = {
        x: 0,
        y: 0,
        z: this.options.cameraDistance,
        rotationX: 0.3,
        rotationY: 0.5,
        zoom: 1.0
      };
    }

    destroy() {
      // Cleanup
      this.nodes = [];
      this.links = [];
      this.trafficPackets = [];
      this.securityEvents = [];
    }
  }

  window.AdvancedNetworkTopology = AdvancedNetworkTopology;
  // Keep legacy compatibility
  window.NullByteNetworkGraph = AdvancedNetworkTopology;
})(window);
