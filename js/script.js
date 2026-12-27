// Semere Legesse portfolio interactions

// Update the greeting based on the visitor's local time.
const greetingElement = document.getElementById("greeting");
if (greetingElement) {
  const hour = new Date().getHours();
  let greeting = "Hello, welcome to my portfolio.";
  if (hour < 12) greeting = "Good morning, welcome to my portfolio.";
  else if (hour < 18) greeting = "Good afternoon, welcome to my portfolio.";
  else greeting = "Good evening, welcome to my portfolio.";
  greetingElement.textContent = greeting;
}

// Update the copyright year automatically.
const yearElement = document.getElementById("currentYear");
if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

// Dark mode / light mode toggle.
const themeToggle = document.getElementById("themeToggle");
if (themeToggle) {
  themeToggle.addEventListener("click", function () {
    document.body.classList.toggle("dark-mode");
    const darkModeIsOn = document.body.classList.contains("dark-mode");
    themeToggle.textContent = darkModeIsOn ? "☀" : "☾";
    themeToggle.setAttribute("aria-label", darkModeIsOn ? "Switch to light mode" : "Switch to dark mode");
  });
}

// Client-side contact form validation.
const contactForm = document.getElementById("contactForm");
const formFeedback = document.getElementById("formFeedback");

if (contactForm && formFeedback) {
  contactForm.addEventListener("submit", function (event) {
    // Stop the browser from reloading the page.
    event.preventDefault();

    const fullName = document.getElementById("fullName").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    formFeedback.className = "form-feedback";

    if (!fullName || !email || !message) {
      formFeedback.textContent = "Please complete all fields before submitting.";
      formFeedback.classList.add("error");
      return;
    }

    if (!emailPattern.test(email)) {
      formFeedback.textContent = "Please enter a valid email address.";
      formFeedback.classList.add("error");
      return;
    }

    // This is a front-end demonstration; no message is sent to a server.
    formFeedback.textContent = "Thank you! Your details passed validation. Please use the email link to send your message.";
    formFeedback.classList.add("success");
    contactForm.reset();
  });
}
