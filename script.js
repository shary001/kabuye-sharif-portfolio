(function initNavbar() {
  const navbar  = document.getElementById('navbar');
  const links   = document.querySelectorAll('#navLinks a');
  const sections = document.querySelectorAll('section[id]');

  window.addEventListener('scroll', () => {
    /* Sticky glass style on scroll */
    navbar.classList.toggle('scrolled', window.scrollY > 60);

    /* Highlight active nav link based on scroll position */
    let current = '';
    sections.forEach(sec => {
      if (window.scrollY >= sec.offsetTop - 230) {
        current = sec.id;
      }
    });

    links.forEach(a => {
      a.classList.toggle('active', a.getAttribute('href') === '#' + current);
    });
  });
})();

(function initMobileNav() {
  const ham     = document.getElementById('hamburger');
  const mobNav  = document.getElementById('mobNav');
  const closeBtn = document.getElementById('mobClose');

  function openMenu() {
    ham.classList.add('open');
    mobNav.classList.add('open');
    mobNav.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeMenu() {
    ham.classList.remove('open');
    mobNav.classList.remove('open');
    mobNav.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  if (ham) ham.addEventListener('click', () => {
    mobNav.classList.contains('open') ? closeMenu() : openMenu();
  });

  if (closeBtn) closeBtn.addEventListener('click', closeMenu);

  /* Close when any link inside mobile nav is clicked */
  mobNav && mobNav.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', closeMenu);
  });
})();

(function initParticles() {
  const canvas = document.getElementById('heroCanvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let particles = [];

  /* Resize canvas to fill hero */
  function resize() {
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  /* Particle class */
  class Particle {
    constructor() { this.reset(); }

    reset() {
      this.x  = Math.random() * canvas.width;
      this.y  = Math.random() * canvas.height;
      this.r  = Math.random() * 1.5 + 0.3;
      this.vx = (Math.random() - 0.5) * 0.3;
      this.vy = (Math.random() - 0.5) * 0.3;
      this.opacity = Math.random() * 0.45 + 0.08;
      this.color   = Math.random() > 0.62 ? '#F5A623' : '#00E5C3';
    }

    update() {
      this.x += this.vx;
      this.y += this.vy;
      /* Wrap around edges */
      if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) {
        this.reset();
      }
    }

    draw() {
      ctx.save();
      ctx.globalAlpha = this.opacity;
      ctx.fillStyle   = this.color;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  /* Draw subtle connecting lines between nearby particles */
  function drawConnections() {
    const maxDist = 115;
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < maxDist) {
          ctx.save();
          ctx.globalAlpha = (1 - dist / maxDist) * 0.065;
          ctx.strokeStyle = '#F5A623';
          ctx.lineWidth   = 0.6;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
          ctx.restore();
        }
      }
    }
  }

  /* Create particles relative to canvas area */
  function createParticles() {
    particles = [];
    const count = Math.min(110, Math.floor(canvas.width * canvas.height / 13000));
    for (let i = 0; i < count; i++) {
      particles.push(new Particle());
    }
  }

  /* Animation loop */
  function loop() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawConnections();
    particles.forEach(p => { p.update(); p.draw(); });
    requestAnimationFrame(loop);
  }

  resize();
  createParticles();
  loop();

  /* Handle window resize */
  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      resize();
      createParticles();
    }, 150);
  });
})();

(function initTyping() {
  const el = document.getElementById('typed');
  if (!el) return;

  const roles = [
    'Full-Stack Developer',
    'Firebase Specialist',
    'UI/UX Enthusiast',
    'JavaScript Engineer',
    'Ugandan Tech Builder',
  ];

  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function tick() {
    const current = roles[roleIndex];

    if (!isDeleting) {
      el.textContent = current.slice(0, ++charIndex);
      if (charIndex === current.length) {
        isDeleting = true;
        setTimeout(tick, 2400);
        return;
      }
    } else {
      el.textContent = current.slice(0, --charIndex);
      if (charIndex === 0) {
        isDeleting = false;
        roleIndex  = (roleIndex + 1) % roles.length;
      }
    }

    const speed = isDeleting ? 52 : 95;
    setTimeout(tick, speed);
  }

  tick();
})();

(function initFadeUp() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -55px 0px' });

  document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));
})();

(function initSkillBars() {
  const skillSection = document.getElementById('skills');
  if (!skillSection) return;

  let animated = false;

  const observer = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting && !animated) {
      animated = true;

      setTimeout(() => {
        document.querySelectorAll('.skill-fill').forEach(bar => {
          bar.style.width = (bar.dataset.w || 0) + '%';
        });
      }, 220);

      observer.unobserve(skillSection);
    }
  }, { threshold: 0.25 });

  observer.observe(skillSection);
})();

(function initCounters() {
  function animateCounter(el, target) {
    const duration = 1500;   /* ms */
    const fps      = 60;
    const steps    = duration / (1000 / fps);
    const increment = target / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        el.textContent = target;
        clearInterval(timer);
      } else {
        el.textContent = Math.floor(current);
      }
    }, 1000 / fps);
  }

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.querySelectorAll('[data-count]').forEach(el => {
          animateCounter(el, parseInt(el.dataset.count, 10));
        });
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });

  /* Observe sections that contain counters */
  ['hero', 'about'].forEach(id => {
    const sec = document.getElementById(id);
    if (sec) counterObserver.observe(sec);
  });
})();

