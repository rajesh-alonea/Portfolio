/**
 * Rajesh Alonea Portfolio - Planetary Motion System
 * Stunning orbital animations with solar system effects
 */

// ==========================================
// 1. SOLAR SYSTEM HERO ANIMATION
// ==========================================
class SolarSystem {
  constructor(containerId) {
    this.container = document.getElementById(containerId);
    if (!this.container) return;
    
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.centerX = this.width / 2;
    this.centerY = this.height / 2;
    this.time = 0;
    this.mouse = { x: this.centerX, y: this.centerY };
    
    // Orbital configuration - each orbit has planets
    this.orbits = [
      { 
        radius: 120, 
        speed: 0.0008, 
        color: 'rgba(99, 102, 241, 0.15)',
        planets: [
          { size: 8, color: '#6366f1', speed: 1, offset: 0, glow: '#6366f1', trail: true },
          { size: 5, color: '#818cf8', speed: 1, offset: Math.PI, glow: '#818cf8', trail: false }
        ]
      },
      { 
        radius: 200, 
        speed: 0.0006, 
        color: 'rgba(139, 92, 246, 0.12)',
        planets: [
          { size: 10, color: '#8b5cf6', speed: 1, offset: 0.5, glow: '#8b5cf6', trail: true },
          { size: 6, color: '#a78bfa', speed: 1, offset: 2.5, glow: '#a78bfa', trail: false },
          { size: 4, color: '#c4b5fd', speed: 1, offset: 4.5, glow: '#c4b5fd', trail: false }
        ]
      },
      { 
        radius: 300, 
        speed: 0.0004, 
        color: 'rgba(6, 182, 212, 0.1)',
        planets: [
          { size: 12, color: '#06b6d4', speed: 1, offset: 1, glow: '#06b6d4', trail: true },
          { size: 7, color: '#22d3ee', speed: 1, offset: 3.5, glow: '#22d3ee', trail: false }
        ]
      },
      { 
        radius: 420, 
        speed: 0.0003, 
        color: 'rgba(236, 72, 153, 0.08)',
        planets: [
          { size: 14, color: '#ec4899', speed: 1, offset: 2, glow: '#ec4899', trail: true },
          { size: 8, color: '#f472b6', speed: 1, offset: 5, glow: '#f472b6', trail: false }
        ]
      },
      { 
        radius: 550, 
        speed: 0.0002, 
        color: 'rgba(249, 115, 22, 0.06)',
        planets: [
          { size: 10, color: '#f97316', speed: 1, offset: 0, glow: '#f97316', trail: true },
          { size: 6, color: '#fb923c', speed: 1, offset: 3, glow: '#fb923c', trail: false },
          { size: 4, color: '#fdba74', speed: 1, offset: 5, glow: '#fdba74', trail: false }
        ]
      }
    ];
    
    // Floating particles around the system
    this.particles = [];
    this.numParticles = 60;
    
    // Planet trails history
    this.trails = new Map();
    
    this.init();
  }

  init() {
    // Create canvas
    this.canvas = document.createElement('canvas');
    this.canvas.style.cssText = 'position: absolute; top: 0; left: 0; width: 100%; height: 100%;';
    this.container.appendChild(this.canvas);
    this.ctx = this.canvas.getContext('2d');
    
    this.resizeCanvas();
    this.generateParticles();
    this.bindEvents();
    this.animate();
  }

  resizeCanvas() {
    const dpr = window.devicePixelRatio || 1;
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.centerX = this.width / 2;
    this.centerY = this.height / 2;
    this.canvas.width = this.width * dpr;
    this.canvas.height = this.height * dpr;
    this.ctx.scale(dpr, dpr);
  }

  generateParticles() {
    for (let i = 0; i < this.numParticles; i++) {
      const angle = Math.random() * Math.PI * 2;
      const distance = 100 + Math.random() * 500;
      this.particles.push({
        x: this.centerX + Math.cos(angle) * distance,
        y: this.centerY + Math.sin(angle) * distance,
        size: Math.random() * 2 + 0.5,
        alpha: Math.random() * 0.5 + 0.2,
        speed: Math.random() * 0.0003 + 0.0001,
        angle: angle,
        distance: distance,
        twinkleSpeed: Math.random() * 0.05 + 0.02
      });
    }
  }

