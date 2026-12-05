(function () {
  const config = window.PORTFOLIO_CONFIG || {};
  const email = config.email || "YOUR_EMAIL_HERE";
  const emailButton = document.getElementById("email-button");
  if (emailButton) {
    emailButton.href = email.includes("YOUR_") ? "#contact" : `mailto:${email}`;
    if (email.includes("YOUR_")) emailButton.addEventListener("click", e => { e.preventDefault(); alert("Add your professional email in config.js before publishing this portfolio."); });
  }
  const github = document.getElementById("github-link");
  const linkedin = document.getElementById("linkedin-link");
  if (github) { github.href = config.github || "#"; if (!config.github || config.github.includes("YOUR_")) github.addEventListener("click", e => { e.preventDefault(); alert("Add your GitHub profile URL in config.js."); }); }
  if (linkedin) { linkedin.href = config.linkedin || "#"; if (!config.linkedin || config.linkedin.includes("YOUR_")) linkedin.addEventListener("click", e => { e.preventDefault(); alert("Add your LinkedIn profile URL in config.js."); }); }
  document.querySelectorAll("[data-repo]").forEach(link => {
    const url = config.repos && config.repos[link.dataset.repo];
    if (url) { link.href = url; link.target = "_blank"; link.rel = "noreferrer"; link.innerHTML = 'View repository <span>↗</span>'; }
    else { link.href = "#contact"; link.addEventListener("click", e => { e.preventDefault(); alert("Add the public repository URL in config.js. Only link code you are allowed to share."); }); }
  });
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav-links");
  if (toggle && nav) toggle.addEventListener("click", () => { const open = nav.classList.toggle("open"); toggle.setAttribute("aria-expanded", String(open)); });
  document.querySelectorAll(".nav-links a").forEach(a => a.addEventListener("click", () => { nav.classList.remove("open"); toggle?.setAttribute("aria-expanded", "false"); }));
  document.getElementById("year").textContent = new Date().getFullYear();
})();
