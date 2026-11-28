/* ===== EDITE AQUI ===== */
const MATCH = {
  streamUrl: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8', // troque pelo seu link .m3u8
  league: 'Campeonato Brasileiro · Série A',
  home: {
    name: 'Time da Casa',
    initials: 'TC',
    color: '#c0392b',
    logo: 'https://i.pinimg.com/originals/c7/35/71/c73571c7b3688d3464cf2b1940d462bd.jpg'
  },
  away: {
    name: 'Time Visitante',
    initials: 'TV',
    color: '#1f6feb',
    logo: 'https://i.pinimg.com/736x/24/65/e7/2465e7ea7725bfcce9954540bc6fa0e2.jpg'
  },
  date: 'Sábado, 28 de novembro',
  time: '16h00 (Brasília)',
  stadium: 'Estádio Municipal',
  description: 'Acompanhe ao vivo a partida válida pela rodada do campeonato.'
};
/* ======================= */

const $ = (id) => document.getElementById(id);

// coloca a imagem dentro do círculo (ou as iniciais, se não houver imagem)
function setCrest(el, team) {
  el.style.background = team.color;
  if (team.logo) {
    const img = document.createElement('img');
    img.className = 'team-logo';
    img.alt = 'Escudo ' + team.name;
    img.referrerPolicy = 'no-referrer';
    img.onerror = () => { img.remove(); el.textContent = team.initials; };
    img.src = team.logo;
    el.appendChild(img);
  } else {
    el.textContent = team.initials;
  }
}

// preenche as informações da partida
$('league').textContent = MATCH.league;
$('home-name').textContent = MATCH.home.name;
$('away-name').textContent = MATCH.away.name;
setCrest($('home-crest'), MATCH.home);
setCrest($('away-crest'), MATCH.away);
$('match-date').textContent = MATCH.date;
$('match-time').textContent = MATCH.time;
$('match-stadium').textContent = MATCH.stadium;
$('match-desc').textContent = MATCH.description;
document.title = MATCH.home.name + ' x ' + MATCH.away.name + ' · Ao vivo';

// saudação com o nome vindo do formulário
const nome = new URLSearchParams(location.search).get('nome');
if (nome) {
  $('greeting').innerHTML = 'Obrigado, <strong></strong>! Aproveite a transmissão.';
  $('greeting').querySelector('strong').textContent = nome.split(' ')[0];
}

// player HLS
const video = $('video');
const msg = $('player-msg');
const showError = () => msg.classList.add('show');

if (video.canPlayType('application/vnd.apple.mpegurl')) {
  // Safari / iOS tocam HLS nativamente
  video.src = MATCH.streamUrl;
  video.addEventListener('error', showError);
} else if (window.Hls && Hls.isSupported()) {
  const hls = new Hls();
  hls.loadSource(MATCH.streamUrl);
  hls.attachMedia(video);
  hls.on(Hls.Events.ERROR, (_, data) => { if (data.fatal) showError(); });
} else {
  showError();
}
video.play().catch(() => {});
