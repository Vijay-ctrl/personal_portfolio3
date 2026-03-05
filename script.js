document.addEventListener("DOMContentLoaded", () => {

   console.log("Portfolio Loaded Successfully");

   const toggleBtn = document.getElementById("darkModeToggle");

   if (localStorage.getItem("darkMode") === "enabled") {
      document.body.classList.add("dark");
   }

   toggleBtn.addEventListener("click", () => {

      document.body.classList.toggle("dark");

      if (document.body.classList.contains("dark")) {
         localStorage.setItem("darkMode", "enabled");
      } else {
         localStorage.setItem("darkMode", "disabled");
      }

   });

   const navLinks = document.querySelectorAll("nav a");

   navLinks.forEach(link => {

      link.addEventListener("click", function (e) {

         const targetId = this.getAttribute("href");

         if (targetId.startsWith("#")) {

            e.preventDefault();

            const section = document.querySelector(targetId);

            section.scrollIntoView({
               behavior: "smooth"
            });

         }

      });

   });

   const revealElements = document.querySelectorAll(".reveal");

   const revealOnScroll = () => {

      const windowHeight = window.innerHeight;

      revealElements.forEach(el => {

         const elementTop = el.getBoundingClientRect().top;

         if (elementTop < windowHeight - 100) {
            el.classList.add("active");
         }

      });

   };

   window.addEventListener("scroll", revealOnScroll);

   const form = document.getElementById("contactForm");

   form.addEventListener("submit", (event) => {

      event.preventDefault();

      const name = document.getElementById("name").value.trim();
      const email = document.getElementById("email").value.trim();
      const message = document.getElementById("message").value.trim();

      if (name === "") {
         alert("Please enter your name");
         return;
      }

      if (!email.includes("@")) {
         alert("Please enter a valid email");
         return;
      }

      if (message.length < 10) {
         alert("Message must be at least 10 characters");
         return;
      }

      alert("Message sent successfully!");

      form.reset();

   });

   const topBtn = document.getElementById("topBtn");

   window.addEventListener("scroll", () => {

      if (window.scrollY > 300) {
         topBtn.style.display = "block";
      } else {
         topBtn.style.display = "none";
      }

   });

   topBtn.addEventListener("click", () => {

      window.scrollTo({
         top: 0,
         behavior: "smooth"
      });

   });

});