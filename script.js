// MOBILE MENU TOGGLE

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

if (menuToggle) {
  menuToggle.addEventListener("click", () => {
    navMenu.classList.toggle("active");
  });

  navMenu.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("active");
    });
  });
}

// DARK MODE

const darkMode = document.getElementById("darkMode");
const THEME_KEY = "furnova-theme";

// Apply saved theme or system preference on page load
function initializeDarkMode() {
  const savedTheme = localStorage.getItem(THEME_KEY);
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  
  if (savedTheme === "dark" || (!savedTheme && prefersDark)) {
    document.body.classList.add("dark");
  } else {
    document.body.classList.remove("dark");
  }
}

// Initialize on page load
document.addEventListener("DOMContentLoaded", initializeDarkMode);

// Also initialize immediately in case DOM is already loaded
if (document.readyState !== "loading") {
  initializeDarkMode();
}

// Listen to system preference changes
window.matchMedia("(prefers-color-scheme: dark)").addListener((e) => {
  if (!localStorage.getItem(THEME_KEY)) {
    if (e.matches) {
      document.body.classList.add("dark");
    } else {
      document.body.classList.remove("dark");
    }
  }
});

// Toggle dark mode with localStorage persistence
darkMode.addEventListener("click", () => {
  const isDark = document.body.classList.toggle("dark");
  localStorage.setItem(THEME_KEY, isDark ? "dark" : "light");
});

// SHOPPING CART

let cartCount = 0;

const cartNumber = document.getElementById("cartCount");

const cartButtons = document.querySelectorAll(".add-cart");

cartButtons.forEach(button => {

    button.addEventListener("click", () => {

        cartCount++;

        cartNumber.textContent = cartCount;

        button.textContent = "Added ✓";

        setTimeout(() => {

            button.textContent = "Add to Cart +";

        }, 1500);

    });

});

// PRODUCT FILTERING

const filters = document.querySelectorAll(".filter");

const products = document.querySelectorAll(".product-card");

filters.forEach(filter => {

    filter.addEventListener("click", () => {

        filters.forEach(btn => btn.classList.remove("active"));

        filter.classList.add("active");

        const category = filter.dataset.filter;

        products.forEach(product => {

            if (category === "all" ||
                product.dataset.category === category) {

                product.style.display = "block";

            } else {

                product.style.display = "none";

            }

        });

    });

});

// WISHLIST

const wishlistButtons = document.querySelectorAll(".wishlist");

wishlistButtons.forEach(button => {

    button.addEventListener("click", () => {

        button.textContent =
            button.textContent === "♡" ? "♥" : "♡";

    });

});

// SEARCH BUTTON

document.getElementById("searchBtn").addEventListener("click", () => {

    const search = prompt("What furniture are you looking for?");

    if (search) {

        alert(`Searching for: ${search}`);

    }

});

