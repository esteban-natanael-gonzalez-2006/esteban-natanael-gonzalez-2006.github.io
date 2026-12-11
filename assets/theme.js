/* ==========================================================================
   AFT-Ouroboros Shared Client Runtime (Zero Dependencies)
   - Dynamic Light/Dark mode (prefers-color-scheme + localStorage persistence)
   - Accessible responsive mobile navigation drawer
   - One-click clipboard helpers
   - Static contact form validation + unbundled Meta/Ley 25.326 opt-in +
     clean mailto: fallback & copy-summary UX (zero dead POST errors)
   ========================================================================== */

(function () {
  'use strict';

  var STORAGE_KEY = 'aft-theme';
  var root = document.documentElement;
  var mql = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;

  function getStoredTheme() {
    try {
      var value = localStorage.getItem(STORAGE_KEY);
      return value === 'light' || value === 'dark' ? value : null;
    } catch (e) {
      return null;
    }
  }

  function setStoredTheme(theme) {
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch (e) {
      /* Storage disabled (private mode / sandbox) — degrade gracefully */
    }
  }

  function getResolvedTheme() {
    var stored = getStoredTheme();
    if (stored) return stored;
    return mql && mql.matches ? 'dark' : 'light';
  }

  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    root.style.colorScheme = theme;

    var toggleBtn = document.getElementById('theme-toggle');
    if (toggleBtn) {
      var isDark = theme === 'dark';
      toggleBtn.setAttribute('aria-pressed', String(isDark));
      var label = isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro';
      toggleBtn.setAttribute('aria-label', label);
      toggleBtn.setAttribute('title', label);
    }
  }

  function initTheme() {
    applyTheme(getResolvedTheme());

    var toggleBtn = document.getElementById('theme-toggle');
    if (toggleBtn) {
      toggleBtn.addEventListener('click', function () {
        var current = root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
        var next = current === 'dark' ? 'light' : 'dark';
        setStoredTheme(next);
        applyTheme(next);
      });
    }

    if (mql) {
      var onSystemChange = function (event) {
        if (!getStoredTheme()) {
          applyTheme(event.matches ? 'dark' : 'light');
        }
      };
      if (typeof mql.addEventListener === 'function') {
        mql.addEventListener('change', onSystemChange);
      } else if (typeof mql.addListener === 'function') {
        mql.addListener(onSystemChange);
      }
    }
  }

  function initMobileNav() {
    var menuBtn = document.getElementById('nav-toggle');
    var drawer = document.getElementById('mobile-drawer');
    if (!menuBtn || !drawer) return;

    function setOpen(open) {
      menuBtn.setAttribute('aria-expanded', String(open));
      menuBtn.setAttribute('aria-label', open ? 'Cerrar menú de navegación' : 'Abrir menú de navegación');
      drawer.setAttribute('data-open', String(open));
      drawer.hidden = !open;
    }

    setOpen(false);

    menuBtn.addEventListener('click', function () {
      var isOpen = menuBtn.getAttribute('aria-expanded') === 'true';
      setOpen(!isOpen);
    });

    drawer.addEventListener('click', function (event) {
      var link = event.target.closest('a');
      if (link) setOpen(false);
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && menuBtn.getAttribute('aria-expanded') === 'true') {
        setOpen(false);
        menuBtn.focus();
      }
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 960 && menuBtn.getAttribute('aria-expanded') === 'true') {
        setOpen(false);
      }
    });
  }

  function copyText(text, triggerEl, defaultLabel) {
    if (!text) return;

    function showCopied() {
      if (!triggerEl) return;
      var original = defaultLabel || triggerEl.getAttribute('data-original-label') || triggerEl.textContent;
      triggerEl.setAttribute('data-original-label', original);
      triggerEl.textContent = 'Copiado';
      window.setTimeout(function () {
        triggerEl.textContent = original;
      }, 2200);
    }

    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      navigator.clipboard.writeText(text).then(showCopied).catch(function () {
        fallbackCopy(text, showCopied);
      });
    } else {
      fallbackCopy(text, showCopied);
    }
  }

  function fallbackCopy(text, onDone) {
    try {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      if (typeof onDone === 'function') onDone();
    } catch (e) {
      /* Clipboard unavailable */
    }
  }

  function initCopyButtons() {
    var buttons = document.querySelectorAll('[data-copy]');
    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        copyText(btn.getAttribute('data-copy'), btn);
      });
    });
  }

  function initContactForm() {
    var form = document.getElementById('contact-form');
    if (!form) return;

    var nameInput = document.getElementById('cf-name');
    var companyInput = document.getElementById('cf-company');
    var emailInput = document.getElementById('cf-email');
    var phoneInput = document.getElementById('cf-phone');
    var messageInput = document.getElementById('cf-message');
    var consentInput = document.getElementById('cf-consent');
    var consentWrap = document.getElementById('cf-consent-wrap');
    var feedbackBox = document.getElementById('cf-feedback');

    function setFieldError(input, errorId, message) {
      var errEl = document.getElementById(errorId);
      if (input) {
        input.setAttribute('aria-invalid', message ? 'true' : 'false');
      }
      if (errEl) {
        errEl.textContent = message || '';
        errEl.hidden = !message;
      }
    }

    function clearErrors() {
      setFieldError(nameInput, 'err-name', '');
      setFieldError(companyInput, 'err-company', '');
      setFieldError(emailInput, 'err-email', '');
      setFieldError(messageInput, 'err-message', '');
      setFieldError(consentInput, 'err-consent', '');
      if (consentWrap) consentWrap.classList.remove('is-invalid');
    }

    function isValidEmail(email) {
      return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
    }

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      clearErrors();

      var name = nameInput ? nameInput.value.trim() : '';
      var company = companyInput ? companyInput.value.trim() : '';
      var email = emailInput ? emailInput.value.trim() : '';
      var phone = phoneInput ? phoneInput.value.trim() : '';
      var message = messageInput ? messageInput.value.trim() : '';
      var consented = Boolean(consentInput && consentInput.checked);

      var firstInvalid = null;

      if (name.length < 2) {
        setFieldError(nameInput, 'err-name', 'Ingrese su nombre y apellido.');
        firstInvalid = firstInvalid || nameInput;
      }

      if (company.length < 2) {
        setFieldError(companyInput, 'err-company', 'Indique su empresa o rubro.');
        firstInvalid = firstInvalid || companyInput;
      }

      if (!isValidEmail(email)) {
        setFieldError(emailInput, 'err-email', 'Ingrese un correo electrónico válido.');
        firstInvalid = firstInvalid || emailInput;
      }

      if (message.length < 10) {
        setFieldError(messageInput, 'err-message', 'Describa brevemente el proceso que desea consultar (mínimo 10 caracteres).');
        firstInvalid = firstInvalid || messageInput;
      }

      if (!consented) {
        setFieldError(consentInput, 'err-consent', 'Debe aceptar expresamente la Política de Privacidad y el consentimiento de contacto (Ley 25.326 / Meta Opt-in).');
        if (consentWrap) consentWrap.classList.add('is-invalid');
        firstInvalid = firstInvalid || consentInput;
      }

      if (firstInvalid) {
        if (feedbackBox) {
          feedbackBox.hidden = false;
          feedbackBox.className = 'form-feedback is-error';
          feedbackBox.innerHTML =
            '<div class="form-feedback-title">Revise los campos obligatorios</div>' +
            '<p>Complete los datos señalados y marque la casilla de consentimiento antes de continuar.</p>';
        }
        firstInvalid.focus();
        return;
      }

      var subject = 'Consulta B2B — ' + company + ' (' + name + ')';
      var summaryLines = [
        'Consulta de diagnóstico operativo — AFT-Ouroboros',
        '--------------------------------------------------',
        'Nombre y apellido: ' + name,
        'Empresa / Rubro: ' + company,
        'Correo electrónico: ' + email,
        'Teléfono / WhatsApp: ' + (phone || 'No informado'),
        '',
        'Descripción de la consulta:',
        message,
        '',
        'Consentimiento explícito (Ley 25.326 / Meta Opt-in): Aceptado por el remitente en https://aft-ouroboros.org/#contacto'
      ];
      var bodyText = summaryLines.join('\n');
      var mailtoHref =
        'mailto:esteban@aft-ouroboros.org?subject=' +
        encodeURIComponent(subject) +
        '&body=' +
        encodeURIComponent(bodyText);

      if (feedbackBox) {
        feedbackBox.hidden = false;
        feedbackBox.className = 'form-feedback is-success';
        feedbackBox.textContent = '';

        var titleEl = document.createElement('div');
        titleEl.className = 'form-feedback-title';
        titleEl.textContent = 'Consulta preparada para envío seguro';

        var descEl = document.createElement('p');
        descEl.textContent =
          'Este sitio es estático y no almacena datos en servidores de terceros. Abra su cliente de correo para enviar la consulta a esteban@aft-ouroboros.org o copie el resumen formateado.';

        var actionsEl = document.createElement('div');
        actionsEl.className = 'form-feedback-actions';

        var mailLink = document.createElement('a');
        mailLink.className = 'btn btn-primary btn-sm';
        mailLink.href = mailtoHref;
        mailLink.textContent = 'Abrir en cliente de correo';

        var copyBtn = document.createElement('button');
        copyBtn.type = 'button';
        copyBtn.className = 'btn btn-secondary btn-sm';
        copyBtn.textContent = 'Copiar resumen de consulta';
        copyBtn.addEventListener('click', function () {
          copyText(bodyText, copyBtn, 'Copiar resumen de consulta');
        });

        actionsEl.appendChild(mailLink);
        actionsEl.appendChild(copyBtn);

        var previewEl = document.createElement('pre');
        previewEl.className = 'summary-preview';
        previewEl.textContent = bodyText;

        feedbackBox.appendChild(titleEl);
        feedbackBox.appendChild(descEl);
        feedbackBox.appendChild(actionsEl);
        feedbackBox.appendChild(previewEl);
        feedbackBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    });
  }

  function init() {
    initTheme();
    initMobileNav();
    initCopyButtons();
    initContactForm();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
