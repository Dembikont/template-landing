const burger_menu = document.querySelector('.burger-menu');
const header = document.querySelector('.header')

burger_menu.addEventListener('click', function() {
    header.classList.toggle('open');
})
new Swiper(".swiper", {
    slidesPerView: "auto",
    centeredSlides: true,
    spaceBetween: 80,
    loop: false,
    initialSlide: 0,
    pagination: {
        el: ".swiper-pagination",
        clickable: true,
    },
    
});

