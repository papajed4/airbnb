// ======================================
// Favorite Button
// ======================================

const favorites = document.querySelectorAll(".favorite");

favorites.forEach(button => {

    button.addEventListener("click", () => {

        const icon = button.querySelector("i");

        if(icon.classList.contains("fa-regular")){

            icon.classList.remove("fa-regular");
            icon.classList.add("fa-solid");

            icon.style.color = "#FF385C";

        }else{

            icon.classList.remove("fa-solid");
            icon.classList.add("fa-regular");

            icon.style.color = "";

        }

    });

});