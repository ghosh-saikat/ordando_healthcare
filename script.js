const menuToggle = document.getElementById("menuToggle");
const mobileMenu = document.getElementById("mobileMenu");

const hamburgerLines = menuToggle.querySelectorAll("span");

menuToggle.addEventListener("click", function () {
  const isOpen = mobileMenu.classList.toggle("hidden");

  menuToggle.setAttribute("aria-expanded", !isOpen);

  // Animate hamburger
  hamburgerLines[0].classList.toggle("translate-y-[7px]", !isOpen);
  hamburgerLines[0].classList.toggle("rotate-45", !isOpen);

  hamburgerLines[1].classList.toggle("opacity-0", !isOpen);

  hamburgerLines[2].classList.toggle("-translate-y-[7px]", !isOpen);
  hamburgerLines[2].classList.toggle("-rotate-45", !isOpen);

  menuToggle.setAttribute(
    "aria-label",
    isOpen ? "Open navigation menu" : "Close navigation menu",
  );
});

// Close menu after clicking a navigation link
document.querySelectorAll("#mobileMenu a").forEach(function (link) {
  link.addEventListener("click", function () {
    mobileMenu.classList.add("hidden");

    menuToggle.setAttribute("aria-expanded", "false");

    hamburgerLines.forEach(function (line) {
      line.classList.remove(
        "translate-y-[7px]",
        "-translate-y-[7px]",
        "rotate-45",
        "-rotate-45",
        "opacity-0",
      );
    });
  });
});

// Close menu when clicking outside
document.addEventListener("click", function (event) {
  if (
    !menuToggle.contains(event.target) &&
    !mobileMenu.contains(event.target)
  ) {
    mobileMenu.classList.add("hidden");

    menuToggle.setAttribute("aria-expanded", "false");

    hamburgerLines.forEach(function (line) {
      line.classList.remove(
        "translate-y-[7px]",
        "-translate-y-[7px]",
        "rotate-45",
        "-rotate-45",
        "opacity-0",
      );
    });
  }
});

// Close menu when switching to desktop
window.addEventListener("resize", function () {
  if (window.innerWidth >= 1024) {
    //1120
    mobileMenu.classList.add("hidden");

    menuToggle.setAttribute("aria-expanded", "false");

    hamburgerLines.forEach(function (line) {
      line.classList.remove(
        "translate-y-[7px]",
        "-translate-y-[7px]",
        "rotate-45",
        "-rotate-45",
        "opacity-0",
      );
    });
  }
});

///swiper
const testimonialSwiper = new Swiper(".testimonialSwiper", {
  slidesPerView: 1,
  spaceBetween: 16,
  loop: true,

  navigation: {
    nextEl: ".testimonial-next",
    prevEl: ".testimonial-prev",
  },

  pagination: {
    el: ".testimonial-pagination",
    clickable: true,
  },

  breakpoints: {
    640: {
      slidesPerView: 2,
      spaceBetween: 16,
    },

    1024: {
      slidesPerView: 3,
      spaceBetween: 16,
    },
  },
});
