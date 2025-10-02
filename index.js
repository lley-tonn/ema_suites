
 // Smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// Header scroll effect
window.addEventListener('scroll', () => {
    const header = document.querySelector('header');
    if (window.scrollY > 100) {
        header.style.padding = '0.5rem 5%';
    } else {
        header.style.padding = '1.5rem 5%';
    }
});

// Form submission
document.querySelector('.booking-form').addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Thank you for your booking! We will contact you shortly to confirm your reservation.');
});

// Book now buttons
document.querySelectorAll('.book-btn, .primary-btn, .view-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelector('#booking').scrollIntoView({ behavior: 'smooth' });
    });
});
    