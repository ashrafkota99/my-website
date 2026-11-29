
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
        // Day 15 - Dark Mode with Save
const darkBtn = document.getElementById('dark-mode-btn');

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

        // Day 16 - Back to Top
        const backToTopBtn = document.getElementById('back-to-top');

// 1. لما تعمل Scroll، اظهر الزرار أو اخفيه
    window.addEventListener('scroll', function() {
    if (window.scrollY > 300) {
        backToTopBtn.style.display = 'block';
    } else {
        backToTopBtn.style.display = 'none';
    }
});

// 2. لما تدوس عليه، اطلع فوق بنعومة
        backToTopBtn.addEventListener('click', function() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Day 17 - Hamburger Menu
const menuBtn = document.getElementById('menu-btn');
const navLinks = document.getElementById('nav-links');

if (menuBtn) {
    menuBtn.addEventListener('click', function() {
        navLinks.classList.toggle('show');
    });

    // لما تدوس على لينك، اقفل القايمة
    navLinks.querySelectorAll('a').forEach(function(link) {
        link.addEventListener('click', function() {
            navLinks.classList.remove('show');
        });
    });
}
