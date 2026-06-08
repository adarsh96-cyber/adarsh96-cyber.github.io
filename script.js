// ========================================================
// CYBERSECURITY WORKSTATION CONTROL PANEL LOGIC v5.0
// ADARSH M B - SECURITY & AI SYSTEM CONTROLLER
// ========================================================

document.addEventListener('DOMContentLoaded', () => {

  // --- 1. System Navigation Clock ---
  const updateClock = () => {
    const clockElem = document.getElementById('nav-clock');
    const footerTimestamp = document.getElementById('live-timestamp');
    const now = new Date();
    const timeStr = now.toTimeString().split(' ')[0];
    
    if (clockElem) clockElem.textContent = timeStr;
    if (footerTimestamp) footerTimestamp.textContent = `LIVE // ${timeStr}`;
  };
  setInterval(updateClock, 1000);
  updateClock();


  // --- 2. Typewriter Terminal Widget (Removed as requested) ---


  // --- 3. Holographic Status Indicators Oscillators ---
  const initHoloIndicators = () => {
    const cpuVal = document.getElementById('val-cpu');
    const alertsVal = document.getElementById('val-threats');
    
    const updateOscillators = () => {
      // CPU fluctuates between 38% and 69%
      if (cpuVal) {
        const cpu = Math.floor(Math.random() * 31) + 38;
        cpuVal.textContent = `${cpu} %`;
      }
    };
    
    setInterval(updateOscillators, 2200);
    updateOscillators();
  };
  initHoloIndicators();


  // --- 4. Programmatic Cyber Radar Scanner Node ---
  const initRadar = () => {
    const canvas = document.getElementById('radar-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    
    const size = 145;
    canvas.width = size;
    canvas.height = size;
    const cx = size / 2;
    const cy = size / 2;
    const radius = size / 2 - 5;
    
    let angle = 0;
    const targetBlips = [];

    const generateBlip = () => {
      if (targetBlips.length > 3) targetBlips.shift();
      const r = Math.random() * (radius - 20) + 15;
      const a = Math.random() * Math.PI * 2;
      targetBlips.push({
        x: cx + Math.cos(a) * r,
        y: cy + Math.sin(a) * r,
        opacity: 1
      });
    };
    setInterval(generateBlip, 2800);

    const draw = () => {
      ctx.clearRect(0, 0, size, size);
      
      // Circles
      ctx.strokeStyle = 'rgba(0, 240, 255, 0.15)';
      ctx.lineWidth = 1;
      
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.stroke();
      
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 0.66, 0, Math.PI * 2);
      ctx.stroke();
      
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 0.33, 0, Math.PI * 2);
      ctx.stroke();
      
      // Crosshairs
      ctx.strokeStyle = 'rgba(0, 240, 255, 0.08)';
      ctx.beginPath();
      ctx.moveTo(cx - radius, cy);
      ctx.lineTo(cx + radius, cy);
      ctx.moveTo(cx, cy - radius);
      ctx.lineTo(cx, cy + radius);
      ctx.stroke();
      
      // Scanner sweep line
      angle += 0.015;
      const sweepX = cx + Math.cos(angle) * radius;
      const sweepY = cy + Math.sin(angle) * radius;
      
      ctx.strokeStyle = 'rgba(0, 240, 255, 0.4)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(sweepX, sweepY);
      ctx.stroke();
      
      // Trail
      ctx.fillStyle = 'rgba(0, 240, 255, 0.03)';
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, radius, angle - 0.25, angle, false);
      ctx.closePath();
      ctx.fill();
      
      // Blips
      targetBlips.forEach(blip => {
        ctx.fillStyle = `rgba(0, 255, 102, ${blip.opacity})`;
        ctx.shadowBlur = 6;
        ctx.shadowColor = 'rgba(0, 255, 102, 0.8)';
        ctx.beginPath();
        ctx.arc(blip.x, blip.y, 3, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
        
        blip.opacity -= 0.003;
      });

      for(let i = targetBlips.length - 1; i >= 0; i--) {
        if(targetBlips[i].opacity <= 0) targetBlips.splice(i, 1);
      }
      
      requestAnimationFrame(draw);
    };
    draw();
  };
  initRadar();


  // --- 5. Security Log Stream Telemetry ---
  const telemetryBox = document.getElementById('telemetry-log');
  const telemetryLogs = [
    { type: 'info', msg: 'WSA EXECUTIVE SHELL MOUNTED SUCCESSFULLY' },
    { type: 'sec', msg: 'HASH MATCHED // ROOT VERIFIED ACCESS COMPLIANCE' },
    { type: 'blocked', msg: 'MALWARE VECTOR ATTEMPT IN PORT:80 TRASHED' },
    { type: 'info', msg: 'IOT POOL PING OK // ESP32 IDENT VERIFIED' },
    { type: 'sec', msg: 'API ENCRYPT STACK LOADED // ACTIVE HARDENING' },
    { type: 'blocked', msg: 'BOTNET ATTACK ON RPC PORT ISOLATED' },
    { type: 'info', msg: 'KNN MODEL STREAM VERIFIED FOR TOUCHFLOW CAM' },
    { type: 'blocked', msg: 'DDOS PACKET FLUSH MITIGATED BY EDGE WAF' }
  ];

  const logTimestamp = () => {
    const d = new Date();
    return d.toTimeString().split(' ')[0];
  };

  const insertTelemetryLog = () => {
    if (!telemetryBox) return;
    const log = telemetryLogs[Math.floor(Math.random() * telemetryLogs.length)];
    const row = document.createElement('div');
    row.className = 'tel-row';
    
    row.innerHTML = `
      <span class="tel-ts">[${logTimestamp()}]</span>
      <span class="tel-type ${log.type}">${log.type}:</span>
      <span class="tel-msg">${log.msg}</span>
    `;
    
    telemetryBox.appendChild(row);
    telemetryBox.scrollTop = telemetryBox.scrollHeight;
    
    if (telemetryBox.children.length > 15) {
      telemetryBox.removeChild(telemetryBox.firstChild);
    }
  };

  if (telemetryBox) {
    for (let i = 0; i < 5; i++) {
      setTimeout(insertTelemetryLog, i * 400);
    }
    setInterval(insertTelemetryLog, 2800);
  }


  // --- 6. World-Class WebGL 3D Threat Globe (Three.js) ---
  const attackVectors = [
    { name: "Phishing Payload Probe", severity: "HIGH", cat: "Phishing", color: 0xf97316 },
    { name: "Malware Injection Stream", severity: "CRITICAL", cat: "Malware", color: 0xff0055 },
    { name: "Botnet Node Verification", severity: "MEDIUM", cat: "Botnet", color: 0xeab308 },
    { name: "Credential Stuffing Leak", severity: "HIGH", cat: "Credential Stuffing", color: 0x3b82f6 },
    { name: "DDoS Syn-Flood", severity: "CRITICAL", cat: "DDoS", color: 0xff0055 },
    { name: "Vulnerability Recon Scan", severity: "LOW", cat: "Reconnaissance", color: 0x00f0ff }
  ];

  const mapLocations = {
    "London, UK": { lat: 51.5074, lon: -0.1278 },
    "New York, USA": { lat: 40.7128, lon: -74.0060 },
    "Tokyo, Japan": { lat: 35.6762, lon: 139.6503 },
    "Frankfurt, Germany": { lat: 50.1109, lon: 8.6821 },
    "Sydney, Australia": { lat: -33.8688, lon: 151.2093 },
    "Singapore, SG": { lat: 1.3521, lon: 103.8198 },
    "Toronto, Canada": { lat: 43.6532, lon: -79.3832 },
    "Mumbai, India": { lat: 19.0760, lon: 72.8777 },
    "Paris, France": { lat: 48.8566, lon: 2.3522 },
    "Seoul, South Korea": { lat: 37.5665, lon: 126.9780 },
    "São Paulo, Brazil": { lat: -23.5505, lon: -46.6333 },
    "Dublin, Ireland": { lat: 53.3498, lon: -6.2603 }
  };
  
  // Mysore Secure Node coordinate
  const mysoreNode = { lat: 12.2958, lon: 76.6394 };
  const globeRadius = 110;

  const init3DThreatGlobe = () => {
    const canvas = document.getElementById('attack-map-canvas');
    const loader = document.getElementById('globe-loader');
    if (!canvas) return;

    const wrapper = document.getElementById('globe-3d-wrapper');
    const width = wrapper.clientWidth;
    const height = wrapper.clientHeight;
    canvas.width = width;
    canvas.height = height;

    // 1. Setup Three.js Context
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.z = 280;

    const renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    if (loader) loader.style.opacity = '0'; // Hide loading screen

    // 2. Spherical Mapping Helper
    const latLonToVector3 = (lat, lon, radius) => {
      const phi = (90 - lat) * (Math.PI / 180);
      const theta = (lon + 180) * (Math.PI / 180);

      const x = -(radius * Math.sin(phi) * Math.sin(theta));
      const y = radius * Math.cos(phi);
      const z = radius * Math.sin(phi) * Math.cos(theta);

      return new THREE.Vector3(x, y, z);
    };

    // Mysore node point vector
    const mysoreVec = latLonToVector3(mysoreNode.lat, mysoreNode.lon, globeRadius);

    // 3. Globe Point-Cloud Representation
    const globeGeom = new THREE.BufferGeometry();
    const particleCount = 1400;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount; i++) {
      // Uniformly distribute points over sphere
      const u = Math.random();
      const v = Math.random();
      const theta = u * 2.0 * Math.PI;
      const phi = Math.acos(2.0 * v - 1.0);

      const x = globeRadius * Math.sin(phi) * Math.cos(theta);
      const y = globeRadius * Math.sin(phi) * Math.sin(theta);
      const z = globeRadius * Math.cos(phi);

      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;

      // Assign grid neon colors
      const rand = Math.random();
      let col = new THREE.Color(0x00f0ff); // Cyan
      if (rand > 0.88) col = new THREE.Color(0x00ff66); // Green highlight
      else if (rand > 0.76) col = new THREE.Color(0xbd00ff); // Purple
      else if (rand > 0.4) col = new THREE.Color(0x031d44); // Faint dark blue

      colors[i * 3] = col.r;
      colors[i * 3 + 1] = col.g;
      colors[i * 3 + 2] = col.b;
    }

    globeGeom.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    globeGeom.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const globeMaterial = new THREE.PointsMaterial({
      size: 1.8,
      vertexColors: true,
      transparent: true,
      opacity: 0.75
    });

    const earthPoints = new THREE.Points(globeGeom, globeMaterial);
    scene.add(earthPoints);

    // 4. Satellite Orbit Wireframe Rings
    const createOrbitRing = (rx, ry, rz, color) => {
      const geometry = new THREE.RingGeometry(globeRadius + 12, globeRadius + 12.5, 64);
      const material = new THREE.MeshBasicMaterial({ color: color, side: THREE.DoubleSide, transparent: true, opacity: 0.1 });
      const mesh = new THREE.Mesh(geometry, material);
      mesh.rotation.set(rx, ry, rz);
      scene.add(mesh);
      return mesh;
    };
    const ring1 = createOrbitRing(Math.PI / 4, Math.PI / 6, 0, 0x00f0ff);
    const ring2 = createOrbitRing(-Math.PI / 3, Math.PI / 4, 0, 0xbd00ff);

    // 5. Pulsing Target Endpoint (Mysore)
    const targetGeo = new THREE.SphereGeometry(3, 16, 16);
    const targetMat = new THREE.MeshBasicMaterial({ color: 0x00ff66, transparent: true, opacity: 0.8 });
    const targetMesh = new THREE.Mesh(targetGeo, targetMat);
    targetMesh.position.copy(mysoreVec);
    scene.add(targetMesh);

    // Target pulse halo
    const pulseGeo = new THREE.SphereGeometry(3.5, 16, 16);
    const pulseMat = new THREE.MeshBasicMaterial({ color: 0x00ff66, transparent: true, opacity: 0.2, wireframe: true });
    const pulseMesh = new THREE.Mesh(pulseGeo, pulseMat);
    pulseMesh.position.copy(mysoreVec);
    scene.add(pulseMesh);

    // Dynamic Arcs Array
    const active3DThreats = [];

    // Helper: Draw curve threat lines in 3D
    window.launch3DThreatArc = (originName, threatColorHex) => {
      const coords = mapLocations[originName];
      if (!coords) return;

      const originVec = latLonToVector3(coords.lat, coords.lon, globeRadius);

      // Create quadratic Bezier curve control point (raise midpoints to form 3D arc)
      const midPoint = new THREE.Vector3().addVectors(originVec, mysoreVec).multiplyScalar(0.5);
      const dist = originVec.distanceTo(mysoreVec);
      
      // Normalize midpoint direction and extend to represent arc height
      const arcHeight = dist * 0.25;
      const controlPoint = midPoint.clone().normalize().multiplyScalar(globeRadius + arcHeight);

      // Quadratic bezier curve geometry
      const curve = new THREE.QuadraticBezierCurve3(originVec, controlPoint, mysoreVec);
      const points = curve.getPoints(30);
      const pathGeom = new THREE.BufferGeometry().setFromPoints(points);
      
      const pathMat = new THREE.LineBasicMaterial({
        color: threatColorHex,
        transparent: true,
        opacity: 0.25
      });
      const pathLine = new THREE.Line(pathGeom, pathMat);
      scene.add(pathLine);

      // Attack Particle moving on Arc
      const particleGeo = new THREE.SphereGeometry(1.2, 8, 8);
      const particleMat = new THREE.MeshBasicMaterial({ color: threatColorHex });
      const particleMesh = new THREE.Mesh(particleGeo, particleMat);
      scene.add(particleMesh);

      active3DThreats.push({
        line: pathLine,
        particle: particleMesh,
        curve: curve,
        progress: 0
      });
    };

    // Responsive sizing
    const resizeHandler = () => {
      const w = wrapper.clientWidth;
      const h = wrapper.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', resizeHandler);

    // Animation Loop
    let pulseScale = 1;
    let pulseGrowing = true;

    const animateGlobe = () => {
      // Rotate Earth sphere
      earthPoints.rotation.y += 0.0012;
      
      // Rotate Satellite orbits
      ring1.rotation.z += 0.003;
      ring2.rotation.z -= 0.002;

      // Animate pulsing green node
      if (pulseGrowing) {
        pulseScale += 0.012;
        if (pulseScale >= 1.6) pulseGrowing = false;
      } else {
        pulseScale -= 0.012;
        if (pulseScale <= 1.0) pulseGrowing = true;
      }
      pulseMesh.scale.set(pulseScale, pulseScale, pulseScale);
      pulseMat.opacity = (1.6 - pulseScale) * 0.45;

      // Animate Arcs Particles
      for (let i = active3DThreats.length - 1; i >= 0; i--) {
        const arc = active3DThreats[i];
        arc.progress += 0.015; // Arc speed

        if (arc.progress >= 1.0) {
          // Remove elements on target impact
          scene.remove(arc.line);
          scene.remove(arc.particle);
          active3DThreats.splice(i, 1);
          continue;
        }

        // Move particle along curve path
        const pos = arc.curve.getPointAt(arc.progress);
        arc.particle.position.copy(pos);
      }

      renderer.render(scene, camera);
      requestAnimationFrame(animateGlobe);
    };

    animateGlobe();
  };

  // Check if WebGL is available before running Three.js
  try {
    init3DThreatGlobe();
  } catch (e) {
    console.warn("WebGL initialization failed, falling back to basic display.", e);
    const canvas = document.getElementById('attack-map-canvas');
    if (canvas) {
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = '#00f0ff';
      ctx.font = '12px monospace';
      ctx.fillText("WebGL Canvas Unsupported // Threat Map Inactive", 20, 50);
    }
  }


  // --- 7. Upgraded Threats Feed Loop (Synchronized with 3D Globe) ---
  const feedBox = document.getElementById('attack-feed-box');
  const feedMeta = document.getElementById('feed-meta-ops');
  let packetCounter = 342105;

  const generateRandomIP = () => {
    return `${Math.floor(Math.random() * 220) + 12}.${Math.floor(Math.random() * 254)}.${Math.floor(Math.random() * 254)}.${Math.floor(Math.random() * 254)}`;
  };

  const addLiveAttackRow = () => {
    if (!feedBox) return;

    // Pick location & vector
    const cities = Object.keys(mapLocations);
    const location = cities[Math.floor(Math.random() * cities.length)];
    const vector = attackVectors[Math.floor(Math.random() * attackVectors.length)];
    const status = statusDispositions[Math.floor(Math.random() * statusDispositions.length)];
    const ip = generateRandomIP();

    // Trigger 3D Arc Particle Flow
    if (window.launch3DThreatArc) {
      window.launch3DThreatArc(location, vector.color);
    }

    // Insert alert log line
    const row = document.createElement('div');
    row.className = 'feed-row';
    const isCritical = vector.severity === "CRITICAL" || vector.severity === "HIGH";
    const tagClass = isCritical ? "tag-exploit" : "tag-mitigated";
    const displayTag = isCritical ? "critical" : "mitigated";

    row.innerHTML = `
      <span class="feed-timestamp">[${logTimestamp()}]</span>
      <span class="feed-tag ${tagClass}">${displayTag}</span>
      <span class="feed-message">
        Category: <strong style="color: var(--text-bright);">${vector.cat}</strong> | 
        Vector: <strong>${vector.name}</strong> (Port:${vector.port || 443}) | 
        Src: <code>${ip}</code> (${location.split(',')[0]})
      </span>
    `;

    feedBox.appendChild(row);
    feedBox.scrollTop = feedBox.scrollHeight;

    if (feedBox.children.length > 12) {
      feedBox.removeChild(feedBox.firstChild);
    }

    // Increment metrics live
    packetCounter += Math.floor(Math.random() * 8) + 2;
    if (feedMeta) {
      feedMeta.innerHTML = `SYSTEM STATUS: MONITORING // ALERTS: ${packetCounter.toLocaleString()}`;
    }
    
    // Sync Hero metric numbers
    const heroThreatCounter = document.getElementById('count-threats');
    const holoThreatText = document.getElementById('val-threats');
    if (heroThreatCounter) heroThreatCounter.textContent = packetCounter.toLocaleString();
    if (holoThreatText) holoThreatText.textContent = packetCounter.toLocaleString();
  };

  // Set dispositions
  const statusDispositions = [
    "BLOCKED by Edge WAF rules",
    "INTERCEPTED by IPS daemon",
    "QUARANTINED via host process isolation",
    "MITIGATED via query sanitization",
    "REJECTED by system firewall ACL"
  ];

  if (feedBox) {
    for (let i = 0; i < 4; i++) {
      setTimeout(addLiveAttackRow, i * 400);
    }
    setInterval(addLiveAttackRow, 4200);
  }


  // --- 8. Dynamic Dashboard Counters-up ---
  const dashboardTargets = [
    { id: 'count-threats', target: 342105 },
    { id: 'count-projects', target: 6 },
    { id: 'count-certs', target: 5 },
    { id: 'count-repos', target: 16 },
    { id: 'count-tech', target: 12 }
  ];

  const animateCounters = () => {
    dashboardTargets.forEach(metric => {
      const el = document.getElementById(metric.id);
      if (!el) return;
      
      let startValue = 0;
      let duration = 1500;
      if (metric.target > 1000) {
        startValue = metric.target - 250;
        duration = 1000;
      }
      
      const startTime = performance.now();
      
      const step = (now) => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const ease = 1 - Math.pow(1 - progress, 3);
        const currentValue = Math.floor(startValue + ease * (metric.target - startValue));
        
        el.textContent = metric.target > 1000 ? currentValue.toLocaleString() : currentValue;
        
        if (progress < 1) {
          requestAnimationFrame(step);
        } else {
          el.textContent = metric.target.toLocaleString();
        }
      };
      
      requestAnimationFrame(step);
    });
  };
  animateCounters();


  // --- 9. Skills Matrix Gauge Progress reveals ---
  const skillCircles = document.querySelectorAll('.hud-gauge-fill');
  
  const animateSkillCircles = () => {
    skillCircles.forEach(circle => {
      const targetPercent = parseInt(circle.getAttribute('data-percent'));
      const radius = circle.r.baseVal.value;
      const circumference = 2 * Math.PI * radius; // ~201
      
      const offset = circumference - (targetPercent / 100) * circumference;
      circle.style.strokeDashoffset = offset;
    });
  };

  const skillSection = document.getElementById('skills');
  if (skillSection && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateSkillCircles();
          observer.unobserve(skillSection);
        }
      });
    }, { threshold: 0.15 });
    
    observer.observe(skillSection);
  } else {
    setTimeout(animateSkillCircles, 1000);
  }


  // --- 10. GitHub Contributions Grid Simulator ---
  const contribContainer = document.getElementById('github-contrib-grid');
  if (contribContainer) {
    contribContainer.innerHTML = '';
    for (let i = 0; i < 128; i++) {
      const square = document.createElement('div');
      
      const rand = Math.random();
      let lvl = 'lvl-0';
      let commitsCount = 0;
      
      if (rand > 0.94) {
        lvl = 'lvl-4';
        commitsCount = Math.floor(Math.random() * 5) + 10;
      } else if (rand > 0.86) {
        lvl = 'lvl-3';
        commitsCount = Math.floor(Math.random() * 4) + 6;
      } else if (rand > 0.74) {
        lvl = 'lvl-2';
        commitsCount = Math.floor(Math.random() * 3) + 3;
      } else if (rand > 0.55) {
        lvl = 'lvl-1';
        commitsCount = Math.floor(Math.random() * 2) + 1;
      }
      
      square.className = `contrib-square ${lvl}`;
      
      const dateOffset = 128 - i;
      const d = new Date();
      d.setDate(d.getDate() - dateOffset);
      const formattedDate = d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
      square.title = `${commitsCount === 0 ? 'No' : commitsCount} commits on ${formattedDate}`;
      
      contribContainer.appendChild(square);
    }
  }


  // --- 11. Decryption Scramble Text Animations ---
  const scrambleTitles = document.querySelectorAll('.scramble-title');
  const scrambleChars = '0123456789ABCDEF$#@%+-=/?_{}[]*';

  function scrambleText(elem) {
    const originalText = elem.getAttribute('data-text') || elem.textContent;
    elem.setAttribute('data-text', originalText);
    
    let iteration = 0;
    let interval = setInterval(() => {
      elem.textContent = originalText
        .split('')
        .map((char, index) => {
          if (char === ' ') return ' ';
          if (index < iteration) {
            return originalText[index];
          }
          return scrambleChars[Math.floor(Math.random() * scrambleChars.length)];
        })
        .join('');
      
      if (iteration >= originalText.length) {
        clearInterval(interval);
        elem.textContent = originalText;
      }
      
      iteration += 1 / 3;
    }, 30);
  }

  scrambleTitles.forEach(title => {
    scrambleText(title);
    title.addEventListener('mouseenter', () => scrambleText(title));
  });


  // --- 12. Active Nav Link Scroll Highlighting ---
  const navLinks = document.querySelectorAll('nav ul li a');
  const sections = document.querySelectorAll('main > section');

  window.addEventListener('scroll', () => {
    let currentActive = '';
    
    sections.forEach(sec => {
      const secTop = sec.offsetTop;
      if (window.scrollY >= secTop - 160) {
        currentActive = sec.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentActive}`) {
        link.classList.add('active');
      }
    });
  });


  // --- 13. Mobile Navigation Menu Toggle ---
  const menuToggle = document.querySelector('.menu-toggle');
  const navMenu = document.querySelector('nav ul');
  const navLinkElems = document.querySelectorAll('nav ul li a');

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

    navLinkElems.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        const icon = menuToggle.querySelector('i');
        if (icon) icon.className = 'fa-solid fa-bars';
      });
    });
  }


  // --- 14. Dynamic Background Cyber Nodes ---
  const bgCanvas = document.getElementById('cyber-canvas');
  if (bgCanvas) {
    const ctx = bgCanvas.getContext('2d');
    let width = bgCanvas.width = window.innerWidth;
    let height = bgCanvas.height = window.innerHeight;

    let particles = [];
    const maxParticles = 50;
    const colors = ['#00f0ff', '#bd00ff', '#00ff66'];
    
    let mouse = { x: null, y: null, active: false };

    window.addEventListener('resize', () => {
      width = bgCanvas.width = window.innerWidth;
      height = bgCanvas.height = window.innerHeight;
      initParticles();
    });

    window.addEventListener('mousemove', (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
    });

    window.addEventListener('mouseleave', () => {
      mouse.active = false;
    });

    class Particle {
      constructor() {
        this.reset();
        this.y = Math.random() * height;
      }
      reset() {
        this.x = Math.random() * width;
        this.y = 0;
        this.vx = (Math.random() - 0.5) * 0.3;
        this.vy = (Math.random() * 0.2) + 0.1;
        this.radius = Math.random() * 1.5 + 0.5;
        this.color = colors[Math.floor(Math.random() * colors.length)];
        this.alpha = Math.random() * 0.12 + 0.03;
      }
      update() {
        this.x += this.vx;
        this.y += this.vy;
        
        if (this.x < 0 || this.x > width) this.vx *= -1;
        if (this.y > height) {
          this.reset();
        }
      }
      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.globalAlpha = this.alpha;
        ctx.fill();
      }
    }

    function initParticles() {
      particles = [];
      const count = Math.min(maxParticles, Math.floor((width * height) / 28000));
      for (let i = 0; i < count; i++) {
        particles.push(new Particle());
      }
    }

    initParticles();

    function animateBg() {
      ctx.clearRect(0, 0, width, height);
      
      for (let i = 0; i < particles.length; i++) {
        particles[i].update();
        particles[i].draw();
        
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = '#00f0ff';
            ctx.globalAlpha = (1 - dist / 120) * 0.04;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }

        if (mouse.active) {
          const dx = particles[i].x - mouse.x;
          const dy = particles[i].y - mouse.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 150) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.strokeStyle = '#00ff66';
            ctx.globalAlpha = (1 - dist / 150) * 0.1;
            ctx.lineWidth = 0.7;
            ctx.stroke();
          }
        }
      }
      requestAnimationFrame(animateBg);
    }
    animateBg();
  }


  // --- 15. Custom HUD Reticle Cursor Track ---
  const cursorDot = document.getElementById('custom-cursor');
  const cursorRing = document.getElementById('cursor-ring');

  if (cursorDot && cursorRing) {
    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let isMoving = false;
    let hideTimeout;

    window.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      
      cursorDot.style.opacity = '1';
      cursorRing.style.opacity = '1';
      
      if (!isMoving) {
        cursorRing.classList.add('moving');
        isMoving = true;
      }
      
      clearTimeout(hideTimeout);
      hideTimeout = setTimeout(() => {
        cursorRing.classList.remove('moving');
        isMoving = false;
      }, 300);
    });

    document.addEventListener('mouseleave', () => {
      cursorDot.style.opacity = '0';
      cursorRing.style.opacity = '0';
    });

    window.addEventListener('mousedown', () => {
      cursorRing.classList.add('active');
    });

    window.addEventListener('mouseup', () => {
      cursorRing.classList.remove('active');
    });

    const interactiveSelectors = 'a, button, .btn-modern, .footer-socials a, .logo, .hud-card, .contrib-square';
    
    const updateHoverListeners = () => {
      document.querySelectorAll(interactiveSelectors).forEach(el => {
        if (el.dataset.hasCursorListeners) return;
        el.dataset.hasCursorListeners = 'true';
        
        el.addEventListener('mouseenter', () => {
          cursorRing.classList.add('hovered');
          cursorDot.classList.add('hovered');
        });
        el.addEventListener('mouseleave', () => {
          cursorRing.classList.remove('hovered');
          cursorDot.classList.remove('hovered');
        });
      });
    };

    updateHoverListeners();
    const observer = new MutationObserver(updateHoverListeners);
    observer.observe(document.body, { childList: true, subtree: true });

    function updateCursorPosition() {
      cursorDot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      
      ringX += (mouseX - ringX) * 0.125;
      ringY += (mouseY - ringY) * 0.125;
      cursorRing.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      
      requestAnimationFrame(updateCursorPosition);
    }
    updateCursorPosition();
  }
});
