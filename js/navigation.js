/**
 * Navigation Module - 冷轲个人简历网站
 * 功能：导航菜单、移动端菜单、活跃链接高亮
 */

// ============================================
// Navigation Module
// ============================================

const Navigation = {
    // DOM Elements
    navbar: null,
    navMenu: null,
    hamburger: null,
    navLinks: null,
    sections: null,

    // State
    isMenuOpen: false,
    currentSection: null,
    scrollPosition: 0,

    // ============================================
    // Initialization
    // ============================================

    init() {
        this.cacheDom();
        this.bindEvents();
        this.highlightActiveSection();
        this.initStickyNav();
    },

    cacheDom() {
        this.navbar = document.getElementById('navbar');
        this.navMenu = document.getElementById('nav-menu');
        this.hamburger = document.getElementById('hamburger');
        this.navLinks = document.querySelectorAll('.nav-link');
        this.sections = document.querySelectorAll('section[id]');
    },

    bindEvents() {
        // Hamburger menu click
        if (this.hamburger) {
            this.hamburger.addEventListener('click', () => this.toggleMenu());
        }

        // Nav link clicks
        this.navLinks.forEach(link => {
            link.addEventListener('click', (e) => this.handleNavClick(e, link));
        });

        // Scroll event for active section highlighting
        window.addEventListener('scroll', () => {
            this.highlightActiveSection();
            this.handleScroll();
        });

        // Close menu on outside click
        document.addEventListener('click', (e) => this.handleOutsideClick(e));

        // Close menu on escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.isMenuOpen) {
                this.closeMenu();
            }
        });

        // Handle window resize
        window.addEventListener('resize', () => this.handleResize());
    },

    // ============================================
    // Menu Toggle
    // ============================================

    toggleMenu() {
        if (this.isMenuOpen) {
            this.closeMenu();
        } else {
            this.openMenu();
        }
    },

    openMenu() {
        this.navMenu.classList.add('active');
        this.hamburger.classList.add('active');
        this.isMenuOpen = true;
        document.body.style.overflow = 'hidden'; // Prevent scrolling
    },

    closeMenu() {
        this.navMenu.classList.remove('active');
        this.hamburger.classList.remove('active');
        this.isMenuOpen = false;
        document.body.style.overflow = ''; // Restore scrolling
    },

    // ============================================
    // Navigation Click Handling
    // ============================================

    handleNavClick(e, link) {
        e.preventDefault();

        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);

        if (targetSection) {
            // Close mobile menu
            if (this.isMenuOpen) {
                this.closeMenu();
            }

            // Smooth scroll to section
            this.scrollToSection(targetSection);

            // Update active link
            this.setActiveLink(link);
        }
    },

    scrollToSection(section) {
        const navbarHeight = this.navbar.offsetHeight;
        const targetPosition = section.offsetTop - navbarHeight;

        window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
        });
    },

    // ============================================
    // Active Section Highlighting
    // ============================================

    highlightActiveSection() {
        const scrollPosition = window.scrollY + 100; // Offset for better UX

        this.sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                if (this.currentSection !== sectionId) {
                    this.currentSection = sectionId;
                    this.updateActiveLink(sectionId);
                }
            }
        });
    },

    updateActiveLink(sectionId) {
        this.navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${sectionId}`) {
                link.classList.add('active');
            }
        });
    },

    setActiveLink(activeLink) {
        this.navLinks.forEach(link => link.classList.remove('active'));
        activeLink.classList.add('active');
    },

    // ============================================
    // Scroll Handling
    // ============================================

    handleScroll() {
        const currentScrollPosition = window.scrollY;

        // Add/remove scrolled class for navbar styling
        if (currentScrollPosition > 50) {
            this.navbar.classList.add('scrolled');
        } else {
            this.navbar.classList.remove('scrolled');
        }

        this.scrollPosition = currentScrollPosition;
    },

    initStickyNav() {
        // Initial check
        this.handleScroll();
    },

    // ============================================
    // Event Handlers
    // ============================================

    handleOutsideClick(e) {
        if (this.isMenuOpen && !this.navMenu.contains(e.target) && !this.hamburger.contains(e.target)) {
            this.closeMenu();
        }
    },

    handleResize() {
        // Close menu on resize to desktop
        if (window.innerWidth > 991 && this.isMenuOpen) {
            this.closeMenu();
        }
    },

    // ============================================
    // Utility Methods
    // ============================================

    // Get current active section
    getCurrentSection() {
        return this.currentSection;
    },

    // Check if menu is open
    isMenuOpen() {
        return this.isMenuOpen;
    },

    // Scroll to top
    scrollToTop() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    },

    // Scroll to specific section by ID
    scrollTo(sectionId) {
        const section = document.getElementById(sectionId);
        if (section) {
            this.scrollToSection(section);
            this.updateActiveLink(sectionId);
        }
    }
};

// ============================================
// Keyboard Navigation Support
// ============================================

const KeyboardNavigation = {
    init() {
        this.bindKeyboardEvents();
    },

    bindKeyboardEvents() {
        document.addEventListener('keydown', (e) => {
            // Tab key navigation
            if (e.key === 'Tab') {
                document.body.classList.add('keyboard-navigation');
            }

            // Escape key to close modals/menus
            if (e.key === 'Escape') {
                this.closeAll();
            }
        });

        // Remove keyboard-navigation class on mouse use
        document.addEventListener('mousedown', () => {
            document.body.classList.remove('keyboard-navigation');
        });
    },

    closeAll() {
        // Close mobile menu
        if (Navigation.isMenuOpen) {
            Navigation.closeMenu();
        }

        // Close any open modals
        const modals = document.querySelectorAll('.modal.active');
        modals.forEach(modal => modal.classList.remove('active'));
    }
};

// ============================================
// Scroll Progress Indicator
// ============================================

const ScrollProgress = {
    progressBar: null,

    init() {
        this.createProgressBar();
        this.bindScrollEvent();
    },

    createProgressBar() {
        this.progressBar = document.createElement('div');
        this.progressBar.className = 'scroll-progress';
        this.progressBar.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 0%;
            height: 3px;
            background: linear-gradient(90deg, var(--color-primary), var(--color-primary-dark));
            z-index: 1001;
            transition: width 0.1s ease-out;
        `;
        document.body.appendChild(this.progressBar);
    },

    bindScrollEvent() {
        window.addEventListener('scroll', () => {
            this.updateProgress();
        });
    },

    updateProgress() {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = (scrollTop / docHeight) * 100;
        this.progressBar.style.width = `${scrollPercent}%`;
    }
};

