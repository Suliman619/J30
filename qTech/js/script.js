function toggleSlide() {
    var panel = document.getElementById('slidePanel');
    var innerBtn = document.querySelector(".toggle-btn");
    var currentLeft = panel.style.left;
    var header = document.querySelector("header");
    
    if(header.classList.contains("fixed-header")){
        if (currentLeft === '0px') {
            panel.style.left = '-34%'; // Slide out
            innerBtn.innerHTML = '<i class="fa-solid fa-bars"></i>';
        } else {
            panel.style.left = '0'; // Slide in
            innerBtn.innerHTML = '<i class="fa-solid fa-xmark"></i>';
        }
    }else{}
}