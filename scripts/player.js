const audio = document.querySelector('#audio');
const playBtn = document.querySelector('.play');
const knob = document.querySelector('.knob');
const tracks = document.querySelectorAll('.tracks li');
let current = 0; // номер текущего трека

// Подготовить трек по номеру
function loadTrack(n) {
  current = n;
  audio.src = tracks[n].dataset.src;
  knob.style.left = '0%';
  tracks.forEach(track => track.classList.remove('active'));
  tracks[n].classList.add('active');
}

// Подготовить и сразу запустить
function playTrack(n) {
  loadTrack(n);
  audio.play();
}

// Кнопка «играть / пауза»
playBtn.addEventListener('click', () => {
  if (audio.paused) {
    audio.play();
  } else {
    audio.pause();
  }
});

// Меняем значок на кнопке
audio.addEventListener('play', () => playBtn.src = '../icons/pause.svg');
audio.addEventListener('pause', () => playBtn.src = '../icons/play.svg');

// Следующий и предыдущий трек (по кругу)
document.querySelector('.forward').addEventListener('click', () => {
  playTrack((current + 1) % tracks.length);
});
document.querySelector('.back').addEventListener('click', () => {
  playTrack((current - 1 + tracks.length) % tracks.length);
});

// Трек закончился — включаем следующий
audio.addEventListener('ended', () => playTrack((current + 1) % tracks.length));

// Клик по названию трека в списке
tracks.forEach((track, i) => {
  track.addEventListener('click', () => playTrack(i));
});

// Двигаем ползунок, пока играет музыка
audio.addEventListener('timeupdate', () => {
  knob.style.left = audio.currentTime / audio.duration * 100 + '%';
});

loadTrack(0);
