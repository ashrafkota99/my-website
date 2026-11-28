
//  1. Update Year Automatically
        document.getElementById('year').textContent = new Date().getFullYear();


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
        });// Day 15 - Dark Mode with Save
        darkBtn = document.getElementById('dark-mode-btn');

// 1. لما الصفحة تفتح، شوف كان مختار ايه قبل كده
if (localStorage.getItem('theme') === 'dark') {
    document.body.classList.add('dark-mode');
}

// 2. لما يدوس على الزرار
darkBtn.addEventListener('click', function() {
    document.body.classList.toggle('dark-mode');

    // حفظ الاختيار
    if (document.body.classList.contains('dark-mode')) {
        localStorage.setItem('theme', 'dark');
    } else {
        localStorage.setItem('theme', 'light');
    }
});

        
