// Mobile nav toggle
const navToggle = document.getElementById('nav-toggle');
const navLinks = document.getElementById('nav-links');

navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// Close mobile nav on link click
navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});

// Navbar background on scroll
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        nav.style.background = 'rgba(10, 14, 39, 0.95)';
    } else {
        nav.style.background = 'rgba(10, 14, 39, 0.8)';
    }
});

// Waitlist form
const form = document.getElementById('waitlist-form');
const success = document.getElementById('waitlist-success');

form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = document.getElementById('email').value;
    const submitBtn = form.querySelector('button[type="submit"]');
    
    // Disable button during submission
    submitBtn.disabled = true;
    submitBtn.textContent = 'Joining...';
    
    try {
        // Mailchimp integration (will be configured with API endpoint)
        // For now, store locally and show success
        const signups = JSON.parse(localStorage.getItem('de_waitlist') || '[]');
        signups.push({ email, timestamp: new Date().toISOString() });
        localStorage.setItem('de_waitlist', JSON.stringify(signups));
        
        form.style.display = 'none';
        success.style.display = 'block';
    } catch (err) {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Join the Movement';
        alert('Something went wrong. Please try again.');
    }
});

// Intersection Observer for scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Animate sections on scroll
document.querySelectorAll('.stat-card, .pillar, .feature-card, .about-content, .mission-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

