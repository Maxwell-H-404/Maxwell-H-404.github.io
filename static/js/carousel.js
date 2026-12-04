document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('.image-carousel').forEach(function (carousel) {
        const slides = Array.from(
            carousel.querySelectorAll('.carousel-slide')
        );

        const previous = carousel.querySelector('.carousel-previous');
        const next = carousel.querySelector('.carousel-next');
        const status = carousel.querySelector('.carousel-status');
        const controls = carousel.querySelector('.carousel-controls');

        if (slides.length <= 1 || !previous || !next || !status) {
            return;
        }

        let currentIndex = 0;

        function showSlide(index) {
            currentIndex = (index + slides.length) % slides.length;

            slides.forEach(function (slide, i) {
                slide.hidden = i !== currentIndex;
            });

            status.textContent =
                'Image ' + (currentIndex + 1) + ' of ' + slides.length;
        }

        previous.addEventListener('click', function () {
            showSlide(currentIndex - 1);
        });

        next.addEventListener('click', function () {
            showSlide(currentIndex + 1);
        });

        showSlide(0);
        controls.hidden = false;
    });
});