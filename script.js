 
const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

// Mobil menyu
menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");

  menuToggle.textContent = isOpen ? "✕" : "☰";
});

// Menyu linklarini bosganda yopish
nav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuToggle.textContent = "☰";
  });
});

// Sahifa yuklanganda
document.addEventListener("DOMContentLoaded", () => {
  console.log("FLOWFRAME website ishga tushdi!");
});
