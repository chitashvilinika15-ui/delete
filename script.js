const dropdowns = document.querySelectorAll(".dropdown");

dropdowns.forEach(drop => {

drop.addEventListener("click", () => {

const menu = drop.querySelector(".menu");

menu.classList.toggle("open");

});

});