  bindEvents() {
    window.addEventListener('resize', () => this.resizeCanvas());
    
    // Mouse tracking for subtle influence
    document.addEventListener('mousemove', (e) => {
      this.mouse.x = e.clientX;
      this.mouse.y = e.clientY;
    });
  }

  drawSun() {
    const gradient = this.ctx.createRadialGradient(
      this.centerX, this.centerY, 0,
      this.centerX, this.centerY, 60
    );
    
    // Pulsing sun
    const pulse = Math.sin(this.time * 2) * 0.1 + 1;
    
    gradient.addColorStop(0, 'rgba(99, 102, 241, 1)');
    gradient.addColorStop(0.3, 'rgba(139, 92, 246, 0.8)');
    gradient.addColorStop(0.6, 'rgba(6, 182, 212, 0.4)');
    gradient.addColorStop(1, 'rgba(6, 182, 212, 0)');
    
    // Outer glow
    this.ctx.beginPath();
    this.ctx.arc(this.centerX, this.centerY, 60 * pulse, 0, Math.PI * 2);
    this.ctx.fillStyle = gradient;
    this.ctx.fill();
    
    // Inner core
    const coreGradient = this.ctx.createRadialGradient(
      this.centerX, this.centerY, 0,
      this.centerX, this.centerY, 25
    );
    coreGradient.addColorStop(0, '#ffffff');
    coreGradient.addColorStop(0.5, '#6366f1');
    coreGradient.addColorStop(1, '#8b5cf6');
    
    this.ctx.beginPath();
    this.ctx.arc(this.centerX, this.centerY, 25 * pulse, 0, Math.PI * 2);
    this.ctx.fillStyle = coreGradient;
    this.ctx.shadowColor = '#6366f1';
    this.ctx.shadowBlur = 30;
    this.ctx.fill();
    this.ctx.shadowBlur = 0;
  }

  drawOrbit(orbit) {
    // Calculate mouse influence on orbit
    const dx = (this.mouse.x - this.centerX) / this.width;
    const dy = (this.mouse.y - this.centerY) / this.height;
    const offsetX = dx * 20;
    const offsetY = dy * 20;
    
    // Draw orbital ring with tilt effect
    this.ctx.beginPath();
    this.ctx.ellipse(
      this.centerX + offsetX * (orbit.radius / 300),
      this.centerY + offsetY * (orbit.radius / 300),
      orbit.radius,
      orbit.radius * 0.4, // Elliptical for 3D effect
      dx * 0.2, // Slight rotation based on mouse
      0,
      Math.PI * 2
    );
    this.ctx.strokeStyle = orbit.color;
    this.ctx.lineWidth = 1;
    this.ctx.stroke();
  }

  drawPlanet(planet, orbit, orbitAngle) {
    const angle = orbitAngle * planet.speed + planet.offset;
    
    // Calculate position with elliptical orbit
    const dx = (this.mouse.x - this.centerX) / this.width;
    const dy = (this.mouse.y - this.centerY) / this.height;
    const offsetX = dx * 20 * (orbit.radius / 300);
    const offsetY = dy * 20 * (orbit.radius / 300);
    
    const x = this.centerX + offsetX + Math.cos(angle) * orbit.radius;
    const y = this.centerY + offsetY + Math.sin(angle) * orbit.radius * 0.4;
    
    // Store position for trail
    const planetId = `${orbit.radius}-${planet.offset}`;
    if (planet.trail) {
      if (!this.trails.has(planetId)) {
        this.trails.set(planetId, []);
      }
      const trail = this.trails.get(planetId);
      trail.push({ x, y, alpha: 1 });
      if (trail.length > 30) trail.shift();
      
      // Draw trail
      trail.forEach((point, i) => {
        const trailAlpha = (i / trail.length) * 0.5;
        this.ctx.beginPath();
        this.ctx.arc(point.x, point.y, planet.size * (i / trail.length) * 0.5, 0, Math.PI * 2);
        this.ctx.fillStyle = this.hexToRgba(planet.color, trailAlpha);
        this.ctx.fill();
      });
    }
    
    // Planet glow
    const glowGradient = this.ctx.createRadialGradient(x, y, 0, x, y, planet.size * 3);
    glowGradient.addColorStop(0, this.hexToRgba(planet.glow, 0.4));
    glowGradient.addColorStop(0.5, this.hexToRgba(planet.glow, 0.1));
    glowGradient.addColorStop(1, 'rgba(0,0,0,0)');
    
    this.ctx.beginPath();
    this.ctx.arc(x, y, planet.size * 3, 0, Math.PI * 2);
    this.ctx.fillStyle = glowGradient;
    this.ctx.fill();
    
    // Planet body with 3D shading
    const planetGradient = this.ctx.createRadialGradient(
      x - planet.size * 0.3, y - planet.size * 0.3, 0,
      x, y, planet.size
    );
    planetGradient.addColorStop(0, '#ffffff');
    planetGradient.addColorStop(0.3, planet.color);
    planetGradient.addColorStop(1, this.darkenColor(planet.color, 40));
    
    this.ctx.beginPath();
    this.ctx.arc(x, y, planet.size, 0, Math.PI * 2);
    this.ctx.fillStyle = planetGradient;
    this.ctx.shadowColor = planet.glow;
    this.ctx.shadowBlur = 15;
    this.ctx.fill();
    this.ctx.shadowBlur = 0;
  }

