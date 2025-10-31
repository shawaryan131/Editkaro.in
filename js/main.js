// Portfolio rendering
const portfolio = [
  { title: "Short Form Ad", type: "Ad", thumbnail: "asset/images/about-banner.jpg" },
  { title: "YouTube Vlog Edit", type: "Long Form", thumbnail: "asset/images/vlogedit.jpg" },
  { title: "Color Grading Sample", type: "Cinematic", thumbnail: "asset/images/colorgrading.jpg" },
  { title: "Reel Editing", type: "Shorts", thumbnail: "asset/images/reelediting.jpg" }
];

document.addEventListener("DOMContentLoaded", () => {
  const grid = document.getElementById("portfolio-grid");
  if (grid) {
    portfolio.forEach(item => {
      const div = document.createElement("div");
      div.className = "card";
      div.innerHTML = `
        <img src="${item.thumbnail}" alt="${item.title}">
        <h3>${item.title}</h3>
        <p>${item.type}</p>
      `;
      grid.appendChild(div);
    });
  }

  // Email subscription (test only)
  const form = document.getElementById("subscribe-form");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const email = document.getElementById("email").value;
      document.getElementById("msg").innerText = `Thanks for subscribing, ${email}!`;
      form.reset();
    });
  }
});
