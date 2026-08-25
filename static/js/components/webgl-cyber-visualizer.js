/**
 * NULLBYTE RANGE — ADVANCED 3D WEBGL CYBER VISUALIZATION ENGINE
 * High-performance 3D graphics system for cybersecurity data visualization
 * Features: Network topology, threat landscapes, attack paths, data flow visualization
 * 100% Local-First · Zero External Dependencies
 */

(function(window) {
  'use strict';

  /**
   * Main WebGL Cyber Visualization Engine
   * Handles 3D rendering, shaders, and scene management
   */
  class WebGLCyberVisualizer {
    constructor(canvasId, options = {}) {
      this.canvas = document.getElementById(canvasId);
      if (!this.canvas) {
        console.error('WebGL canvas not found:', canvasId);
        return;
      }

      this.options = {
        enablePostProcessing: true,
        antialias: true,
        maxParticles: 10000,
        backgroundColor: [0.02, 0.02, 0.05, 1.0],
        accentColor: [0.47, 0.95, 0.78, 1.0],
        dangerColor: [1.0, 0.42, 0.49, 1.0],
        warningColor: [1.0, 0.73, 0.18, 1.0],
        ...options
      };

      this.gl = null;
      this.programs = {};
      this.buffers = {};
      this.textures = {};
      this.framebuffers = {};
      this.scene = {
        camera: {
          position: [0, 5, 10],
          target: [0, 0, 0],
          up: [0, 1, 0],
          fov: 60,
          near: 0.1,
          far: 1000
        },
        nodes: [],
        edges: [],
        particles: [],
        lights: []
      };

      this.time = 0;
      this.frameCount = 0;
      this.isRunning = false;
      this.mousePosition = { x: 0, y: 0 };
      this.isDragging = false;
      this.previousMousePosition = { x: 0, y: 0 };

      this.init();
    }

    init() {
      try {
        // Initialize WebGL context
        this.gl = this.canvas.getContext('webgl2', {
          antialias: this.options.antialias,
          alpha: false,
          preserveDrawingBuffer: true
        });

        if (!this.gl) {
          console.error('WebGL2 not supported, falling back to WebGL1');
          this.gl = this.canvas.getContext('webgl', {
            antialias: this.options.antialias,
            alpha: false
          });
        }

        if (!this.gl) {
          throw new Error('WebGL not supported');
        }

        // Set up canvas size
        this.resize();
        window.addEventListener('resize', () => this.resize());

        // Initialize mouse interaction
        this.setupMouseInteraction();

        // Compile shaders
        this.initShaders();

        // Initialize buffers
        this.initBuffers();

        // Generate initial scene
        this.generateDefaultScene();

        // Start render loop
        this.isRunning = true;
        this.animate();

        console.log('WebGL Cyber Visualizer initialized successfully');
      } catch (error) {
        console.error('Failed to initialize WebGL:', error);
      }
    }

    resize() {
      const rect = this.canvas.parentElement.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      
      this.canvas.width = rect.width * dpr;
      this.canvas.height = rect.height * dpr;
      this.canvas.style.width = rect.width + 'px';
      this.canvas.style.height = rect.height + 'px';

      if (this.gl) {
        this.gl.viewport(0, 0, this.canvas.width, this.canvas.height);
      }
    }

    setupMouseInteraction() {
      this.canvas.addEventListener('mousedown', (e) => {
        this.isDragging = true;
        this.previousMousePosition = { x: e.clientX, y: e.clientY };
      });

      this.canvas.addEventListener('mousemove', (e) => {
        this.mousePosition = {
          x: (e.clientX / this.canvas.width) * 2 - 1,
          y: -(e.clientY / this.canvas.height) * 2 + 1
        };

        if (this.isDragging) {
          const deltaX = e.clientX - this.previousMousePosition.x;
          const deltaY = e.clientY - this.previousMousePosition.y;

          // Rotate camera around target
          const rotationSpeed = 0.005;
          const cam = this.scene.camera;
          
          // Simple orbital rotation
          const angleX = deltaX * rotationSpeed;
          const angleY = deltaY * rotationSpeed;

          const radius = Math.sqrt(
            Math.pow(cam.position[0] - cam.target[0], 2) +
            Math.pow(cam.position[1] - cam.target[1], 2) +
            Math.pow(cam.position[2] - cam.target[2], 2)
          );

          const currentAngle = Math.atan2(
            cam.position[2] - cam.target[2],
            cam.position[0] - cam.target[0]
          );

          const newAngle = currentAngle + angleX;
          const currentHeight = cam.position[1] - cam.target[1];
          const newHeight = currentHeight - angleY * radius;

          cam.position[0] = cam.target[0] + radius * Math.cos(newAngle);
          cam.position[2] = cam.target[2] + radius * Math.sin(newAngle);
          cam.position[1] = cam.target[1] + newHeight;

          this.previousMousePosition = { x: e.clientX, y: e.clientY };
        }
      });

      this.canvas.addEventListener('mouseup', () => {
        this.isDragging = false;
      });

      this.canvas.addEventListener('mouseleave', () => {
        this.isDragging = false;
      });

      this.canvas.addEventListener('wheel', (e) => {
        e.preventDefault();
        const zoomSpeed = 0.001;
        const cam = this.scene.camera;
        
        const direction = [
          cam.target[0] - cam.position[0],
          cam.target[1] - cam.position[1],
          cam.target[2] - cam.position[2]
        ];

        const distance = Math.sqrt(
          direction[0] * direction[0] +
          direction[1] * direction[1] +
          direction[2] * direction[2]
        );

        const newDistance = distance * (1 + e.deltaY * zoomSpeed);
        const clampedDistance = Math.max(cam.near + 1, Math.min(cam.far - 1, newDistance));

        const scale = clampedDistance / distance;

        cam.position[0] = cam.target[0] - direction[0] * scale;
        cam.position[1] = cam.target[1] - direction[1] * scale;
        cam.position[2] = cam.target[2] - direction[2] * scale;
      });
    }

    initShaders() {
      // Vertex shader for 3D nodes
      const nodeVertexShader = `
        #version 300 es
        precision highp float;
        
        layout(location = 0) in vec3 aPosition;
        layout(location = 1) in vec3 aNormal;
        layout(location = 2) in vec4 aColor;
        layout(location = 3) in float aSize;
        layout(location = 4) in float aPulsePhase;
        
        uniform mat4 uModelViewMatrix;
        uniform mat4 uProjectionMatrix;
        uniform mat4 uNormalMatrix;
        uniform float uTime;
        uniform float uMouseX;
        uniform float uMouseY;
        
        out vec3 vNormal;
        out vec3 vPosition;
        out vec4 vColor;
        out float vPulse;
        out float vDistToMouse;
        
        void main() {
          vec3 position = aPosition;
          
          // Pulse animation
          float pulse = sin(uTime * 2.0 + aPulsePhase) * 0.1 + 1.0;
          position *= pulse;
          
          // Mouse interaction effect
          float distToMouse = length(vec2(aPosition.x - uMouseX * 10.0, aPosition.z - uMouseY * 10.0));
          float mouseEffect = smoothstep(5.0, 0.0, distToMouse) * 0.3;
          position += aNormal * mouseEffect;
          
          vec4 mvPosition = uModelViewMatrix * vec4(position, 1.0);
          gl_Position = uProjectionMatrix * mvPosition;
          
          vNormal = mat3(uNormalMatrix) * aNormal;
          vPosition = mvPosition.xyz;
          vColor = aColor;
          vPulse = pulse;
          vDistToMouse = distToMouse;
          
          gl_PointSize = aSize * pulse * (300.0 / -mvPosition.z);
        }
      `;

      // Fragment shader for 3D nodes
      const nodeFragmentShader = `
        #version 300 es
        precision highp float;
        
        in vec3 vNormal;
        in vec3 vPosition;
        in vec4 vColor;
        in float vPulse;
        in float vDistToMouse;
        
        uniform vec3 uLightPosition;
        uniform vec3 uAmbientColor;
        uniform vec3 uDiffuseColor;
        uniform vec3 uSpecularColor;
        uniform float uShininess;
        uniform float uTime;
        
        out vec4 fragColor;
        
        void main() {
          // Lighting calculations
          vec3 normal = normalize(vNormal);
          vec3 lightDir = normalize(uLightPosition - vPosition);
          vec3 viewDir = normalize(-vPosition);
          vec3 halfDir = normalize(lightDir + viewDir);
          
          // Ambient
          vec3 ambient = uAmbientColor * vColor.rgb;
          
          // Diffuse
          float diff = max(dot(normal, lightDir), 0.0);
          vec3 diffuse = uDiffuseColor * diff * vColor.rgb;
          
          // Specular
          float spec = pow(max(dot(normal, halfDir), 0.0), uShininess);
          vec3 specular = uSpecularColor * spec;
          
          // Edge glow effect
          float edge = 1.0 - max(dot(normal, viewDir), 0.0);
          vec3 edgeGlow = vColor.rgb * pow(edge, 3.0) * 0.5;
          
          // Mouse proximity glow
          float mouseGlow = smoothstep(5.0, 0.0, vDistToMouse) * 0.3;
          
          // Combine lighting
          vec3 finalColor = ambient + diffuse + specular + edgeGlow;
          finalColor += vColor.rgb * mouseGlow;
          
          // Pulse intensity
          finalColor *= (0.8 + 0.2 * vPulse);
          
          fragColor = vec4(finalColor, vColor.a);
        }
      `;

      // Edge/Connection shader
      const edgeVertexShader = `
        #version 300 es
        precision highp float;
        
        layout(location = 0) in vec3 aPosition;
        layout(location = 1) in vec4 aColor;
        layout(location = 2) in float aFlowSpeed;
        layout(location = 3) in float aFlowOffset;
        
        uniform mat4 uModelViewMatrix;
        uniform mat4 uProjectionMatrix;
        uniform float uTime;
        
        out vec4 vColor;
        out float vFlow;
        out float vProgress;
        
        void main() {
          gl_Position = uProjectionMatrix * uModelViewMatrix * vec4(aPosition, 1.0);
          vColor = aColor;
          vFlow = aFlowSpeed;
          vProgress = mod(uTime * aFlowSpeed + aFlowOffset, 1.0);
        }
      `;

      const edgeFragmentShader = `
        #version 300 es
        precision highp float;
        
        in vec4 vColor;
        in float vFlow;
        in float vProgress;
        
        uniform float uTime;
        
        out vec4 fragColor;
        
        void main() {
          // Data flow animation
          float flowPattern = sin(vProgress * 3.14159 * 2.0) * 0.5 + 0.5;
          float flowGlow = smoothstep(0.4, 0.6, flowPattern) * 0.5;
          
          vec3 baseColor = vColor.rgb;
          vec3 flowColor = baseColor * (1.0 + flowGlow);
          
          // Pulsing effect
          float pulse = sin(uTime * 3.0) * 0.1 + 0.9;
          
          fragColor = vec4(flowColor * pulse, vColor.a * 0.6);
        }
      `;

      // Particle system shader
      const particleVertexShader = `
        #version 300 es
        precision highp float;
        
        layout(location = 0) in vec3 aPosition;
        layout(location = 1) in vec3 aVelocity;
        layout(location = 2) in float aLife;
        layout(location = 3) in float aSize;
        layout(location = 4) in vec4 aColor;
        
        uniform mat4 uModelViewMatrix;
        uniform mat4 uProjectionMatrix;
        uniform float uTime;
        uniform float uDeltaTime;
        
        out vec4 vColor;
        out float vLife;
        
        void main() {
          vec3 position = aPosition + aVelocity * uTime;
          
          vec4 mvPosition = uModelViewMatrix * vec4(position, 1.0);
          gl_Position = uProjectionMatrix * mvPosition;
          
          vColor = aColor;
          vLife = aLife;
          
          gl_PointSize = aSize * (1.0 - aLife) * (300.0 / -mvPosition.z);
        }
      `;

      const particleFragmentShader = `
        #version 300 es
        precision highp float;
        
        in vec4 vColor;
        in float vLife;
        
        out vec4 fragColor;
        
        void main() {
          // Circular particle
          vec2 coord = gl_PointCoord - vec2(0.5);
          float dist = length(coord);
          if (dist > 0.5) discard;
          
          // Soft edge
          float alpha = 1.0 - smoothstep(0.3, 0.5, dist);
          
          // Fade with life
          alpha *= (1.0 - vLife);
          
          fragColor = vec4(vColor.rgb, vColor.a * alpha);
        }
      `;

      // Compile and link shader programs
      this.programs.node = this.createProgram(nodeVertexShader, nodeFragmentShader);
      this.programs.edge = this.createProgram(edgeVertexShader, edgeFragmentShader);
      this.programs.particle = this.createProgram(particleVertexShader, particleFragmentShader);
    }

    createProgram(vertexSource, fragmentSource) {
      const gl = this.gl;

      const vertexShader = this.compileShader(gl.VERTEX_SHADER, vertexSource);
      const fragmentShader = this.compileShader(gl.FRAGMENT_SHADER, fragmentSource);

      const program = gl.createProgram();
      gl.attachShader(program, vertexShader);
      gl.attachShader(program, fragmentShader);
      gl.linkProgram(program);

      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
        console.error('Program link error:', gl.getProgramInfoLog(program));
        gl.deleteProgram(program);
        return null;
      }

      return program;
    }

    compileShader(type, source) {
      const gl = this.gl;
      const shader = gl.createShader(type);
      gl.shaderSource(shader, source);
      gl.compileShader(shader);

      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        console.error('Shader compile error:', gl.getShaderInfoLog(shader));
        gl.deleteShader(shader);
        return null;
      }

      return shader;
    }

    initBuffers() {
      const gl = this.gl;

      // Node buffers
      this.buffers.nodePosition = gl.createBuffer();
      this.buffers.nodeNormal = gl.createBuffer();
      this.buffers.nodeColor = gl.createBuffer();
      this.buffers.nodeSize = gl.createBuffer();
      this.buffers.nodePulsePhase = gl.createBuffer();

      // Edge buffers
      this.buffers.edgePosition = gl.createBuffer();
      this.buffers.edgeColor = gl.createBuffer();
      this.buffers.edgeFlowSpeed = gl.createBuffer();
      this.buffers.edgeFlowOffset = gl.createBuffer();

      // Particle buffers
      this.buffers.particlePosition = gl.createBuffer();
      this.buffers.particleVelocity = gl.createBuffer();
      this.buffers.particleLife = gl.createBuffer();
      this.buffers.particleSize = gl.createBuffer();
      this.buffers.particleColor = gl.createBuffer();
    }

    generateDefaultScene() {
      // Generate network nodes (servers, workstations, firewalls, etc.)
      const nodeTypes = [
        { type: 'server', color: this.options.accentColor, size: 1.5 },
        { type: 'workstation', color: [0.3, 0.6, 0.9, 1.0], size: 0.8 },
        { type: 'firewall', color: [1.0, 0.5, 0.2, 1.0], size: 1.2 },
        { type: 'router', color: [0.8, 0.8, 0.2, 1.0], size: 1.0 },
        { type: 'database', color: [0.6, 0.3, 0.8, 1.0], size: 1.3 },
        { type: 'threat', color: this.options.dangerColor, size: 1.0 }
      ];

      // Create network topology
      for (let i = 0; i < 50; i++) {
        const nodeType = nodeTypes[Math.floor(Math.random() * nodeTypes.length)];
        const node = {
          position: [
            (Math.random() - 0.5) * 20,
            (Math.random() - 0.5) * 10,
            (Math.random() - 0.5) * 20
          ],
          normal: [0, 1, 0],
          color: [...nodeType.color],
          size: nodeType.size,
          pulsePhase: Math.random() * Math.PI * 2,
          type: nodeType.type
        };
        this.scene.nodes.push(node);
      }

      // Create connections between nodes
      for (let i = 0; i < this.scene.nodes.length; i++) {
        const connections = Math.floor(Math.random() * 3) + 1;
        for (let j = 0; j < connections; j++) {
          const targetIndex = Math.floor(Math.random() * this.scene.nodes.length);
          if (targetIndex !== i) {
            this.scene.edges.push({
              from: this.scene.nodes[i].position,
              to: this.scene.nodes[targetIndex].position,
              color: this.options.accentColor,
              flowSpeed: 0.5 + Math.random() * 1.5,
              flowOffset: Math.random() * Math.PI * 2
            });
          }
        }
      }

      // Initialize particles
      for (let i = 0; i < this.options.maxParticles; i++) {
        this.scene.particles.push({
          position: [
            (Math.random() - 0.5) * 30,
            (Math.random() - 0.5) * 15,
            (Math.random() - 0.5) * 30
          ],
          velocity: [
            (Math.random() - 0.5) * 0.1,
            (Math.random() - 0.5) * 0.1,
            (Math.random() - 0.5) * 0.1
          ],
          life: Math.random(),
          size: 2 + Math.random() * 3,
          color: Math.random() > 0.8 ? this.options.dangerColor : this.options.accentColor
        });
      }

      // Setup lights
      this.scene.lights = [
        { position: [10, 20, 10], color: [1.0, 1.0, 1.0], intensity: 1.0 },
        { position: [-10, 10, -10], color: [0.5, 0.7, 1.0], intensity: 0.5 }
      ];
    }

    createMatrix4() {
      return new Float32Array(16);
    }

    identityMatrix(out) {
      out[0] = 1; out[1] = 0; out[2] = 0; out[3] = 0;
      out[4] = 0; out[5] = 1; out[6] = 0; out[7] = 0;
      out[8] = 0; out[9] = 0; out[10] = 1; out[11] = 0;
      out[12] = 0; out[13] = 0; out[14] = 0; out[15] = 1;
      return out;
    }

    perspectiveMatrix(out, fovy, aspect, near, far) {
      const f = 1.0 / Math.tan(fovy / 2);
      out[0] = f / aspect; out[1] = 0; out[2] = 0; out[3] = 0;
      out[4] = 0; out[5] = f; out[6] = 0; out[7] = 0;
      out[8] = 0; out[9] = 0; out[10] = (far + near) / (near - far); out[11] = -1;
      out[12] = 0; out[13] = 0; out[14] = (2 * far * near) / (near - far); out[15] = 0;
      return out;
    }

    lookAtMatrix(out, eye, center, up) {
      const z0 = eye[0] - center[0], z1 = eye[1] - center[1], z2 = eye[2] - center[2];
      let len = 1 / Math.sqrt(z0 * z0 + z1 * z1 + z2 * z2);
      const zx = z0 * len, zy = z1 * len, zz = z2 * len;

      const x0 = up[1] * zz - up[2] * zy, x1 = up[2] * zx - up[0] * zz, x2 = up[0] * zy - up[1] * zx;
      len = Math.sqrt(x0 * x0 + x1 * x1 + x2 * x2);
      if (!len) {
        x0 = 0; x1 = 0; x2 = 0;
      } else {
        len = 1 / len;
        const xx = x0 * len, xy = x1 * len, xz = x2 * len;
        
        const y0 = zy * xz - zz * xy, y1 = zz * xx - zx * xz, y2 = zx * xy - zy * xx;
        len = Math.sqrt(y0 * y0 + y1 * y1 + y2 * y2);
        if (!len) {
          y0 = 0; y1 = 0; y2 = 0;
        } else {
          len = 1 / len;
          const yx = y0 * len, yy = y1 * len, yz = y2 * len;

          out[0] = xx; out[1] = yx; out[2] = zx; out[3] = 0;
          out[4] = xy; out[5] = yy; out[6] = zy; out[7] = 0;
          out[7] = 0; out[8] = xz; out[9] = yz; out[10] = zz; out[11] = 0;
          out[12] = -(xx * eye[0] + yx * eye[1] + zx * eye[2]);
          out[13] = -(xy * eye[0] + yy * eye[1] + zy * eye[2]);
          out[14] = -(xz * eye[0] + yz * eye[1] + zz * eye[2]);
          out[15] = 1;
        }
      }
      return out;
    }

    render() {
      const gl = this.gl;
      this.time += 0.016;
      this.frameCount++;

      // Clear buffer
      gl.clearColor(...this.options.backgroundColor);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.enable(gl.DEPTH_TEST);
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

      // Calculate matrices
      const projectionMatrix = this.createMatrix4();
      const modelViewMatrix = this.createMatrix4();
      const normalMatrix = this.createMatrix4();

      const aspect = this.canvas.width / this.canvas.height;
      this.perspectiveMatrix(projectionMatrix, 
        this.scene.camera.fov * Math.PI / 180, 
        aspect, 
        this.scene.camera.near, 
        this.scene.camera.far
      );

      this.lookAtMatrix(modelViewMatrix,
        this.scene.camera.position,
        this.scene.camera.target,
        this.scene.camera.up
      );

      // Render nodes
      this.renderNodes(projectionMatrix, modelViewMatrix, normalMatrix);

      // Render edges
      this.renderEdges(projectionMatrix, modelViewMatrix);

      // Render particles
      this.renderParticles(projectionMatrix, modelViewMatrix);
    }

    renderNodes(projectionMatrix, modelViewMatrix, normalMatrix) {
      const gl = this.gl;
      const program = this.programs.node;
      
      if (!program) return;

      gl.useProgram(program);

      // Prepare node data
      const positions = [];
      const normals = [];
      const colors = [];
      const sizes = [];
      const pulsePhases = [];

      this.scene.nodes.forEach(node => {
        // Create simple sphere geometry for each node
        const segments = 8;
        for (let i = 0; i <= segments; i++) {
          for (let j = 0; j <= segments; j++) {
            const theta = (i / segments) * Math.PI * 2;
            const phi = (j / segments) * Math.PI;
            
            const x = Math.sin(phi) * Math.cos(theta);
            const y = Math.cos(phi);
            const z = Math.sin(phi) * Math.sin(theta);
            
            positions.push(
              node.position[0] + x * node.size,
              node.position[1] + y * node.size,
              node.position[2] + z * node.size
            );
            normals.push(x, y, z);
            colors.push(...node.color);
            sizes.push(node.size);
            pulsePhases.push(node.pulsePhase);
          }
        }
      });

      // Upload node data
      this.uploadBuffer(this.buffers.nodePosition, new Float32Array(positions));
      this.uploadBuffer(this.buffers.nodeNormal, new Float32Array(normals));
      this.uploadBuffer(this.buffers.nodeColor, new Float32Array(colors));
      this.uploadBuffer(this.buffers.nodeSize, new Float32Array(sizes));
      this.uploadBuffer(this.buffers.nodePulsePhase, new Float32Array(pulsePhases));

      // Set up attributes
      this.setAttribute(program, 0, this.buffers.nodePosition, 3);
      this.setAttribute(program, 1, this.buffers.nodeNormal, 3);
      this.setAttribute(program, 2, this.buffers.nodeColor, 4);
      this.setAttribute(program, 3, this.buffers.nodeSize, 1);
      this.setAttribute(program, 4, this.buffers.nodePulsePhase, 1);

      // Set uniforms
      this.setUniformMatrix4(program, 'uModelViewMatrix', modelViewMatrix);
      this.setUniformMatrix4(program, 'uProjectionMatrix', projectionMatrix);
      this.setUniformMatrix4(program, 'uNormalMatrix', normalMatrix);
      this.setUniform1f(program, 'uTime', this.time);
      this.setUniform1f(program, 'uMouseX', this.mousePosition.x);
      this.setUniform1f(program, 'uMouseY', this.mousePosition.y);
      this.setUniform3f(program, 'uLightPosition', ...this.scene.lights[0].position);
      this.setUniform3f(program, 'uAmbientColor', 0.2, 0.2, 0.3);
      this.setUniform3f(program, 'uDiffuseColor', 0.8, 0.8, 0.8);
      this.setUniform3f(program, 'uSpecularColor', 1.0, 1.0, 1.0);
      this.setUniform1f(program, 'uShininess', 32.0);

      // Draw nodes
      const vertexCount = positions.length / 3;
      gl.drawArrays(gl.POINTS, 0, vertexCount);
    }

    renderEdges(projectionMatrix, modelViewMatrix) {
      const gl = this.gl;
      const program = this.programs.edge;
      
      if (!program) return;

      gl.useProgram(program);

      // Prepare edge data
      const positions = [];
      const colors = [];
      const flowSpeeds = [];
      const flowOffsets = [];

      this.scene.edges.forEach(edge => {
        // Line segments with multiple points for smooth curves
        const segments = 10;
        for (let i = 0; i <= segments; i++) {
          const t = i / segments;
          positions.push(
            edge.from[0] + (edge.to[0] - edge.from[0]) * t,
            edge.from[1] + (edge.to[1] - edge.from[1]) * t,
            edge.from[2] + (edge.to[2] - edge.from[2]) * t
          );
          colors.push(...edge.color);
          flowSpeeds.push(edge.flowSpeed);
          flowOffsets.push(edge.flowOffset);
        }
      });

      // Upload edge data
      this.uploadBuffer(this.buffers.edgePosition, new Float32Array(positions));
      this.uploadBuffer(this.buffers.edgeColor, new Float32Array(colors));
      this.uploadBuffer(this.buffers.edgeFlowSpeed, new Float32Array(flowSpeeds));
      this.uploadBuffer(this.buffers.edgeFlowOffset, new Float32Array(flowOffsets));

      // Set up attributes
      this.setAttribute(program, 0, this.buffers.edgePosition, 3);
      this.setAttribute(program, 1, this.buffers.edgeColor, 4);
      this.setAttribute(program, 2, this.buffers.edgeFlowSpeed, 1);
      this.setAttribute(program, 3, this.buffers.edgeFlowOffset, 1);

      // Set uniforms
      this.setUniformMatrix4(program, 'uModelViewMatrix', modelViewMatrix);
      this.setUniformMatrix4(program, 'uProjectionMatrix', projectionMatrix);
      this.setUniform1f(program, 'uTime', this.time);

      // Draw edges as lines
      gl.drawArrays(gl.LINE_STRIP, 0, positions.length / 3);
    }

    renderParticles(projectionMatrix, modelViewMatrix) {
      const gl = this.gl;
      const program = this.programs.particle;
      
      if (!program) return;

      gl.useProgram(program);

      // Update particle positions and lives
      this.scene.particles.forEach(particle => {
        particle.life += 0.01;
        if (particle.life >= 1.0) {
          particle.life = 0;
          particle.position = [
            (Math.random() - 0.5) * 30,
            (Math.random() - 0.5) * 15,
            (Math.random() - 0.5) * 30
          ];
        }
      });

      // Prepare particle data
      const positions = [];
      const velocities = [];
      const lives = [];
      const sizes = [];
      const colors = [];

      this.scene.particles.forEach(particle => {
        positions.push(...particle.position);
        velocities.push(...particle.velocity);
        lives.push(particle.life);
        sizes.push(particle.size);
        colors.push(...particle.color);
      });

      // Upload particle data
      this.uploadBuffer(this.buffers.particlePosition, new Float32Array(positions));
      this.uploadBuffer(this.buffers.particleVelocity, new Float32Array(velocities));
      this.uploadBuffer(this.buffers.particleLife, new Float32Array(lives));
      this.uploadBuffer(this.buffers.particleSize, new Float32Array(sizes));
      this.uploadBuffer(this.buffers.particleColor, new Float32Array(colors));

      // Set up attributes
      this.setAttribute(program, 0, this.buffers.particlePosition, 3);
      this.setAttribute(program, 1, this.buffers.particleVelocity, 3);
      this.setAttribute(program, 2, this.buffers.particleLife, 1);
      this.setAttribute(program, 3, this.buffers.particleSize, 1);
      this.setAttribute(program, 4, this.buffers.particleColor, 4);

      // Set uniforms
      this.setUniformMatrix4(program, 'uModelViewMatrix', modelViewMatrix);
      this.setUniformMatrix4(program, 'uProjectionMatrix', projectionMatrix);
      this.setUniform1f(program, 'uTime', this.time);
      this.setUniform1f(program, 'uDeltaTime', 0.016);

      // Draw particles
      gl.drawArrays(gl.POINTS, 0, this.scene.particles.length);
    }

    uploadBuffer(buffer, data) {
      const gl = this.gl;
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.bufferData(gl.ARRAY_BUFFER, data, gl.DYNAMIC_DRAW);
    }

    setAttribute(program, location, buffer, size) {
      const gl = this.gl;
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.enableVertexAttribArray(location);
      gl.vertexAttribPointer(location, size, gl.FLOAT, false, 0, 0);
    }

    setUniformMatrix4(program, name, value) {
      const gl = this.gl;
      const location = gl.getUniformLocation(program, name);
      gl.uniformMatrix4fv(location, false, value);
    }

    setUniform1f(program, name, value) {
      const gl = this.gl;
      const location = gl.getUniformLocation(program, name);
      gl.uniform1f(location, value);
    }

    setUniform3f(program, name, x, y, z) {
      const gl = this.gl;
      const location = gl.getUniformLocation(program, name);
      gl.uniform3f(location, x, y, z);
    }

    animate() {
      if (!this.isRunning) return;
      
      this.render();
      requestAnimationFrame(() => this.animate());
    }

    // Public API for scene manipulation
    addNode(position, color, size, type = 'server') {
      this.scene.nodes.push({
        position: position,
        normal: [0, 1, 0],
        color: color,
        size: size,
        pulsePhase: Math.random() * Math.PI * 2,
        type: type
      });
    }

    addEdge(fromIndex, toIndex, color, flowSpeed = 1.0) {
      if (fromIndex < this.scene.nodes.length && toIndex < this.scene.nodes.length) {
        this.scene.edges.push({
          from: this.scene.nodes[fromIndex].position,
          to: this.scene.nodes[toIndex].position,
          color: color,
          flowSpeed: flowSpeed,
          flowOffset: Math.random() * Math.PI * 2
        });
      }
    }

    updateNodePosition(index, newPosition) {
      if (index < this.scene.nodes.length) {
        this.scene.nodes[index].position = newPosition;
      }
    }

    setNodeColor(index, color) {
      if (index < this.scene.nodes.length) {
        this.scene.nodes[index].color = color;
      }
    }

    clearScene() {
      this.scene.nodes = [];
      this.scene.edges = [];
      this.scene.particles = [];
    }

    destroy() {
      this.isRunning = false;
      
      // Clean up WebGL resources
      const gl = this.gl;
      Object.values(this.buffers).forEach(buffer => {
        if (buffer) gl.deleteBuffer(buffer);
      });
      Object.values(this.programs).forEach(program => {
        if (program) gl.deleteProgram(program);
      });
    }
  }

  window.WebGLCyberVisualizer = WebGLCyberVisualizer;
})(window);