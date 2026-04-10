'use strict';



/**
 * Yums Cafe restaurant data
 */

const yumsCafe = {
  name: "Yums Cafe Ntinda",
  location: "Kiwatule Road, Kampala",
  phone: "0744 666000",
  hours: "Open daily, closes at 12:00 AM",
  owners: ["Nadim Ahmed", "Tapas Mandal"],
  services: ["All-you-can-eat", "Happy-hour food", "Private dining room"],
  description: "A stylish and vibrant restaurant blending international cuisine with Ugandan warmth — Italian, barbecue, Asian fusion, and local dishes.",

  menu: {
    drinks: [
      { name: "Thickshakes", price: 17000, variants: ["Chocolate", "Strawberry", "Oreo", "Blueberry"] },
      { name: "Mojitos", price: "15,000–17,000", variants: ["Classic", "Kiwi", "Pomegranate"] },
      { name: "Lemonades", price: 13000, variants: ["Classic", "Kiwi", "Peach", "Strawberry"] },
      { name: "Slushies", price: 13000, variants: ["Passion", "Pineapple & Mint"] },
      { name: "Coffee", price: 11000, variants: ["Cappuccino", "Iced Latte"] },
      { name: "Beetroot Juice", price: 13000 }
    ],
    chinese: [
      { name: "Chilli Prawns", price: 49000 },
      { name: "Bang Bang Chicken", price: 37000 },
      { name: "Chicken in Oyster Sauce", price: 37000 }
    ],
    pizzeria: [
      { name: "Chicken Supreme Pizza", price: 33000 },
      { name: "BBQ Chicken Pizza", price: 35000 },
      { name: "Beef Supreme Pizza", price: 33000 }
    ],
    charGrilled: [
      { name: "Half Chicken", price: 39000 },
      { name: "Chicken Malai Kebab", price: 37000 },
      { name: "Chicken Thighs", price: 37000 }
    ],
    continental: [
      { name: "BBQ Chicken Wings", price: 35000 },
      { name: "Whole Tilapia", price: 39000 },
      { name: "Goat Ribs", price: 37000 }
    ],
    asianFusion: [
      { name: "Chicken Dum Biryani", price: 37000 },
      { name: "Chicken Hakka Noodles", price: 35000 },
      { name: "Chicken Pesto Pasta", price: 33000 }
    ]
  }
};



/**
 * navbar toggle
 */

const navbar = document.querySelector("[data-navbar]");
const navbarLinks = document.querySelectorAll("[data-nav-link]");
const menuToggleBtn = document.querySelector("[data-menu-toggle-btn]");

menuToggleBtn.addEventListener("click", function () {
  navbar.classList.toggle("active");
  this.classList.toggle("active");
});

for (let i = 0; i < navbarLinks.length; i++) {
  navbarLinks[i].addEventListener("click", function () {
    navbar.classList.toggle("active");
    menuToggleBtn.classList.toggle("active");
  });
}



/**
 * header sticky & back to top
 */

const header = document.querySelector("[data-header]");
const backTopBtn = document.querySelector("[data-back-top-btn]");

window.addEventListener("scroll", function () {
  if (window.scrollY >= 100) {
    header.classList.add("active");
    backTopBtn.classList.add("active");
  } else {
    header.classList.remove("active");
    backTopBtn.classList.remove("active");
  }
});



/**
 * search box toggle
 */

const searchBtn = document.querySelector("[data-search-btn]");
const searchContainer = document.querySelector("[data-search-container]");
const searchSubmitBtn = document.querySelector("[data-search-submit-btn]");
const searchCloseBtn = document.querySelector("[data-search-close-btn]");

const searchBoxElems = [searchBtn, searchSubmitBtn, searchCloseBtn];

for (let i = 0; i < searchBoxElems.length; i++) {
  searchBoxElems[i].addEventListener("click", function () {
    searchContainer.classList.toggle("active");
    document.body.classList.toggle("active");
  });
}



/**
 * move cycle on scroll
 */

const deliveryBoy = document.querySelector("[data-delivery-boy]");

let deliveryBoyMove = -80;
let lastScrollPos = 0;

window.addEventListener("scroll", function () {

  let deliveryBoyTopPos = deliveryBoy.getBoundingClientRect().top;

  if (deliveryBoyTopPos < 500 && deliveryBoyTopPos > -250) {
    let activeScrollPos = window.scrollY;

    if (lastScrollPos < activeScrollPos) {
      deliveryBoyMove += 1;
    } else {
      deliveryBoyMove -= 1;
    }

    lastScrollPos = activeScrollPos;
    deliveryBoy.style.transform = `translateX(${deliveryBoyMove}px)`;
  }

});