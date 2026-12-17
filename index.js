
// Плавная прокрутка по разделам сайта

document.querySelectorAll('nav a').forEach(function(link) {

    link.addEventListener('click', function(event) {

        event.preventDefault();

        let section = document.querySelector(link.getAttribute('href'));

        section.scrollIntoView({
            behavior: 'smooth'
        });

    });

});

// Анимация появления карточек

let cards = document.querySelectorAll('.card');

window.addEventListener('scroll', function() {

    cards.forEach(function(card) {

        let position = card.getBoundingClientRect().top;

        if (position < window.innerHeight - 100) {
            card.classList.add('show');
        }

    });

});