  drawParticles() {
    this.particles.forEach(particle => {
      // Update position - slow orbital motion
      particle.angle += particle.speed;
      particle.x = this.centerX + Math.cos(particle.angle) * particle.distance;
      particle.y = this.centerY + Math.sin(particle.angle) * particle.distance * 0.4;
      
      // Twinkle effect
      const twinkle = Math.sin(this.time * particle.twinkleSpeed * 60) * 0.3 + 0.7;
      
      this.ctx.beginPath();
      this.ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
      this.ctx.fillStyle = `rgba(255, 255, 255, ${particle.alpha * twinkle})`;
      this.ctx.fill();
    });
  }

  drawConnectionLines() {
    // Draw subtle connection lines between nearby planets
    const allPlanets = [];
    
    this.orbits.forEach((orbit, orbitIndex) => {
      const orbitAngle = this.time * orbit.speed * 1000;
      orbit.planets.forEach(planet => {
        const angle = orbitAngle * planet.speed + planet.offset;
        const dx = (this.mouse.x - this.centerX) / this.width;
        const dy = (this.mouse.y - this.centerY) / this.height;
        const offsetX = dx * 20 * (orbit.radius / 300);
        const offsetY = dy * 20 * (orbit.radius / 300);
        
        allPlanets.push({
          x: this.centerX + offsetX + Math.cos(angle) * orbit.radius,
          y: this.centerY + offsetY + Math.sin(angle) * orbit.radius * 0.4,
          color: planet.color
        });
      });
    });
    
    // Connect nearby planets
    for (let i = 0; i < allPlanets.length; i++) {
      for (let j = i + 1; j < allPlanets.length; j++) {
        const dx = allPlanets[i].x - allPlanets[j].x;
        const dy = allPlanets[i].y - allPlanets[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        
        if (dist < 150) {
          const alpha = (1 - dist / 150) * 0.15;
          
          const gradient = this.ctx.createLinearGradient(
            allPlanets[i].x, allPlanets[i].y,
            allPlanets[j].x, allPlanets[j].y
          );
          gradient.addColorStop(0, this.hexToRgba(allPlanets[i].color, alpha));
          gradient.addColorStop(1, this.hexToRgba(allPlanets[j].color, alpha));
          
          this.ctx.beginPath();
          this.ctx.moveTo(allPlanets[i].x, allPlanets[i].y);
          this.ctx.lineTo(allPlanets[j].x, allPlanets[j].y);
          this.ctx.strokeStyle = gradient;
          this.ctx.lineWidth = 1;
          this.ctx.stroke();
        }
      }
    }
  }

  hexToRgba(hex, alpha) {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }

  darkenColor(hex, percent) {
    const num = parseInt(hex.replace('#', ''), 16);
    const amt = Math.round(2.55 * percent);
    const R = Math.max(0, (num >> 16) - amt);
    const G = Math.max(0, (num >> 8 & 0x00FF) - amt);
    const B = Math.max(0, (num & 0x0000FF) - amt);
    return '#' + (0x1000000 + R * 0x10000 + G * 0x100 + B).toString(16).slice(1);
  }

  animate() {
    this.time += 0.016;
    
    // Clear with fade effect for motion blur
    this.ctx.fillStyle = 'rgba(15, 23, 42, 0.15)';
    this.ctx.fillRect(0, 0, this.width, this.height);
    
    // Draw stars/particles first (background)
    this.drawParticles();
    
    // Draw orbits
    this.orbits.forEach(orbit => {
      this.drawOrbit(orbit);
    });
    
    // Draw connection lines between planets
    this.drawConnectionLines();
    
    // Draw sun at center
    this.drawSun();
    
    // Draw planets
    this.orbits.forEach(orbit => {
      const orbitAngle = this.time * orbit.speed * 1000;
      orbit.planets.forEach(planet => {
        this.drawPlanet(planet, orbit, orbitAngle);
      });
    });
    
    requestAnimationFrame(() => this.animate());
  }
}

// ==========================================
// 2. ORBITAL SKILLS VISUALIZATION
// ==========================================
class OrbitalSkills {
  constructor(containerId) {
    this.container = document.getElementById(containerId);
    if (!this.container) return;
    
    this.width = this.container.offsetWidth;
    this.height = 500;
    this.centerX = this.width / 2;
    this.centerY = this.height / 2;
    
    this.skills = [
      // Inner orbit - Core Skills
      { name: 'JavaScript', abbr: 'JS', icon: 'assets/icons/javascript.svg', orbit: 1, angle: 0, color: '#f7df1e' },
      { name: 'React', abbr: 'Re', icon: 'assets/icons/react.svg', orbit: 1, angle: 2.09, color: '#61dafb' },
      { name: 'Go', abbr: 'Go', icon: 'assets/icons/go.svg', orbit: 1, angle: 4.19, color: '#00add8' },
      
      // Middle orbit - Secondary Skills
      { name: 'TypeScript', abbr: 'TS', icon: 'assets/icons/typescript.svg', orbit: 2, angle: 0.5, color: '#3178c6' },
      { name: 'LWC', abbr: 'LW', icon: 'assets/icons/lwc.svg', orbit: 2, angle: 1.8, color: '#00a1e0' },
      { name: 'Java', abbr: 'Ja', icon: 'assets/icons/java.svg', orbit: 2, angle: 3.1, color: '#007396' },
      { name: 'Python', abbr: 'Py', icon: 'assets/icons/python.svg', orbit: 2, angle: 4.4, color: '#3776ab' },
      { name: 'Node.js', abbr: 'No', icon: 'assets/icons/nodejs.svg', orbit: 2, angle: 5.7, color: '#339933' },
      
      // Outer orbit - Tools & Cloud
      { name: 'Docker', abbr: 'Do', icon: 'assets/icons/docker.svg', orbit: 3, angle: 0.3, color: '#2496ed' },
      { name: 'Azure', abbr: 'Az', icon: 'assets/icons/azure.svg', orbit: 3, angle: 1.3, color: '#0089d6' },
      { name: 'Kafka', abbr: 'Ka', icon: 'assets/icons/kafka.svg', orbit: 3, angle: 2.3, color: '#231f20' },
      { name: 'PostgreSQL', abbr: 'PG', icon: 'assets/icons/database.svg', orbit: 3, angle: 3.3, color: '#336791' },
      { name: 'Redis', abbr: 'Rd', icon: 'assets/icons/redis.svg', orbit: 3, angle: 4.3, color: '#dc382d' },
      { name: 'K8s', abbr: 'K8', icon: 'assets/icons/kubernetes.svg', orbit: 3, angle: 5.3, color: '#326ce5' }
    ];
    
    this.orbitRadii = [80, 150, 220];
    this.orbitSpeeds = [0.001, 0.0007, 0.0005];
    this.time = 0;
    this.animated = false;
    
    this.init();
  }

