document.addEventListener("DOMContentLoaded", function () {
  // Mobile navigation toggle
  var toggle = document.querySelector(".mobile-toggle");
  var navLinks = document.querySelector(".nav-links");
  if (toggle && navLinks) {
    toggle.addEventListener("click", function () {
      var isOpen = navLinks.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        navLinks.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Dynamic copyright year
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });

  // Consultation inquiry form handler
  var form = document.getElementById("inquiry-form");
  var successBox = document.getElementById("form-success");
  if (form && successBox) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      var name = document.getElementById("full-name").value.trim();
      var company = document.getElementById("company-name").value.trim();
      var email = document.getElementById("work-email").value.trim();
      var service = document.getElementById("service-interest").value;
      var message = document.getElementById("project-details").value.trim();
      var targetEmail = form.getAttribute("data-contact-email") || "contact@directlinecommerce.us";

      var subject = encodeURIComponent("Consulting Inquiry: " + service + " — " + (company || name));
      var bodyLines = [
        "Name: " + name,
        "Company: " + (company || "N/A"),
        "Email: " + email,
        "Service Interest: " + service,
        "",
        "Project Summary:",
        message
      ];
      var mailtoHref = "mailto:" + targetEmail + "?subject=" + subject + "&body=" + encodeURIComponent(bodyLines.join("\n"));

      successBox.innerHTML =
        "<strong>Inquiry prepared.</strong> Thank you, " +
        escapeHtml(name) +
        ". Click <a href=\"" +
        mailtoHref +
        "\">here to open this inquiry in your email client</a>, or write directly to <strong>" +
        escapeHtml(targetEmail) +
        "</strong>. We respond within one business day.";
      successBox.classList.add("is-visible");
      form.reset();
    });
  }

  function escapeHtml(str) {
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }
});
