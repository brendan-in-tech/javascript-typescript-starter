// Router utility functions
export const initRouter = () => {
    // Handle initial route
    handleRoute();
    
    // Listen for hash changes
    window.addEventListener('hashchange', handleRoute);
    
    // Handle navigation clicks
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const hash = link.getAttribute('href');
            window.location.hash = hash;
        });
    });
};

const handleRoute = () => {
    const hash = window.location.hash || '#home';
    const section = document.querySelector(hash);
    
    if (section) {
        // Update active link
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === hash) {
                link.classList.add('active');
            }
        });
        
        // Scroll to section
        section.scrollIntoView({ behavior: 'smooth' });
    }
}; 