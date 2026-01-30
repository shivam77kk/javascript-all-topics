document.addEventListener("DOMContentLoaded", () => {
  const title = document.getElementById("title");
  const btn = document.getElementById("btn");

  if (!title || !btn) return;

  title.textContent = "JS Loaded";

  btn.addEventListener("mousemove", () => {
    title.textContent = "Clicked!";
    title.style.color = "blue";
  });
});