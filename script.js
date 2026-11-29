
// ========================================
// PROJECT FILTERING
// ========================================

document.addEventListener("DOMContentLoaded", function () {

    // Get all project filter buttons
    const filterButtons =
        document.querySelectorAll(".filter-button");

    // Get all project cards
    const projectCards =
        document.querySelectorAll(".project-card");

    // Register click events
    filterButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            // Get the selected project category
            const selectedCategory = this.dataset.filter;

            // Remove active styling from all buttons
            filterButtons.forEach(function (filterButton) {

                filterButton.classList.remove("active");

                filterButton.setAttribute(
                    "aria-pressed",
                    "false"
                );

            });

            // Highlight the selected button
            this.classList.add("active");

            this.setAttribute("aria-pressed", "true");

            // Display matching projects
            projectCards.forEach(function (card) {

                const projectCategory =
                    card.dataset.category;

                if (
                    selectedCategory === "all" ||
                    selectedCategory === projectCategory
                ) {

                    card.hidden = false;

                } else {

                    card.hidden = true;

                }

            });

        });

    });

});
