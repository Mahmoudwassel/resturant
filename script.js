const navbar = document.querySelector(".nav-menu");
const openBtn = document.querySelector("#menu-open-button");
const closeBtn = document.querySelector("#menu-close-button");
const body = document.body;

openBtn.addEventListener("click", () => {
    navbar.classList.add("active");
    body.classList.add("menu-open");
});

closeBtn.addEventListener("click", () => {
    navbar.classList.remove("active");
    body.classList.remove("menu-open");
});

const swiper = new Swiper('.swiper', {

    spaceBetween: 10,
    loop: true,

    // If we need pagination
    pagination: {
        el: '.swiper-pagination',
        clickable: true,
        dynamicBullets: true,
    },

    // Navigation arrows
    navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
    },
    breakpoints:{
        0:{
            slidesPerView:1
        },
        500:{
            slidesPerView:2
        },
        800:{
            slidesPerView:3
        },
        1000:{
            slidesPerView:4
        }
    }

});