  init() {
    this.svg = d3.select(this.container)
      .append('svg')
      .attr('width', '100%')
      .attr('height', this.height)
      .attr('viewBox', `0 0 ${this.width} ${this.height}`)
      .attr('class', 'd3-orbital-skills');

    // Defs for gradients and filters
    const defs = this.svg.append('defs');
    
    // Glow filter
    const filter = defs.append('filter')
      .attr('id', 'planet-glow')
      .attr('x', '-100%')
      .attr('y', '-100%')
      .attr('width', '300%')
      .attr('height', '300%');
    
    filter.append('feGaussianBlur')
      .attr('stdDeviation', '4')
      .attr('result', 'coloredBlur');
    
    const feMerge = filter.append('feMerge');
    feMerge.append('feMergeNode').attr('in', 'coloredBlur');
    feMerge.append('feMergeNode').attr('in', 'SourceGraphic');

    // Sun gradient
    const sunGradient = defs.append('radialGradient')
      .attr('id', 'sun-gradient');
    sunGradient.append('stop').attr('offset', '0%').attr('stop-color', '#fff');
    sunGradient.append('stop').attr('offset', '30%').attr('stop-color', '#6366f1');
    sunGradient.append('stop').attr('offset', '100%').attr('stop-color', '#4f46e5');

    this.g = this.svg.append('g')
      .attr('transform', `translate(${this.centerX}, ${this.centerY})`);

    // Draw orbits
    this.orbitRadii.forEach((radius, i) => {
      this.g.append('circle')
        .attr('r', radius)
        .attr('fill', 'none')
        .attr('stroke', `rgba(99, 102, 241, ${0.2 - i * 0.05})`)
        .attr('stroke-width', 1)
        .attr('stroke-dasharray', '5,5')
        .attr('class', 'orbit-ring');
    });

    // Draw central sun (Me/Core)
    const sunGroup = this.g.append('g').attr('class', 'sun-group');
    
    sunGroup.append('circle')
      .attr('r', 45)
      .attr('fill', 'url(#sun-gradient)')
      .attr('filter', 'url(#planet-glow)');
    
    sunGroup.append('text')
      .attr('text-anchor', 'middle')
      .attr('dy', '-0.1em')
      .attr('fill', 'white')
      .attr('font-size', '12px')
      .attr('font-weight', '700')
      .text('CORE');
    
    sunGroup.append('text')
      .attr('text-anchor', 'middle')
      .attr('dy', '1.3em')
      .attr('fill', 'rgba(255,255,255,0.8)')
      .attr('font-size', '9px')
      .attr('font-weight', '500')
      .text('SKILLS');

    // Create skill planets
    this.skillGroups = this.g.selectAll('.skill-planet')
      .data(this.skills)
      .enter()
      .append('g')
      .attr('class', 'skill-planet')
      .style('opacity', 0)
      .style('cursor', 'pointer');

    // Planet circles
    this.skillGroups.append('circle')
      .attr('r', d => 25 - d.orbit * 3)
      .attr('fill', d => d.color)
      .attr('filter', 'url(#planet-glow)')
      .attr('opacity', 0.9);

    // Planet icons or abbreviations
    this.skillGroups.each(function(d) {
      const group = d3.select(this);
      const iconSize = (25 - d.orbit * 3) * 1.2;
      
      if (d.icon) {
        // Use image for skills with icons
        group.append('image')
          .attr('href', d.icon)
          .attr('width', iconSize)
          .attr('height', iconSize)
          .attr('x', -iconSize / 2)
          .attr('y', -iconSize / 2)
          .attr('preserveAspectRatio', 'xMidYMid meet');
      } else {
        // Fallback to text abbreviation
        group.append('text')
          .attr('text-anchor', 'middle')
          .attr('dy', '0.35em')
          .attr('fill', 'white')
          .attr('font-size', 12 - d.orbit)
          .attr('font-weight', '700')
          .attr('font-family', 'Inter, sans-serif')
          .text(d.abbr);
      }
    });

    // Planet labels (shown on hover)
    this.skillGroups.append('text')
      .attr('class', 'planet-label')
      .attr('text-anchor', 'middle')
      .attr('dy', d => (30 - d.orbit * 3) + 15)
      .attr('fill', 'white')
      .attr('font-size', '10px')
      .attr('font-weight', '500')
      .attr('opacity', 0)
      .text(d => d.name);

    // Hover interactions
    this.skillGroups
      .on('mouseenter', function(event, d) {
        d3.select(this).select('circle')
          .transition()
          .duration(300)
          .attr('r', (25 - d.orbit * 3) * 1.3);
        
        d3.select(this).select('.planet-label')
          .transition()
          .duration(300)
          .attr('opacity', 1);
      })
      .on('mouseleave', function(event, d) {
        d3.select(this).select('circle')
          .transition()
          .duration(300)
          .attr('r', 25 - d.orbit * 3);
        
        d3.select(this).select('.planet-label')
          .transition()
          .duration(300)
          .attr('opacity', 0);
      });

    this.observeAnimation();
  }

