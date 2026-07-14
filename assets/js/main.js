// ======================================
// Mobile Navigation (Future Ready)
// ======================================

console.log("Airbnb UI Loaded");

// ======================================
// Active Category
// ======================================

const categories = document.querySelectorAll(".category");

categories.forEach(category => {

    category.addEventListener("click", () => {

        categories.forEach(item => item.classList.remove("active"));

        category.classList.add("active");

    });

});