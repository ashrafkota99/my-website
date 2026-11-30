
//  1. Update Year Automatically
        document.getElementById('year').textContent = new Date().getFullYear();


let myForm = document.getElementById("contactForm");
        let msg = document.getElementById("successMsg");

//  1. Update Year Automatically
        document.getElementById('year').textContent = new Date().getFullYear();


let myForm = document.getElementById("contactForm");
        let msg = document.getElementById("successMsg");

        // myForm.addEventListener("submit", function (event) {
        //     event.preventDefault();
        //     msg.textContent = "Message Sent Successfully! ✅ I will reply soon.";
        //     msg.style.color = "green";
        //     msg.style.fontWeight = "bold";
        //     myForm.reset();
        // });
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

// Day 22 - Send form without leaving site
const contactForm = document.getElementById('contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const sendBtn = document.getElementById('send-btn');
        const successMsg = document.getElementById('form-success');
        const errorMsg = document.getElementById('form-error');

        sendBtn.textContent = 'Sending...';
        sendBtn.disabled = true;
        successMsg.style.display = 'none';
        errorMsg.style.display = 'none';

        const formData = new FormData(contactForm);
        const data = Object.fromEntries(formData);

        try {
            const response = await fetch('https://formsubmit.co/ajax/ashrafkota99@gmail.com', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
                body: JSON.stringify(data)
            });

            if (response.ok) {
                successMsg.style.display = 'block';
                contactForm.reset();
                sendBtn.textContent = 'Sent ✅';
            } else {
                errorMsg.style.display = 'block';
                sendBtn.textContent = 'Send';
            }
        } catch (err) {
            errorMsg.style.display = 'block';
            sendBtn.textContent = 'Send';
        }

        setTimeout(() => {
            sendBtn.disabled = false;
            if (sendBtn.textContent === 'Sent ✅') sendBtn.textContent = 'Send';
        }, 3000);
    });
}
        // myForm.addEventListener("submit", function (event) {
        //     event.preventDefault();
        //     msg.textContent = "Message Sent Successfully! ✅ I will reply soon.";
        //     msg.style.color = "green";
        //     msg.style.fontWeight = "bold";
        //     myForm.reset();
        // });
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