// ============================================
// Mobile Menu Enhancement
// ============================================

const MobileMenu = {
    init() {
        this.addSwipeSupport();
        this.addTouchFeedback();
    },

    addSwipeSupport() {
        let touchStartX = 0;
        let touchEndX = 0;

        const navMenu = document.getElementById('nav-menu');

        if (!navMenu) return;

        navMenu.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
        }, { passive: true });

        navMenu.addEventListener('touchend', (e) => {
            touchEndX = e.changedTouches[0].screenX;
            this.handleSwipe(touchStartX, touchEndX);
        }, { passive: true });
    },

    handleSwipe(startX, endX) {
        const swipeThreshold = 50;
        const diff = startX - endX;

        if (diff > swipeThreshold) {
            // Swipe left - close menu
            Navigation.closeMenu();
        }
    },

    addTouchFeedback() {
        const navLinks = document.querySelectorAll('.nav-link');

        navLinks.forEach(link => {
            link.addEventListener('touchstart', () => {
                link.style.backgroundColor = 'rgba(37, 99, 235, 0.1)';
            }, { passive: true });

            link.addEventListener('touchend', () => {
                link.style.backgroundColor = '';
            }, { passive: true });
        });
    }
};

// ============================================
// Initialize Navigation Modules
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    // Initialize main navigation
    Navigation.init();

    // Initialize keyboard navigation support
    KeyboardNavigation.init();

    // Initialize scroll progress indicator
    ScrollProgress.init();

    // Initialize mobile menu enhancements
    MobileMenu.init();
});

// ============================================
// Export Navigation Module
// ============================================

window.Navigation = Navigation;
