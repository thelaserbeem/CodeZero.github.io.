document.addEventListener('DOMContentLoaded', () => {
  const bgVideo = document.querySelector('.video-background');
  const snowLayer = document.querySelector('.snow-layer');
  const soundToggle = document.querySelector('.sound-toggle');

  const updateSoundButton = (isPlaying) => {
    if (!soundToggle) return;
    soundToggle.textContent = isPlaying ? 'Sound : On' : 'Sound : Off';
    soundToggle.setAttribute('aria-pressed', String(isPlaying));
    soundToggle.setAttribute('aria-label', isPlaying ? 'Pause background sound' : 'Play background sound');
  };

  if (bgVideo) {
    bgVideo.muted = true;
    bgVideo.volume = 0.6;
    bgVideo.autoplay = true;
    bgVideo.loop = true;
    bgVideo.playsInline = true;
    bgVideo.preload = 'auto';

    const startVideo = () => {
      bgVideo.play().catch(() => {
        document.body.addEventListener('pointerdown', startVideo, { once: true });
      });
    };

    if (soundToggle) {
      soundToggle.addEventListener('click', async () => {
        const isPlaying = soundToggle.getAttribute('aria-pressed') === 'true';

        if (isPlaying) {
          bgVideo.muted = true;
          bgVideo.pause();
          updateSoundButton(false);
          return;
        }

        bgVideo.muted = false;
        updateSoundButton(true);

        try {
          await bgVideo.play();
        } catch (error) {
          console.warn('Video playback was blocked:', error);
          bgVideo.muted = true;
          updateSoundButton(false);
        }
      });
    }

    updateSoundButton(false);
    startVideo();
  }

  if (snowLayer) {
    const totalFlakes = 65;

    for (let i = 0; i < totalFlakes; i += 1) {
      const flake = document.createElement('span');
      const size = Math.random() * 7 + 3;
      const duration = Math.random() * 10 + 7;
      const delay = Math.random() * 10;
      const x = Math.random() * 100;
      const opacity = Math.random() * 0.8 + 0.2;

      flake.className = 'snowflake';
      flake.style.width = `${size}px`;
      flake.style.height = `${size}px`;
      flake.style.left = `${x}%`;
      flake.style.opacity = opacity.toString();
      flake.style.animationDuration = `${duration}s`;
      flake.style.animationDelay = `${delay}s`;

      snowLayer.appendChild(flake);
    }
  }
});