(function initProjectFilter() {
  const buttons = document.querySelectorAll('.f-btn');
  const cards   = document.querySelectorAll('.proj-card');

  if (!buttons.length) return;

  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      /* Toggle active state on buttons */
      buttons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;

      /* Show / hide cards */
      cards.forEach(card => {
        const match = filter === 'all' || card.dataset.cat === filter;
        card.style.display = match ? 'block' : 'none';
        /* Re-trigger fade on visible cards */
        if (match) {
          card.classList.remove('visible');
          requestAnimationFrame(() => {
            requestAnimationFrame(() => card.classList.add('visible'));
          });
        }
      });
    });
  });
})();

(function initContactForm() {
  const form      = document.getElementById('cform');
  const successEl = document.getElementById('fSuccess');
  const submitBtn = document.getElementById('submitBtn');
  const nameField = document.getElementById('fname');
  const emailField = document.getElementById('femail');
  const subjectField = document.getElementById('fsubject');
  const messageField = document.getElementById('fmsg');

  if (!form) return;

  let lastSubmitTime = 0;
  const submitCooldown = 30000;

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const setFieldError = (field, hasError) => {
    if (hasError) {
      field.style.borderColor = '#ff4444';
      field.style.backgroundColor = 'rgba(255, 68, 68, 0.05)';
      field.setAttribute('aria-invalid', 'true');
    } else {
      field.style.borderColor = '';
      field.style.backgroundColor = '';
      field.setAttribute('aria-invalid', 'false');
    }
  };

  [nameField, emailField, subjectField, messageField].forEach(field => {
    if (field) {
      field.addEventListener('input', () => setFieldError(field, false));
    }
  });

  const disableFormFields = (disabled) => {
    [nameField, emailField, subjectField, messageField].forEach(field => {
      if (field) field.disabled = disabled;
    });
  };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const now = Date.now();
    if (now - lastSubmitTime < submitCooldown) {
      const secondsLeft = Math.ceil((submitCooldown - (now - lastSubmitTime)) / 1000);
      alert(`Please wait ${secondsLeft} second${secondsLeft !== 1 ? 's' : ''} before sending another message.`);
      return;
    }

    /* Validate all fields are filled */
    const nameValue = nameField.value.trim();
    const emailValue = emailField.value.trim();
    const subjectValue = subjectField.value.trim();
    const messageValue = messageField.value.trim();

    if (!nameValue) {
      setFieldError(nameField, true);
      alert('Please enter your name.');
      nameField.focus();
      return;
    }

    if (nameValue.length < 2 || nameValue.length > 50) {
      setFieldError(nameField, true);
      alert('Name must be between 2 and 50 characters.');
      nameField.focus();
      return;
    }

    if (!emailValue) {
      setFieldError(emailField, true);
      alert('Please enter your email address.');
      emailField.focus();
      return;
    }

    if (!validateEmail(emailValue)) {
      setFieldError(emailField, true);
      alert('Please enter a valid email address.');
      emailField.focus();
      return;
    }

    if (!subjectValue) {
      setFieldError(subjectField, true);
      alert('Please enter a subject.');
      subjectField.focus();
      return;
    }

    if (subjectValue.length < 3 || subjectValue.length > 100) {
      setFieldError(subjectField, true);
      alert('Subject must be between 3 and 100 characters.');
      subjectField.focus();
      return;
    }

    if (!messageValue) {
      setFieldError(messageField, true);
      alert('Please enter a message.');
      messageField.focus();
      return;
    }

    if (messageValue.length < 10 || messageValue.length > 1000) {
      setFieldError(messageField, true);
      alert('Message must be between 10 and 1000 characters.');
      messageField.focus();
      return;
    }

    /* Update button state */
    submitBtn.innerHTML  = '<i class="fas fa-spinner fa-spin"></i> Sending…';
    submitBtn.disabled   = true;
    disableFormFields(true);
    successEl.style.display = 'none';

    try {
      const formData = new FormData(form);

      /* FormSubmit extras */
      formData.append('_subject',  'New Portfolio Message — Kabuye Sharif');
      formData.append('_captcha',  'false');
      formData.append('_template', 'table');

      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 10000);

      const response = await fetch('https://formsubmit.co/ajax/kabuyesharif30@gmail.com', {
        method:  'POST',
        body:    formData,
        headers: { 'Accept': 'application/json' },
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      if (response.ok) {
        /* Success */
        lastSubmitTime = Date.now();
        successEl.style.display = 'flex';
        successEl.style.alignItems = 'center';
        successEl.style.gap = '8px';
        form.reset();
        submitBtn.innerHTML = '<i class="fas fa-check"></i> Sent!';
        submitBtn.style.background = 'linear-gradient(135deg, #00E5C3, #00b89c)';

        /* Reset button after 4s */
        setTimeout(() => {
          submitBtn.innerHTML  = '<i class="fas fa-paper-plane"></i> Send Message';
          submitBtn.style.background = '';
          submitBtn.disabled = false;
          disableFormFields(false);
        }, 4000);

      } else {
        throw new Error('Non-OK response from FormSubmit');
      }
    } catch (err) {
      console.error('Form error:', err);
      submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';
      submitBtn.disabled  = false;
      disableFormFields(false);
      alert(
        'Something went wrong. Please email me directly at kabuyesharif30@gmail.com\n' +
        'or reach me on WhatsApp: +256 709 553 026'
      );
    }
  });
})();

(function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
})();
