/* Lista de espera: URL do app da web do Google Apps Script
   (passo a passo em docs/lista-de-espera.md). Vazia = modo demonstração. */
const LISTA_DE_ESPERA_URL = 'https://script.google.com/macros/s/AKfycbz9dXrnq2mtCTNY890ivTm9HztDKjMJlp_iOYcvTcyS2qBcKh2Tc29DoLUKWDvtnlPQ/exec';

const root = document.documentElement;
const systemTheme = matchMedia('(prefers-color-scheme: dark)');
const themeButton = document.querySelector('.theme');

function syncTheme() {
  root.toggleAttribute('data-system-dark', !root.dataset.theme && systemTheme.matches);
  const dark = root.dataset.theme === 'dark' || root.hasAttribute('data-system-dark');
  themeButton.setAttribute('aria-label', dark ? 'Ativar tema claro' : 'Ativar tema escuro');
  return dark;
}

syncTheme();
systemTheme.addEventListener('change', syncTheme);
themeButton.addEventListener('click', () => {
  root.dataset.theme = syncTheme() ? 'light' : 'dark';
  try { localStorage.setItem('tema', root.dataset.theme); } catch {}
  syncTheme();
});

const toggle = document.querySelector('.toggle');
const nav = document.querySelector('nav');
function setMenu(open) {
  toggle.setAttribute('aria-expanded', String(open));
  nav.classList.toggle('expanded', open);
}
toggle.addEventListener('click', () => {
  setMenu(!nav.classList.contains('expanded'));
  if (nav.classList.contains('expanded')) nav.querySelector('.links a').focus();
});
document.addEventListener('click', e => {
  if (!nav.contains(e.target) || e.target.closest('a')) setMenu(false);
});
nav.addEventListener('focusout', e => {
  if (e.relatedTarget && !nav.contains(e.relatedTarget)) setMenu(false);
});
nav.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    setMenu(false);
    toggle.focus();
  }
});

const simulate = document.querySelector('.simulate');
simulate.addEventListener('click', () => {
  const sold = document.querySelector('.demo').classList.toggle('sold');
  document.querySelector('#balance').textContent = sold ? '0 un.' : '1 un.';
  document.querySelectorAll('.channels span').forEach((status, index) => {
    status.textContent = sold ? (index === 0 ? 'Vendido' : 'Pausado') : 'Ativo';
  });
  simulate.querySelector('span').textContent = sold ? 'Reiniciar simulação' : 'Simular venda';
  simulate.nextElementSibling.textContent = sold
    ? 'Estoque zerado. Anúncios pausados na Amazon e no Enjoei.'
    : 'Exemplo de venda no Mercado Livre.';
});

document.querySelectorAll('.waitlist').forEach(form => {
  form.addEventListener('submit', async event => {
    event.preventDefault();
    const button = form.querySelector('button');
    if (button.disabled) return;
    const status = form.nextElementSibling;
    const label = button.querySelector('span');
    const original = label.textContent;
    const data = new FormData(form);
    status.textContent = '';
    status.classList.remove('error');
    if (!LISTA_DE_ESPERA_URL) {
      status.textContent = 'Demonstração. Nenhum e-mail foi enviado.';
      return;
    }
    button.disabled = true;
    form.elements.email.readOnly = true;
    label.textContent = 'Enviando…';
    try {
      await fetch(LISTA_DE_ESPERA_URL, {
        method: 'POST',
        mode: 'no-cors',
        body: new URLSearchParams({
          email: data.get('email').trim(),
          site: data.get('site'),
          origem: form.dataset.origem,
          pagina: location.href
        })
      });
      form.hidden = true;
      status.textContent = 'Cadastro enviado! Avisaremos por e-mail quando o acesso abrir.';
    } catch {
      button.disabled = false;
      label.textContent = original;
      form.elements.email.readOnly = false;
      status.classList.add('error');
      status.textContent = 'Não foi possível enviar. Confira a conexão e tente de novo.';
    }
  });
});
