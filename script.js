        // Wait until the HTML page has loaded before selecting elements.
        document.addEventListener("DOMContentLoaded", () => {

            // 1. INTERESTED BUTTONS
            // Show the visitor which item they selected before they reach the newsletter.
            const interestButtons = document.querySelectorAll(".interest-btn");
            const newsletterHeading = document.querySelector(".newsletter h2");
            const newsletterDescription = document.querySelector(".newsletter > p");

            interestButtons.forEach((button) => {
                button.addEventListener("click", () => {
                    const productCard = button.closest(".product-card");
                    const productName = productCard.querySelector("h3").textContent;

                    newsletterHeading.textContent = "Interested in " + productName + "?";
                    newsletterDescription.textContent =
                        "Leave your email below to receive updates about this item.";
                });
            });

            // 2. NEWSLETTER FORM
            // This is a front-end demo: it displays a message but does not save or send emails.
            const newsletterForm = document.querySelector("#newsletter-form");
            const emailInput = document.querySelector("#newsletter-email");
            const newsletterMessage = document.querySelector("#newsletter-message");

            newsletterForm.addEventListener("submit", (event) => {
                event.preventDefault();

                if (!emailInput.checkValidity()) {
                    newsletterMessage.textContent = "Please enter a valid email address.";
                    newsletterMessage.className = "form-message error";
                    emailInput.focus();
                    return;
                }

                newsletterMessage.textContent =
                    "Thank you for joining RELOOP! This demo has received your form.";
                newsletterMessage.className = "form-message success";
                newsletterForm.reset();
            });

            // 3. SCROLL REVEAL ANIMATIONS
            const revealElements = document.querySelectorAll(
                ".product-card, .step, .stat, .repair > div, .repair > img"
            );

            if ("IntersectionObserver" in window) {
                revealElements.forEach((element) => {
                    element.classList.add("js-reveal");
                });

                const revealObserver = new IntersectionObserver((entries, observer) => {
                    entries.forEach((entry) => {
                        if (entry.isIntersecting) {
                            entry.target.classList.add("is-visible");
                            observer.unobserve(entry.target);
                        }
                    });
                }, {
                    threshold: 0.12
                });

                revealElements.forEach((element) => revealObserver.observe(element));
            }

            // 4. ACTIVE NAVIGATION LINK
            const pageSections = document.querySelectorAll(
                "#home, #marketplace, #how, #repair"
            );
            const navLinks = document.querySelectorAll("nav ul a");

            if ("IntersectionObserver" in window) {
                const sectionObserver = new IntersectionObserver((entries) => {
                    entries.forEach((entry) => {
                        if (entry.isIntersecting) {
                            navLinks.forEach((link) => {
                                const isActive = link.getAttribute("href") ===
                                    "#" + entry.target.id;

                                link.classList.toggle("active", isActive);

                                if (isActive) {
                                    link.setAttribute("aria-current", "location");
                                } else {
                                    link.removeAttribute("aria-current");
                                }
                            });
                        }
                    });
                }, {
                    rootMargin: "-35% 0px -55% 0px"
                });

                pageSections.forEach((section) => sectionObserver.observe(section));
            }

            // 5. AUTOMATIC COPYRIGHT YEAR
            document.querySelector("#current-year").textContent =
                new Date().getFullYear();
        });