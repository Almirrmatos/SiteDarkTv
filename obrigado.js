/* ===== EDITE AQUI ===== */
const MATCH = {
  streamUrl: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8', // troque pelo seu link .m3u8
  league: 'Campeonato Brasileiro · Série A',
  home: { name: 'Time da Casa',  initials: 'TC', color: '#c0392b', logo: 'data:image/png;base64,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' },
  away: { name: 'Time Visitante', initials: 'TV', color: '#1f6feb', logo: 'https://exemplo.com/escudo-visitante.png' },
  date: 'Sábado, 28 de novembro',
  time: '16h00 (Brasília)',
  stadium: 'Estádio Municipal',
  description: 'Acompanhe ao vivo a partida válida pela rodada do campeonato.'
};
/* ======================= */

const $ = (id) => document.getElementById(id);

// preenche as informações da partida
$('league').textContent = MATCH.league;
$('home-name').textContent = MATCH.home.name;
$('away-name').textContent = MATCH.away.name;
$('home-crest').textContent = MATCH.home.initials;
$('away-crest').textContent = MATCH.away.initials;
$('home-crest').style.background = MATCH.home.color;
$('away-crest').style.background = MATCH.away.color;
$('match-date').textContent = MATCH.date;
$('match-time').textContent = MATCH.time;
$('match-stadium').textContent = MATCH.stadium;
$('match-desc').textContent = MATCH.description;
document.title = MATCH.home.name + ' x ' + MATCH.away.name + ' · Ao vivo';

// saudação com o nome vindo do formulário
const nome = new URLSearchParams(location.search).get('nome');
if (nome) $('greeting').innerHTML = 'Obrigado, <strong></strong>! Aproveite a transmissão.';
if (nome) $('greeting').querySelector('strong').textContent = nome.split(' ')[0];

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
video.play().catch(() => {}); // pode ser bloqueado até o clique, normal
