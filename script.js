// ==========================================
// PREMIUM CYBERSECURITY PORTFOLIO SCRIPTS
// ADARSH M B - CYBERSECURITY & IOT ENTHUSIAST
// ==========================================

document.addEventListener('DOMContentLoaded', () => {
  // --- Audio Synthesizer Engine (Web Audio API) ---
  const audioContext = new (window.AudioContext || window.webkitAudioContext)();
  let isMuted = true; // Default muted for recruiter comfort, toggleable via HUD

  const playSound = (type) => {
    if (isMuted) return;
    
    // Ensure context is running (browsers block auto-start)
    if (audioContext.state === 'suspended') {
      audioContext.resume();
    }
    
    const osc = audioContext.createOscillator();
    const gain = audioContext.createGain();
    
    osc.connect(gain);
    gain.connect(audioContext.destination);
    
    if (type === 'hover') {
      // Short high-pitched high-tech click
      osc.type = 'sine';
      osc.frequency.setValueAtTime(1200, audioContext.currentTime);
      osc.frequency.exponentialRampToValueAtTime(800, audioContext.currentTime + 0.05);
      
      gain.gain.setValueAtTime(0.015, audioContext.currentTime);
      gain.gain.linearRampToValueAtTime(0.001, audioContext.currentTime + 0.05);
      
      osc.start();
      osc.stop(audioContext.currentTime + 0.05);
    } 
    else if (type === 'click') {
      // Secure access beep / success chirps
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(800, audioContext.currentTime);
      osc.frequency.setValueAtTime(1000, audioContext.currentTime + 0.04);
      
      gain.gain.setValueAtTime(0.03, audioContext.currentTime);
      gain.gain.linearRampToValueAtTime(0.001, audioContext.currentTime + 0.15);
      
      osc.start();
      osc.stop(audioContext.currentTime + 0.15);
    } 
    else if (type === 'terminal') {
      // Keystroke sound
      osc.type = 'square';
      osc.frequency.setValueAtTime(150, audioContext.currentTime);
      
      gain.gain.setValueAtTime(0.01, audioContext.currentTime);
      gain.gain.linearRampToValueAtTime(0.001, audioContext.currentTime + 0.03);
      
      osc.start();
      osc.stop(audioContext.currentTime + 0.03);
    } 
    else if (type === 'decrypt') {
      // Ambient scan sweep
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(100, audioContext.currentTime);
      osc.frequency.exponentialRampToValueAtTime(1500, audioContext.currentTime + 0.8);
      
      gain.gain.setValueAtTime(0.02, audioContext.currentTime);
      gain.gain.linearRampToValueAtTime(0.001, audioContext.currentTime + 0.8);
      
      osc.start();
      osc.stop(audioContext.currentTime + 0.8);
    }
  };

  // Mute/Unmute Toggle
  const muteBtn = document.querySelector('.mute-btn');
  const muteIcon = muteBtn ? muteBtn.querySelector('i') : null;
  
  if (muteBtn && muteIcon) {
    muteBtn.addEventListener('click', () => {
      isMuted = !isMuted;
      if (isMuted) {
        muteIcon.className = 'fa-solid fa-volume-xmark';
        muteBtn.style.borderColor = 'rgba(0, 240, 255, 0.15)';
        muteBtn.style.color = 'var(--neon-blue)';
      } else {
        muteIcon.className = 'fa-solid fa-volume-high';
        muteBtn.style.borderColor = 'var(--neon-blue)';
        muteBtn.style.color = 'var(--bg-dark)';
        muteBtn.style.backgroundColor = 'var(--neon-blue)';
        // Resume context
        if (audioContext.state === 'suspended') {
          audioContext.resume();
        }
        playSound('click');
      }
    });
  }

  // Attach hover sounds to active elements
  const activeElements = document.querySelectorAll('a, button, .skill-card, .cert-card, .btn');
  activeElements.forEach(elem => {
    elem.addEventListener('mouseenter', () => playSound('hover'));
    elem.addEventListener('click', () => playSound('click'));
  });


  // --- Custom Network Canvas Background ---
  const canvasContainer = document.getElementById('particles-js');
  if (canvasContainer) {
    // Clear any particles.js placeholders
    canvasContainer.innerHTML = '';
    const canvas = document.createElement('canvas');
    canvasContainer.appendChild(canvas);
    const ctx = canvas.getContext('2d');

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    window.addEventListener('resize', () => {
      width = (canvas.width = window.innerWidth);
      height = (canvas.height = window.innerHeight);
    });

    const nodes = [];
    const maxNodes = 65;
    const maxDistance = 140;
    const mouse = { x: null, y: null, radius: 180 };

    window.addEventListener('mousemove', (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    });

    window.addEventListener('mouseleave', () => {
      mouse.x = null;
      mouse.y = null;
    });

    class Node {
      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * 0.4;
        this.vy = (Math.random() - 0.5) * 0.4;
        this.size = Math.random() * 2 + 1;
        // 10% chance to be a specialized Cyber Node (Shield/Lock)
        this.type = Math.random() > 0.88 ? (Math.random() > 0.5 ? 'shield' : 'lock') : 'standard';
        this.glowPulse = Math.random() * Math.PI;
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        // Boundaries check
        if (this.x < 0 || this.x > width) this.vx *= -1;
        if (this.y < 0 || this.y > height) this.vy *= -1;

        this.glowPulse += 0.02;
      }

      draw() {
        ctx.beginPath();
        const pulseSize = this.size + Math.sin(this.glowPulse) * 0.5;
        
        if (this.type === 'shield') {
          // Draw high-tech glowing shield
          ctx.arc(this.x, this.y, pulseSize + 3, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(0, 240, 255, 0.4)';
          ctx.shadowBlur = 10;
          ctx.shadowColor = 'var(--neon-blue)';
          ctx.fill();
          
          // Draw inner detail
          ctx.beginPath();
          ctx.arc(this.x, this.y, 1.5, 0, Math.PI * 2);
          ctx.fillStyle = '#ffffff';
          ctx.fill();
        } else if (this.type === 'lock') {
          // Draw purple warning key node
          ctx.arc(this.x, this.y, pulseSize + 3, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(189, 0, 255, 0.4)';
          ctx.shadowBlur = 10;
          ctx.shadowColor = 'var(--neon-purple)';
          ctx.fill();

          ctx.beginPath();
          ctx.arc(this.x, this.y, 1.5, 0, Math.PI * 2);
          ctx.fillStyle = '#ffffff';
          ctx.fill();
        } else {
          // Standard structural network node
          ctx.arc(this.x, this.y, pulseSize, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(0, 240, 255, 0.6)';
          ctx.shadowBlur = 0;
          ctx.fill();
        }
        
        ctx.shadowBlur = 0; // Reset shadow
      }
    }

    // Populate network nodes
    for (let i = 0; i < maxNodes; i++) {
      nodes.push(new Node());
    }

    function animateNetwork() {
      ctx.clearRect(0, 0, width, height);

      // Slow drift
      for (let i = 0; i < nodes.length; i++) {
        nodes[i].update();
        nodes[i].draw();
      }

      // Draw mesh links
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < maxDistance) {
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            // Dynamic alpha based on distance
            const alpha = (1 - dist / maxDistance) * 0.15;
            
            if (nodes[i].type !== 'standard' || nodes[j].type !== 'standard') {
              ctx.strokeStyle = `rgba(189, 0, 255, ${alpha * 1.5})`;
            } else {
              ctx.strokeStyle = `rgba(0, 240, 255, ${alpha})`;
            }
            
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
        
        // Mouse interact link
        if (mouse.x !== null && mouse.y !== null) {
          const dx = nodes[i].x - mouse.x;
          const dy = nodes[i].y - mouse.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          
          if (dist < mouse.radius) {
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(mouse.x, mouse.y);
            const alpha = (1 - dist / mouse.radius) * 0.35;
            ctx.strokeStyle = `rgba(0, 240, 255, ${alpha})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      requestAnimationFrame(animateNetwork);
    }
    
    animateNetwork();
  }


  // --- Animated Typing Effect ---
  const typingElement = document.getElementById('typing');
  if (typingElement) {
    const roles = [
      'Ethical Hacking',
      'Network Security',
      'Python Development',
      'IoT Security',
      'Secure Software Development'
    ];
    
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingDelay = 100;
    let deletingDelay = 50;
    let nextWordDelay = 2000;

    function type() {
      const currentRole = roles[roleIndex];
      
      if (isDeleting) {
        typingElement.textContent = currentRole.substring(0, charIndex - 1);
        charIndex--;
        typingDelay = deletingDelay;
      } else {
        typingElement.textContent = currentRole.substring(0, charIndex + 1);
        charIndex++;
        typingDelay = 100;
      }

      // Handle word cycle logic
      if (!isDeleting && charIndex === currentRole.length) {
        typingDelay = nextWordDelay;
        isDeleting = true;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        typingDelay = 500;
      }

      setTimeout(type, typingDelay);
    }
    
    // Append terminal cursor block
    const cursor = document.createElement('span');
    cursor.className = 'typing-cursor';
    typingElement.parentNode.appendChild(cursor);

    // Run type
    setTimeout(type, 1000);
  }





  // --- Scroll-Based Interactive Counters (Statistics) ---
  const statsSection = document.querySelector('.stats');
  const statNumbers = document.querySelectorAll('.stat-number');
  let countersAnimated = false;

  const animateCounters = () => {
    statNumbers.forEach(stat => {
      const target = parseInt(stat.getAttribute('data-target'));
      const suffix = stat.getAttribute('data-suffix') || '';
      let current = 0;
      const duration = 1500; // ms
      const stepTime = Math.abs(Math.floor(duration / target));
      
      const timer = setInterval(() => {
        current++;
        stat.textContent = current + suffix;
        if (current >= target) {
          stat.textContent = target + suffix;
          clearInterval(timer);
        }
      }, stepTime);
    });
  };


  // --- Scroll-Based Skill Progress Bars ---
  const skillsSection = document.getElementById('skills');
  const skillProgressBars = document.querySelectorAll('.skill-progress');
  let skillsAnimated = false;

  const animateSkills = () => {
    skillProgressBars.forEach(bar => {
      const percentage = bar.getAttribute('data-percent');
      bar.style.width = percentage + '%';
    });
  };


  // --- Universal Intersection Observer for Scroll Effects ---
  const scrollObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        if (entry.target === statsSection && !countersAnimated) {
          animateCounters();
          countersAnimated = true;
        }
        if (entry.target === skillsSection && !skillsAnimated) {
          animateSkills();
          skillsAnimated = true;
        }
      }
    });
  }, { threshold: 0.15 });

  if (statsSection) scrollObserver.observe(statsSection);
  if (skillsSection) scrollObserver.observe(skillsSection);


  // --- Top Navigation Menu Hamburger Toggle ---
  const menuToggle = document.querySelector('.menu-toggle');
  const navMenu = document.querySelector('nav ul');
  const navLinks = document.querySelectorAll('nav ul li a');

  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
      navMenu.classList.toggle('active');
      const icon = menuToggle.querySelector('i');
      if (navMenu.classList.contains('active')) {
        icon.className = 'fa-solid fa-xmark';
      } else {
        icon.className = 'fa-solid fa-bars';
      }
    });

    // Close mobile menu on links click
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        const icon = menuToggle.querySelector('i');
        if (icon) icon.className = 'fa-solid fa-bars';
      });
    });
  }


  // --- Real-time HUD Clock ---
  const clockElement = document.getElementById('hud-clock');
  if (clockElement) {
    function updateClock() {
      const now = new Date();
      // Format as HH:MM:SS SECURE TIME
      const hh = String(now.getHours()).padStart(2, '0');
      const mm = String(now.getMinutes()).padStart(2, '0');
      const ss = String(now.getSeconds()).padStart(2, '0');
      clockElement.innerHTML = `<i class="fa-solid fa-clock"></i> SECURE CLOCK: ${hh}:${mm}:${ss}`;
    }
    setInterval(updateClock, 1000);
    updateClock(); // Init immediately
  }


  // --- Active Nav Link Highlighter on Scroll ---
  const navLinkElems = document.querySelectorAll('nav ul li a');
  const sections = document.querySelectorAll('section');

  window.addEventListener('scroll', () => {
    let currentActive = '';
    
    sections.forEach(sec => {
      const secTop = sec.offsetTop;
      const secHeight = sec.clientHeight;
      if (window.scrollY >= secTop - 120) {
        currentActive = sec.getAttribute('id');
      }
    });

    navLinkElems.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentActive}`) {
        link.classList.add('active');
      }
    });
  });


  // --- Simulated Live Secure Message Submission ---
  const contactForm = document.getElementById('secure-contact-form');
  const formStatus = document.querySelector('.form-status');
  
  if (contactForm && formStatus) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      playSound('click');
      formStatus.className = 'form-status';
      formStatus.textContent = '[*] COMPILING MESSAGE ARCHIVE PROTOCOLS... SENDING';
      
      // Simulate cryptographic hashing and network transit
      setTimeout(() => {
        playSound('decrypt');
        formStatus.classList.add('success');
        formStatus.textContent = '[+] SECURITY AUDIT: MESSAGE DISPATCHED SECURELY TO ADARSH.';
        contactForm.reset();
      }, 1500);
    });
  }
});
