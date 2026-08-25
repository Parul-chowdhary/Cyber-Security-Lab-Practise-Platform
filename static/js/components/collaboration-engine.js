/**
 * NULLBYTE RANGE — COLLABORATION AND MULTIPLAYER ENGINE
 * Advanced collaboration system for cybersecurity training and team operations
 * Features: Real-time collaboration, team challenges, shared workspaces, communication
 * 100% Local-First · Zero External Dependencies
 */

(function(window) {
  'use strict';

  /**
   * Collaboration Engine
   * Manages multiplayer sessions, team collaboration, and shared workspaces
   */
  class CollaborationEngine {
    constructor(options = {}) {
      this.options = {
        enableRealTimeCollaboration: true,
        enableTeamChallenges: true,
        enableSharedWorkspaces: true,
        enableVoiceChat: false,
        enableVideoChat: false,
        enableScreenSharing: false,
        maxTeamSize: 6,
        maxSessionDuration: 7200, // 2 hours
        syncInterval: 1000,
        ...options
      };

      this.currentUser = {
        id: this.generateUserId(),
        username: 'Operator_' + Math.floor(Math.random() * 1000),
        role: 'participant',
        status: 'online',
        permissions: ['read', 'write', 'execute'],
        joinedAt: Date.now()
      };

      this.activeSessions = new Map();
      this.teams = new Map();
      this.workspaces = new Map();
      this.messages = [];
      this.events = [];
      this.presence = new Map();

      this.isRunning = false;
      this.syncInterval = null;

      this.initialize();
    }

    initialize() {
      // Initialize default team
      this.createDefaultTeam();
      
      // Initialize default workspace
      this.createDefaultWorkspace();
      
      // Start real-time synchronization
      if (this.options.enableRealTimeCollaboration) {
        this.startSync();
      }
      
      // Setup event handlers
      this.setupEventHandlers();
      
      console.log('Collaboration Engine initialized');
    }

    generateUserId() {
      return 'user_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
    }

    createDefaultTeam() {
      const teamId = 'team_default';
      const team = {
        id: teamId,
        name: 'Default Team',
        description: 'Default collaboration team',
        members: [this.currentUser.id],
        leader: this.currentUser.id,
        createdAt: Date.now(),
        settings: {
          allowMemberInvite: true,
          allowKick: true,
          requireApproval: false
        },
        statistics: {
          totalSessions: 0,
          challengesCompleted: 0,
          averageScore: 0
        }
      };

      this.teams.set(teamId, team);
    }

    createDefaultWorkspace() {
      const workspaceId = 'workspace_default';
      const workspace = {
        id: workspaceId,
        name: 'Main Workspace',
        description: 'Default collaboration workspace',
        type: 'general',
        owner: this.currentUser.id,
        collaborators: [this.currentUser.id],
        createdAt: Date.now(),
        lastModified: Date.now(),
        content: {
          documents: [],
          codeSnippets: [],
          notes: [],
          resources: []
        },
        settings: {
          isPublic: false,
          allowComments: true,
          allowEdits: true,
          versionControl: true
        }
      };

      this.workspaces.set(workspaceId, workspace);
    }

    setupEventHandlers() {
      // User presence events
      this.presence.set(this.currentUser.id, {
        userId: this.currentUser.id,
        username: this.currentUser.username,
        status: 'online',
        lastSeen: Date.now(),
        currentSession: null,
        currentWorkspace: 'workspace_default'
      });
    }

    startSync() {
      if (this.isRunning) return;
      
      this.isRunning = true;
      this.syncInterval = setInterval(() => {
        this.performSync();
      }, this.options.syncInterval);
      
      console.log('Collaboration sync started');
    }

    stopSync() {
      this.isRunning = false;
      if (this.syncInterval) {
        clearInterval(this.syncInterval);
        this.syncInterval = null;
      }
      console.log('Collaboration sync stopped');
    }

    performSync() {
      // Update user presence
      this.updatePresence();
      
      // Sync active sessions
      this.syncSessions();
      
      // Process pending events
      this.processEvents();
      
      // Cleanup inactive users
      this.cleanupInactiveUsers();
    }

    updatePresence() {
      const userPresence = this.presence.get(this.currentUser.id);
      if (userPresence) {
        userPresence.lastSeen = Date.now();
        userPresence.status = 'online';
      }
    }

    syncSessions() {
      this.activeSessions.forEach((session, sessionId) => {
        // Update session duration
        session.duration = Date.now() - session.startTime;
        
        // Check for session timeout
        if (session.duration > this.options.maxSessionDuration * 1000) {
          this.endSession(sessionId, 'timeout');
        }
      });
    }

    processEvents() {
      // Process collaboration events
      const now = Date.now();
      this.events = this.events.filter(event => {
        if (now - event.timestamp > 60000) { // Events older than 1 minute
          return false;
        }
        return true;
      });
    }

    cleanupInactiveUsers() {
      const now = Date.now();
      const inactiveThreshold = 300000; // 5 minutes

      this.presence.forEach((presence, userId) => {
        if (now - presence.lastSeen > inactiveThreshold) {
          presence.status = 'offline';
          this.logEvent('user_offline', { userId: userId });
        }
      });
    }

    // Team Management
    createTeam(teamData) {
      const teamId = 'team_' + Date.now();
      const team = {
        id: teamId,
        name: teamData.name || 'New Team',
        description: teamData.description || '',
        members: [this.currentUser.id],
        leader: this.currentUser.id,
        createdAt: Date.now(),
        settings: {
          allowMemberInvite: teamData.allowMemberInvite !== false,
          allowKick: teamData.allowKick !== false,
          requireApproval: teamData.requireApproval || false
        },
        statistics: {
          totalSessions: 0,
          challengesCompleted: 0,
          averageScore: 0
        }
      };

      this.teams.set(teamId, team);
      this.logEvent('team_created', { teamId: teamId, teamName: team.name });
      
      return team;
    }

    joinTeam(teamId) {
      const team = this.teams.get(teamId);
      if (!team) {
        throw new Error('Team not found');
      }

      if (team.members.includes(this.currentUser.id)) {
        return team; // Already a member
      }

      if (team.settings.requireApproval) {
        // Request approval (simplified)
        this.logEvent('team_join_requested', { teamId: teamId });
        return null;
      }

      team.members.push(this.currentUser.id);
      this.logEvent('team_joined', { teamId: teamId });
      
      return team;
    }

    leaveTeam(teamId) {
      const team = this.teams.get(teamId);
      if (!team) {
        throw new Error('Team not found');
      }

      const memberIndex = team.members.indexOf(this.currentUser.id);
      if (memberIndex !== -1) {
        team.members.splice(memberIndex, 1);
        
        // If leader leaves, assign new leader
        if (team.leader === this.currentUser.id && team.members.length > 0) {
          team.leader = team.members[0];
        }
        
        this.logEvent('team_left', { teamId: teamId });
        
        // Remove team if empty
        if (team.members.length === 0) {
          this.teams.delete(teamId);
          this.logEvent('team_deleted', { teamId: teamId });
        }
      }
    }

    inviteToTeam(teamId, userId) {
      const team = this.teams.get(teamId);
      if (!team) {
        throw new Error('Team not found');
      }

      if (!team.settings.allowMemberInvite) {
        throw new Error('Team does not allow member invites');
      }

      // In a real implementation, this would send an invitation
      this.logEvent('team_invitation_sent', { teamId: teamId, invitedUserId: userId });
      
      return true;
    }

    kickFromTeam(teamId, userId) {
      const team = this.teams.get(teamId);
      if (!team) {
        throw new Error('Team not found');
      }

      if (team.leader !== this.currentUser.id && !team.settings.allowKick) {
        throw new Error('Not authorized to kick members');
      }

      const memberIndex = team.members.indexOf(userId);
      if (memberIndex !== -1) {
        team.members.splice(memberIndex, 1);
        this.logEvent('team_member_kicked', { teamId: teamId, kickedUserId: userId });
      }
    }

    // Session Management
    createSession(sessionData) {
      const sessionId = 'session_' + Date.now();
      const session = {
        id: sessionId,
        name: sessionData.name || 'Collaboration Session',
        type: sessionData.type || 'general',
        teamId: sessionData.teamId || null,
        participants: [this.currentUser.id],
        leader: this.currentUser.id,
        startTime: Date.now(),
        duration: 0,
        status: 'active',
        settings: {
          allowScreenShare: sessionData.allowScreenShare || false,
          allowVoiceChat: sessionData.allowVoiceChat || false,
          allowVideoChat: sessionData.allowVideoChat || false,
          maxParticipants: sessionData.maxParticipants || this.options.maxTeamSize
        },
        content: {
          sharedCode: '',
            sharedDocuments: [],
            chatMessages: [],
            whiteboardData: []
        }
      };

      this.activeSessions.set(sessionId, session);
      this.logEvent('session_created', { sessionId: sessionId, sessionName: session.name });
    
    // Update user presence
    const userPresence = this.presence.get(this.currentUser.id);
    if (userPresence) {
        userPresence.currentSession = sessionId;
    }
    
    return session;
    }

    joinSession(sessionId) {
        const session = this.activeSessions.get(sessionId);
        if (!session) {
            throw new Error('Session not found');
        }

        if (session.participants.includes(this.currentUser.id)) {
            return session; // Already a participant
        }

        if (session.participants.length >= session.settings.maxParticipants) {
            throw new Error('Session is full');
        }

        session.participants.push(this.currentUser.id);
        this.logEvent('session_joined', { sessionId: sessionId });
        
        // Update user presence
        const userPresence = this.presence.get(this.currentUser.id);
        if (userPresence) {
            userPresence.currentSession = sessionId;
        }
        
        return session;
    }

    leaveSession(sessionId) {
        const session = this.activeSessions.get(sessionId);
        if (!session) {
            throw new Error('Session not found');
        }

        const participantIndex = session.participants.indexOf(this.currentUser.id);
        if (participantIndex !== -1) {
            session.participants.splice(participantIndex, 1);
            
            // If leader leaves, assign new leader
            if (session.leader === this.currentUser.id && session.participants.length > 0) {
                session.leader = session.participants[0];
            }
            
            this.logEvent('session_left', { sessionId: sessionId });
            
            // End session if empty
            if (session.participants.length === 0) {
                this.endSession(sessionId, 'empty');
            }
        }

        // Update user presence
        const userPresence = this.presence.get(this.currentUser.id);
        if (userPresence) {
            userPresence.currentSession = null;
        }
    }

    endSession(sessionId, reason = 'manual') {
        const session = this.activeSessions.get(sessionId);
        if (!session) {
            return;
        }

        session.status = 'ended';
        session.endTime = Date.now();
        session.duration = session.endTime - session.startTime;
        session.endReason = reason;

        // Update team statistics
        if (session.teamId) {
            const team = this.teams.get(session.teamId);
            if (team) {
                team.statistics.totalSessions++;
            }
        }

        // Update user presence for all participants
        session.participants.forEach(userId => {
            const userPresence = this.presence.get(userId);
            if (userPresence) {
                userPresence.currentSession = null;
            }
        });

        this.logEvent('session_ended', { sessionId: sessionId, reason: reason });
        
        // Move to completed sessions (could implement archive)
        this.activeSessions.delete(sessionId);
    }

    // Workspace Management
    createWorkspace(workspaceData) {
        const workspaceId = 'workspace_' + Date.now();
        const workspace = {
            id: workspaceId,
            name: workspaceData.name || 'New Workspace',
            description: workspaceData.description || '',
            type: workspaceData.type || 'general',
            owner: this.currentUser.id,
            collaborators: [this.currentUser.id],
            createdAt: Date.now(),
            lastModified: Date.now(),
            content: {
                documents: [],
                codeSnippets: [],
                notes: [],
                resources: []
            },
            settings: {
                isPublic: workspaceData.isPublic || false,
                allowComments: workspaceData.allowComments !== false,
                allowEdits: workspaceData.allowEdits !== false,
                versionControl: workspaceData.versionControl !== false
            }
        };

        this.workspaces.set(workspaceId, workspace);
        this.logEvent('workspace_created', { workspaceId: workspaceId, workspaceName: workspace.name });
        
        return workspace;
    }

    updateWorkspace(workspaceId, updates) {
        const workspace = this.workspaces.get(workspaceId);
        if (!workspace) {
            throw new Error('Workspace not found');
        }

        if (!workspace.collaborators.includes(this.currentUser.id) && !workspace.settings.allowEdits) {
            throw new Error('Not authorized to edit this workspace');
        }

        Object.assign(workspace, updates);
        workspace.lastModified = Date.now();
        
        this.logEvent('workspace_updated', { workspaceId: workspaceId });
        
        return workspace;
    }

    shareWorkspace(workspaceId, userId) {
        const workspace = this.workspaces.get(workspaceId);
        if (!workspace) {
            throw new Error('Workspace not found');
        }

        if (workspace.owner !== this.currentUser.id) {
            throw new Error('Only workspace owner can share');
        }

        if (!workspace.collaborators.includes(userId)) {
            workspace.collaborators.push(userId);
            this.logEvent('workspace_shared', { workspaceId: workspaceId, sharedWithUserId: userId });
        }
        
        return workspace;
    }

    // Messaging System
    sendMessage(messageData) {
        const message = {
            id: 'msg_' + Date.now(),
            senderId: this.currentUser.id,
            senderName: this.currentUser.username,
            content: messageData.content,
            type: messageData.type || 'text',
            timestamp: Date.now(),
            sessionId: messageData.sessionId || null,
            workspaceId: messageData.workspaceId || null,
            teamId: messageData.teamId || null,
            replyTo: messageData.replyTo || null,
            attachments: messageData.attachments || [],
            reactions: [],
            edited: false,
            editedAt: null
        };

        this.messages.push(message);
        this.logEvent('message_sent', { messageId: message.id });
        
        return message;
    }

    editMessage(messageId, newContent) {
        const message = this.messages.find(m => m.id === messageId);
        if (!message) {
            throw new Error('Message not found');
        }

        if (message.senderId !== this.currentUser.id) {
            throw new Error('Not authorized to edit this message');
        }

        message.content = newContent;
        message.edited = true;
        message.editedAt = Date.now();
        
        this.logEvent('message_edited', { messageId: messageId });
        
        return message;
    }

    deleteMessage(messageId) {
        const messageIndex = this.messages.findIndex(m => m.id === messageId);
        if (messageIndex === -1) {
            throw new Error('Message not found');
        }

        const message = this.messages[messageIndex];
        if (message.senderId !== this.currentUser.id) {
            throw new Error('Not authorized to delete this message');
        }

        this.messages.splice(messageIndex, 1);
        this.logEvent('message_deleted', { messageId: messageId });
    }

    addReaction(messageId, reaction) {
        const message = this.messages.find(m => m.id === messageId);
        if (!message) {
            throw new Error('Message not found');
        }

        const existingReaction = message.reactions.find(r => 
            r.userId === this.currentUser.id && r.emoji === reaction
        );

        if (existingReaction) {
            // Remove reaction
            message.reactions = message.reactions.filter(r => 
                !(r.userId === this.currentUser.id && r.emoji === reaction)
            );
        } else {
            // Add reaction
            message.reactions.push({
                userId: this.currentUser.id,
                username: this.currentUser.username,
                emoji: reaction,
                timestamp: Date.now()
            });
        }

        this.logEvent('message_reaction', { messageId: messageId, reaction: reaction });
        
        return message;
    }

    // Real-time Collaboration Features
    updateSharedCode(sessionId, code) {
        const session = this.activeSessions.get(sessionId);
        if (!session) {
            throw new Error('Session not found');
        }

        if (!session.participants.includes(this.currentUser.id)) {
            throw new Error('Not a participant in this session');
        }

        session.content.sharedCode = code;
        session.lastModified = Date.now();
        
        this.logEvent('shared_code_updated', { sessionId: sessionId });
        
        return session;
    }

    updateWhiteboard(sessionId, whiteboardData) {
        const session = this.activeSessions.get(sessionId);
        if (!session) {
            throw new Error('Session not found');
        }

        if (!session.participants.includes(this.currentUser.id)) {
            throw new Error('Not a participant in this session');
        }

        session.content.whiteboardData = whiteboardData;
        session.lastModified = Date.now();
        
        this.logEvent('whiteboard_updated', { sessionId: sessionId });
        
        return session;
    }

    // Challenge Collaboration
    startTeamChallenge(teamId, challengeData) {
        const team = this.teams.get(teamId);
        if (!team) {
            throw new Error('Team not found');
        }

        const challengeSession = this.createSession({
            name: `Team Challenge: ${challengeData.name}`,
            type: 'challenge',
            teamId: teamId,
            challengeData: challengeData
        });

        // Invite all team members
        team.members.forEach(memberId => {
            if (memberId !== this.currentUser.id) {
                // In real implementation, send invitations
                this.logEvent('team_challenge_invitation', { 
                    sessionId: challengeSession.id, 
                    invitedUserId: memberId 
                });
            }
        });

        return challengeSession;
    }

    submitTeamSolution(sessionId, solution) {
        const session = this.activeSessions.get(sessionId);
        if (!session) {
            throw new Error('Session not found');
        }

        if (session.type !== 'challenge') {
            throw new Error('Not a challenge session');
        }

        session.solution = {
            submittedBy: this.currentUser.id,
            submittedAt: Date.now(),
            content: solution,
            votes: []
        };

        // Request votes from team members
        session.participants.forEach(memberId => {
            if (memberId !== this.currentUser.id) {
                this.logEvent('solution_vote_requested', { 
                    sessionId: sessionId, 
                    requestedUserId: memberId 
                });
            }
        });

        this.logEvent('team_solution_submitted', { sessionId: sessionId });
        
        return session;
    }

    voteOnSolution(sessionId, vote) {
        const session = this.activeSessions.get(sessionId);
        if (!session || !session.solution) {
            throw new Error('No solution to vote on');
        }

        const existingVote = session.solution.votes.find(v => v.userId === this.currentUser.id);
        if (existingVote) {
            existingVote.vote = vote;
            existingVote.timestamp = Date.now();
        } else {
            session.solution.votes.push({
                userId: this.currentUser.id,
                username: this.currentUser.username,
                vote: vote,
                timestamp: Date.now()
            });
        }

        // Check if all members have voted
        if (session.solution.votes.length === session.participants.length) {
            this.finalizeTeamSolution(sessionId);
        }

        this.logEvent('solution_vote_cast', { sessionId: sessionId, vote: vote });
        
        return session;
    }

    finalizeTeamSolution(sessionId) {
        const session = this.activeSessions.get(sessionId);
        if (!session || !session.solution) {
            return;
        }

        // Calculate vote result
        const approveVotes = session.solution.votes.filter(v => v.vote === 'approve').length;
        const rejectVotes = session.solution.votes.filter(v => v.vote === 'reject').length;
        
        session.solution.result = approveVotes > rejectVotes ? 'approved' : 'rejected';
        session.solution.finalizedAt = Date.now();

        // Update team statistics
        if (session.teamId && session.solution.result === 'approved') {
            const team = this.teams.get(session.teamId);
            if (team) {
                team.statistics.challengesCompleted++;
            }
        }

        this.logEvent('team_solution_finalized', { 
            sessionId: sessionId, 
            result: session.solution.result 
        });
    }

    // Utility Methods
    logEvent(eventType, data) {
        const event = {
            id: 'evt_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9),
            type: eventType,
            data: data,
            timestamp: Date.now(),
            userId: this.currentUser.id
        };

        this.events.push(event);
    }

    getCurrentUser() {
        return this.currentUser;
    }

    updateUser(userData) {
        Object.assign(this.currentUser, userData);
        this.logEvent('user_updated', { userId: this.currentUser.id });
    }

    getActiveSessions() {
        return Array.from(this.activeSessions.values());
    }

    getTeams() {
        return Array.from(this.teams.values());
    }

    getWorkspaces() {
        return Array.from(this.workspaces.values());
    }

    getMessages(filters = {}) {
        let filteredMessages = [...this.messages];

        if (filters.sessionId) {
            filteredMessages = filteredMessages.filter(m => m.sessionId === filters.sessionId);
        }
        if (filters.workspaceId) {
            filteredMessages = filteredMessages.filter(m => m.workspaceId === filters.workspaceId);
        }
        if (filters.teamId) {
            filteredMessages = filteredMessages.filter(m => m.teamId === filters.teamId);
        }
        if (filters.userId) {
            filteredMessages = filteredMessages.filter(m => m.senderId === filters.userId);
        }
        if (filters.limit) {
            filteredMessages = filteredMessages.slice(-filters.limit);
        }

        return filteredMessages;
    }

    getEvents(filters = {}) {
        let filteredEvents = [...this.events];

        if (filters.eventType) {
            filteredEvents = filteredEvents.filter(e => e.type === filters.eventType);
        }
        if (filters.userId) {
            filteredEvents = filteredEvents.filter(e => e.userId === filters.userId);
        }
        if (filters.limit) {
            filteredEvents = filteredEvents.slice(-filters.limit);
        }

        return filteredEvents;
    }

    getPresence() {
        return Array.from(this.presence.values());
    }

    getUserPresence(userId) {
        return this.presence.get(userId);
    }

    getStatistics() {
        return {
            totalSessions: this.activeSessions.size,
            totalTeams: this.teams.size,
            totalWorkspaces: this.workspaces.size,
            totalMessages: this.messages.length,
            onlineUsers: Array.from(this.presence.values()).filter(p => p.status === 'online').length,
            currentUser: this.currentUser
        };
    }

    exportData() {
        return {
            currentUser: this.currentUser,
            activeSessions: Array.from(this.activeSessions.entries()),
            teams: Array.from(this.teams.entries()),
            workspaces: Array.from(this.workspaces.entries()),
            messages: this.messages,
            events: this.events,
            presence: Array.from(this.presence.entries()),
            exportTime: new Date().toISOString()
        };
    }

    importData(data) {
        if (data.currentUser) {
            this.currentUser = data.currentUser;
        }
        if (data.activeSessions) {
            this.activeSessions = new Map(data.activeSessions);
        }
        if (data.teams) {
            this.teams = new Map(data.teams);
        }
        if (data.workspaces) {
            this.workspaces = new Map(data.workspaces);
        }
        if (data.messages) {
            this.messages = data.messages;
        }
        if (data.events) {
            this.events = data.events;
        }
        if (data.presence) {
            this.presence = new Map(data.presence);
        }
    }

    reset() {
        this.stopSync();
        this.activeSessions.clear();
        this.teams.clear();
        this.workspaces.clear();
        this.messages = [];
        this.events = [];
        this.presence.clear();
        
        // Reinitialize defaults
        this.createDefaultTeam();
        this.createDefaultWorkspace();
        this.setupEventHandlers();
    }

    destroy() {
        this.stopSync();
        this.reset();
    }
}

window.CollaborationEngine = CollaborationEngine;
})(window);