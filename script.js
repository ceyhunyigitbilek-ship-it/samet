const photoUpload = document.getElementById('photoUpload');
const audioUpload = document.getElementById('audioUpload');
const photoPreview = document.getElementById('photoPreview');
const audioPlayer = document.getElementById('audioPlayer');
const trackInfo = document.getElementById('trackInfo');
const emptyState = document.querySelector('.empty-state');

photoUpload.addEventListener('change', (event) => {
  const file = event.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = () => {
    photoPreview.src = reader.result;
    photoPreview.style.display = 'block';
    emptyState.style.display = 'none';
  };
  reader.readAsDataURL(file);
});

audioUpload.addEventListener('change', (event) => {
  const file = event.target.files[0];
  if (!file) return;

  const audioURL = URL.createObjectURL(file);
  audioPlayer.src = audioURL;
  audioPlayer.load();
  audioPlayer.play().catch(() => {
    // autoplay may be blocked, but controls remain available
  });
  trackInfo.textContent = `Yüklendi: ${file.name}`;
});

// Clear preview if user selects no file or cancels selection.
photoUpload.addEventListener('click', () => {
  if (photoUpload.value) {
    photoPreview.src = '';
    photoPreview.style.display = 'none';
    emptyState.style.display = 'block';
  }
});
