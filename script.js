const hamburger= document.getElementById("hamburger");
const navbar=document.getElementById("navbar");

hamburger.addEventListener("click",() => {
    navbar.classList.toggle("active");
    hamburger.classList.toggle("active"); // make lines rotate
});

let cartCount = 0;
const badge = document.querySelector('.cart-badge');

// Inside your button click listener:
cartCount++;
badge.innerText = cartCount;