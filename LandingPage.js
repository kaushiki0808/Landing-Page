// Scroll to Menu Section when clicking Explore button
document.getElementById('exploreBtn').addEventListener('click', function() {
    document.getElementById('menu').scrollIntoView({ behavior: 'smooth' });
});

// Simple form submission alert
document.querySelector('form').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Thank you! Your message has been sent.');
    this.reset();
});
