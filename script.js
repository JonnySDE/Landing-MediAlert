document.addEventListener('DOMContentLoaded', () => {
  const TEAM_EMAILS = {
    jonathan: 'jonathanrodriguezcabrera1811@gmail.com',
    manuel: '253391@it2id.upchiapas.edu.mx'
  };

  /* --------------------------------------------------------------------------
     Toast helper
     -------------------------------------------------------------------------- */
  const toastEl = document.getElementById('toast');
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('is-visible');
    }, 3200);
  }

  /* --------------------------------------------------------------------------
     Sticky Navbar & Mobile Menu
     -------------------------------------------------------------------------- */
  const navbar = document.getElementById('navbar');
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');

  function updateNavbar() {
    if (!navbar) return;
    navbar.classList.toggle('is-scrolled', window.scrollY > 24);
  }

  window.addEventListener('scroll', updateNavbar, { passive: true });
  updateNavbar();

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* --------------------------------------------------------------------------
     Scroll Reveal & Metric Counters
     -------------------------------------------------------------------------- */
  const revealItems = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const delay = Number(entry.target.dataset.delay || 0);
        setTimeout(() => {
          entry.target.classList.add('is-visible');
        }, delay);
        revealObserver.unobserve(entry.target);
      });
    },
    { threshold: 0.14 }
  );

  revealItems.forEach((el) => revealObserver.observe(el));

  const counters = document.querySelectorAll('[data-count]');
  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = Number(el.dataset.count);
        const suffix = el.dataset.suffix || '';
        const duration = 1100;
        const start = performance.now();

        function tick(now) {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          el.textContent = `${Math.round(eased * target)}${suffix}`;
          if (progress < 1) {
            requestAnimationFrame(tick);
          }
        }

        requestAnimationFrame(tick);
        counterObserver.unobserve(el);
      });
    },
    { threshold: 0.5 }
  );

  counters.forEach((el) => counterObserver.observe(el));

  /* --------------------------------------------------------------------------
     Interactive Phone Mockup Switcher & Live Dose Demo
     -------------------------------------------------------------------------- */
  const switcherBtns = document.querySelectorAll('.phone-switcher__btn');
  const appViews = document.querySelectorAll('.app-view');
  const phoneFrame = document.getElementById('phoneFrame');

  switcherBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetScreen = btn.dataset.screen;
      switcherBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      appViews.forEach((view) => {
        view.classList.toggle('is-active', view.dataset.view === targetScreen);
      });
    });
  });

  // Interactive dose response in "Hoy" view
  const doseButtons = document.querySelectorAll('[data-dose-action]');
  const doseStatusBadge = document.getElementById('doseStatusBadge');
  const doseProgressCount = document.getElementById('doseProgressCount');
  const activeDoseSub = document.getElementById('activeDoseSub');
  const activeDoseTag = document.getElementById('activeDoseTag');
  const activeDoseIcon = document.getElementById('activeDoseIcon');

  doseButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const action = btn.dataset.doseAction;
      if (!activeDoseTag || !activeDoseSub || !activeDoseIcon) return;

      activeDoseTag.className = 'status-tag';
      activeDoseIcon.className = 'dose-row__icon';

      if (action === 'tomada') {
        doseStatusBadge.textContent = 'Confirmada';
        doseProgressCount.textContent = '2 de 4';
        activeDoseSub.textContent = 'Confirmada hace un momento';
        activeDoseTag.textContent = 'Tomada';
        activeDoseTag.classList.add('status-tag--success');
        activeDoseIcon.classList.add('dose-row__icon--success');
        showToast('Toma confirmada y registrada en el historial.');
      } else if (action === 'pospuesta') {
        doseStatusBadge.textContent = '+15 min';
        doseProgressCount.textContent = '1 de 4';
        activeDoseSub.textContent = 'Pospuesta 15 minutos';
        activeDoseTag.textContent = 'Pospuesta';
        activeDoseTag.classList.add('status-tag--warn');
        activeDoseIcon.classList.add('dose-row__icon--warn');
        showToast('Recordatorio pospuesto 15 minutos (máximo 3 veces).');
      } else if (action === 'omitida') {
        doseStatusBadge.textContent = 'Omitida';
        doseProgressCount.textContent = '1 de 4';
        activeDoseSub.textContent = 'Omitida por el paciente';
        activeDoseTag.textContent = 'Omitida';
        activeDoseTag.classList.add('status-tag--warn');
        activeDoseIcon.classList.add('dose-row__icon--warn');
        showToast('Toma marcada como omitida.');
      }
    });
  });

  // Reminder screen flashlight toggle & actions
  const flashlightToggle = document.getElementById('flashlightToggle');
  const reminderConfirmBtn = document.getElementById('reminderConfirmBtn');
  const reminderSnoozeBtn = document.getElementById('reminderSnoozeBtn');
  const reminderFeedback = document.getElementById('reminderFeedback');

  if (flashlightToggle && phoneFrame) {
    flashlightToggle.addEventListener('click', () => {
      const isOn = flashlightToggle.classList.toggle('is-on');
      flashlightToggle.setAttribute('aria-pressed', String(isOn));
      if (isOn) {
        phoneFrame.classList.add('is-flashing');
        setTimeout(() => phoneFrame.classList.remove('is-flashing'), 700);
      }
    });
  }

  if (reminderConfirmBtn && reminderFeedback) {
    reminderConfirmBtn.addEventListener('click', () => {
      reminderFeedback.textContent = 'Toma confirmada · Alerta y linterna detenidas.';
      showToast('Toma confirmada desde la pantalla de recordatorio.');
    });
  }

  if (reminderSnoozeBtn && reminderFeedback) {
    reminderSnoozeBtn.addEventListener('click', () => {
      reminderFeedback.textContent = 'Pospuesta 2 de 3 veces · Próximo aviso en 15 min.';
      showToast('Recordatorio pospuesto 15 minutos.');
    });
  }

  /* --------------------------------------------------------------------------
     Role Tabs (Paciente / Médico)
     -------------------------------------------------------------------------- */
  const roleTabs = document.querySelectorAll('.role-tab');
  const rolePanels = document.querySelectorAll('.role-panel');

  roleTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const targetRole = tab.dataset.role;
      roleTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });
      rolePanels.forEach((panel) => {
        panel.classList.toggle('is-active', panel.dataset.rolePanel === targetRole);
      });
    });
  });

  /* --------------------------------------------------------------------------
     Team Email Copy & Direct Recipient Selection
     -------------------------------------------------------------------------- */
  document.querySelectorAll('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const text = btn.dataset.copy;
      try {
        await navigator.clipboard.writeText(text);
        showToast(`Correo copiado: ${text}`);
      } catch {
        showToast('No se pudo copiar automáticamente.');
      }
    });
  });

  document.querySelectorAll('[data-select-recipient]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const recipient = btn.dataset.selectRecipient;
      const radio = document.querySelector(`input[name="recipient"][value="${recipient}"]`);
      if (radio) {
        radio.checked = true;
      }
      const contactSection = document.getElementById('contacto');
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: 'smooth' });
      }
      const nameInput = document.getElementById('senderName');
      if (nameInput) {
        setTimeout(() => nameInput.focus(), 500);
      }
    });
  });

  /* --------------------------------------------------------------------------
     Direct Contact Form (FormSubmit AJAX + Copy formatted message)
     -------------------------------------------------------------------------- */
  const contactForm = document.getElementById('contactForm');
  const copyMessageBtn = document.getElementById('copyMessageBtn');
  const submitContactBtn = document.getElementById('submitContactBtn');
  const formNote = document.getElementById('formNote');

  function getFormPayload() {
    const recipient = document.querySelector('input[name="recipient"]:checked')?.value || 'equipo';
    const senderName = document.getElementById('senderName').value.trim();
    const senderEmail = document.getElementById('senderEmail').value.trim();
    const subject = document.getElementById('subject').value;
    const message = document.getElementById('message').value.trim();

    let toEmail = TEAM_EMAILS.jonathan;
    let ccEmail = '';
    if (recipient === 'manuel') {
      toEmail = TEAM_EMAILS.manuel;
    } else if (recipient === 'equipo') {
      toEmail = TEAM_EMAILS.jonathan;
      ccEmail = TEAM_EMAILS.manuel;
    }

    const body = [
      `Hola equipo de MediAlert,`,
      '',
      message,
      '',
      `Saludos,`,
      `${senderName || 'Visitante'} (${senderEmail || 'Sin correo'})`
    ].join('\n');

    return { toEmail, ccEmail, subject: `${subject} - MediAlert`, body, senderName, senderEmail, message };
  }

  if (contactForm) {
    contactForm.addEventListener('submit', async (event) => {
      event.preventDefault();
      const payload = getFormPayload();

      if (!payload.senderName || !payload.senderEmail || !payload.message) {
        showToast('Por favor completa tu nombre, correo y mensaje.');
        return;
      }

      const originalBtnHtml = submitContactBtn ? submitContactBtn.innerHTML : '';
      if (submitContactBtn) {
        submitContactBtn.disabled = true;
        submitContactBtn.innerHTML = '<span>Enviando mensaje...</span>';
      }

      try {
        const requestBody = {
          Nombre: payload.senderName,
          Correo: payload.senderEmail,
          Motivo: payload.subject,
          Mensaje: payload.message,
          _subject: payload.subject,
          _replyto: payload.senderEmail,
          _template: 'table',
          _captcha: 'false'
        };

        if (payload.ccEmail) {
          requestBody._cc = payload.ccEmail;
        }

        const response = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(payload.toEmail)}`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json'
          },
          body: JSON.stringify(requestBody)
        });

        const data = await response.json();

        if (response.ok && (data.success === 'true' || data.success === true)) {
          contactForm.reset();
          showToast('Mensaje enviado correctamente al equipo de MediAlert.');
          if (formNote) {
            formNote.textContent = 'Mensaje enviado con éxito. El equipo recibirá la notificación en su correo.';
          }
        } else {
          throw new Error(data.message || 'No se pudo completar el envío');
        }
      } catch {
        showToast('No se pudo enviar en línea. Puedes usar "Copiar mensaje" para enviarlo manualmente.');
        if (formNote) {
          formNote.textContent = 'Verifica tu conexión a internet o copia el mensaje para enviarlo desde tu correo.';
        }
      } finally {
        if (submitContactBtn) {
          submitContactBtn.disabled = false;
          submitContactBtn.innerHTML = originalBtnHtml;
        }
      }
    });
  }

  if (copyMessageBtn) {
    copyMessageBtn.addEventListener('click', async () => {
      const payload = getFormPayload();
      const recipientsText = payload.ccEmail
        ? `${payload.toEmail}, ${payload.ccEmail}`
        : payload.toEmail;
      const fullText = `Para: ${recipientsText}\nAsunto: ${payload.subject}\n\n${payload.body}`;

      try {
        await navigator.clipboard.writeText(fullText);
        showToast('Mensaje y destinatarios copiados al portapapeles.');
      } catch {
        showToast('No se pudo copiar al portapapeles.');
      }
    });
  }
});
