document.addEventListener("DOMContentLoaded", function () {
  var navToggle = document.querySelector("[data-nav-toggle]");
  var navMenu = document.querySelector("[data-nav-menu]");
  if (navToggle && navMenu) {
    navToggle.addEventListener("click", function () {
      var isOpen = navMenu.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
      navToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
    });
  }

  var faqButtons = document.querySelectorAll("[data-faq-button]");
  faqButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      var item = button.closest(".faq-item");
      if (!item) return;
      var willOpen = !item.classList.contains("open");
      document.querySelectorAll(".faq-item.open").forEach(function (openItem) {
        if (openItem !== item) openItem.classList.remove("open");
      });
      item.classList.toggle("open", willOpen);
    });
  });

  var copyButton = document.querySelector("[data-copy-email]");
  if (copyButton) {
    copyButton.addEventListener("click", function () {
      var email = copyButton.getAttribute("data-email");
      if (!email) return;
      navigator.clipboard.writeText(email).then(function () {
        copyButton.textContent = "Email copied";
        setTimeout(function () {
          copyButton.textContent = "Copy email";
        }, 2000);
      }).catch(function () {
        copyButton.textContent = "Copy failed";
        setTimeout(function () {
          copyButton.textContent = "Copy email";
        }, 2000);
      });
    });
  }
});
