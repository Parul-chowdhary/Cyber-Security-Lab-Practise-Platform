/**
 * NULLBYTE RANGE — ADVANCED DASHBOARD SYSTEM
 * Real-time cybersecurity monitoring dashboard with advanced data visualization
 * Features: Live metrics, threat maps, activity timelines, performance charts
 * 100% Local-First · Zero External Dependencies
 */

(function(window) {
  'use strict';

  /**
   * Advanced Dashboard Manager
   * Handles all dashboard widgets, real-time updates, and data visualization
   */
  class AdvancedDashboard {
    constructor(containerId, options = {}) {
      this.container = document.getElementById(containerId);
      if (!this.container) {
        console.error('Dashboard container not found:', containerId);
        return;
      }

      this.options = {
        refreshInterval: 1000,
        enableAnimations: true,
        maxDataPoints: 100,
        theme: 'dark',
        layout: 'grid',
        ...options
      };

      this.widgets = new Map();
      this.dataSources = new Map();
      this.layouts = new Map();
      this.activeLayout = 'default';
      this.isRunning = false;
      this.updateInterval = null;
      this.currentTime = Date.now();

      this.dashboardState = {
        overallHealth: 0.95,
        threatLevel: 'low',
        activeAlerts: 0,
        systemLoad: 0.35,
        networkTraffic: 0.42,
        userActivity: 0.67,
        complianceScore: 0.88
      };

      this.initialize();
    }

    initialize() {
      // Setup dashboard structure
      this.setupDashboardStructure();
      
      // Initialize default widgets
      this.initializeDefaultWidgets();
      
      // Setup data sources
      this.setupDataSources();
      
      // Initialize layouts
      this.initializeLayouts();
      
      // Start real-time updates
      this.startUpdates();
      
      // Setup responsive behavior
      this.setupResponsiveBehavior();
      
      console.log('Advanced Dashboard initialized');
    }

    setupDashboardStructure() {
      this.container.innerHTML = `
        <div class="dashboard-container">
          <div class="dashboard-header">
            <div class="dashboard-title">
              <h2>NullByte Security Operations Center</h2>
              <div class="dashboard-status">
                <span class="status-indicator"></span>
                <span class="status-text">OPERATIONAL</span>
              </div>
            </div>
            <div class="dashboard-controls">
              <button class="dashboard-btn" data-action="refresh">Refresh</button>
              <button class="dashboard-btn" data-action="layout">Layout</button>
              <button class="dashboard-btn" data-action="settings">Settings</button>
            </div>
          </div>
          
          <div class="dashboard-metrics">
            <div class="metric-card" data-metric="health">
              <div class="metric-icon">❤️</div>
              <div class="metric-value" id="metric-health">95%</div>
              <div class="metric-label">System Health</div>
              <div class="metric-trend" id="trend-health">↑ 2%</div>
            </div>
            <div class="metric-card" data-metric="threats">
              <div class="metric-icon">⚠️</div>
              <div class="metric-value" id="metric-threats">0</div>
              <div class="metric-label">Active Threats</div>
              <div class="metric-trend" id="trend-threats">↓ 0</div>
            </div>
            <div class="metric-card" data-metric="alerts">
              <div class="metric-icon">🔔</div>
              <div class="metric-value" id="metric-alerts">0</div>
              <div class="metric-label">Security Alerts</div>
              <div class="metric-trend" id="trend-alerts">↓ 0</div>
            </div>
            <div class="metric-card" data-metric="uptime">
              <div class="metric-icon">⏱️</div>
              <div class="metric-value" id="metric-uptime">99.9%</div>
              <div class="metric-label">System Uptime</div>
              <div class="metric-trend" id="trend-uptime">→ 0%</div>
            </div>
          </div>

          <div class="dashboard-content">
            <div class="dashboard-main">
              <div class="widget-container" id="widget-threat-map"></div>
              <div class="widget-container" id="widget-activity-timeline"></div>
              <div class="widget-container" id="widget-performance-charts"></div>
            </div>
            <div class="dashboard-sidebar">
              <div class="widget-container" id="widget-recent-alerts"></div>
              <div class="widget-container" id="widget-top-threats"></div>
              <div class="widget-container" id="widget-system-status"></div>
            </div>
          </div>

          <div class="dashboard-footer">
            <div class="footer-info">
              <span>Last updated: <span id="last-update-time">--:--:--</span></span>
              <span>Data refresh rate: ${this.options.refreshInterval}ms</span>
              <span>Active widgets: <span id="active-widgets-count">0</span></span>
            </div>
          </div>
        </div>
      `;

      // Add event listeners
      this.container.querySelectorAll('.dashboard-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
          const action = e.target.dataset.action;
          this.handleDashboardAction(action);
        });
      });
    }

    initializeDefaultWidgets() {
      // Threat Map Widget
      this.addWidget('threat-map', {
        type: 'threat-map',
        title: 'Global Threat Landscape',
        container: 'widget-threat-map',
        config: {
          showRegions: true,
          showAttackVectors: true,
          realtimeUpdates: true
        }
      });

      // Activity Timeline Widget
      this.addWidget('activity-timeline', {
        type: 'activity-timeline',
        title: 'Security Activity Timeline',
        container: 'widget-activity-timeline',
        config: {
          timeRange: '24h',
          showCategories: true,
          showSeverity: true
        }
      });

      // Performance Charts Widget
      this.addWidget('performance-charts', {
        type: 'performance-charts',
        title: 'System Performance Metrics',
        container: 'widget-performance-charts',
        config: {
          charts: ['cpu', 'memory', 'network', 'disk'],
          realtime: true
        }
      });

      // Recent Alerts Widget
      this.addWidget('recent-alerts', {
        type: 'recent-alerts',
        title: 'Recent Security Alerts',
        container: 'widget-recent-alerts',
        config: {
          maxItems: 10,
          showSeverity: true,
          autoRefresh: true
        }
      });

      // Top Threats Widget
      this.addWidget('top-threats', {
        type: 'top-threats',
        title: 'Top Active Threats',
        container: 'widget-top-threats',
        config: {
          maxItems: 5,
          showTrend: true,
          showDetails: true
        }
      });

      // System Status Widget
      this.addWidget('system-status', {
        type: 'system-status',
        title: 'System Status Overview',
        container: 'widget-system-status',
        config: {
          showServices: true,
          showResources: true,
          showConnectivity: true
        }
      });
    }

    addWidget(widgetId, widgetConfig) {
      const container = document.getElementById(widgetConfig.container);
      if (!container) {
        console.error('Widget container not found:', widgetConfig.container);
        return;
      }

      const widget = this.createWidget(widgetId, widgetConfig);
      this.widgets.set(widgetId, widget);
      container.innerHTML = widget.render();
      widget.initialize();

      this.updateWidgetCount();
    }

    createWidget(widgetId, config) {
      switch (config.type) {
        case 'threat-map':
          return new ThreatMapWidget(widgetId, config);
        case 'activity-timeline':
          return new ActivityTimelineWidget(widgetId, config);
        case 'performance-charts':
          return new PerformanceChartsWidget(widgetId, config);
        case 'recent-alerts':
          return new RecentAlertsWidget(widgetId, config);
        case 'top-threats':
          return new TopThreatsWidget(widgetId, config);
        case 'system-status':
          return new SystemStatusWidget(widgetId, config);
        default:
          return new BaseWidget(widgetId, config);
      }
    }

    setupDataSources() {
      // Simulated real-time data sources
      this.dataSources.set('threats', {
        type: 'streaming',
        updateInterval: 2000,
        generator: () => this.generateThreatData()
      });

      this.dataSources.set('metrics', {
        type: 'streaming',
        updateInterval: 1000,
        generator: () => this.generateMetricsData()
      });

      this.dataSources.set('alerts', {
        type: 'streaming',
        updateInterval: 3000,
        generator: () => this.generateAlertData()
      });

      this.dataSources.set('activity', {
        type: 'streaming',
        updateInterval: 1500,
        generator: () => this.generateActivityData()
      });
    }

    initializeLayouts() {
      this.layouts.set('default', {
        name: 'Default Layout',
        description: 'Standard dashboard layout',
        widgetPositions: {
          'threat-map': { row: 1, col: 1, size: 'large' },
          'activity-timeline': { row: 2, col: 1, size: 'medium' },
          'performance-charts': { row: 2, col: 2, size: 'medium' },
          'recent-alerts': { row: 1, col: 3, size: 'small' },
          'top-threats': { row: 2, col: 3, size: 'small' },
          'system-status': { row: 3, col: 3, size: 'small' }
        }
      });

      this.layouts.set('focused', {
        name: 'Threat Focused',
        description: 'Focus on threat intelligence',
        widgetPositions: {
          'threat-map': { row: 1, col: 1, size: 'xlarge' },
          'top-threats': { row: 2, col: 1, size: 'large' },
          'recent-alerts': { row: 1, col: 2, size: 'medium' }
        }
      });

      this.layouts.set('operations', {
        name: 'Operations View',
        description: 'Focus on system operations',
        widgetPositions: {
          'performance-charts': { row: 1, col: 1, size: 'large' },
          'system-status': { row: 1, col: 2, size: 'large' },
          'activity-timeline': { row: 2, col: 1, size: 'medium' }
        }
      });
    }

    startUpdates() {
      if (this.isRunning) return;
      
      this.isRunning = true;
      this.updateInterval = setInterval(() => {
        this.updateDashboard();
      }, this.options.refreshInterval);
      
      console.log('Dashboard updates started');
    }

    stopUpdates() {
      this.isRunning = false;
      if (this.updateInterval) {
        clearInterval(this.updateInterval);
        this.updateInterval = null;
      }
      console.log('Dashboard updates stopped');
    }

    updateDashboard() {
      this.currentTime = Date.now();
      
      // Update dashboard state
      this.updateDashboardState();
      
      // Update metrics
      this.updateMetrics();
      
      // Update all widgets
      this.widgets.forEach((widget, widgetId) => {
        if (widget.config.config.realtime || widget.config.config.autoRefresh) {
          widget.update(this.getWidgetData(widgetId));
        }
      });
      
      // Update footer info
      this.updateFooterInfo();
    }

    updateDashboardState() {
      // Simulate state changes
      this.dashboardState.systemLoad = 0.3 + Math.random() * 0.2;
      this.dashboardState.networkTraffic = 0.4 + Math.random() * 0.3;
      this.dashboardState.userActivity = 0.6 + Math.random() * 0.3;
      this.dashboardState.overallHealth = 0.9 + Math.random() * 0.1;
      
      // Update threat level based on conditions
      if (this.dashboardState.systemLoad > 0.5 || this.dashboardState.networkTraffic > 0.7) {
        this.dashboardState.threatLevel = 'medium';
      } else {
        this.dashboardState.threatLevel = 'low';
      }
    }

    updateMetrics() {
      const health = Math.round(this.dashboardState.overallHealth * 100);
      const threats = this.generateRandomNumber(0, 5);
      const alerts = this.generateRandomNumber(0, 10);
      const uptime = (99.5 + Math.random() * 0.5).toFixed(1);

      this.updateMetric('health', health + '%', this.generateTrend(health));
      this.updateMetric('threats', threats, this.generateTrend(threats, true));
      this.updateMetric('alerts', alerts, this.generateTrend(alerts, true));
      this.updateMetric('uptime', uptime + '%', '→ 0%');
    }

    updateMetric(metricId, value, trend) {
      const valueElement = document.getElementById(`metric-${metricId}`);
      const trendElement = document.getElementById(`trend-${metricId}`);
      
      if (valueElement) valueElement.textContent = value;
      if (trendElement) trendElement.textContent = trend;
    }

    generateTrend(currentValue, lowerIsBetter = false) {
      const previousValue = parseFloat(currentValue) - (Math.random() * 10 - 5);
      const diff = currentValue - previousValue;
      const direction = diff > 0 ? '↑' : (diff < 0 ? '↓' : '→');
      const absDiff = Math.abs(diff).toFixed(1);
      
      // For metrics where lower is better (threats, alerts), invert the trend
      if (lowerIsBetter) {
        return diff < 0 ? `↓ ${absDiff}%` : (diff > 0 ? `↑ ${absDiff}%` : '→ 0%');
      }
      
      return `${direction} ${absDiff}%`;
    }

    generateRandomNumber(min, max) {
      return Math.floor(Math.random() * (max - min + 1)) + min;
    }

    getWidgetData(widgetId) {
      const widget = this.widgets.get(widgetId);
      if (!widget) return {};

      switch (widget.config.type) {
        case 'threat-map':
          return this.dataSources.get('threats').generator();
        case 'activity-timeline':
          return this.dataSources.get('activity').generator();
        case 'performance-charts':
          return this.dataSources.get('metrics').generator();
        case 'recent-alerts':
          return this.dataSources.get('alerts').generator();
        case 'top-threats':
          return this.dataSources.get('threats').generator();
        case 'system-status':
          return this.dataSources.get('metrics').generator();
        default:
          return {};
      }
    }

    generateThreatData() {
      const threatTypes = ['Malware', 'Phishing', 'DDoS', 'SQL Injection', 'XSS', 'Brute Force'];
      const regions = ['North America', 'Europe', 'Asia', 'South America', 'Africa'];
      
      return {
        threats: threatTypes.map(type => ({
          type: type,
          count: Math.floor(Math.random() * 100),
          severity: ['low', 'medium', 'high', 'critical'][Math.floor(Math.random() * 4)],
          trend: Math.random() > 0.5 ? 'increasing' : 'decreasing'
        })),
        regionalData: regions.map(region => ({
          region: region,
          threatLevel: Math.random(),
          attackCount: Math.floor(Math.random() * 500)
        })),
        vectors: [
          { name: 'Network', value: Math.random() * 100 },
          { name: 'Email', value: Math.random() * 100 },
          { name: 'Web', value: Math.random() * 100 },
          { name: 'Endpoint', value: Math.random() * 100 }
        ]
      };
    }

    generateMetricsData() {
      return {
        cpu: {
          current: this.dashboardState.systemLoad,
          history: this.generateHistoryData(20, 0.2, 0.8),
          cores: 8,
          frequency: '3.2 GHz'
        },
        memory: {
          current: 0.6 + Math.random() * 0.2,
          history: this.generateHistoryData(20, 0.4, 0.9),
          total: '16 GB',
          available: '6.4 GB'
        },
        network: {
          inbound: Math.random() * 1000,
          outbound: Math.random() * 800,
          history: this.generateHistoryData(20, 0, 1000),
          connections: Math.floor(Math.random() * 500)
        },
        disk: {
          usage: 0.5 + Math.random() * 0.3,
          readSpeed: Math.random() * 500,
          writeSpeed: Math.random() * 300,
          iops: Math.floor(Math.random() * 1000)
        }
      };
    }

    generateAlertData() {
      const alertTypes = ['Security', 'Performance', 'System', 'Network'];
      const severities = ['info', 'warning', 'error', 'critical'];
      
      return {
        alerts: Array.from({ length: Math.floor(Math.random() * 8) + 2 }, () => ({
          id: this.generateId(),
          type: alertTypes[Math.floor(Math.random() * alertTypes.length)],
          severity: severities[Math.floor(Math.random() * severities.length)],
          message: this.generateAlertMessage(),
          timestamp: new Date(Date.now() - Math.random() * 3600000).toISOString(),
          source: this.generateSource()
        })),
        summary: {
          total: Math.floor(Math.random() * 20),
          critical: Math.floor(Math.random() * 3),
          warning: Math.floor(Math.random() * 5),
          info: Math.floor(Math.random() * 12)
        }
      };
    }

    generateActivityData() {
      const categories = ['Authentication', 'Network', 'System', 'Application', 'Database'];
      
      return {
        activities: categories.map(category => ({
          category: category,
          events: Math.floor(Math.random() * 100),
          trend: Math.random() > 0.5 ? 'up' : 'down',
          timeline: this.generateTimelineData(24)
        })),
        summary: {
          totalEvents: Math.floor(Math.random() * 1000),
          uniqueUsers: Math.floor(Math.random() * 50),
          avgResponseTime: Math.floor(Math.random() * 100) + 'ms'
        }
      };
    }

    generateHistoryData(points, min, max) {
      return Array.from({ length: points }, () => min + Math.random() * (max - min));
    }

    generateTimelineData(hours) {
      return Array.from({ length: hours }, (_, i) => ({
        hour: i,
        value: Math.floor(Math.random() * 100)
      }));
    }

    generateAlertMessage() {
      const messages = [
        'Unusual login pattern detected',
        'High CPU usage threshold exceeded',
        'Network traffic spike detected',
        'Failed authentication attempts',
        'Service performance degradation',
        'Security policy violation',
        'Disk space running low',
        'Memory usage threshold exceeded'
      ];
      return messages[Math.floor(Math.random() * messages.length)];
    }

    generateSource() {
      const sources = ['System', 'Network', 'Application', 'Database', 'Security'];
      return sources[Math.floor(Math.random() * sources.length)];
    }

    generateId() {
      return 'evt_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
    }

    updateFooterInfo() {
      const timeElement = document.getElementById('last-update-time');
      if (timeElement) {
        timeElement.textContent = new Date().toLocaleTimeString();
      }
    }

    updateWidgetCount() {
      const countElement = document.getElementById('active-widgets-count');
      if (countElement) {
        countElement.textContent = this.widgets.size;
      }
    }

    handleDashboardAction(action) {
      switch (action) {
        case 'refresh':
          this.updateDashboard();
          break;
        case 'layout':
          this.cycleLayout();
          break;
        case 'settings':
          this.showSettings();
          break;
      }
    }

    cycleLayout() {
      const layoutNames = Array.from(this.layouts.keys());
      const currentIndex = layoutNames.indexOf(this.activeLayout);
      const nextIndex = (currentIndex + 1) % layoutNames.length;
      this.activeLayout = layoutNames[nextIndex];
      this.applyLayout(this.activeLayout);
    }

    applyLayout(layoutName) {
      const layout = this.layouts.get(layoutName);
      if (!layout) return;

      console.log('Applying layout:', layout.name);
      // Layout application logic would go here
    }

    showSettings() {
      console.log('Settings panel would open here');
      // Settings panel implementation would go here
    }

    setupResponsiveBehavior() {
      window.addEventListener('resize', () => {
        this.handleResize();
      });
    }

    handleResize() {
      // Responsive adjustments
      const width = window.innerWidth;
      if (width < 768) {
        this.container.classList.add('mobile-view');
      } else {
        this.container.classList.remove('mobile-view');
      }
    }

    destroy() {
      this.stopUpdates();
      this.widgets.forEach(widget => widget.destroy());
      this.widgets.clear();
      this.dataSources.clear();
      this.layouts.clear();
    }
  }

  /**
   * Base Widget Class
   * All widgets extend from this base class
   */
  class BaseWidget {
    constructor(widgetId, config) {
      this.widgetId = widgetId;
      this.config = config;
      this.container = null;
      this.data = {};
      this.isInitialized = false;
    }

    render() {
      return `
        <div class="widget" data-widget-id="${this.widgetId}">
          <div class="widget-header">
            <h3 class="widget-title">${this.config.title}</h3>
            <div class="widget-controls">
              <button class="widget-btn" data-action="refresh">↻</button>
              <button class="widget-btn" data-action="expand">⤢</button>
              <button class="widget-btn" data-action="close">✕</button>
            </div>
          </div>
          <div class="widget-content">
            <div class="widget-loading">Loading...</div>
          </div>
        </div>
      `;
    }

    initialize() {
      this.container = document.querySelector(`[data-widget-id="${this.widgetId}"]`);
      if (this.container) {
        this.setupEventListeners();
        this.isInitialized = true;
      }
    }

    setupEventListeners() {
      const controls = this.container.querySelector('.widget-controls');
      if (controls) {
        controls.addEventListener('click', (e) => {
          const action = e.target.dataset.action;
          this.handleWidgetAction(action);
        });
      }
    }

    handleWidgetAction(action) {
      switch (action) {
        case 'refresh':
          this.refresh();
          break;
        case 'expand':
          this.toggleExpand();
          break;
        case 'close':
          this.close();
          break;
      }
    }

    update(data) {
      this.data = data;
      this.renderContent();
    }

    renderContent() {
      const content = this.container.querySelector('.widget-content');
      if (content) {
        content.innerHTML = this.getContentHTML();
      }
    }

    getContentHTML() {
      return '<div class="widget-placeholder">Widget content</div>';
    }

    refresh() {
      // Widget-specific refresh logic
    }

    toggleExpand() {
      this.container.classList.toggle('expanded');
    }

    close() {
      this.container.style.display = 'none';
    }

    destroy() {
      if (this.container) {
        this.container.remove();
      }
    }
  }

  /**
   * Threat Map Widget
   * Visualizes global threat landscape
   */
  class ThreatMapWidget extends BaseWidget {
    getContentHTML() {
      if (!this.data.threats) return '<div class="widget-placeholder">No threat data available</div>';

      return `
        <div class="threat-map-container">
          <div class="threat-legend">
            <div class="legend-item"><span class="legend-color critical"></span>Critical</div>
            <div class="legend-item"><span class="legend-color high"></span>High</div>
            <div class="legend-item"><span class="legend-color medium"></span>Medium</div>
            <div class="legend-item"><span class="legend-color low"></span>Low</div>
          </div>
          <div class="threat-grid">
            ${this.data.threats.map(threat => `
              <div class="threat-item ${threat.severity}">
                <div class="threat-name">${threat.type}</div>
                <div class="threat-count">${threat.count}</div>
                <div class="threat-trend ${threat.trend}">${threat.trend === 'increasing' ? '↑' : '↓'}</div>
              </div>
            `).join('')}
          </div>
          <div class="attack-vectors">
            <h4>Attack Vectors</h4>
            ${this.data.vectors.map(vector => `
              <div class="vector-item">
                <div class="vector-name">${vector.name}</div>
                <div class="vector-bar">
                  <div class="vector-fill" style="width: ${vector.value}%"></div>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    }
  }

  /**
   * Activity Timeline Widget
   * Shows security activity over time
   */
  class ActivityTimelineWidget extends BaseWidget {
    getContentHTML() {
      if (!this.data.activities) return '<div class="widget-placeholder">No activity data available</div>';

      return `
        <div class="activity-timeline-container">
          <div class="activity-summary">
            <div class="summary-item">
              <div class="summary-label">Total Events</div>
              <div class="summary-value">${this.data.summary.totalEvents}</div>
            </div>
            <div class="summary-item">
              <div class="summary-label">Unique Users</div>
              <div class="summary-value">${this.data.summary.uniqueUsers}</div>
            </div>
            <div class="summary-item">
              <div class="summary-label">Avg Response</div>
              <div class="summary-value">${this.data.summary.avgResponseTime}</div>
            </div>
          </div>
          <div class="activity-chart">
            ${this.data.activities.map(activity => `
              <div class="activity-bar">
                <div class="activity-label">${activity.category}</div>
                <div class="activity-bar-container">
                  <div class="activity-bar-fill ${activity.trend}" style="width: ${activity.events}%"></div>
                </div>
                <div class="activity-value">${activity.events}</div>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    }
  }

  /**
   * Performance Charts Widget
   * Displays system performance metrics
   */
  class PerformanceChartsWidget extends BaseWidget {
    getContentHTML() {
      if (!this.data.cpu) return '<div class="widget-placeholder">No performance data available</div>';

      return `
        <div class="performance-charts-container">
          <div class="performance-grid">
            <div class="performance-card">
              <div class="perf-title">CPU Usage</div>
              <div class="perf-value">${(this.data.cpu.current * 100).toFixed(1)}%</div>
              <div class="perf-chart">
                ${this.data.cpu.history.map((value, i) => `
                  <div class="perf-bar" style="height: ${value * 100}%"></div>
                `).join('')}
              </div>
            </div>
            <div class="performance-card">
              <div class="perf-title">Memory Usage</div>
              <div class="perf-value">${(this.data.memory.current * 100).toFixed(1)}%</div>
              <div class="perf-chart">
                ${this.data.memory.history.map((value, i) => `
                  <div class="perf-bar" style="height: ${value * 100}%"></div>
                `).join('')}
              </div>
            </div>
            <div class="performance-card">
              <div class="perf-title">Network I/O</div>
              <div class="perf-value">${this.data.network.inbound.toFixed(0)} / ${this.data.network.outbound.toFixed(0)}</div>
              <div class="perf-chart">
                ${this.data.network.history.map((value, i) => `
                  <div class="perf-bar" style="height: ${(value / 1000) * 100}%"></div>
                `).join('')}
              </div>
            </div>
            <div class="performance-card">
              <div class="perf-title">Disk Usage</div>
              <div class="perf-value">${(this.data.disk.usage * 100).toFixed(1)}%</div>
              <div class="perf-chart">
                <div class="perf-bar" style="height: ${this.data.disk.usage * 100}%"></div>
              </div>
            </div>
          </div>
        </div>
      `;
    }
  }

  /**
   * Recent Alerts Widget
   * Shows recent security alerts
   */
  class RecentAlertsWidget extends BaseWidget {
    getContentHTML() {
      if (!this.data.alerts) return '<div class="widget-placeholder">No alerts available</div>';

      return `
        <div class="recent-alerts-container">
          <div class="alerts-summary">
            <span class="summary-count">${this.data.summary.total} Total</span>
            <span class="summary-critical">${this.data.summary.critical} Critical</span>
            <span class="summary-warning">${this.data.summary.warning} Warning</span>
          </div>
          <div class="alerts-list">
            ${this.data.alerts.map(alert => `
              <div class="alert-item ${alert.severity}">
                <div class="alert-icon">${this.getAlertIcon(alert.severity)}</div>
                <div class="alert-content">
                  <div class="alert-message">${alert.message}</div>
                  <div class="alert-meta">
                    <span class="alert-type">${alert.type}</span>
                    <span class="alert-time">${this.formatTime(alert.timestamp)}</span>
                  </div>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    }

    getAlertIcon(severity) {
      const icons = {
        critical: '🔴',
        error: '🟠',
        warning: '🟡',
        info: '🔵'
      };
      return icons[severity] || '⚪';
    }

    formatTime(timestamp) {
      const date = new Date(timestamp);
      const now = new Date();
      const diff = now - date;
      
      if (diff < 60000) return 'Just now';
      if (diff < 3600000) return `${Math.floor(diff / 60000)}m ago`;
      if (diff < 86400000) return `${Math.floor(diff / 3600000)}h ago`;
      return date.toLocaleDateString();
    }
  }

  /**
   * Top Threats Widget
   * Displays the most active threats
   */
  class TopThreatsWidget extends BaseWidget {
    getContentHTML() {
      if (!this.data.threats) return '<div class="widget-placeholder">No threat data available</div>';

      const topThreats = this.data.threats
        .sort((a, b) => b.count - a.count)
        .slice(0, 5);

      return `
        <div class="top-threats-container">
          <div class="threats-list">
            ${topThreats.map((threat, index) => `
              <div class="threat-ranking-item ${threat.severity}">
                <div class="threat-rank">${index + 1}</div>
                <div class="threat-info">
                  <div class="threat-name">${threat.type}</div>
                  <div class="threat-meta">
                    <span class="threat-count">${threat.count} attacks</span>
                    <span class="threat-trend ${threat.trend}">${threat.trend === 'increasing' ? '↑' : '↓'}</span>
                  </div>
                </div>
                <div class="threat-severity ${threat.severity}">${threat.severity}</div>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    }
  }

  /**
   * System Status Widget
   * Shows overall system status
   */
  class SystemStatusWidget extends BaseWidget {
    getContentHTML() {
      if (!this.data.cpu) return '<div class="widget-placeholder">No system data available</div>';

      return `
        <div class="system-status-container">
          <div class="status-overall">
            <div class="status-indicator"></div>
            <div class="status-text">All Systems Operational</div>
          </div>
          <div class="status-components">
            <div class="component-item">
              <div class="component-name">CPU</div>
              <div class="component-status ${(this.data.cpu.current < 0.8) ? 'healthy' : 'warning'}">
                ${(this.data.cpu.current * 100).toFixed(1)}%
              </div>
            </div>
            <div class="component-item">
              <div class="component-name">Memory</div>
              <div class="component-status ${(this.data.memory.current < 0.9) ? 'healthy' : 'warning'}">
                ${(this.data.memory.current * 100).toFixed(1)}%
              </div>
            </div>
            <div class="component-item">
              <div class="component-name">Network</div>
              <div class="component-status healthy">
                ${this.data.network.connections} connections
              </div>
            </div>
            <div class="component-item">
              <div class="component-name">Disk</div>
              <div class="component-status ${(this.data.disk.usage < 0.9) ? 'healthy' : 'warning'}">
                ${(this.data.disk.usage * 100).toFixed(1)}%
              </div>
            </div>
          </div>
        </div>
      `;
    }
  }

  window.AdvancedDashboard = AdvancedDashboard;
})(window);