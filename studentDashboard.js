// Background Slider
let currentSlide = 0;
const slides = document.querySelectorAll('.slide');

function showSlide(index) {
    slides.forEach(slide => slide.classList.remove('active'));
    slides[index].classList.add('active');
}

function nextSlide() {
    currentSlide = (currentSlide + 1) % slides.length;
    showSlide(currentSlide);
}

// Change slide every 5 seconds
setInterval(nextSlide, 5000);

// Notification Toggle
const notificationBell = document.getElementById('notificationBell');
const notificationPopup = document.getElementById('notificationPopup');

notificationBell.addEventListener('click', function(e) {
    e.stopPropagation(); // Prevent immediate closing
    notificationPopup.classList.toggle('show');
});

// Close notification when clicking outside
document.addEventListener('click', function(e) {
    if (!notificationPopup.contains(e.target) && e.target !== notificationBell) {
        notificationPopup.classList.remove('show');
    }
});

// Close notification when scrolling (optional)
window.addEventListener('scroll', function() {
    notificationPopup.classList.remove('show');
});
