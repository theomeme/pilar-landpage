/* Lista de espera: URL do app da web do Google Apps Script
   (passo a passo em docs/lista-de-espera.md). Vazia = modo demonstração. */
const LISTA_DE_ESPERA_URL = 'https://script.google.com/macros/s/AKfycbz9dXrnq2mtCTNY890ivTm9HztDKjMJlp_iOYcvTcyS2qBcKh2Tc29DoLUKWDvtnlPQ/exec';

const root = document.documentElement;
const themeButton = document.querySelector('.theme');

function updateThemeLabel() {
  const dark = root.dataset.theme === 'dark';
  themeButton.setAttribute('aria-label', dark ? 'Ativar tema claro' : 'Ativar tema escuro');
}

updateThemeLabel();
themeButton.addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  try { localStorage.setItem('tema', root.dataset.theme); } catch {}
  updateThemeLabel();
});

addEventListener('load', () => setTimeout(() => root.classList.add('aberta')));

const header = document.querySelector('.topo');
function updateHeader() {
  header.classList.toggle('no-alto', scrollY < 8);
}
updateHeader();
addEventListener('scroll', updateHeader, { passive: true });

const toggle = document.querySelector('.toggle');
const nav = document.querySelector('nav');
const menus = [...nav.querySelectorAll('.menu')];
const telaLarga = matchMedia('(min-width: 961px)');
function setMenu(open) {
  toggle.setAttribute('aria-expanded', String(open));
  nav.classList.toggle('expanded', open);
}
function closeMenus(except) {
  menus.forEach(menu => { if (menu !== except) menu.open = false; });
}
toggle.addEventListener('click', () => {
  setMenu(!nav.classList.contains('expanded'));
  if (nav.classList.contains('expanded')) nav.querySelector('.links summary').focus();
});
/* Na tela larga a lista flutua e fecha assim que o clique ou o foco sai dela.
   No celular ela empurra os itens de baixo, e fechar no meio do toque tiraria o link do lugar. */
document.addEventListener('click', e => {
  const dentro = nav.contains(e.target) && !e.target.closest('a');
  if (!dentro) setMenu(false);
  if (!dentro || (telaLarga.matches && !e.target.closest('.menu'))) closeMenus();
});
nav.addEventListener('focusout', e => {
  const destino = e.relatedTarget;
  if (!destino) return;
  if (!nav.contains(destino)) {
    setMenu(false);
    closeMenus();
  } else if (telaLarga.matches) {
    closeMenus(destino.closest('.menu'));
  }
});
document.addEventListener('keydown', e => {
  if (e.key !== 'Escape') return;
  const menu = menus.find(item => item.open);
  if (menu) {
    const comFoco = menu.contains(document.activeElement);
    closeMenus();
    if (comFoco) menu.querySelector('summary').focus();
  } else if (nav.classList.contains('expanded')) {
    setMenu(false);
    toggle.focus();
  }
});

/* Com mouse na tela larga, Produto e Recursos também abrem ao passar por cima. */
menus.forEach(menu => {
  let mouseEmCima = false;
  menu.addEventListener('toggle', () => { if (menu.open) closeMenus(menu); });
  menu.addEventListener('pointerenter', e => {
    mouseEmCima = e.pointerType === 'mouse' && telaLarga.matches;
    if (mouseEmCima) menu.open = true;
  });
  menu.addEventListener('pointerleave', () => {
    if (mouseEmCima) menu.open = false;
    mouseEmCima = false;
  });
  menu.querySelector('summary').addEventListener('click', e => {
    /* detail > 0 é clique, não teclado: o mouse já abriu o menu, então o clique não fecha. */
    if (mouseEmCima && menu.open && e.detail > 0) e.preventDefault();
  });
});

/* Cena da jaqueta: a rolagem dentro de .trilho vira um avanço de 0 a 1,
   e o CSS desenha a venda a partir das variáveis escritas aqui. */
const venda = document.querySelector('.venda');
if (venda) {
  const trilho = venda.querySelector('.trilho');
  const quadro = venda.querySelector('.quadro');
  const cena = venda.querySelector('.cena');
  const semMovimento = matchMedia('(prefers-reduced-motion: reduce)');
  const variaveis = ['--curso', '--anuncio', '--vendida', '--fecha', '--balanco'];
  let alvo = 0;
  let atual = 0;
  let antes = 0;
  let pedido = 0;

  const limitar = (n, min, max) => Math.min(max, Math.max(min, n));
  const trecho = (p, inicio, fim) => {
    const t = limitar((p - inicio) / (fim - inicio), 0, 1);
    return t * t * (3 - 2 * t);
  };

  function desenhar() {
    const valores = [
      limitar(atual, 0, 1),
      trecho(atual, -.2, .1),
      trecho(atual, .34, .6),
      trecho(atual, .68, .88),
      limitar((atual - alvo) * 40, -3, 3)
    ];
    variaveis.forEach((nome, i) => venda.style.setProperty(nome, valores[i].toFixed(4)));
    venda.dataset.passo = atual < .34 ? 1 : atual < .7 ? 2 : 3;
  }

  function quadroSeguinte(agora) {
    const intervalo = Math.min(64, agora - antes);
    antes = agora;
    atual += (alvo - atual) * (1 - Math.exp(-intervalo / 110));
    if (Math.abs(alvo - atual) < .0004) atual = alvo;
    desenhar();
    pedido = atual === alvo ? 0 : requestAnimationFrame(quadroSeguinte);
  }

  function medir() {
    const curso = trilho.offsetHeight - quadro.offsetHeight;
    const topo = parseFloat(getComputedStyle(quadro).top);
    alvo = limitar((topo - trilho.getBoundingClientRect().top) / curso, -.3, 1);
    if (!pedido && alvo !== atual) {
      antes = performance.now();
      pedido = requestAnimationFrame(quadroSeguinte);
    }
  }

  /* A cena só fica presa se couber inteira na tela, com o texto dos passos.
     Sem espaço ou sem movimento, aparece parada no fim da venda. */
  function cabe() {
    if (semMovimento.matches) return false;
    venda.classList.add('animada');
    return cena.offsetWidth >= 250 && quadro.scrollHeight <= quadro.clientHeight + 1;
  }

  function ligar() {
    const animada = cabe();
    venda.classList.toggle('animada', animada);
    removeEventListener('scroll', medir);
    if (animada) {
      medir();
      atual = alvo;
      desenhar();
      addEventListener('scroll', medir, { passive: true });
    } else {
      cancelAnimationFrame(pedido);
      pedido = 0;
      variaveis.forEach(nome => venda.style.removeProperty(nome));
      venda.dataset.passo = 3;
    }
  }

  ligar();
  addEventListener('resize', ligar);
  semMovimento.addEventListener('change', ligar);
  document.fonts.ready.then(ligar);
}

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
      status.textContent = 'O formulário está em modo de teste. Seu e-mail não foi enviado.';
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
      status.textContent = 'Cadastro enviado. Vamos avisar por e-mail quando a pausa automática chegar.';
    } catch {
      button.disabled = false;
      label.textContent = original;
      form.elements.email.readOnly = false;
      status.classList.add('error');
      status.textContent = 'Não conseguimos enviar seu cadastro. Confira sua conexão e tente de novo.';
    }
  });
});
