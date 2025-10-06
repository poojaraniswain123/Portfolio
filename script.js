// ---- Basic DOM helpers ----
const qs = s => document.querySelector(s);
const qsa = s => Array.from(document.querySelectorAll(s));

document.addEventListener("DOMContentLoaded", () => {

  // ---- Fill year dynamically ----
  const yearEl = qs('#year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // ---- Skill bars animation when visible ----
  function animateSkills() {
    qsa('.skill-card').forEach(card => {
      const bars = card.querySelectorAll('.progress');
      bars.forEach(progress => {
        const percent = progress.getAttribute('data-percent') || 70;
        const bar = document.createElement('span');
        progress.appendChild(bar);
        setTimeout(() => { bar.style.width = percent + '%'; }, 200);
      });
    });
  }

  function onScrollAnimate() {
    const skillsSection = qs('#skills');
    if (!skillsSection) return;
    const rect = skillsSection.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      animateSkills();
      window.removeEventListener('scroll', onScrollAnimate);
    }
  }
  window.addEventListener('scroll', onScrollAnimate);
  onScrollAnimate(); // run immediately in case visible

  // ---- Projects filter & modal ----
  const filterButtons = qsa(".filter-btn");
  const projectItems = qsa(".project-item");
  const projectModalEl = qs("#projectModal");
  const projectModal = new bootstrap.Modal(projectModalEl);

  filterButtons.forEach(button => {
    button.addEventListener("click", () => {
      filterButtons.forEach(btn => btn.classList.remove("active"));
      button.classList.add("active");

      const filterValue = button.dataset.filter;
      projectItems.forEach(item => {
        if (filterValue === "all" || item.dataset.cat === filterValue) {
          item.style.display = "block";
          setTimeout(() => item.style.opacity = "1", 50);
        } else {
          item.style.opacity = "0";
          setTimeout(() => item.style.display = "none", 300);
        }
      });
    });
  });

  qsa(".view-project").forEach(btn => {
    btn.addEventListener("click", () => {
      const card = btn.closest(".project-card");
      const title = card.querySelector("h5").innerText;
      const desc = card.querySelector("p").innerText;
      const imgSrc = card.querySelector("img").src;

      // Fill modal content
      const modalTitle = qs("#projectModalLabel");
      const modalDesc = qs("#projectDescription");
      const modalImg = qs("#projectImage");

      modalTitle.textContent = title;
      modalDesc.textContent = desc;
      modalImg.src = imgSrc;

      projectModal.show();
    });
  });

  // ---- Navbar smooth scroll tweak for mobile ----
  qsa('a.nav-link').forEach(a => {
    a.addEventListener('click', () => {
      const navbarCollapse = qs('.navbar-collapse');
      if (navbarCollapse && navbarCollapse.classList.contains('show')) {
        new bootstrap.Collapse(navbarCollapse).toggle();
      }
    });
  });

  // ---- Contact form submit with Lottie feedback ----
  const contactForm = qs("#contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", function(e) {
      e.preventDefault();
      const formStatus = qs("#formStatus");
      const animation = qs("#contactAnimation");

      // Swap to success animation
      animation.src = "https://assets5.lottiefiles.com/packages/lf20_jbrw3hcz.json";
      formStatus.textContent = "✅ Sent successfully!";

      // Reset form
      this.reset();

      // Revert animation after 3s
      setTimeout(() => {
        animation.src = "https://assets5.lottiefiles.com/packages/lf20_puciaact.json";
        formStatus.textContent = "";
      }, 3000);
    });
  }

  // ---- Accessibility: show focus outline on Tab key ----
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') document.body.classList.add('show-focus');
  });

});
