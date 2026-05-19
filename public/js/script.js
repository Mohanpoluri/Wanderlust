// Bootstrap Validation

(() => {
  'use strict';

  const forms =
    document.querySelectorAll('.needs-validation');

  Array.from(forms).forEach(form => {

    form.addEventListener('submit', event => {

      if (!form.checkValidity()) {

        event.preventDefault();
        event.stopPropagation();
      }

      form.classList.add('was-validated');

    }, false);

  });

})();


// Navbar Hide / Show on Scroll
const navbar =
  document.querySelector(".navbar");

let lastScroll = 0;

window.addEventListener("scroll", () => {

  const currentScroll =
    window.pageYOffset;

  // Scroll Down
  if (currentScroll > lastScroll) {

    navbar.style.top = "-120px";

  }

  // Scroll Up
  else {

    navbar.style.top = "20px";
  }

  lastScroll = currentScroll;
});

  const filters = document.querySelectorAll(".filters");

  filters.forEach((filter) => {
    filter.addEventListener("click", () => {

      // Remove active from all
      filters.forEach((f) => {
        f.classList.remove("active");
      });

      // Add active to clicked one
      filter.classList.add("active");

    });
  });