  observeAnimation() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !this.animated) {
          this.animate();
          this.animated = true;
        }
      });
    }, { threshold: 0.3 });

    observer.observe(this.container);
  }

  animate() {
    // Fade in planets with stagger
    this.skillGroups
      .transition()
      .duration(800)
      .delay((d, i) => i * 80)
      .style('opacity', 1);

    // Start orbital motion
    const animateOrbits = () => {
      this.time += 16;
      
      this.skillGroups.attr('transform', d => {
        const radius = this.orbitRadii[d.orbit - 1];
        const speed = this.orbitSpeeds[d.orbit - 1];
        const angle = d.angle + this.time * speed;
        const x = Math.cos(angle) * radius;
        const y = Math.sin(angle) * radius;
        return `translate(${x}, ${y})`;
      });
      
      requestAnimationFrame(animateOrbits);
    };
    
    animateOrbits();
  }

  getContrastColor(hexColor) {
    // Calculate luminance and return black or white for best contrast
    const r = parseInt(hexColor.slice(1, 3), 16);
    const g = parseInt(hexColor.slice(3, 5), 16);
    const b = parseInt(hexColor.slice(5, 7), 16);
    const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    return luminance > 0.5 ? '#1e293b' : '#ffffff';
  }
}

// ==========================================
// 3. ROTATING TECH RINGS
// ==========================================
class TechRings {
  constructor(containerId) {
    this.container = document.getElementById(containerId);
    if (!this.container) return;
    
    this.size = Math.min(400, this.container.offsetWidth);
    this.center = this.size / 2;
    
    this.rings = [
      { radius: 60, items: ['JS', 'TS', 'Go'], speed: 0.02, color: '#6366f1' },
      { radius: 100, items: ['React', 'LWC', 'Vue', 'Node'], speed: -0.015, color: '#8b5cf6' },
      { radius: 140, items: ['Docker', 'K8s', 'Azure', 'AWS', 'GCP'], speed: 0.01, color: '#06b6d4' }
    ];
    
    this.time = 0;
    this.init();
  }

