const menuIcon = document.querySelector(".menu-icon");
const navLinks = document.querySelector(".nav-links");

menuIcon.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});


// Appointment JS.
// ✅ Initialize EmailJS
(function () {
  emailjs.init("ThVkSXfJo4VKHpwdj"); // Replace with your actual Public Key from EmailJS
})();

// Handle form submission
document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("appointment-form");

  form.addEventListener("submit", function (e) {
    e.preventDefault(); // Stop page reload

    // Send form data via EmailJS
    emailjs.sendForm("service_sej7teo", "template_xtxcmzj", form).then(
      function () {
        alert(
          "✅ Appointment request made! Please check your email for confirmation."
        );
        form.reset(); 
      },
      function (error) {
        console.error("EmailJS error:", error);
        alert("❌ Failed to send appointment. Please try again later.");
      }
    );
  });
});
