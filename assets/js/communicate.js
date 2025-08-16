
  const socialLinks = {
    'fa-facebook': 'https://www.facebook.com',
    'fa-linkedin': 'https://www.linkedin.com',
    'fa-instagram': 'https://www.instagram.com',
    'fa-github': 'https://www.github.com'
  };

  document.querySelectorAll('.card i').forEach(icon => {
    icon.addEventListener('click', () => {
      icon.classList.forEach(className => {
        if (socialLinks[className]) {
          window.open(socialLinks[className], '_blank');
        }
      });
    });
  });

