/*
Paulina Cardona
script.js
November 28, 2026
*/


//Hamburger menu function
function hamburger() {
    var menu = document.getElementById("menu-links");
    var logo = document.getElementById("PC-logo");
    if (menu.style.display === "block" && logo.style.display === "none") {
        menu.style.display = "none";  
        logo.style.display = "block";
    } else {
        menu.style.display = "block";
        logo.style.display = "none";
    }
}
//Function to display a promo code
function discount() {
    var promo = document.getElementById("special");
    promo.firstChild.nodeValue = "Promo Code: FLOWER24";
    promo.style.color = "#09e2ff";
    promo.style.fontSize = "2em";
}