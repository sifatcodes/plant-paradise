/* ======================
   Navbar Toggle (Mobile)
====================== */
// Mobile menu toggle
const mobileMenuBtn = document.getElementById("mobile-menu-btn");
const mobileMenu = document.getElementById("mobile-menu");
const mobileMenuClose = document.getElementById("mobile-menu-close");
const mobileLinks = document.querySelectorAll(".mobile-link");

if (mobileMenuBtn && mobileMenu) {
  // Open mobile menu
  mobileMenuBtn.addEventListener("click", () => {
    mobileMenu.classList.toggle("-translate-x-full");
    mobileMenu.classList.toggle("translate-x-0");
  });

  // Close mobile menu with X button
  if (mobileMenuClose) {
    mobileMenuClose.addEventListener("click", () => {
      mobileMenu.classList.add("-translate-x-full");
      mobileMenu.classList.remove("translate-x-0");
    });
  }

  // Close mobile menu when clicking a link
  mobileLinks.forEach(link => {
    link.addEventListener("click", () => {
      mobileMenu.classList.add("-translate-x-full");
      mobileMenu.classList.remove("translate-x-0");
    });
  });

  // Automatically close menu when resizing to desktop
  window.addEventListener("resize", () => {
    if (window.innerWidth >= 1024) {
      mobileMenu.classList.add("-translate-x-full");
      mobileMenu.classList.remove("translate-x-0");
    }
  });
}


/* ======================
   Scroll to Top Button
====================== */
const scrollBtn = document.createElement("button");
scrollBtn.textContent = "↑";
scrollBtn.classList.add("scroll-to-top");
document.body.appendChild(scrollBtn);

window.addEventListener("scroll", () => {
  if (window.scrollY > 300) {
    scrollBtn.style.display = "block";
  } else {
    scrollBtn.style.display = "none";
  }
});

scrollBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// Home page
// ====== Home Page Sale Countdown ======
const countdownEl = document.querySelector(".countdown-timer");
if (countdownEl) {
  const daysEl = countdownEl.querySelector(".days");
  const hoursEl = countdownEl.querySelector(".hours");
  const minutesEl = countdownEl.querySelector(".minutes");
  const secondsEl = countdownEl.querySelector(".seconds");

 const saleEndDate = new Date("2025-09-22T23:59:59");
  saleEndDate.setDate(saleEndDate.getDate() + 30); // 30-day sale

  const updateCountdown = () => {
    const now = new Date();
    const diff = saleEndDate - now;

    if (diff <= 0) {
      countdownEl.textContent = "Offer Expired!";
      return;
    }

    const days = Math.floor(diff / (1000*60*60*24));
    const hours = Math.floor((diff % (1000*60*60*24)) / (1000*60*60));
    const minutes = Math.floor((diff % (1000*60*60)) / (1000*60));
    const seconds = Math.floor((diff % (1000*60)) / 1000);
    

    daysEl.textContent = String(days).padStart(2,"0");
    hoursEl.textContent = String(hours).padStart(2,"0");
    minutesEl.textContent = String(minutes).padStart(2,"0");
    secondsEl.textContent = String(seconds).padStart(2,"0");
  };

  updateCountdown();
  setInterval(updateCountdown, 1000);
}




// sale-plants.js

const countdowns = document.querySelectorAll(".product-countdown");

countdowns.forEach(cd => {
  const daysEl = cd.querySelector(".days");
  const hoursEl = cd.querySelector(".hours");
  const minutesEl = cd.querySelector(".minutes");
  const secondsEl = cd.querySelector(".seconds");

  const saleEnd = new Date();
  saleEnd.setDate(saleEnd.getDate() + 30); // 30-day sale

  const updateCountdown = () => {
    const now = new Date();
    const diff = saleEnd - now;

    if(diff <= 0){
      cd.textContent = "Offer Expired!";
      return;
    }

    const days = Math.floor(diff / (1000*60*60*24));
    const hours = Math.floor((diff % (1000*60*60*24)) / (1000*60*60));
    const minutes = Math.floor((diff % (1000*60*60)) / (1000*60));
    const seconds = Math.floor((diff % (1000*60)) / 1000);

    daysEl.textContent = String(days).padStart(2,"0");
    hoursEl.textContent = String(hours).padStart(2,"0");
    minutesEl.textContent = String(minutes).padStart(2,"0");
    secondsEl.textContent = String(seconds).padStart(2,"0");
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);
});



// About page


/* ======================
   Product Filters
====================== */
// Scroll reveal for product cards
document.addEventListener("DOMContentLoaded", () => {
  const cards = document.querySelectorAll(".product-card");

  function revealCards() {
    const triggerBottom = window.innerHeight * 0.85;
    cards.forEach(card => {
      const cardTop = card.getBoundingClientRect().top;
      if (cardTop < triggerBottom) {
        card.classList.add("show");
      }
    });
  }

  window.addEventListener("scroll", revealCards);
  revealCards();
});

// product-all.js
// Scroll reveal animation for product cards
document.addEventListener("DOMContentLoaded", () => {
  const cards = document.querySelectorAll(".product-card");

  function revealCards() {
    const triggerBottom = window.innerHeight * 0.85;
    cards.forEach(card => {
      const cardTop = card.getBoundingClientRect().top;
      if (cardTop < triggerBottom) {
        card.classList.add("show");
      }
    });
  }

  window.addEventListener("scroll", revealCards);
  revealCards();
});


