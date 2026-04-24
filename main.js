// ===== NAVBAR SCROLL EFFECT =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) navbar.classList.add('scrolled');
  else navbar.classList.remove('scrolled');
});

// ===== HAMBURGER MENU =====
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
hamburger.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
});
// Close menu on link click
mobileMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => mobileMenu.classList.remove('open'));
});

// ===== SCROLL FADE-IN ANIMATIONS =====
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, observerOptions);

// Add fade-up to key elements
const animatables = document.querySelectorAll(
  '.project-card, .skill-category, .timeline-item, .achievement-card, .edu-card, .about-inner, .contact-inner'
);
animatables.forEach((el, i) => {
  el.classList.add('fade-up');
  el.style.transitionDelay = `${(i % 4) * 0.1}s`;
  observer.observe(el);
});

// ===== SMOOTH ACTIVE NAV LINK =====
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 120;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute('id');
    }
  });
  navLinks.forEach(link => {
    link.style.opacity = link.getAttribute('href') === `#${current}` ? '1' : '0.8';
    link.style.color = link.getAttribute('href') === `#${current}` ? 'var(--gold-lt)' : '';
  });
});

// ===== CONTACT FORM =====
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = contactForm.querySelector('button[type="submit"]');
    btn.textContent = 'Message Sent \u2713';
    btn.style.background = 'var(--gold)';
    btn.style.borderColor = 'var(--gold)';
    btn.style.color = 'var(--brown)';
    setTimeout(() => {
      btn.textContent = 'Send Message';
      btn.style.background = '';
      btn.style.borderColor = '';
      btn.style.color = '';
      contactForm.reset();
    }, 3000);
  });
}

// ===== DUPLICATE MARQUEE FOR SEAMLESS LOOP =====
const marqueeTrack = document.querySelector('.marquee-track');
if (marqueeTrack) {
  marqueeTrack.innerHTML += marqueeTrack.innerHTML;
}

