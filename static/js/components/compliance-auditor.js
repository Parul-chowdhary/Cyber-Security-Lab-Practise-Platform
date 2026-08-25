/**
 * NULLBYTE RANGE — SECURITY AUDIT AND COMPLIANCE ENGINE
 * Comprehensive security audit and compliance management system
 * Features: Compliance frameworks, audit trails, risk assessment, policy management
 * 100% Local-First · Zero External Dependencies
 */

(function(window) {
  'use strict';

  /**
   * Security Compliance Auditor
   * Manages compliance frameworks, security audits, and risk assessments
   */
  class ComplianceAuditor {
    constructor(options = {}) {
      this.options = {
        enableNIST: true,
        enableISO27001: true,
        enableGDPR: true,
        enableSOC2: true,
        enablePCIDSS: true,
        enableHIPAA: false,
        autoAudit: true,
        auditInterval: 86400000, // 24 hours
        riskAssessmentInterval: 604800000, // 7 days
        maxAuditHistory: 100,
        ...options
      };

      this.complianceFrameworks = this.initializeComplianceFrameworks();
      this.auditHistory = [];
      this.riskAssessments = [];
      this.securityPolicies = new Map();
      this.controlImplementations = new Map();
      this.vulnerabilities = new Map();
      this.complianceScore = new Map();
      this.auditReports = [];

      this.isRunning = false;
      this.auditInterval = null;
      this.riskAssessmentInterval = null;

      this.initialize();
    }

    initialize() {
      // Initialize security policies
      this.initializeSecurityPolicies();
      
      // Initialize control implementations
      this.initializeControlImplementations();
      
      // Calculate initial compliance scores
      this.calculateComplianceScores();
      
      // Start automated audits
      if (this.options.autoAudit) {
        this.startAutomatedAudits();
      }
      
      console.log('Compliance Auditor initialized with', 
        Object.keys(this.complianceFrameworks).length, 'compliance frameworks');
    }

    initializeComplianceFrameworks() {
      return {
        nist: {
          id: 'nist',
          name: 'NIST Cybersecurity Framework',
          version: '1.1',
          description: 'Framework for improving critical infrastructure cybersecurity',
          categories: [
            {
              id: 'identify',
              name: 'Identify',
              functions: [
                { id: 'ID.AM', name: 'Asset Management', weight: 0.15 },
                { id: 'ID.RA', name: 'Risk Assessment', weight: 0.15 },
                { id: 'ID.GV', name: 'Governance', weight: 0.10 }
              ]
            },
            {
              id: 'protect',
              name: 'Protect',
              functions: [
                { id: 'PR.AC', name: 'Access Control', weight: 0.15 },
                { id: 'PR.DS', name: 'Data Security', weight: 0.15 },
                { id: 'PR.IP', name: 'Infrastructure Protection', weight: 0.10 }
              ]
            },
            {
              id: 'detect',
              name: 'Detect',
              functions: [
                { id: 'DE.CM', name: 'Continuous Monitoring', weight: 0.10 },
                { id: 'DE.AE', name: 'Anomalous Events', weight: 0.10 }
              ]
            },
            {
              id: 'respond',
              name: 'Respond',
              functions: [
                { id: 'RS.RP', name: 'Response Planning', weight: 0.05 },
                { id: 'RS.AN', name: 'Analysis', weight: 0.05 }
              ]
            },
            {
              id: 'recover',
              name: 'Recover',
              functions: [
                { id: 'RC.RP', name: 'Recovery Planning', weight: 0.05 }
              ]
            }
          ],
          controls: [
            { id: 'NIST-001', category: 'ID.AM', description: 'Hardware inventory maintained', required: true },
            { id: 'NIST-002', category: 'ID.AM', description: 'Software inventory maintained', required: true },
            { id: 'NIST-003', category: 'PR.AC', description: 'Access control policies enforced', required: true },
            { id: 'NIST-004', category: 'PR.DS', description: 'Data-at-rest encryption', required: true },
            { id: 'NIST-005', category: 'PR.DS', description: 'Data-in-transit encryption', required: true },
            { id: 'NIST-006', category: 'DE.CM', description: 'Continuous monitoring implemented', required: true },
            { id: 'NIST-007', category: 'DE.AE', description: 'Anomaly detection capabilities', required: true },
            { id: 'NIST-008', category: 'RS.RP', description: 'Incident response plan', required: true },
            { id: 'NIST-009', category: 'RC.RP', description: 'Backup and recovery procedures', required: true },
            { id: 'NIST-010', category: 'PR.IP', description: 'Network security controls', required: true }
          ]
        },
        iso27001: {
          id: 'iso27001',
          name: 'ISO/IEC 27001',
          version: '2017',
          description: 'Information security management system standard',
          domains: [
            {
              id: 'A.5',
              name: 'Information Security Policies',
              controls: [
                { id: 'A.5.1', name: 'Policies for information security', weight: 0.05 }
              ]
            },
            {
              id: 'A.6',
              name: 'Organization of Information Security',
              controls: [
                { id: 'A.6.1', name: 'Internal organization', weight: 0.08 },
                { id: 'A.6.2', name: 'Mobile devices and teleworking', weight: 0.07 }
              ]
            },
            {
              id: 'A.7',
              name: 'Human Resource Security',
              controls: [
                { id: 'A.7.1', name: 'Prior to employment', weight: 0.05 },
                { id: 'A.7.2', name: 'During employment', weight: 0.08 },
                { id: 'A.7.3', name: 'Termination or change of employment', weight: 0.05 }
              ]
            },
            {
              id: 'A.8',
              name: 'Asset Management',
              controls: [
                { id: 'A.8.1', name: 'Asset responsibility', weight: 0.07 },
                { id: 'A.8.2', name: 'Information classification', weight: 0.08 }
              ]
            },
            {
              id: 'A.9',
              name: 'Access Control',
              controls: [
                { id: 'A.9.1', name: 'Business requirement for access control', weight: 0.10 },
                { id: 'A.9.2', name: 'User access management', weight: 0.10 },
                { id: 'A.9.3', name: 'User responsibilities', weight: 0.05 },
                { id: 'A.9.4', name: 'System and application access control', weight: 0.10 }
              ]
            },
            {
              id: 'A.10',
              name: 'Cryptography',
              controls: [
                { id: 'A.10.1', name: 'Cryptographic controls', weight: 0.08 }
              ]
            },
            {
              id: 'A.12',
              name: 'Operations Security',
              controls: [
                { id: 'A.12.1', name: 'Operational procedures and responsibilities', weight: 0.06 },
                { id: 'A.12.2', name: 'Protection from malware', weight: 0.08 },
                { id: 'A.12.3', name: 'Backup', weight: 0.07 },
                { id: 'A.12.4', name: 'Logging and monitoring', weight: 0.09 },
                { id: 'A.12.5', name: 'Control of operational software', weight: 0.05 },
                { id: 'A.12.6', name: 'Technical vulnerability management', weight: 0.08 },
                { id: 'A.12.7', name: 'Information systems audit considerations', weight: 0.05 }
              ]
            }
          ]
        },
        gdpr: {
          id: 'gdpr',
          name: 'General Data Protection Regulation',
          version: '2018',
          description: 'EU data protection and privacy regulation',
          principles: [
            { id: 'lawfulness', name: 'Lawfulness, fairness, and transparency', weight: 0.15 },
            { id: 'purpose', name: 'Purpose limitation', weight: 0.15 },
            { id: 'minimization', name: 'Data minimization', weight: 0.15 },
            { id: 'accuracy', name: 'Accuracy', weight: 0.15 },
            { id: 'storage', name: 'Storage limitation', weight: 0.15 },
            { id: 'integrity', name: 'Integrity and confidentiality', weight: 0.15 },
            { id: 'accountability', name: 'Accountability', weight: 0.10 }
          ],
          rights: [
            { id: 'right_to_access', name: 'Right to access data', implemented: true },
            { id: 'right_to_rectification', name: 'Right to rectification', implemented: true },
            { id: 'right_to_erasure', name: 'Right to erasure', implemented: true },
            { id: 'right_to_portability', name: 'Right to data portability', implemented: false },
            { id: 'right_to_object', name: 'Right to object', implemented: true }
          ],
          controls: [
            { id: 'GDPR-001', description: 'Data protection impact assessments', required: true },
            { id: 'GDPR-002', description: 'Data breach notification procedures', required: true },
            { id: 'GDPR-003', description: 'Data protection officer designation', required: false },
            { id: 'GDPR-004', description: 'Consent management mechanisms', required: true },
            { id: 'GDPR-005', description: 'Data subject request handling', required: true },
            { id: 'GDPR-006', description: 'International data transfer mechanisms', required: true }
          ]
        },
        soc2: {
          id: 'soc2',
          name: 'SOC 2',
          version: '2017',
          description: 'Service Organization Control 2 reporting framework',
          trustServicesCriteria: [
            {
              id: 'CC',
              name: 'Common Criteria',
              points: [
                { id: 'CC1', name: 'Control Environment', weight: 0.10 },
                { id: 'CC2', name: 'Communication and Information', weight: 0.10 },
                { id: 'CC3', name: 'Risk Assessment', weight: 0.10 },
                { id: 'CC4', name: 'Monitoring Activities', weight: 0.10 },
                { id: 'CC5', name: 'Control Activities', weight: 0.10 },
                { id: 'CC6', name: 'Logical and Physical Access', weight: 0.10 },
                { id: 'CC7', name: 'System Operations', weight: 0.10 },
                { id: 'CC8', name: 'Change Management', weight: 0.10 },
                { id: 'CC9', name: 'Risk Mitigation', weight: 0.10 },
                { id: 'CC10', name: 'Information and Communication', weight: 0.10 }
              ]
            }
          ],
          types: [
            { id: 'security', name: 'Security', implemented: true },
            { id: 'availability', name: 'Availability', implemented: true },
            { id: 'processing_integrity', name: 'Processing Integrity', implemented: false },
            { id: 'confidentiality', name: 'Confidentiality', implemented: true },
            { id: 'privacy', name: 'Privacy', implemented: false }
          ]
        },
        pcidss: {
          id: 'pcidss',
          name: 'Payment Card Industry Data Security Standard',
          version: '4.0',
          description: 'Security standard for organizations handling cardholder data',
          requirements: [
            {
              id: '1',
              name: 'Install and maintain network security controls',
              controls: [
                { id: '1.1', name: 'Firewall configuration', weight: 0.20 },
                { id: '1.2', name: 'Secure router and firewall configurations', weight: 0.20 },
                { id: '1.3', name: 'Prohibit direct public access', weight: 0.20 },
                { id: '1.4', name: 'Install personal firewalls', weight: 0.20 },
                { id: '1.5', name: 'Ensure security policies', weight: 0.20 }
              ]
            },
            {
              id: '2',
              name: 'Apply secure configurations to all system components',
              controls: [
                { id: '2.1', name: 'Process and mechanisms for secure config', weight: 0.25 },
                { id: '2.2', name: 'Configuration standards', weight: 0.25 },
                { id: '2.3', name: 'Encrypt all non-console admin access', weight: 0.25 },
                { id: '2.4', name: 'Maintain inventory of system components', weight: 0.25 }
              ]
            },
            {
              id: '3',
              name: 'Protect stored cardholder data',
              controls: [
                { id: '3.1', name: 'Keep cardholder data storage to minimum', weight: 0.33 },
                { id: '3.2', name: 'Encrypt storage of cardholder data', weight: 0.33 },
                { id: '3.3', name: 'Mask PAN when displayed', weight: 0.34 }
              ]
            },
            {
              id: '4',
              name: 'Protect cardholder data in transit',
              controls: [
                { id: '4.1', name: 'Use strong cryptography and security protocols', weight: 0.50 },
                { id: '4.2', name: 'Never send PAN via end-user messaging', weight: 0.50 }
              ]
            }
          ]
        }
      };
    }

    initializeSecurityPolicies() {
      const policies = [
        {
          id: 'POL-001',
          name: 'Acceptable Use Policy',
          category: 'General',
          description: 'Defines acceptable use of organizational systems and data',
          severity: 'high',
          lastReviewed: Date.now(),
          nextReview: Date.now() + 31536000000, // 1 year
          status: 'active',
          complianceFrameworks: ['nist', 'iso27001', 'soc2']
        },
        {
          id: 'POL-002',
          name: 'Data Classification Policy',
          category: 'Data Security',
          description: 'Classifies data based on sensitivity and defines handling requirements',
          severity: 'critical',
          lastReviewed: Date.now(),
          nextReview: Date.now() + 31536000000,
          status: 'active',
          complianceFrameworks: ['nist', 'iso27001', 'gdpr', 'soc2']
        },
        {
          id: 'POL-003',
          name: 'Access Control Policy',
          category: 'Access Control',
          description: 'Defines access control requirements and procedures',
          severity: 'critical',
          lastReviewed: Date.now(),
          nextReview: Date.now() + 15768000000, // 6 months
          status: 'active',
          complianceFrameworks: ['nist', 'iso27001', 'pcidss', 'soc2']
        },
        {
          id: 'POL-004',
          name: 'Incident Response Policy',
          category: 'Incident Management',
          description: 'Defines procedures for responding to security incidents',
          severity: 'high',
          lastReviewed: Date.now(),
          nextReview: Date.now() + 15768000000,
          status: 'active',
          complianceFrameworks: ['nist', 'iso27001', 'soc2']
        },
        {
          id: 'POL-005',
          name: 'Encryption Policy',
          category: 'Data Security',
          description: 'Defines encryption requirements for data at rest and in transit',
          severity: 'critical',
          lastReviewed: Date.now(),
          nextReview: Date.now() + 31536000000,
          status: 'active',
          complianceFrameworks: ['nist', 'iso27001', 'gdpr', 'pcidss', 'soc2']
        },
        {
          id: 'POL-006',
          name: 'Password Policy',
          category: 'Access Control',
          description: 'Defines password complexity and management requirements',
          severity: 'high',
          lastReviewed: Date.now(),
          nextReview: Date.now() + 15768000000,
          status: 'active',
          complianceFrameworks: ['nist', 'iso27001', 'pcidss']
        },
        {
          id: 'POL-007',
          name: 'Backup and Recovery Policy',
          category: 'Business Continuity',
          description: 'Defines backup and recovery procedures',
          severity: 'high',
          lastReviewed: Date.now(),
          nextReview: Date.now() + 31536000000,
          status: 'active',
          complianceFrameworks: ['nist', 'iso27001', 'soc2']
        },
        {
          id: 'POL-008',
          name: 'Change Management Policy',
          category: 'Change Management',
          description: 'Defines procedures for managing system changes',
          severity: 'medium',
          lastReviewed: Date.now(),
          nextReview: Date.now() + 31536000000,
          status: 'active',
          complianceFrameworks: ['nist', 'iso27001', 'soc2']
        },
        {
          id: 'POL-009',
          name: 'Vendor Management Policy',
          category: 'Third-Party Risk',
          description: 'Defines requirements for managing third-party vendors',
          severity: 'medium',
          lastReviewed: Date.now(),
          nextReview: Date.now() + 31536000000,
          status: 'active',
          complianceFrameworks: ['nist', 'iso27001', 'soc2']
        },
        {
          id: 'POL-010',
          name: 'Privacy Policy',
          category: 'Privacy',
          description: 'Defines privacy practices and data subject rights',
          severity: 'critical',
          lastReviewed: Date.now(),
          nextReview: Date.now() + 15768000000,
          status: 'active',
          complianceFrameworks: ['gdpr', 'soc2']
        }
      ];

      policies.forEach(policy => {
        this.securityPolicies.set(policy.id, policy);
      });
    }

    initializeControlImplementations() {
      // Initialize control implementations for each framework
      Object.keys(this.complianceFrameworks).forEach(frameworkId => {
        const framework = this.complianceFrameworks[frameworkId];
        
        if (framework.controls) {
          framework.controls.forEach(control => {
            this.controlImplementations.set(`${frameworkId}-${control.id}`, {
              controlId: control.id,
              frameworkId: frameworkId,
              status: 'implemented',
              implementationDate: Date.now(),
              lastAssessment: Date.now(),
              effectiveness: 0.8 + Math.random() * 0.2,
              gaps: [],
              remediationPlan: null,
              nextAssessment: Date.now() + 7776000000 // 90 days
            });
          });
        }
      });
    }

    startAutomatedAudits() {
      if (this.isRunning) return;
      
      this.isRunning = true;
      
      // Set up audit interval
      this.auditInterval = setInterval(() => {
        this.performComplianceAudit();
      }, this.options.auditInterval);
      
      // Set up risk assessment interval
      this.riskAssessmentInterval = setInterval(() => {
        this.performRiskAssessment();
      }, this.options.riskAssessmentInterval);
      
      console.log('Automated compliance audits started');
    }

    stopAutomatedAudits() {
      this.isRunning = false;
      
      if (this.auditInterval) {
        clearInterval(this.auditInterval);
        this.auditInterval = null;
      }
      
      if (this.riskAssessmentInterval) {
        clearInterval(this.riskAssessmentInterval);
        this.riskAssessmentInterval = null;
      }
      
      console.log('Automated compliance audits stopped');
    }

    performComplianceAudit() {
      const auditId = 'audit_' + Date.now();
      const audit = {
        id: auditId,
        timestamp: Date.now(),
        type: 'automated',
        frameworks: [],
        findings: [],
        overallScore: 0,
        status: 'in_progress',
        auditor: 'system',
        duration: 0
      };

      // Audit each enabled framework
      Object.keys(this.complianceFrameworks).forEach(frameworkId => {
        if (this.options[`enable${frameworkId.charAt(0).toUpperCase() + frameworkId.slice(1)}`]) {
          const frameworkAudit = this.auditFramework(frameworkId);
          audit.frameworks.push(frameworkAudit);
        }
      });

      // Calculate overall score
      if (audit.frameworks.length > 0) {
        audit.overallScore = audit.frameworks.reduce((sum, fw) => sum + fw.score, 0) / audit.frameworks.length;
      }

      // Generate findings
      audit.findings = this.generateAuditFindings(audit);

      audit.status = 'completed';
      audit.duration = Date.now() - audit.timestamp;

      this.auditHistory.push(audit);
      
      // Keep audit history manageable
      if (this.auditHistory.length > this.options.maxAuditHistory) {
        this.auditHistory.shift();
      }

      // Update compliance scores
      this.calculateComplianceScores();

      console.log('Compliance audit completed:', auditId, 'Score:', audit.overallScore.toFixed(2));
      return audit;
    }

    auditFramework(frameworkId) {
      const framework = this.complianceFrameworks[frameworkId];
      if (!framework) return null;

      const frameworkAudit = {
        frameworkId: frameworkId,
        frameworkName: framework.name,
        version: framework.version,
        score: 0,
        categoryScores: {},
        controlResults: [],
        gaps: [],
        recommendations: []
      };

      // Audit controls
      if (framework.controls) {
        framework.controls.forEach(control => {
          const controlKey = `${frameworkId}-${control.id}`;
          const implementation = this.controlImplementations.get(controlKey);
          
          const controlResult = {
            controlId: control.id,
            description: control.description,
            required: control.required,
            status: implementation ? implementation.status : 'not_implemented',
            effectiveness: implementation ? implementation.effectiveness : 0,
            lastAssessed: implementation ? implementation.lastAssessment : null,
            gaps: implementation ? implementation.gaps : ['Control not implemented']
          };

          frameworkAudit.controlResults.push(controlResult);
        });
      }

      // Calculate category scores
      if (framework.categories) {
        framework.categories.forEach(category => {
          const categoryScore = this.calculateCategoryScore(category, frameworkAudit.controlResults);
          frameworkAudit.categoryScores[category.id] = categoryScore;
        });
      }

      // Calculate overall framework score
      frameworkAudit.score = this.calculateFrameworkScore(frameworkAudit);

      // Generate gaps and recommendations
      frameworkAudit.gaps = this.identifyGaps(frameworkAudit);
      frameworkAudit.recommendations = this.generateRecommendations(frameworkAudit);

      return frameworkAudit;
    }

    calculateCategoryScore(category, controlResults) {
      const categoryControls = controlResults.filter(cr => cr.controlId.startsWith(category.id));
      
      if (categoryControls.length === 0) return 0;

      let totalScore = 0;
      let totalWeight = 0;

      category.functions.forEach(func => {
        const funcControls = categoryControls.filter(cr => cr.controlId.startsWith(func.id));
        const funcScore = funcControls.reduce((sum, cr) => sum + (cr.effectiveness || 0), 0) / (funcControls.length || 1);
        
        totalScore += funcScore * func.weight;
        totalWeight += func.weight;
      });

      return totalWeight > 0 ? totalScore / totalWeight : 0;
    }

    calculateFrameworkScore(frameworkAudit) {
      if (Object.keys(frameworkAudit.categoryScores).length > 0) {
        const categoryScores = Object.values(frameworkAudit.categoryScores);
        return categoryScores.reduce((sum, score) => sum + score, 0) / categoryScores.length;
      }

      // Fallback to control-based scoring
      const implementedControls = frameworkAudit.controlResults.filter(cr => cr.status === 'implemented');
      const requiredControls = frameworkAudit.controlResults.filter(cr => cr.required);
      
      if (requiredControls.length === 0) return 0;

      const implementedRequired = requiredControls.filter(cr => cr.status === 'implemented').length;
      return implementedRequired / requiredControls.length;
    }

    identifyGaps(frameworkAudit) {
      const gaps = [];

      frameworkAudit.controlResults.forEach(control => {
        if (control.status !== 'implemented' || control.effectiveness < 0.7) {
          gaps.push({
            controlId: control.controlId,
            description: control.description,
            severity: control.required ? 'high' : 'medium',
            currentStatus: control.status,
            effectiveness: control.effectiveness,
            recommendedAction: this.getRecommendedAction(control)
          });
        }
      });

      return gaps;
    }

    getRecommendedAction(control) {
      if (control.status === 'not_implemented') {
        return 'Implement control';
      }
      if (control.effectiveness < 0.5) {
        return 'Significant improvement needed';
      }
      if (control.effectiveness < 0.7) {
        return 'Moderate improvement needed';
      }
      return 'Monitor and maintain';
    }

    generateRecommendations(frameworkAudit) {
      const recommendations = [];
      
      // Prioritize high-severity gaps
      const highSeverityGaps = frameworkAudit.gaps.filter(gap => gap.severity === 'high');
      const mediumSeverityGaps = frameworkAudit.gaps.filter(gap => gap.severity === 'medium');

      highSeverityGaps.forEach(gap => {
        recommendations.push({
          priority: 'high',
          controlId: gap.controlId,
          action: gap.recommendedAction,
          timeframe: '30 days',
          estimatedEffort: this.estimateEffort(gap)
        });
      });

      mediumSeverityGaps.slice(0, 5).forEach(gap => {
        recommendations.push({
          priority: 'medium',
          controlId: gap.controlId,
          action: gap.recommendedAction,
          timeframe: '90 days',
          estimatedEffort: this.estimateEffort(gap)
        });
      });

      return recommendations;
    }

    estimateEffort(gap) {
      const efforts = {
        'not_implemented': 'high',
        'Significant improvement needed': 'high',
        'Moderate improvement needed': 'medium',
        'Monitor and maintain': 'low'
      };
      return efforts[gap.recommendedAction] || 'medium';
    }

    generateAuditFindings(audit) {
      const findings = [];

      audit.frameworks.forEach(frameworkAudit => {
        frameworkAudit.gaps.forEach(gap => {
          findings.push({
            frameworkId: frameworkAudit.frameworkId,
            controlId: gap.controlId,
            description: gap.description,
            severity: gap.severity,
            status: 'open',
            discovered: audit.timestamp,
            assignee: null,
            dueDate: gap.severity === 'high' ? audit.timestamp + 2592000000 : audit.timestamp + 7776000000
          });
        });
      });

      return findings;
    }

    performRiskAssessment() {
      const assessmentId = 'risk_' + Date.now();
      const assessment = {
        id: assessmentId,
        timestamp: Date.now(),
        type: 'automated',
        risks: [],
        overallRiskLevel: 'medium',
        riskTreatments: [],
        status: 'in_progress'
      };

      // Identify risks from various sources
      const risks = this.identifyRisks();
      assessment.risks = risks;

      // Calculate overall risk level
      assessment.overallRiskLevel = this.calculateOverallRiskLevel(risks);

      // Generate risk treatments
      assessment.riskTreatments = this.generateRiskTreatments(risks);

      assessment.status = 'completed';
      this.riskAssessments.push(assessment);

      // Keep risk assessments manageable
      if (this.riskAssessments.length > 50) {
        this.riskAssessments.shift();
      }

      console.log('Risk assessment completed:', assessmentId, 'Risk Level:', assessment.overallRiskLevel);
      return assessment;
    }

    identifyRisks() {
      const risks = [];

      // Risks from compliance gaps
      const latestAudit = this.auditHistory[this.auditHistory.length - 1];
      if (latestAudit) {
        latestAudit.findings.forEach(finding => {
          if (finding.severity === 'high') {
            risks.push({
              id: 'risk_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9),
              category: 'compliance',
              description: `Compliance gap: ${finding.description}`,
              likelihood: 'medium',
              impact: 'high',
              riskScore: 12, // 3x4
              source: 'compliance_audit',
              sourceId: finding.controlId
            });
          }
        });
      }

      // Operational risks
      risks.push({
        id: 'risk_ops_001',
        category: 'operational',
        description: 'Unauthorized access to sensitive systems',
        likelihood: 'low',
        impact: 'critical',
        riskScore: 8, // 2x4
        source: 'operational'
      });

      risks.push({
        id: 'risk_ops_002',
        category: 'operational',
        description: 'Data breach due to misconfigured access controls',
        likelihood: 'medium',
        impact: 'high',
        riskScore: 12, // 3x4
        source: 'operational'
      });

      // Technology risks
      risks.push({
        id: 'risk_tech_001',
        category: 'technology',
        description: 'Outdated software with known vulnerabilities',
        likelihood: 'medium',
        impact: 'high',
        riskScore: 12, // 3x4
        source: 'technology'
      });

      // Third-party risks
      risks.push({
        id: 'risk_third_001',
        category: 'third_party',
        description: 'Vendor data breach affecting organizational data',
        likelihood: 'low',
        impact: 'high',
        riskScore: 8, // 2x4
        source: 'third_party'
      });

      return risks;
    }

    calculateOverallRiskLevel(risks) {
      if (risks.length === 0) return 'low';

      const averageRiskScore = risks.reduce((sum, risk) => sum + risk.riskScore, 0) / risks.length;

      if (averageRiskScore >= 15) return 'critical';
      if (averageRiskScore >= 10) return 'high';
      if (averageRiskScore >= 5) return 'medium';
      return 'low';
    }

    generateRiskTreatments(risks) {
      const treatments = [];

      risks.forEach(risk => {
        if (risk.riskScore >= 8) { // Only treat significant risks
          treatments.push({
            riskId: risk.id,
            strategy: this.selectRiskTreatmentStrategy(risk),
            description: this.generateTreatmentDescription(risk),
            owner: null,
            status: 'planned',
            targetDate: Date.now() + (risk.riskScore >= 12 ? 2592000000 : 7776000000),
            progress: 0
          });
        }
      });

      return treatments;
    }

    selectRiskTreatmentStrategy(risk) {
      const strategies = ['mitigate', 'transfer', 'accept', 'avoid'];
      
      if (risk.impact === 'critical') return 'mitigate';
      if (risk.category === 'third_party') return 'transfer';
      if (risk.riskScore < 5) return 'accept';
      
      return 'mitigate';
    }

    generateTreatmentDescription(risk) {
      const descriptions = {
        mitigate: `Implement controls to reduce likelihood and/or impact of ${risk.description}`,
        transfer: `Transfer risk to third party through insurance or contractual agreements`,
        accept: `Accept risk within risk tolerance with monitoring`,
        avoid: `Avoid activity that creates risk`
      };
      
      return descriptions[this.selectRiskTreatmentStrategy(risk)] || 'Implement risk treatment';
    }

    calculateComplianceScores() {
      Object.keys(this.complianceFrameworks).forEach(frameworkId => {
        const framework = this.complianceFrameworks[frameworkId];
        
        if (this.options[`enable${frameworkId.charAt(0).toUpperCase() + frameworkId.slice(1)}`]) {
          const score = this.calculateFrameworkComplianceScore(frameworkId);
          this.complianceScore.set(frameworkId, {
            score: score,
            lastCalculated: Date.now(),
            trend: this.calculateScoreTrend(frameworkId, score)
          });
        }
      });
    }

    calculateFrameworkComplianceScore(frameworkId) {
      const framework = this.complianceFrameworks[frameworkId];
      if (!framework || !framework.controls) return 0;

      const implementedControls = framework.controls.filter(control => {
        const controlKey = `${frameworkId}-${control.id}`;
        const implementation = this.controlImplementations.get(controlKey);
        return implementation && implementation.status === 'implemented';
      });

      const requiredControls = framework.controls.filter(control => control.required);
      const implementedRequired = requiredControls.filter(control => {
        const controlKey = `${frameworkId}-${control.id}`;
        const implementation = this.controlImplementations.get(controlKey);
        return implementation && implementation.status === 'implemented';
      });

      if (requiredControls.length === 0) return 0;

      // Base score from required controls
      let baseScore = implementedRequired.length / requiredControls.length;

      // Bonus for additional controls
      const bonusScore = (implementedControls.length - implementedRequired.length) / 
                        (framework.controls.length - requiredControls.length) * 0.2;

      return Math.min(1, baseScore + bonusScore);
    }

    calculateScoreTrend(frameworkId, currentScore) {
      // Get historical scores from audit history
      const frameworkAudits = this.auditHistory
        .filter(audit => audit.frameworks.some(fw => fw.frameworkId === frameworkId))
        .slice(-5); // Last 5 audits

      if (frameworkAudits.length < 2) return 'stable';

      const previousScore = frameworkAudits[frameworkAudits.length - 2]
        .frameworks.find(fw => fw.frameworkId === frameworkId)
        .score;

      const difference = currentScore - previousScore;

      if (difference > 0.05) return 'improving';
      if (difference < -0.05) return 'declining';
      return 'stable';
    }

    // Public API methods
    performManualAudit(frameworkIds) {
      const auditId = 'audit_manual_' + Date.now();
      const audit = {
        id: auditId,
        timestamp: Date.now(),
        type: 'manual',
        frameworks: [],
        findings: [],
        overallScore: 0,
        status: 'in_progress',
        auditor: 'manual',
        duration: 0
      };

      frameworkIds.forEach(frameworkId => {
        if (this.complianceFrameworks[frameworkId]) {
          const frameworkAudit = this.auditFramework(frameworkId);
          audit.frameworks.push(frameworkAudit);
        }
      });

      if (audit.frameworks.length > 0) {
        audit.overallScore = audit.frameworks.reduce((sum, fw) => sum + fw.score, 0) / audit.frameworks.length;
      }

      audit.findings = this.generateAuditFindings(audit);
      audit.status = 'completed';
      audit.duration = Date.now() - audit.timestamp;

      this.auditHistory.push(audit);
      this.calculateComplianceScores();

      return audit;
    }

    updateControlImplementation(frameworkId, controlId, implementationData) {
      const controlKey = `${frameworkId}-${controlId}`;
      const implementation = this.controlImplementations.get(controlKey);
      
      if (implementation) {
        Object.assign(implementation, implementationData);
        implementation.lastAssessment = Date.now();
      } else {
        this.controlImplementations.set(controlKey, {
          controlId: controlId,
          frameworkId: frameworkId,
          status: implementationData.status || 'implemented',
          implementationDate: Date.now(),
          lastAssessment: Date.now(),
          effectiveness: implementationData.effectiveness || 0.8,
          gaps: implementationData.gaps || [],
          remediationPlan: implementationData.remediationPlan || null,
          nextAssessment: Date.now() + 7776000000
        });
      }

      this.calculateComplianceScores();
    }

    addSecurityPolicy(policyData) {
      const policyId = 'POL-' + String(this.securityPolicies.size + 1).padStart(3, '0');
      const policy = {
        id: policyId,
        name: policyData.name,
        category: policyData.category || 'General',
        description: policyData.description,
        severity: policyData.severity || 'medium',
        lastReviewed: Date.now(),
        nextReview: Date.now() + 31536000000,
        status: 'active',
        complianceFrameworks: policyData.complianceFrameworks || []
      };

      this.securityPolicies.set(policyId, policy);
      return policy;
    }

    updateSecurityPolicy(policyId, policyData) {
      const policy = this.securityPolicies.get(policyId);
      if (policy) {
        Object.assign(policy, policyData);
        policy.lastReviewed = Date.now();
      }
    }

    getComplianceScore(frameworkId) {
      return this.complianceScore.get(frameworkId);
    }

    getAllComplianceScores() {
      return Object.fromEntries(this.complianceScore);
    }

    getAuditHistory(limit = 20) {
      return this.auditHistory.slice(-limit);
    }

    getRiskAssessments(limit = 10) {
      return this.riskAssessments.slice(-limit);
    }

    getSecurityPolicies() {
      return Array.from(this.securityPolicies.values());
    }

    getControlImplementations(frameworkId) {
      return Array.from(this.controlImplementations.entries())
        .filter(([key, value]) => value.frameworkId === frameworkId)
        .map(([key, value]) => value);
    }

    generateComplianceReport(frameworkIds) {
      const report = {
        reportId: 'report_' + Date.now(),
        generatedAt: Date.now(),
        frameworks: frameworkIds,
        executiveSummary: '',
        detailedFindings: [],
        riskAssessment: '',
        recommendations: [],
        complianceScores: {},
        appendix: []
      };

      // Get latest audit data
      const latestAudit = this.auditHistory[this.auditHistory.length - 1];
      if (latestAudit) {
        report.frameworks.forEach(frameworkId => {
          const frameworkAudit = latestAudit.frameworks.find(fw => fw.frameworkId === frameworkId);
          if (frameworkAudit) {
            report.complianceScores[frameworkId] = frameworkAudit.score;
            report.detailedFindings.push(...frameworkAudit.gaps);
            report.recommendations.push(...frameworkAudit.recommendations);
          }
        });
      }

      // Get latest risk assessment
      const latestRiskAssessment = this.riskAssessments[this.riskAssessments.length - 1];
      if (latestRiskAssessment) {
        report.riskAssessment = {
          overallRiskLevel: latestRiskAssessment.overallRiskLevel,
          totalRisks: latestRiskAssessment.risks.length,
          highRisks: latestRiskAssessment.risks.filter(r => r.riskScore >= 12).length
        };
      }

      // Generate executive summary
      report.executiveSummary = this.generateExecutiveSummary(report);

      return report;
    }

    generateExecutiveSummary(report) {
      const avgCompliance = Object.values(report.complianceScores).length > 0 ?
        Object.values(report.complianceScores).reduce((a, b) => a + b, 0) / Object.values(report.complianceScores).length : 0;

      return `Overall compliance score: ${(avgCompliance * 100).toFixed(1)}%. ` +
             `Current risk level: ${report.riskAssessment.overallRiskLevel}. ` +
             `Total findings requiring attention: ${report.detailedFindings.length}. ` +
             `High-priority recommendations: ${report.recommendations.filter(r => r.priority === 'high').length}.`;
    }

    exportData() {
      return {
        complianceFrameworks: this.complianceFrameworks,
        auditHistory: this.auditHistory,
        riskAssessments: this.riskAssessments,
        securityPolicies: Array.from(this.securityPolicies.entries()),
        controlImplementations: Array.from(this.controlImplementations.entries()),
        complianceScores: Object.fromEntries(this.complianceScore),
        auditReports: this.auditReports,
        exportTime: new Date().toISOString()
      };
    }

    importData(data) {
      if (data.complianceFrameworks) {
        this.complianceFrameworks = data.complianceFrameworks;
      }
      if (data.auditHistory) {
        this.auditHistory = data.auditHistory;
      }
      if (data.riskAssessments) {
        this.riskAssessments = data.riskAssessments;
      }
      if (data.securityPolicies) {
        this.securityPolicies = new Map(data.securityPolicies);
      }
      if (data.controlImplementations) {
        this.controlImplementations = new Map(data.controlImplementations);
      }
      if (data.complianceScores) {
        this.complianceScore = new Map(Object.entries(data.complianceScores));
      }
    }

    reset() {
      this.stopAutomatedAudits();
      this.auditHistory = [];
      this.riskAssessments = [];
      this.auditReports = [];
      this.initializeControlImplementations();
      this.calculateComplianceScores();
    }

    destroy() {
      this.stopAutomatedAudits();
      this.reset();
    }
  }

  window.ComplianceAuditor = ComplianceAuditor;
})(window);