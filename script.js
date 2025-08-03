function scrollToSection(id) {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  }
  
  function goToTop() {
    document.getElementById('top').scrollIntoView({ behavior: 'smooth' });
  }
  