// Initialize animations and effects
document.addEventListener('DOMContentLoaded', () => {
    // Initialize all animations as hidden
    const animatables = document.querySelectorAll('.animate-on-scroll');
    animatables.forEach(el => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(20px)';
    });

    // Hero section immediate animation
    const hero = document.querySelector('#home');
    if (hero) {
      hero.classList.add('visible');
      animateElements(hero.querySelectorAll('.animate-immediate'));
    }

    // Set up Intersection Observer for scroll animations
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const section = entry.target;
          section.classList.add('visible');

          // Animate child elements with delays
          const elements = section.querySelectorAll('.animate-on-scroll');
          animateElements(elements);

          observer.unobserve(section);
        }
      });
    }, { threshold: 0.1 });

    // Observe all sections
    document.querySelectorAll('.page-section').forEach(section => {
      if (section.id !== 'home') observer.observe(section);
    });

    // Observe dividers
    document.querySelectorAll('.section-divider').forEach(divider => {
      observer.observe(divider);
    });

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
          window.scrollTo({
            top: target.offsetTop,
            behavior: 'smooth'
          });
        }
      });
    });

    // Initialize tilt effect on tech icons
    VanillaTilt.init(document.querySelectorAll(".tech-icon-wrapper"), {
      max: 15,
      speed: 400,
      glare: true,
      "max-glare": 0.3,
    });

    // Initialize AOS
    AOS.init({
      once: true,
      duration: 800,
    });
  });

  // Helper function to animate elements with delays
  function animateElements(elements) {
    elements.forEach((el, index) => {
      setTimeout(() => {
        el.style.opacity = '1';
        el.style.transform = 'translateY(0)';
        el.style.transition = 'all 0.6s ease-out';
      }, 150 * (index % 4));
    });
  }

  function scrollUp() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // Add this to your existing DOMContentLoaded event
  const contactForm = document.querySelector('#contact form');
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      const submitButton = this.querySelector('button[type="submit"]');
      if (submitButton) {
        submitButton.disabled = true;
        submitButton.innerHTML = `
          <span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
          Sending...
        `;
      }
    });

    // Auto-dismiss alerts after 5 seconds
    const alerts = document.querySelectorAll('.contact-alert');
    alerts.forEach(alert => {
      setTimeout(() => {
        alert.style.opacity = '0';
        setTimeout(() => alert.remove(), 300);
      }, 5000);
    });
  }

window.addEventListener("load", function () {
  const urlParams = new URLSearchParams(window.location.search);
  if (urlParams.get("section") === "contact") {
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
      setTimeout(() => {
        const url = new URL(window.location);
        url.searchParams.delete("section");
        history.replaceState(null, "", url);
      }, 600); // enough time to scroll before clearing param
    }
  }

  // Auto-dismiss alerts
  setTimeout(() => {
    ["successAlert", "errorAlert"].forEach(id => {
      const el = document.getElementById(id);
      if (el) {
        el.style.transition = "opacity 0.8s ease";
        el.style.opacity = "0";
        setTimeout(() => el.remove(), 800);
      }
    });
  }, 5000);
});


 const fullText = "I'm a Computer Science graduate and passionate Software Engineer who builds smart, user-centric solutions. Whether it's backend logic, frontend design, or full-stack systems, I bring ideas to life with clean code and a creative mind.";

 let index = 0;
 const speed = 35; // typing speed in ms
 const target = document.getElementById("typed-text");

 function typeWriter() {
   if (index < fullText.length) {
     target.innerHTML += fullText.charAt(index);
     index++;
     setTimeout(typeWriter, speed);
   }
 }

 window.addEventListener("load", typeWriter);



