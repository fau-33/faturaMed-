// Modern Mobile Menu Toggle
const mobileMenuButton = document.getElementById("mobile-menu-button");
const mobileMenu = document.getElementById("mobile-menu");
const menuIcon = mobileMenuButton.querySelector('i');

mobileMenuButton.addEventListener("click", () => {
  const isHidden = mobileMenu.classList.toggle("hidden");

  // Update icon based on state
  if (isHidden) {
    menuIcon.setAttribute('data-lucide', 'menu');
  } else {
    menuIcon.setAttribute('data-lucide', 'x');
  }
  lucide.createIcons(); // Refresh icons
});

// Close menu on link click
document.querySelectorAll("#mobile-menu a").forEach(link => {
  link.addEventListener("click", () => {
    mobileMenu.classList.add("hidden");
    menuIcon.setAttribute('data-lucide', 'menu');
    lucide.createIcons();
  });
});

// Header scroll effect
window.addEventListener('scroll', () => {
  const header = document.querySelector('header');
  if (window.scrollY > 50) {
    header.classList.add('shadow-lg');
  } else {
    header.classList.remove('shadow-lg');
  }
});