  init() {
    this.svg = d3.select(this.container)
      .append('svg')
      .attr('width', this.size)
      .attr('height', this.size)
      .attr('class', 'd3-tech-rings');

    this.g = this.svg.append('g')
      .attr('transform', `translate(${this.center}, ${this.center})`);

    // Center element
    this.g.append('circle')
      .attr('r', 30)
      .attr('fill', 'url(#ring-center-gradient)');

    // Draw rings
    this.ringGroups = this.rings.map((ring, ringIndex) => {
      const group = this.g.append('g').attr('class', `ring-${ringIndex}`);
      
      // Ring circle
      group.append('circle')
        .attr('r', ring.radius)
        .attr('fill', 'none')
        .attr('stroke', ring.color)
        .attr('stroke-width', 2)
        .attr('stroke-opacity', 0.3);

      // Items on the ring
      const itemAngleStep = (Math.PI * 2) / ring.items.length;
      
      ring.items.forEach((item, i) => {
        const itemGroup = group.append('g')
          .attr('class', 'ring-item')
          .attr('data-angle', i * itemAngleStep);

        itemGroup.append('circle')
          .attr('r', 20)
          .attr('fill', ring.color)
          .attr('opacity', 0.9);

        itemGroup.append('text')
          .attr('text-anchor', 'middle')
          .attr('dy', '0.35em')
          .attr('fill', 'white')
          .attr('font-size', '9px')
          .attr('font-weight', '600')
          .text(item);
      });

      return { group, ring };
    });

    this.animate();
  }

  animate() {
    this.time += 0.016;
    
    this.ringGroups.forEach(({ group, ring }) => {
      const rotation = this.time * ring.speed * 100;
      group.attr('transform', `rotate(${rotation})`);
      
      // Counter-rotate text to keep it readable
      group.selectAll('.ring-item text')
        .attr('transform', `rotate(${-rotation})`);
    });
    
    requestAnimationFrame(() => this.animate());
  }
}

// ==========================================
// 4. INITIALIZE PLANETARY ANIMATIONS
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
  setTimeout(() => {
    // Solar System in Hero
    const heroParticles = document.getElementById('hero-particles');
    if (heroParticles) {
      new SolarSystem('hero-particles');
    }

    // Orbital Skills
    const skillsGraph = document.getElementById('skills-force-graph');
    if (skillsGraph) {
      new OrbitalSkills('skills-force-graph');
    }

    // Tech Rings (radar replacement)
    const techRadar = document.getElementById('tech-radar');
    if (techRadar) {
      new TechRings('tech-radar');
    }
  }, 200);
});
