document.addEventListener('DOMContentLoaded', function() {
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
                
                // Update URL without scrolling
                history.pushState(null, null, targetId);
            }
        });
    });
    
    // Start reading button functionality
    const startReadingBtn = document.getElementById('start-reading');
    if (startReadingBtn) {
        startReadingBtn.addEventListener('click', function() {
            const overviewSection = document.getElementById('overview');
            if (overviewSection) {
                window.scrollTo({
                    top: overviewSection.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    }
    
    // Intersection Observer for fade-in animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observe all sections for animations
    document.querySelectorAll('section').forEach(section => {
        observer.observe(section);
    });

    // Add animation classes to elements
    const animatedElements = document.querySelectorAll('.bg-gray-900');
    let delay = 1;
    
    animatedElements.forEach(element => {
        element.classList.add(`delay-${delay % 3 + 1}`);
        delay++;
    });
    
    // Highlight active navigation item based on scroll position
    function updateActiveNavItem() {
        const sections = document.querySelectorAll('section[id]');
        const navItems = document.querySelectorAll('nav a');
        
        let currentSection = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            const sectionHeight = section.offsetHeight;
            const id = section.getAttribute('id');
            
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSection = id;
            }
        });
        
        navItems.forEach(item => {
            item.classList.remove('text-white');
            item.classList.add('text-gray-400');
            
            const href = item.getAttribute('href').substring(1);
            if (href === currentSection) {
                item.classList.remove('text-gray-400');
                item.classList.add('text-white');
            }
        });
    }
    
    window.addEventListener('scroll', updateActiveNavItem);
    
    // Initial call to set correct active nav item
    updateActiveNavItem();
});