// ===== 3D INTERACTIVE MAC KEYBOARD (Three.js) =====
(function () {
  const canvas = document.getElementById('keyboardCanvas');
  if (!canvas || typeof THREE === 'undefined') return;

  // --- Dimensions ---
  const H = 380;
  const getW = () => Math.max(canvas.parentElement.clientWidth || 460, 300);

  // --- Renderer ---
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  function resize() {
    const w = getW();
    renderer.setSize(w, H, false);
    camera.aspect = w / H;
    camera.updateProjectionMatrix();
  }

  // --- Scene ---
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0xf5edd9);

  // --- Camera ---
  const camera = new THREE.PerspectiveCamera(42, getW() / H, 0.1, 100);
  camera.position.set(0, 5.8, 9.5);
  camera.lookAt(0, 0, 0);

  // --- Lights ---
  scene.add(new THREE.AmbientLight(0xfff5e6, 0.75));

  const sun = new THREE.DirectionalLight(0xffeedd, 1.3);
  sun.position.set(6, 12, 8);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  scene.add(sun);

  const fill = new THREE.DirectionalLight(0xc8922a, 0.3);
  fill.position.set(-5, 3, -5);
  scene.add(fill);

  // --- Materials ---
  const MAT = {
    body:    new THREE.MeshStandardMaterial({ color: 0x1a0a00, roughness: 0.4, metalness: 0.65 }),
    key:     new THREE.MeshStandardMaterial({ color: 0x2d1402, roughness: 0.5, metalness: 0.4 }),
    keyMod:  new THREE.MeshStandardMaterial({ color: 0x3d1c02, roughness: 0.5, metalness: 0.35 }),
    space:   new THREE.MeshStandardMaterial({ color: 0x3d1c02, roughness: 0.45, metalness: 0.4 }),
    pressed: new THREE.MeshStandardMaterial({ color: 0xc8922a, roughness: 0.38, metalness: 0.5 }),
  };

  // --- Root group (rotates with mouse) ---
  const group = new THREE.Group();
  group.rotation.x = -0.28;
  scene.add(group);

  // --- Keyboard body ---
  const bodyMesh = new THREE.Mesh(
    new THREE.BoxGeometry(10.4, 0.3, 4.4),
    MAT.body
  );
  bodyMesh.castShadow = true;
  bodyMesh.receiveShadow = true;
  group.add(bodyMesh);

  // Subtle top-face highlight strip
  const topGeo = new THREE.BoxGeometry(10.38, 0.01, 4.38);
  const topMat = new THREE.MeshStandardMaterial({ color: 0x2a0e00, roughness: 0.3, metalness: 0.7 });
  const topFace = new THREE.Mesh(topGeo, topMat);
  topFace.position.y = 0.155;
  group.add(topFace);

  // --- Key layout (Mac-style) ---
  // [label, widthUnits, matKey]  matKey: 'key'|'keyMod'|'space'
  const rows = [
    [['`',1,'key'],['1',1,'key'],['2',1,'key'],['3',1,'key'],['4',1,'key'],['5',1,'key'],
     ['6',1,'key'],['7',1,'key'],['8',1,'key'],['9',1,'key'],['0',1,'key'],['-',1,'key'],
     ['=',1,'key'],['⌫',1.8,'keyMod']],

    [['⇥',1.5,'keyMod'],['Q',1,'key'],['W',1,'key'],['E',1,'key'],['R',1,'key'],['T',1,'key'],
     ['Y',1,'key'],['U',1,'key'],['I',1,'key'],['O',1,'key'],['P',1,'key'],['[',1,'key'],
     [']',1,'key'],['\\',1.3,'key']],

    [['⇪',1.8,'keyMod'],['A',1,'key'],['S',1,'key'],['D',1,'key'],['F',1,'key'],['G',1,'key'],
     ['H',1,'key'],['J',1,'key'],['K',1,'key'],['L',1,'key'],[';',1,'key'],["'",1,'key'],
     ['↵',2.0,'keyMod']],

    [['⇧',2.3,'keyMod'],['Z',1,'key'],['X',1,'key'],['C',1,'key'],['V',1,'key'],['B',1,'key'],
     ['N',1,'key'],['M',1,'key'],[',',1,'key'],['.',1,'key'],['/',1,'key'],['⇧',2.1,'keyMod']],

    [['fn',1.1,'keyMod'],['⌃',1.1,'keyMod'],['⌥',1.1,'keyMod'],['⌘',1.4,'keyMod'],
     ['',5.0,'space'],
     ['⌘',1.4,'keyMod'],['⌥',1.1,'keyMod'],['←',0.85,'keyMod'],['↑↓',0.85,'keyMod'],['→',0.85,'keyMod']],
  ];

  const UNIT  = 0.70;
  const KEY_T = 0.13;   // key thickness
  const KEY_D = 0.61;   // key depth
  const GAP   = 0.065;
  const ROW_Z = KEY_D + GAP;

  const keyMeshes = [];

  // Compute max row width for centering
  function rowW(row) { return row.reduce((s, [, w]) => s + w * UNIT + GAP, -GAP); }
  const maxW = Math.max(...rows.map(rowW));

  rows.forEach((row, ri) => {
    const rw = rowW(row);
    let x = -rw / 2;
    const z = -((rows.length - 1) / 2 - ri) * ROW_Z;

    row.forEach(([label, units, matKey]) => {
      const kw = units * UNIT - GAP;
      const mesh = new THREE.Mesh(
        new THREE.BoxGeometry(kw, KEY_T, KEY_D),
        MAT[matKey].clone()
      );
      const baseY = (0.3 + KEY_T) / 2;
      mesh.position.set(x + kw / 2, baseY, z);
      mesh.castShadow = true;
      mesh.userData = { baseY, matKey, isPressed: false };
      group.add(mesh);
      keyMeshes.push(mesh);
      x += kw + GAP;
    });
  });

  // --- Press animation ---
  function pressKey(mesh) {
    if (!mesh || mesh.userData.isPressed) return;
    mesh.userData.isPressed = true;
    mesh.material = MAT.pressed.clone();
    mesh.position.y = mesh.userData.baseY - 0.055;
    setTimeout(() => {
      mesh.position.y = mesh.userData.baseY;
      mesh.material = MAT[mesh.userData.matKey].clone();
      mesh.userData.isPressed = false;
    }, 160);
  }

  // --- Raycaster (click) ---
  const raycaster = new THREE.Raycaster();
  const mouse2 = new THREE.Vector2();

  canvas.addEventListener('click', e => {
    const r = canvas.getBoundingClientRect();
    mouse2.x =  ((e.clientX - r.left)  / r.width)  * 2 - 1;
    mouse2.y = -((e.clientY - r.top)   / r.height) * 2 + 1;
    raycaster.setFromCamera(mouse2, camera);
    const hits = raycaster.intersectObjects(keyMeshes);
    if (hits.length) pressKey(hits[0].object);
  });

  // --- Mouse tilt ---
  let tX = -0.28, tY = 0, cX = -0.28, cY = 0;
  const aboutSec = document.getElementById('about');

  document.addEventListener('mousemove', e => {
    if (aboutSec) {
      const r = aboutSec.getBoundingClientRect();
      if (e.clientY < r.top - 80 || e.clientY > r.bottom + 80) return;
    }
    tY =  ((e.clientX / window.innerWidth)  * 2 - 1) *  0.25;
    tX = -0.28 + ((e.clientY / window.innerHeight) * 2 - 1) * -0.08;
  });

  // --- Idle auto-press ---
  function idlePress() {
    const m = keyMeshes[Math.floor(Math.random() * keyMeshes.length)];
    pressKey(m);
    setTimeout(idlePress, 500 + Math.random() * 1000);
  }
  setTimeout(idlePress, 2000);

  // --- Resize ---
  window.addEventListener('resize', resize);
  resize();

  // --- Render loop ---
  (function animate() {
    requestAnimationFrame(animate);
    cX += (tX - cX) * 0.055;
    cY += (tY - cY) * 0.055;
    group.rotation.x = cX;
    group.rotation.y = cY;
    renderer.render(scene, camera);
  })();
})();
