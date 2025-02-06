document.addEventListener("DOMContentLoaded", () => {
    const slides = [
        {
            image: "url('images/background3.jpg')",
            title: "إنضم معنا",
            text: "نتطلع للمساهمة الفعالة في دفع المسيرة التقنية نحو التميز في المنطقة، ورفع مستوى القدرات والمهارات التقنية لأفراد المنطقة، ونشر ثقافة العطاء الرقمي",
            button: "التسجيل"
        },
        {
            image: "url('images/background2.jpg')",
            title: "جمعية القصيم التقنية",
            text: "جمعية غير ربحية ، تهدف إلى نشر الوعي الرقمي وإثراء المحتوى التقني و جمع المهتمين بالتقنية في منطقة القصيم",
            button: "إقرأ المزيد"
        }
    ];

    let currentIndex = 0;
    const mainDiv = document.querySelector(".mainDivs");
    const title = mainDiv.querySelector("h1");
    const paragraph = mainDiv.querySelector("p");
    const button = mainDiv.querySelector("a");
    const dots = document.querySelectorAll(".dot");

    function updateSlide(index) {
        // Change background instantly
        mainDiv.style.backgroundImage = slides[index].image;

        // Fade out text
        title.style.opacity = "0";
        paragraph.style.opacity = "0";
        button.style.opacity = "0";

        setTimeout(() => {
            // Change text
            title.textContent = slides[index].title;
            paragraph.textContent = slides[index].text;
            button.textContent = slides[index].button;

            // Fade-in text
            title.style.opacity = "1";
            paragraph.style.opacity = "1";
            button.style.opacity = "1";
        }, 400); // Wait for fade-out before updating text

        // Highlight active dot
        dots.forEach(dot => dot.classList.remove("active"));
        dots[index].classList.add("active");
    }

    function nextSlide() {
        currentIndex = (currentIndex + 1) % slides.length;
        updateSlide(currentIndex);
    }

    dots.forEach((dot, index) => dot.addEventListener("click", () => {
        currentIndex = index;
        updateSlide(index);
        restartInterval();
    }));

    function restartInterval() {
        clearInterval(interval);
        interval = setInterval(nextSlide, 4000);
    }

    let interval = setInterval(nextSlide, 4000);
    updateSlide(currentIndex);
});


  document.addEventListener("DOMContentLoaded", () => {
    const counters = document.querySelectorAll(".nums h3[data-target]");
    const maxTarget = Math.max(...Array.from(counters).map(counter => +counter.dataset.target)); // Get max target
    const duration = 2000;

    counters.forEach(counter => {
        const target = +counter.dataset.target;
        const increment = target / (duration / 10);
        let count = 0;

        const updateCount = () => {
            if (count < target) {
                count += increment;
                counter.textContent = Math.floor(count);
                setTimeout(updateCount, 5);
            } else {
                counter.textContent = target;
            }
        };

        updateCount();
    });
  });