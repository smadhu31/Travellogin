/* script.js - WanderWorld Travels */

function $(sel) {
  return document.querySelector(sel);
}

// Login Function
function initLogin() {
  const form = $("#loginForm");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const email = $("#email").value.trim();
    const password = $("#password").value.trim();

    // Valid email format check
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (emailPattern.test(email) && password !== "") {
      localStorage.setItem("wanderworld_session", "active");
      window.location.href = "home.html";
    } else {
      const err = $("#errorMsg");
      if (err) {
        err.textContent = "Please enter a valid Email and Password.";
      } else {
        alert("Please enter a valid Email and Password.");
      }
    }
  });
}

// Contact Form
function initContactForm() {
  const form = $("#contactForm");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("Message sent successfully!");
    form.reset();
  });
}

// Protect Home Page
function guardAuth() {
  const protectedPages = ["home.html"];
  const page = location.pathname.split("/").pop();

  if (protectedPages.includes(page)) {
    if (localStorage.getItem("wanderworld_session") !== "active") {
      window.location.href = "index.html";
    }
  }
}

document.addEventListener("DOMContentLoaded", () => {
  initLogin();
  initContactForm();
  guardAuth();
});