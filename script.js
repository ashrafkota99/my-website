        let myForm = document.getElementById("contactForm");
        let msg = document.getElementById("successMsg");

        myForm.addEventListener("submit", function (event) {
            event.preventDefault();
            msg.textContent = "Message Sent Successfully! ✅ I will reply soon.";
            msg.style.color = "green";
            msg.style.fontWeight = "bold";
            myForm.reset();
        });
        let darkBtn = document.getElementById("darkBtn");

        darkBtn.addEventListener("click", function () {
            document.body.classList.toggle("dark-mode");

            if (document.body.classList.contains("dark-mode")) {
                darkBtn.textContent = "☀️ Light Mode";
            } else {
                darkBtn.textContent = "🌙 Dark Mode";
            }
        });
        //  1. Update Year Automatically
        document.getElementById('year').textContent = new Date().getFullYear();
