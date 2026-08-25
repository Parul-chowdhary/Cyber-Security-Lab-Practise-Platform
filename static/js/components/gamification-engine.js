/**
 * NULLBYTE RANGE — ADVANCED GAMIFICATION ENGINE
 * Comprehensive gamification system for cybersecurity training and engagement
 * Features: XP system, achievements, leaderboards, challenges, badges, skill trees
 * 100% Local-First · Zero External Dependencies
 */

(function(window) {
  'use strict';

  /**
   * Gamification Engine
   * Manages all gamification aspects of the platform
   */
  class GamificationEngine {
    constructor(options = {}) {
      this.options = {
        enableXP: true,
        enableAchievements: true,
        enableLeaderboards: true,
        enableSkillTrees: true,
        enableDailyChallenges: true,
        enableStreaks: true,
        enableBadges: true,
        enableLevels: true,
        xpMultiplier: 1.0,
        maxLevel: 100,
        baseXPForLevel: 100,
        xpGrowthFactor: 1.5,
        ...options
      };

      this.playerData = this.initializePlayerData();
      this.achievements = this.initializeAchievements();
      this.skillTrees = this.initializeSkillTrees();
      this.badges = this.initializeBadges();
      this.dailyChallenges = this.initializeDailyChallenges();
      this.leaderboards = this.initializeLeaderboards();
      this.eventHandlers = new Map();
      this.isInitialized = false;

      this.initialize();
    }

    initialize() {
      // Load saved player data
      this.loadPlayerData();
      
      // Generate daily challenges
      this.generateDailyChallenges();
      
      // Check for achievement unlocks
      this.checkAchievements();
      
      // Update skill trees
      this.updateSkillTrees();
      
      // Calculate current level
      this.calculateLevel();
      
      this.isInitialized = true;
      console.log('Gamification Engine initialized');
    }

    initializePlayerData() {
      return {
        playerId: this.generatePlayerId(),
        username: 'Operator',
        level: 1,
        currentXP: 0,
        totalXP: 0,
        skillPoints: 0,
        completedChallenges: [],
        activeStreak: 0,
        longestStreak: 0,
        lastActiveDate: null,
        unlockedAchievements: [],
        earnedBadges: [],
        unlockedSkills: [],
        skillProgress: {},
        statistics: {
          totalSessions: 0,
          totalCompletionTime: 0,
          challengesCompleted: 0,
          hintsUsed: 0,
          perfectScores: 0,
          fastestSolves: [],
          categoriesExplored: new Set(),
          difficultyMastery: {}
        },
        preferences: {
          showNotifications: true,
          soundEffects: true,
          particleEffects: true,
          theme: 'cyberpunk'
        }
      };
    }

    initializeAchievements() {
      return {
        firstSteps: {
          id: 'first_steps',
          name: 'First Steps',
          description: 'Complete your first challenge',
          icon: '🎯',
          rarity: 'common',
          xpReward: 50,
          badgeReward: 'novice',
          condition: (data) => data.statistics.challengesCompleted >= 1,
          unlocked: false
        },
        speed_demon: {
          id: 'speed_demon',
          name: 'Speed Demon',
          description: 'Complete a challenge in under 5 minutes',
          icon: '⚡',
          rarity: 'rare',
          xpReward: 150,
          badgeReward: 'swift',
          condition: (data) => data.statistics.fastestSolves.some(solve => solve.time < 300),
          unlocked: false
        },
        perfectionist: {
          id: 'perfectionist',
          name: 'Perfectionist',
          description: 'Complete 10 challenges without using hints',
          icon: '💎',
          rarity: 'epic',
          xpReward: 300,
          badgeReward: 'perfect',
          condition: (data) => data.statistics.perfectScores >= 10,
          unlocked: false
        },
        explorer: {
          id: 'explorer',
          name: 'Explorer',
          description: 'Complete challenges from 5 different categories',
          icon: '🗺️',
          rarity: 'uncommon',
          xpReward: 100,
          badgeReward: 'explorer',
          condition: (data) => data.statistics.categoriesExplored.size >= 5,
          unlocked: false
        },
        mastermind: {
          id: 'mastermind',
          name: 'Mastermind',
          description: 'Reach level 50',
          icon: '🧠',
          rarity: 'legendary',
          xpReward: 1000,
          badgeReward: 'master',
          condition: (data) => data.level >= 50,
          unlocked: false
        },
        night_owl: {
          id: 'night_owl',
          name: 'Night Owl',
          description: 'Complete 5 challenges between midnight and 6 AM',
          icon: '🦉',
          rarity: 'rare',
          xpReward: 200,
          badgeReward: 'night',
          condition: (data) => data.statistics.nightSessions >= 5,
          unlocked: false
        },
        streak_master: {
          id: 'streak_master',
          name: 'Streak Master',
          description: 'Maintain a 30-day active streak',
          icon: '🔥',
          rarity: 'epic',
          xpReward: 500,
          badgeReward: 'streak',
          condition: (data) => data.activeStreak >= 30,
          unlocked: false
        },
        polyglot: {
          id: 'polyglot',
          name: 'Polyglot',
          description: 'Complete challenges in 10 different categories',
          icon: '🌐',
          rarity: 'legendary',
          xpReward: 800,
          badgeReward: 'polyglot',
          condition: (data) => data.statistics.categoriesExplored.size >= 10,
          unlocked: false
        },
        hint_free: {
          id: 'hint_free',
          name: 'Hint-Free',
          description: 'Complete 25 challenges without using hints',
          icon: '🚫',
          rarity: 'epic',
          xpReward: 400,
          badgeReward: 'independent',
          condition: (data) => data.statistics.perfectScores >= 25,
          unlocked: false
        },
        century: {
          id: 'century',
          name: 'Century',
          description: 'Complete 100 challenges total',
          icon: '💯',
          rarity: 'legendary',
          xpReward: 2000,
          badgeReward: 'century',
          condition: (data) => data.statistics.challengesCompleted >= 100,
          unlocked: false
        }
      };
    }

    initializeSkillTrees() {
      return {
        defensive: {
          id: 'defensive',
          name: 'Defensive Security',
          description: 'Master the art of defense',
          icon: '🛡️',
          skills: {
            network_defense: {
              id: 'network_defense',
              name: 'Network Defense',
              description: 'Improve network security analysis',
              maxLevel: 5,
              currentLevel: 0,
              cost: [1, 2, 3, 4, 5],
              effects: [
                { level: 1, effect: '10% faster network analysis' },
                { level: 2, effect: '15% better threat detection' },
                { level: 3, effect: '20% increased network XP' },
                { level: 4, effect: '25% advanced network tools' },
                { level: 5, effect: '30% network mastery bonus' }
              ],
              prerequisites: []
            },
            malware_analysis: {
              id: 'malware_analysis',
              name: 'Malware Analysis',
              description: 'Enhance malware detection capabilities',
              maxLevel: 5,
              currentLevel: 0,
              cost: [1, 2, 3, 4, 5],
              effects: [
                { level: 1, effect: '10% faster malware analysis' },
                { level: 2, effect: '15% better signature detection' },
                { level: 3, effect: '20% increased malware XP' },
                { level: 4, effect: '25% advanced analysis tools' },
                { level: 5, effect: '30% malware mastery bonus' }
              ],
              prerequisites: ['network_defense']
            },
            incident_response: {
              id: 'incident_response',
              name: 'Incident Response',
              description: 'Improve incident handling efficiency',
              maxLevel: 5,
              currentLevel: 0,
              cost: [2, 3, 4, 5, 6],
              effects: [
                { level: 1, effect: '15% faster incident response' },
                { level: 2, effect: '20% better threat containment' },
                { level: 3, effect: '25% increased response XP' },
                { level: 4, effect: '30% advanced response tools' },
                { level: 5, effect: '35% response mastery bonus' }
              ],
              prerequisites: ['network_defense', 'malware_analysis']
            }
          }
        },
        offensive: {
          id: 'offensive',
          name: 'Offensive Security',
          description: 'Master penetration testing techniques',
          icon: '⚔️',
          skills: {
            reconnaissance: {
              id: 'reconnaissance',
              name: 'Reconnaissance',
              description: 'Enhance information gathering skills',
              maxLevel: 5,
              currentLevel: 0,
              cost: [1, 2, 3, 4, 5],
              effects: [
                { level: 1, effect: '10% faster recon' },
                { level: 2, effect: '15% better data collection' },
                { level: 3, effect: '20% increased recon XP' },
                { level: 4, effect: '25% advanced recon tools' },
                { level: 5, effect: '30% recon mastery bonus' }
              ],
              prerequisites: []
            },
            exploitation: {
              id: 'exploitation',
              name: 'Exploitation',
              description: 'Improve vulnerability exploitation',
              maxLevel: 5,
              currentLevel: 0,
              cost: [2, 3, 4, 5, 6],
              effects: [
                { level: 1, effect: '10% faster exploitation' },
                { level: 2, effect: '15% better exploit success' },
                { level: 3, effect: '20% increased exploit XP' },
                { level: 4, effect: '25% advanced exploit tools' },
                { level: 5, effect: '30% exploit mastery bonus' }
              ],
              prerequisites: ['reconnaissance']
            },
            post_exploitation: {
              id: 'post_exploitation',
              name: 'Post-Exploitation',
              description: 'Master post-exploitation techniques',
              maxLevel: 5,
              currentLevel: 0,
              cost: [3, 4, 5, 6, 7],
              effects: [
                { level: 1, effect: '15% faster post-exploitation' },
                { level: 2, effect: '20% better persistence' },
                { level: 3, effect: '25% increased post-exploit XP' },
                { level: 4, effect: '30% advanced post-exploit tools' },
                { level: 5, effect: '35% post-exploit mastery bonus' }
              ],
              prerequisites: ['reconnaissance', 'exploitation']
            }
          }
        },
        analysis: {
          id: 'analysis',
          name: 'Digital Forensics',
          description: 'Master digital investigation techniques',
          icon: '🔍',
          skills: {
            file_analysis: {
              id: 'file_analysis',
              name: 'File Analysis',
              description: 'Enhance file examination capabilities',
              maxLevel: 5,
              currentLevel: 0,
              cost: [1, 2, 3, 4, 5],
              effects: [
                { level: 1, effect: '10% faster file analysis' },
                { level: 2, effect: '15% better file recovery' },
                { level: 3, effect: '20% increased analysis XP' },
                { level: 4, effect: '25% advanced analysis tools' },
                { level: 5, effect: '30% analysis mastery bonus' }
              ],
              prerequisites: []
            },
            memory_forensics: {
              id: 'memory_forensics',
              name: 'Memory Forensics',
              description: 'Improve memory analysis skills',
              maxLevel: 5,
              currentLevel: 0,
              cost: [2, 3, 4, 5, 6],
              effects: [
                { level: 1, effect: '10% faster memory analysis' },
                { level: 2, effect: '15% better memory recovery' },
                { level: 3, effect: '20% increased memory XP' },
                { level: 4, effect: '25% advanced memory tools' },
                { level: 5, effect: '30% memory mastery bonus' }
              ],
              prerequisites: ['file_analysis']
            },
            network_forensics: {
              id: 'network_forensics',
              name: 'Network Forensics',
              description: 'Master network traffic analysis',
              maxLevel: 5,
              currentLevel: 0,
              cost: [3, 4, 5, 6, 7],
              effects: [
                { level: 1, effect: '15% faster network analysis' },
                { level: 2, effect: '20% better traffic reconstruction' },
                { level: 3, effect: '25% increased network XP' },
                { level: 4, effect: '30% advanced network tools' },
                { level: 5, effect: '35% network mastery bonus' }
              ],
              prerequisites: ['file_analysis', 'memory_forensics']
            }
          }
        }
      };
    }

    initializeBadges() {
      return {
        novice: {
          id: 'novice',
          name: 'Novice Operator',
          description: 'Started your cybersecurity journey',
          icon: '🎖️',
          rarity: 'common',
          category: 'progression'
        },
        swift: {
          id: 'swift',
          name: 'Swift Solver',
          description: 'Completed challenges with impressive speed',
          icon: '⚡',
          rarity: 'rare',
          category: 'skill'
        },
        perfect: {
          id: 'perfect',
          name: 'Perfect Score',
          description: 'Achieved flawless performance',
          icon: '💎',
          rarity: 'epic',
          category: 'skill'
        },
        explorer: {
          id: 'explorer',
          name: 'Category Explorer',
          description: 'Explored multiple challenge categories',
          icon: '🗺️',
          rarity: 'uncommon',
          category: 'exploration'
        },
        master: {
          id: 'master',
          name: 'Security Master',
          description: 'Reached mastery level',
          icon: '🧠',
          rarity: 'legendary',
          category: 'progression'
        },
        night: {
          id: 'night',
          name: 'Night Operator',
          description: 'Active during late hours',
          icon: '🦉',
          rarity: 'rare',
          category: 'special'
        },
        streak: {
          id: 'streak',
          name: 'Streak Champion',
          description: 'Maintained consistent activity',
          icon: '🔥',
          rarity: 'epic',
          category: 'consistency'
        },
        polyglot: {
          id: 'polyglot',
          name: 'Security Polyglot',
          description: 'Mastered multiple security domains',
          icon: '🌐',
          rarity: 'legendary',
          category: 'mastery'
        },
        independent: {
          id: 'independent',
          name: 'Independent Solver',
          description: 'Relies on skills, not hints',
          icon: '🚫',
          rarity: 'epic',
          category: 'skill'
        },
        century: {
          id: 'century',
          name: 'Century Club',
          description: 'Completed 100 challenges',
          icon: '💯',
          rarity: 'legendary',
          category: 'milestone'
        }
      };
    }

    initializeDailyChallenges() {
      return {
        challenges: [],
        lastRefresh: null,
        completedToday: []
      };
    }

    initializeLeaderboards() {
      return {
        global: {
          id: 'global',
          name: 'Global Leaderboard',
          description: 'Top operators worldwide',
          players: [],
          updateTime: null
        },
        weekly: {
          id: 'weekly',
          name: 'Weekly Leaderboard',
          description: 'Top performers this week',
          players: [],
          updateTime: null
        },
        category: {
          id: 'category',
          name: 'Category Leaders',
          description: 'Top performers by category',
          players: {},
          updateTime: null
        }
      };
    }

    generatePlayerId() {
      return 'player_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
    }

    calculateLevel() {
      let level = 1;
      let xpNeeded = this.options.baseXPForLevel;
      let xpRemaining = this.playerData.totalXP;

      while (xpRemaining >= xpNeeded && level < this.options.maxLevel) {
        xpRemaining -= xpNeeded;
        level++;
        xpNeeded = Math.floor(xpNeeded * this.options.xpGrowthFactor);
      }

      this.playerData.level = level;
      this.playerData.currentXP = xpRemaining;
      this.playerData.xpNeeded = xpNeeded;

      return level;
    }

    addXP(amount, source = 'general') {
      const multipliedAmount = Math.floor(amount * this.options.xpMultiplier);
      this.playerData.totalXP += multipliedAmount;
      
      const oldLevel = this.playerData.level;
      this.calculateLevel();
      
      if (this.playerData.level > oldLevel) {
        this.handleLevelUp(oldLevel, this.playerData.level);
      }

      this.triggerEvent('xpGained', {
        amount: multipliedAmount,
        source: source,
        newLevel: this.playerData.level
      });

      this.savePlayerData();
      return multipliedAmount;
    }

    handleLevelUp(oldLevel, newLevel) {
      // Award skill points for level up
      const skillPointsGained = newLevel - oldLevel;
      this.playerData.skillPoints += skillPointsGained;

      this.triggerEvent('levelUp', {
        oldLevel: oldLevel,
        newLevel: newLevel,
        skillPointsGained: skillPointsGained
      });

      // Check for level-based achievements
      this.checkAchievements();
    }

    completeChallenge(challengeData) {
      const completion = {
        challengeId: challengeData.id,
        completedAt: Date.now(),
        timeSpent: challengeData.timeSpent || 0,
        hintsUsed: challengeData.hintsUsed || 0,
        difficulty: challengeData.difficulty || 'medium',
        category: challengeData.category || 'general',
        xpEarned: 0
      };

      // Calculate XP based on various factors
      let baseXP = this.getBaseXPForDifficulty(challengeData.difficulty);
      
      // Time bonus
      if (completion.timeSpent < 300) { // Under 5 minutes
        baseXP *= 1.5;
        completion.timeBonus = true;
      }

      // No hints bonus
      if (completion.hintsUsed === 0) {
        baseXP *= 1.3;
        completion.noHintsBonus = true;
        this.playerData.statistics.perfectScores++;
      }

      // Streak bonus
      if (this.playerData.activeStreak > 0) {
        baseXP *= (1 + this.playerData.activeStreak * 0.02);
      }

      completion.xpEarned = Math.floor(baseXP);
      this.addXP(completion.xpEarned, 'challenge');

      // Update statistics
      this.playerData.statistics.challengesCompleted++;
      this.playerData.statistics.totalSessions++;
      this.playerData.statistics.totalCompletionTime += completion.timeSpent;
      this.playerData.statistics.hintsUsed += completion.hintsUsed;
      this.playerData.statistics.categoriesExplored.add(completion.category);

      // Track fastest solves
      this.playerData.statistics.fastestSolves.push({
        challengeId: completion.challengeId,
        time: completion.timeSpent,
        completedAt: completion.completedAt
      });
      this.playerData.statistics.fastestSolves.sort((a, b) => a.time - b.time);
      this.playerData.statistics.fastestSolves = this.playerData.statistics.fastestSolves.slice(0, 10);

      // Update daily streak
      this.updateDailyStreak();

      // Check achievements
      this.checkAchievements();

      // Update leaderboards
      this.updateLeaderboards();

      this.playerData.completedChallenges.push(completion);
      this.savePlayerData();

      this.triggerEvent('challengeCompleted', completion);

      return completion;
    }

    getBaseXPForDifficulty(difficulty) {
      const baseValues = {
        beginner: 50,
        easy: 75,
        medium: 100,
        hard: 150,
        expert: 200,
        insane: 300
      };
      return baseValues[difficulty] || 100;
    }

    updateDailyStreak() {
      const today = new Date().toDateString();
      const lastActive = this.playerData.lastActiveDate;

      if (lastActive !== today) {
        const yesterday = new Date(Date.now() - 86400000).toDateString();
        
        if (lastActive === yesterday) {
          this.playerData.activeStreak++;
        } else if (lastActive !== today) {
          this.playerData.activeStreak = 1;
        }

        this.playerData.lastActiveDate = today;
        
        if (this.playerData.activeStreak > this.playerData.longestStreak) {
          this.playerData.longestStreak = this.playerData.activeStreak;
        }
      }
    }

    checkAchievements() {
      Object.values(this.achievements).forEach(achievement => {
        if (!achievement.unlocked && achievement.condition(this.playerData)) {
          this.unlockAchievement(achievement.id);
        }
      });
    }

    unlockAchievement(achievementId) {
      const achievement = this.achievements[achievementId];
      if (!achievement || achievement.unlocked) return;

      achievement.unlocked = true;
      this.playerData.unlockedAchievements.push(achievementId);

      // Award XP
      this.addXP(achievement.xpReward, 'achievement');

      // Award badge if applicable
      if (achievement.badgeReward && !this.playerData.earnedBadges.includes(achievement.badgeReward)) {
        this.earnBadge(achievement.badgeReward);
      }

      this.triggerEvent('achievementUnlocked', achievement);
      this.savePlayerData();
    }

    earnBadge(badgeId) {
      const badge = this.badges[badgeId];
      if (!badge || this.playerData.earnedBadges.includes(badgeId)) return;

      this.playerData.earnedBadges.push(badgeId);
      this.triggerEvent('badgeEarned', badge);
    }

    upgradeSkill(treeId, skillId) {
      const tree = this.skillTrees[treeId];
      if (!tree) return false;

      const skill = tree.skills[skillId];
      if (!skill) return false;

      const currentLevel = skill.currentLevel;
      if (currentLevel >= skill.maxLevel) return false;

      const cost = skill.cost[currentLevel];
      if (this.playerData.skillPoints < cost) return false;

      // Check prerequisites
      const prerequisitesMet = skill.prerequisites.every(prereq => {
        const prereqSkill = tree.skills[prereq];
        return prereqSkill && prereqSkill.currentLevel > 0;
      });

      if (!prerequisitesMet) return false;

      // Upgrade skill
      this.playerData.skillPoints -= cost;
      skill.currentLevel++;
      this.playerData.unlockedSkills.push(`${treeId}.${skillId}`);
      
      if (!this.playerData.skillProgress[skillId]) {
        this.playerData.skillProgress[skillId] = 0;
      }
      this.playerData.skillProgress[skillId] = skill.currentLevel;

      this.triggerEvent('skillUpgraded', {
        treeId: treeId,
        skillId: skillId,
        newLevel: skill.currentLevel
      });

      this.savePlayerData();
      return true;
    }

    generateDailyChallenges() {
      const today = new Date().toDateString();
      if (this.dailyChallenges.lastRefresh === today) return;

      const challengeTemplates = [
        { type: 'complete_challenges', target: 3, description: 'Complete 3 challenges', xpReward: 100 },
        { type: 'specific_category', target: 1, category: 'network', description: 'Complete a network challenge', xpReward: 75 },
        { type: 'no_hints', target: 2, description: 'Complete 2 challenges without hints', xpReward: 150 },
        { type: 'speed_run', target: 1, timeLimit: 300, description: 'Complete a challenge in under 5 minutes', xpReward: 125 },
        { type: 'xp_gain', target: 500, description: 'Earn 500 XP', xpReward: 50 },
        { type: 'skill_upgrade', target: 1, description: 'Upgrade a skill', xpReward: 80 }
      ];

      this.dailyChallenges.challenges = challengeTemplates
        .sort(() => Math.random() - 0.5)
        .slice(0, 3)
        .map((template, index) => ({
          id: `daily_${Date.now()}_${index}`,
          ...template,
          progress: 0,
          completed: false
        }));

      this.dailyChallenges.lastRefresh = today;
      this.dailyChallenges.completedToday = [];
    }

    updateDailyChallengeProgress(challengeType, amount = 1) {
      this.dailyChallenges.challenges.forEach(challenge => {
        if (challenge.completed) return;

        if (challenge.type === challengeType) {
          challenge.progress = Math.min(challenge.progress + amount, challenge.target);
          
          if (challenge.progress >= challenge.target) {
            challenge.completed = true;
            this.dailyChallenges.completedToday.push(challenge.id);
            this.addXP(challenge.xpReward, 'daily_challenge');
            
            this.triggerEvent('dailyChallengeCompleted', challenge);
          }
        }
      });
    }

    updateLeaderboards() {
      // Update global leaderboard
      this.leaderboards.global.players.push({
        playerId: this.playerData.playerId,
        username: this.playerData.username,
        level: this.playerData.level,
        totalXP: this.playerData.totalXP,
        challengesCompleted: this.playerData.statistics.challengesCompleted,
        lastUpdate: Date.now()
      });

      // Sort by total XP
      this.leaderboards.global.players.sort((a, b) => b.totalXP - a.totalXP);
      this.leaderboards.global.players = this.leaderboards.global.players.slice(0, 100);
      this.leaderboards.global.updateTime = Date.now();

      // Similar updates for other leaderboards
    }

    triggerEvent(eventName, data) {
      if (this.eventHandlers.has(eventName)) {
        this.eventHandlers.get(eventName).forEach(handler => {
          try {
            handler(data);
          } catch (error) {
            console.error(`Event handler error for ${eventName}:`, error);
          }
        });
      }
    }

    on(eventName, handler) {
      if (!this.eventHandlers.has(eventName)) {
        this.eventHandlers.set(eventName, []);
      }
      this.eventHandlers.get(eventName).push(handler);
    }

    savePlayerData() {
      try {
        const dataToSave = {
          ...this.playerData,
          statistics: {
            ...this.playerData.statistics,
            categoriesExplored: Array.from(this.playerData.statistics.categoriesExplored)
          }
        };
        localStorage.setItem('nullbyte_gamification_data', JSON.stringify(dataToSave));
      } catch (error) {
        console.error('Failed to save player data:', error);
      }
    }

    loadPlayerData() {
      try {
        const savedData = localStorage.getItem('nullbyte_gamification_data');
        if (savedData) {
          const parsedData = JSON.parse(savedData);
          this.playerData = {
            ...this.playerData,
            ...parsedData,
            statistics: {
              ...this.playerData.statistics,
              ...parsedData.statistics,
              categoriesExplored: new Set(parsedData.statistics.categoriesExplored || [])
            }
          };

          // Restore skill tree progress
          Object.keys(this.skillTrees).forEach(treeId => {
            Object.keys(this.skillTrees[treeId].skills).forEach(skillId => {
              const progressKey = `${treeId}.${skillId}`;
              if (this.playerData.unlockedSkills.includes(progressKey)) {
                const level = this.playerData.skillProgress[skillId] || 0;
                this.skillTrees[treeId].skills[skillId].currentLevel = level;
              }
            });
          });

          // Restore achievement status
          Object.keys(this.achievements).forEach(achievementId => {
            if (this.playerData.unlockedAchievements.includes(achievementId)) {
              this.achievements[achievementId].unlocked = true;
            }
          });
        }
      } catch (error) {
        console.error('Failed to load player data:', error);
      }
    }

    getPlayerData() {
      return {
        ...this.playerData,
        statistics: {
          ...this.playerData.statistics,
          categoriesExplored: Array.from(this.playerData.statistics.categoriesExplored)
        }
      };
    }

    getAchievements() {
      return Object.values(this.achievements).map(achievement => ({
        ...achievement,
        unlocked: this.playerData.unlockedAchievements.includes(achievement.id)
      }));
    }

    getSkillTrees() {
      return this.skillTrees;
    }

    getBadges() {
      return Object.values(this.badges).map(badge => ({
        ...badge,
        earned: this.playerData.earnedBadges.includes(badge.id)
      }));
    }

    getDailyChallenges() {
      return this.dailyChallenges.challenges;
    }

    getLeaderboards() {
      return this.leaderboards;
    }

    reset() {
      localStorage.removeItem('nullbyte_gamification_data');
      this.playerData = this.initializePlayerData();
      this.achievements = this.initializeAchievements();
      this.skillTrees = this.initializeSkillTrees();
      this.dailyChallenges = this.initializeDailyChallenges();
      this.leaderboards = this.initializeLeaderboards();
    }

    exportData() {
      return {
        playerData: this.getPlayerData(),
        achievements: this.getAchievements(),
        skillTrees: this.getSkillTrees(),
        badges: this.getBadges(),
        dailyChallenges: this.getDailyChallenges(),
        leaderboards: this.getLeaderboards(),
        exportTime: new Date().toISOString()
      };
    }

    importData(data) {
      if (data.playerData) {
        this.playerData = {
          ...this.playerData,
          ...data.playerData,
          statistics: {
            ...this.playerData.statistics,
            ...data.playerData.statistics,
            categoriesExplored: new Set(data.playerData.statistics.categoriesExplored || [])
          }
        };
      }

      if (data.achievements) {
        data.achievements.forEach(achievement => {
          if (achievement.unlocked && this.achievements[achievement.id]) {
            this.achievements[achievement.id].unlocked = true;
          }
        });
      }

      if (data.skillTrees) {
        Object.keys(data.skillTrees).forEach(treeId => {
          if (this.skillTrees[treeId]) {
            Object.keys(data.skillTrees[treeId].skills).forEach(skillId => {
              if (this.skillTrees[treeId].skills[skillId]) {
                this.skillTrees[treeId].skills[skillId].currentLevel = 
                  data.skillTrees[treeId].skills[skillId].currentLevel;
              }
            });
          }
        });
      }

      this.savePlayerData();
    }
  }

  window.GamificationEngine = GamificationEngine;
})(window);