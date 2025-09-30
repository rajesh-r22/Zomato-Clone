// Animate placeholder text in search bar (typing effect)
const input = document.querySelector("main input");
const placeholders = [
  "Search for restaurants...",
  "Search for cuisine...",
  "Search for a dish..."
];
let index = 0;

function changePlaceholder() {
  input.setAttribute("placeholder", placeholders[index]);
  index = (index + 1) % placeholders.length;
}
setInterval(changePlaceholder, 3000);

// Smooth scroll effect for navigation links
document.querySelectorAll("header ul li a").forEach(link => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
});

// Small animation on logo click
document.querySelector(".logo img").addEventListener("click", () => {
  document.querySelector(".logo img").classList.add("spin");
  setTimeout(() => {
    document.querySelector(".logo img").classList.remove("spin");
  }, 1000);
});

// Add CSS spin effect dynamically
const style = document.createElement("style");
style.innerHTML = `
  .spin {
    animation: spin 1s linear;
  }
  @keyframes spin {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
  }
`;
document.head.appendChild(style);
