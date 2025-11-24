// Simple script to handle social button clicks and open in new tab
document.addEventListener('DOMContentLoaded', function(){
  const socialButtons = document.querySelectorAll('.social-btn');

  socialButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const url = btn.dataset.link;
      if(!url){
        alert('No link provided — replace the placeholder with your profile URL.');
        return;
      }
      // open in new tab
      window.open(url, '_blank', 'noopener');
    });
  });

  // Optional: keyboard accessibility
  socialButtons.forEach(btn => {
    btn.addEventListener('keydown', (e) => {
      if(e.key === 'Enter' || e.key === ' '){
        e.preventDefault();
        btn.click();
      }
    });
  });
});


