function toggleMenu() {
  const menu = document.querySelector(".menu-links");
  const icon = document.querySelector(".hamburger-icon");
  const isOpen = menu.classList.contains("open");

  menu.classList.toggle("open");
  icon.classList.toggle("open");

  document.body.style.overflow = isOpen ? "auto" : "hidden";
}

// Close menu when clicking outside
document.addEventListener("click", function (e) {
  const menu = document.querySelector(".menu-links");
  const icon = document.querySelector(".hamburger-icon");

  if (!menu.contains(e.target) && !icon.contains(e.target) && menu.classList.contains("open")) {
    menu.classList.remove("open");
    icon.classList.remove("open");
    document.body.style.overflow = "auto";
  }
});

// Auto-close menu when clicking link
document.querySelectorAll(".menu-links a").forEach(link => {
  link.addEventListener("click", () => {
    document.querySelector(".menu-links").classList.remove("open");
    document.querySelector(".hamburger-icon").classList.remove("open");
    document.body.style.overflow = "auto";
  });
});
