// Change navbar style on scroll
window.addEventListener('scroll', function() {
    const nav = document.querySelector('nav');
    if (window.scrollY > 50) {
        nav.style.backgroundColor = 'rgba(255, 255, 255, 1)';
        nav.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
    } else {
        nav.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
        nav.style.boxShadow = 'none';
    }
});

// Image sliders (awards)
document.querySelectorAll('.slider').forEach(function(slider) {
    const track = slider.querySelector('.slides');
    const slides = Array.from(track.children);
    const dotsBox = slider.querySelector('.dots');

    const dots = slides.map(function(_, i) {
        const b = document.createElement('button');
        b.setAttribute('aria-label', 'ไปยังรูปที่ ' + (i + 1));
        b.addEventListener('click', function() { goTo(i); });
        dotsBox.appendChild(b);
        return b;
    });

    function current() {
        return Math.round(track.scrollLeft / track.clientWidth);
    }
    function goTo(i) {
        const n = slides.length;
        i = (i + n) % n;
        track.scrollTo({ left: i * track.clientWidth, behavior: 'smooth' });
    }
    function update() {
        const c = current();
        dots.forEach(function(d, i) { d.classList.toggle('active', i === c); });
    }

    slider.querySelector('.prev').addEventListener('click', function() { goTo(current() - 1); });
    slider.querySelector('.next').addEventListener('click', function() { goTo(current() + 1); });
    track.addEventListener('scroll', function() { window.requestAnimationFrame(update); });
    window.addEventListener('resize', function() { track.scrollLeft = current() * track.clientWidth; });
    update();
});

// Render PDF certificates onto canvas with PDF.js
(function() {
    const canvases = document.querySelectorAll('canvas.pdf-cert');
    if (!canvases.length) return;
    const lib = window.pdfjsLib;
    if (!lib) {
        canvases.forEach(function(c) { c.parentElement.classList.add('pdf-failed'); });
        return;
    }
    lib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';

    canvases.forEach(function(canvas) {
        lib.getDocument(canvas.dataset.pdf).promise
            .then(function(pdf) { return pdf.getPage(1); })
            .then(function(page) {
                const viewport = page.getViewport({ scale: 2 });
                canvas.width = viewport.width;
                canvas.height = viewport.height;
                return page.render({ canvasContext: canvas.getContext('2d'), viewport: viewport }).promise;
            })
            .catch(function() { canvas.parentElement.classList.add('pdf-failed'); });
    });
})();
