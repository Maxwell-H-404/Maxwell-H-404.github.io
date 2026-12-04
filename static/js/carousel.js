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

        // Expanded image view
        const lightbox = document.createElement('dialog');
        lightbox.className = 'image-lightbox';

        const expandedImage = document.createElement('img');
        expandedImage.alt = '';

        const closeButton = document.createElement('button');
        closeButton.type = 'button';
        closeButton.className = 'lightbox-close';
        closeButton.textContent = 'Close';
        closeButton.setAttribute('aria-label', 'Close expanded image');

        lightbox.appendChild(closeButton);
        lightbox.appendChild(expandedImage);
        document.body.appendChild(lightbox);

        slides.forEach(function (slide) {
            const image = slide.querySelector('img');

            if (!image) return;

            image.addEventListener('click', function () {
                expandedImage.src = image.src;
                expandedImage.alt = image.alt;
                lightbox.showModal();
            });
        });

        closeButton.addEventListener('click', function () {
            lightbox.close();
        });

        lightbox.addEventListener('click', function (event) {
            if (event.target === lightbox) {
                lightbox.close();
            }
        });
    });
});