// Photo upload preview
const photoUpload = document.getElementById('photo-upload');
const profilePhoto = document.getElementById('profile-photo');

photoUpload.addEventListener('change', event => {
  const file = event.target.files[0];
  if (!file) return;

  const reader = new
