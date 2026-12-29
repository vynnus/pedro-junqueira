(() => {
  'use strict';

  // Mobile navigation toggle
  const toggle = document.querySelector('[data-menu-toggle]');
  const nav = document.querySelector('[data-nav-links]');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const expanded = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!expanded));
      nav.classList.toggle('is-open', !expanded);
    });

    nav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        toggle.setAttribute('aria-expanded', 'false');
        nav.classList.remove('is-open');
      });
    });
  }

  // Contact form: builds structured WhatsApp message & email fallback
  const form = document.querySelector('[data-contact-form]');
  const feedback = document.querySelector('[data-form-feedback]');
  if (form && feedback) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      const data = new FormData(form);
      const nome = String(data.get('nome') || '').trim();
      const empresa = String(data.get('empresa') || '').trim();
      const tema = String(data.get('tema') || '').trim();
      const mensagem = String(data.get('mensagem') || '').trim();

      const lines = [
        `Olá, Dr. Pedro Junqueira.`,
        `Nome: ${nome}`,
        empresa ? `Empresa/Organização: ${empresa}` : null,
        `Tema: ${tema}`,
        `Resumo: ${mensagem}`
      ].filter(Boolean);

      const waUrl = `https://wa.me/5521981223188?text=${encodeURIComponent(lines.join('\n'))}`;
      feedback.innerHTML = `Mensagem preparada. <a href="${waUrl}" target="_blank" rel="noopener noreferrer" style="text-decoration:underline;font-weight:600;">Clique aqui para abrir no WhatsApp</a> caso a janela não abra automaticamente.`;
      feedback.classList.add('is-visible');
      window.open(waUrl, '_blank', 'noopener,noreferrer');
    });
  }
})();
