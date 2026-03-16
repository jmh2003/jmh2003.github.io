const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll(".site-nav a");
const footerYear = document.querySelector("#footer-year");
const profilePhoto = document.querySelector("#profile-photo");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) {
        return;
      }

      const activeId = entry.target.id;
      navLinks.forEach((link) => {
        const isCurrent = link.getAttribute("href") === `#${activeId}`;
        link.classList.toggle("is-current", isCurrent);
      });
    });
  },
  {
    rootMargin: "-20% 0px -65% 0px",
    threshold: 0.1
  }
);

sections.forEach((section) => observer.observe(section));

if (profilePhoto) {
  profilePhoto.addEventListener("error", () => {
    profilePhoto.src = "profile-placeholder.svg";
  });
}

footerYear.textContent = `Last updated ${new Date().getFullYear()}`;
