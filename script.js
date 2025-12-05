document.addEventListener('DOMContentLoaded', () => {
    // Back to Top Button Logic
    const backToTopButton = document.getElementById('back-to-top');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            backToTopButton.classList.add('show');
        } else {
            backToTopButton.classList.remove('show');
        }
    });

    backToTopButton.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // Placeholder for Scratch Card Logic (if you plan to add it later)
    // const canvas = document.getElementById('scratch-canvas');
    // ...
});
