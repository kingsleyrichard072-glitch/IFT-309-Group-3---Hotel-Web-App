// AUREVIA HOTEL - CONTACT PAGE JAVASCRIPT

document.addEventListener("DOMContentLoaded", function () {

    // INTERACTIVE FAQ SECTION

    const faqItems = document.querySelectorAll(".faq-item");

    faqItems.forEach(function (item) {

        const question = item.querySelector("h3");
        const answer = item.querySelector("p");

        // Hide answers initially
        answer.style.display = "none";

        // Make questions clickable
        question.style.cursor = "pointer";

        question.addEventListener("click", function () {

            // Close other answers
            faqItems.forEach(function (otherItem) {

                if (otherItem !== item) {
                    otherItem.querySelector("p").style.display = "none";
                }

            });

            // Show or hide selected answer
            if (answer.style.display === "none") {
                answer.style.display = "block";
            } else {
                answer.style.display = "none";
            }

        });

    });


    // CURRENT YEAR IN FOOTER

    const copyright = document.querySelector(".copyright");

    if (copyright) {
        copyright.innerHTML =
            "&copy; " + new Date().getFullYear() +
            " Aurevia Hotel. All Rights Reserved.";
    }

});
