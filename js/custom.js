// category slider start
$(".categorySlider").owlCarousel({
  loop: true,
  margin: 0,
  center: true,
  smartSpeed: 500,
  responsiveClass: true,
  nav: true,
  navText: [
    '<i class="fa-solid fa-angle-left"></i>',
    '<i class="fa-solid fa-angle-right"></i>',
  ],
  dots: true,
  responsive: {
    0: {
      items: 1,
    },
    576: {
      items: 1,
    },
    768: {
      items: 2,
    },
    1000: {
      items: 3,
    },
  },
});

// snippets slider start
$(".sniippetSlider").owlCarousel({
  loop: true,
  margin: 0,
  dots: true,
  dotsEach: true,
  smartSpeed: 500,
  responsiveClass: true,
  responsive: {
    0: {
      items: 1,
    },
    600: {
      items: 2,
    },
    1000: {
      items: 3,
    },
  },
});

// video slider start
$(".vdoSlider").owlCarousel({
  loop: true,
  margin: 0,
  dots: true,
  dotsEach: true,
  smartSpeed: 500,
  responsiveClass: true,
  responsive: {
    0: {
      items: 1,
    },
    600: {
      items: 2,
    },
    1000: {
      items: 3,
    },
  },
});

// VenoBox video start
new VenoBox({
  selector: ".my-video-links",
});
// VenoBox image start
new VenoBox({
  selector: ".my-image-links",
  numeration: true,
  infinigall: true,
  share: true,
  spinner: "rotating-plane",
});

// Swipper slider start
const swiper = new Swiper(".swiper", {
  // Optional parameters
  direction: "vertical",
  slidesPerView: "10", // auto dile shob slide width anujayi dekhabe
  spaceBetween: 0, // slide er majhe gap
  loop: true,

  // If we need pagination
  pagination: {
    el: ".swiper-pagination",
  },

  // Navigation arrows
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },

  // And if we need scrollbar
  scrollbar: {
    el: ".swiper-scrollbar",
  },
});
