// Para onde vão os botões. Troque quando o painel da aproove tiver endereço próprio.
const LINKS = {
  cadastro: 'mailto:contato@aproove.com.br?subject=Quero%20criar%20minha%20conta%20na%20aproove',
  entrar: 'mailto:contato@aproove.com.br?subject=Acesso%20ao%20painel%20aproove',
};
document.querySelectorAll('[data-link]').forEach((a) => {
  const url = LINKS[a.dataset.link];
  if (url) a.href = url;
});

// Topo fica sólido ao rolar
const topo = document.getElementById('topo');
const onScroll = () => topo.classList.toggle('solido', scrollY > 40);
addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Menu do celular
const btn = document.querySelector('.menu-btn');
const mob = document.querySelector('.menu-mob');
btn.addEventListener('click', () => {
  const aberto = btn.getAttribute('aria-expanded') !== 'true';
  btn.setAttribute('aria-expanded', aberto);
  mob.classList.toggle('aberto', aberto);
  topo.classList.toggle('aberto', aberto);
});
mob.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => btn.click()));

// Vídeo de entrada: só aparece quando carrega (senão fica o fundo animado)
const video = document.querySelector('.hero-video');
if (video) {
  const mostrar = () => video.classList.add('ok');
  if (video.readyState >= 3) mostrar();
  video.addEventListener('canplay', mostrar, { once: true });
  video.play?.().catch(() => {});
}

// Palavra digitada na entrada
const alvo = document.querySelector('.digita');
const reduz = matchMedia('(prefers-reduced-motion: reduce)').matches;
if (alvo && !reduz) {
  const palavras = alvo.dataset.palavras.split('|');
  let i = 0, n = palavras[0].length, apagando = false;
  const passo = () => {
    const p = palavras[i];
    if (!apagando) {
      n++;
      if (n > p.length) { apagando = true; return setTimeout(passo, 1800); }
    } else {
      n--;
      if (n < 0) { apagando = false; i = (i + 1) % palavras.length; n = 0; return setTimeout(passo, 250); }
    }
    alvo.textContent = palavras[i].slice(0, n);
    setTimeout(passo, apagando ? 40 : 85);
  };
  n = palavras[0].length; apagando = false;
  setTimeout(() => { apagando = true; passo(); }, 2200);
}

// Aparecer ao rolar
const io = new IntersectionObserver((itens) => {
  itens.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add('vis'); io.unobserve(e.target); }
  });
}, { threshold: 0.18 });
document.querySelectorAll('.rev').forEach((el) => io.observe(el));