// product-indoor.js
// Scroll reveal for indoor product cards
document.addEventListener("DOMContentLoaded", () => {
  const cards = document.querySelectorAll(".product-card");

  function revealCards() {
    const triggerBottom = window.innerHeight * 0.85;
    cards.forEach(card => {
      const cardTop = card.getBoundingClientRect().top;
      if (cardTop < triggerBottom) {
        card.classList.add("show");
      }
    });
  }

  window.addEventListener("scroll", revealCards);
  revealCards();
});


// product-outdoor.js
// Scroll reveal for outdoor product cards
document.addEventListener("DOMContentLoaded", () => {
  const cards = document.querySelectorAll(".product-card");

  function revealCards() {
    const triggerBottom = window.innerHeight * 0.85;
    cards.forEach(card => {
      const cardTop = card.getBoundingClientRect().top;
      if (cardTop < triggerBottom) {
        card.classList.add("show");
      }
    });
  }

  window.addEventListener("scroll", revealCards);
  revealCards();
});


// product-bonsai.js
// Scroll reveal for bonsai product cards
document.addEventListener("DOMContentLoaded", () => {
  const cards = document.querySelectorAll(".product-card");

  function revealCards() {
    const triggerBottom = window.innerHeight * 0.85;
    cards.forEach(card => {
      const cardTop = card.getBoundingClientRect().top;
      if (cardTop < triggerBottom) {
        card.classList.add("show");
      }
    });
  }

  window.addEventListener("scroll", revealCards);
  revealCards();
});


// product-succulents.js
// Scroll reveal for succulent product cards
document.addEventListener("DOMContentLoaded", () => {
  const cards = document.querySelectorAll(".product-card");

  function revealCards() {
    const triggerBottom = window.innerHeight * 0.85;
    cards.forEach(card => {
      const cardTop = card.getBoundingClientRect().top;
      if (cardTop < triggerBottom) {
        card.classList.add("show");
      }
    });
  }

  window.addEventListener("scroll", revealCards);
  revealCards();
});


// product-airpurifying.js
// Scroll reveal for air purifying product cards
document.addEventListener("DOMContentLoaded", () => {
  const cards = document.querySelectorAll(".product-card");

  function revealCards() {
    const triggerBottom = window.innerHeight * 0.85;
    cards.forEach(card => {
      const cardTop = card.getBoundingClientRect().top;
      if (cardTop < triggerBottom) {
        card.classList.add("show");
      }
    });
  }

  window.addEventListener("scroll", revealCards);
  revealCards();
});



// services page

// Scroll reveal animation for service cards
document.addEventListener("DOMContentLoaded", () => {
  const cards = document.querySelectorAll(".service-card");

  function revealOnScroll() {
    const triggerBottom = window.innerHeight * 0.8;
    cards.forEach(card => {
      const cardTop = card.getBoundingClientRect().top;
      if (cardTop < triggerBottom) {
        card.classList.add("show");
      }
    });
  }

  window.addEventListener("scroll", revealOnScroll);
  revealOnScroll();
});




// pests
// Fade-in effect for pest sections
document.addEventListener("DOMContentLoaded", () => {
  const pests = document.querySelectorAll(".pest");

  const fadeInOnScroll = () => {
    const triggerBottom = window.innerHeight * 0.85;

    pests.forEach(pest => {
      const pestTop = pest.getBoundingClientRect().top;

      if (pestTop < triggerBottom) {
        pest.classList.add("show");
      }
    });
  };

  window.addEventListener("scroll", fadeInOnScroll);
  fadeInOnScroll();
});

// indoor page
// Smooth scroll effect when clicking anchor links
document.addEventListener("DOMContentLoaded", () => {
  const links = document.querySelectorAll("a[href^='#']");
  for (let link of links) {
    link.addEventListener("click", function(e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute("href"));
      if (target) {
        window.scrollTo({
          top: target.offsetTop - 50,
          behavior: "smooth"
        });
      }
    });
  }
});

// watering page
// Fade-in animation for each section
document.addEventListener("DOMContentLoaded", () => {
  const sections = document.querySelectorAll(".water-section");

  const showOnScroll = () => {
    const triggerBottom = window.innerHeight * 0.85;

    sections.forEach(section => {
      const sectionTop = section.getBoundingClientRect().top;
      if (sectionTop < triggerBottom) {
        section.classList.add("visible");
      }
    });
  };

  window.addEventListener("scroll", showOnScroll);
  showOnScroll();
});


/* ======================
   Auto Scroll Reviews (Home)
====================== */
const reviewContainer = document.querySelector(".review-container");
if (reviewContainer) {
  let scrollAmount = 0;
  setInterval(() => {
    scrollAmount += 260;
    if (scrollAmount >= reviewContainer.scrollWidth) {
      scrollAmount = 0;
    }
    reviewContainer.scrollTo({ left: scrollAmount, behavior: "smooth" });
  }, 3000);
}



/* ======================
   Extra: Scroll Animations
====================== */
const faders = document.querySelectorAll(".fade-in");

const appearOptions = {
  threshold: 0.2,
  rootMargin: "0px 0px -50px 0px"
};

const appearOnScroll = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add("appear");
    observer.unobserve(entry.target);
  });
}, appearOptions);

faders.forEach((fader) => {
  appearOnScroll.observe(fader);
});
