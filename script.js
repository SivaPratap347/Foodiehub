const searchButton = document.querySelector("button");
const searchInput = document.querySelector("input");
const restaurantCards = document.querySelectorAll(".restaurant-card");

searchButton.addEventListener("click", function () {
    const searchValue = searchInput.value.toLowerCase().trim();

    restaurantCards.forEach(function (card) {
        const restaurantName = card.textContent.toLowerCase();

        if (restaurantName.includes(searchValue)) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });
});
