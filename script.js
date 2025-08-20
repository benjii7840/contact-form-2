document.querySelector('form').addEventListener('submit', function(e) {
  e.preventDefault();
  const popup = document.getElementById('popup');
  popup.style.display = 'block';
  setTimeout(() => {
    popup.style.display = 'none';
  }, 2000); // 2000ms = 2 seconds
});