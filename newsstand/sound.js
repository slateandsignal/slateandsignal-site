'use strict';

const streetAmbience = document.querySelector('#street-ambience');
const recordingPath = 'assets/new-york-street-ambience.mp3';
streetAmbience.src = window.newsstandPreviewAssets?.[recordingPath] || recordingPath;
streetAmbience.volume = 0.6; // Raquel 2026-12-10: a little quieter

let playbackRequest;

function playStreet() {
  if (document.hidden || playbackRequest || !streetAmbience.paused) return;
  playbackRequest = streetAmbience.play().then(() => {
    if (document.hidden) streetAmbience.pause();
  }, () => {
    // A browser that blocks sound on arrival can allow it after a regular interaction.
  }).finally(() => { playbackRequest = undefined; });
}

document.addEventListener('pointerdown', playStreet);
document.addEventListener('keydown', playStreet);
document.addEventListener('visibilitychange', () => {
  if (document.hidden) streetAmbience.pause();
  else playStreet();
});
playStreet();
