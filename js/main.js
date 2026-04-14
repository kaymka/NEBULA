// Плавная навигация
class SmoothScroll {
    constructor() {
        this.init();
    }

    init() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                e.preventDefault();
                const target = document.querySelector(anchor.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
    }
}

// Анимация при скролле
class ScrollReveal {
    constructor() {
        this.items = document.querySelectorAll('.service-row, .masonry-item, .process-card, .testimonial-card');
        this.init();
    }

    init() {
        this.items.forEach(item => {
            item.classList.add('reveal');
        });

        window.addEventListener('scroll', () => this.checkVisibility());
        window.addEventListener('load', () => this.checkVisibility());
        this.checkVisibility();
    }

    checkVisibility() {
        this.items.forEach(item => {
            const rect = item.getBoundingClientRect();
            const windowHeight = window.innerHeight;

            if (rect.top < windowHeight - 100) {
                item.classList.add('active');
            }
        });
    }
}

// Параллакс эффект
class ParallaxEffect {
    constructor() {
        this.init();
    }

    init() {
        window.addEventListener('mousemove', (e) => {
            const mouseX = e.clientX / window.innerWidth;
            const mouseY = e.clientY / window.innerHeight;

            const spheres = document.querySelectorAll('.gradient-sphere');
            spheres.forEach((sphere, index) => {
                const speed = (index + 1) * 20;
                const x = (mouseX - 0.5) * speed;
                const y = (mouseY - 0.5) * speed;
                sphere.style.transform = `translate(${x}px, ${y}px)`;
            });
        });
    }
}

// Горизонтальный скролл для процесса
class HorizontalScroll {
    constructor() {
        this.track = document.querySelector('.process-track');
        if (this.track) {
            this.init();
        }
    }

    init() {
        let isDown = false;
        let startX;
        let scrollLeft;

        this.track.addEventListener('mousedown', (e) => {
            isDown = true;
            this.track.style.cursor = 'grabbing';
            startX = e.pageX - this.track.offsetLeft;
            scrollLeft = this.track.scrollLeft;
        });

        this.track.addEventListener('mouseleave', () => {
            isDown = false;
            this.track.style.cursor = 'grab';
        });

        this.track.addEventListener('mouseup', () => {
            isDown = false;
            this.track.style.cursor = 'grab';
        });

        this.track.addEventListener('mousemove', (e) => {
            if (!isDown) return;
            e.preventDefault();
            const x = e.pageX - this.track.offsetLeft;
            const walk = (x - startX) * 2;
            this.track.scrollLeft = scrollLeft - walk;
        });

        this.track.style.cursor = 'grab';
    }
}

// Фильтр портфолио
class PortfolioFilter {
    constructor() {
        this.filterBtns = document.querySelectorAll('.filter-btn');
        this.items = document.querySelectorAll('.masonry-item');
        if (this.filterBtns.length) {
            this.init();
        }
    }

    init() {
        this.filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                this.filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                const filter = btn.textContent;
                this.filterItems(filter);
            });
        });
    }

    filterItems(filter) {
        // Для демонстрации - простая анимация
        this.items.forEach(item => {
            item.style.opacity = '0';
            item.style.transform = 'scale(0.8)';

            setTimeout(() => {
                if (filter === 'Все' || Math.random() > 0.5) {
                    item.style.display = 'block';
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'scale(1)';
                    }, 50);
                } else {
                    item.style.display = 'none';
                }
            }, 300);
        });

        setTimeout(() => {
            this.items.forEach(item => {
                if (item.style.display !== 'none') {
                    item.style.opacity = '1';
                    item.style.transform = 'scale(1)';
                }
            });
        }, 350);
    }
}

// Валидация формы
class FormHandler {
    constructor() {
        this.form = document.getElementById('contactForm');
        if (this.form) {
            this.init();
        }
    }

    init() {
        this.form.addEventListener('submit', (e) => {
            e.preventDefault();
            if (this.validateForm()) {
                this.submitForm();
            }
        });
    }

    validateForm() {
        const name = document.getElementById('name');
        const email = document.getElementById('email');
        const message = document.getElementById('message');
        let isValid = true;

        if (!name.value.trim()) {
            this.showError(name, 'Введите ваше имя');
            isValid = false;
        } else {
            this.clearError(name);
        }

        if (!email.value.trim()) {
            this.showError(email, 'Введите email');
            isValid = false;
        } else if (!this.validateEmail(email.value)) {
            this.showError(email, 'Введите корректный email');
            isValid = false;
        } else {
            this.clearError(email);
        }

        if (!message.value.trim()) {
            this.showError(message, 'Введите сообщение');
            isValid = false;
        } else {
            this.clearError(message);
        }

        return isValid;
    }

    validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }

    showError(input, message) {
        const formField = input.closest('.form-field');
        const error = formField.querySelector('.error-message') || document.createElement('div');
        error.className = 'error-message';
        error.textContent = message;
        error.style.color = '#ff6584';
        error.style.fontSize = '0.75rem';
        error.style.marginTop = '0.25rem';

        if (!formField.querySelector('.error-message')) {
            formField.appendChild(error);
        }

        input.style.borderColor = '#ff6584';
    }

    clearError(input) {
        const formField = input.closest('.form-field');
        const error = formField.querySelector('.error-message');
        if (error) {
            error.remove();
        }
        input.style.borderColor = 'rgba(255, 255, 255, 0.1)';
    }

    submitForm() {
        const submitBtn = this.form.querySelector('.submit-new');
        const originalText = submitBtn.innerHTML;

        submitBtn.innerHTML = '<span>Отправка...</span>';
        submitBtn.disabled = true;

        setTimeout(() => {
            submitBtn.innerHTML = '<span>✓ Отправлено!</span>';

            setTimeout(() => {
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
                this.form.reset();
                this.showNotification('Сообщение успешно отправлено!');
            }, 2000);
        }, 1500);
    }

    showNotification(message) {
        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            bottom: 20px;
            right: 20px;
            background: var(--gradient-1);
            color: white;
            padding: 1rem 2rem;
            border-radius: 10px;
            z-index: 10000;
            animation: fadeInUp 0.3s ease-out;
        `;

        document.body.appendChild(notification);

        setTimeout(() => {
            notification.style.animation = 'fadeOutDown 0.3s ease-out';
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }
}

// Кнопка "Наверх"
class BackToTop {
    constructor() {
        this.button = document.getElementById('backToTop');
        if (this.button) {
            this.init();
        }
    }

    init() {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 500) {
                this.button.style.opacity = '1';
                this.button.style.visibility = 'visible';
            } else {
                this.button.style.opacity = '0';
                this.button.style.visibility = 'hidden';
            }
        });

        this.button.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
}

// Оптимизация производительности
class PerformanceOptimizer {
    constructor() {
        this.init();
    }

    init() {
        this.lazyLoadImages();
        this.debounceEvents();
        this.checkMobile();
    }

    lazyLoadImages() {
        if ('IntersectionObserver' in window) {
            const imageObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        if (img.dataset.src) {
                            img.src = img.dataset.src;
                            img.removeAttribute('data-src');
                        }
                        imageObserver.unobserve(img);
                    }
                });
            });

            document.querySelectorAll('img[data-src]').forEach(img => {
                imageObserver.observe(img);
            });
        }
    }

    debounceEvents() {
        let timeout;
        window.addEventListener('resize', () => {
            clearTimeout(timeout);
            timeout = setTimeout(() => {
                console.log('Resize optimized');
            }, 250);
        });
    }

    checkMobile() {
        const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
        if (isMobile) {
            document.body.classList.add('mobile-device');
        }
    }
}

// Инициализация
document.addEventListener('DOMContentLoaded', () => {
    new SmoothScroll();
    new ScrollReveal();
    new ParallaxEffect();
    new HorizontalScroll();
    new PortfolioFilter();
    new FormHandler();
    new BackToTop();
    new PerformanceOptimizer();

    const style = document.createElement('style');
    style.textContent = `
        @keyframes fadeOutDown {
            from { opacity: 1; transform: translateY(0); }
            to { opacity: 0; transform: translateY(20px); }
        }
        .reveal {
            opacity: 0;
            transform: translateY(30px);
            transition: all 0.8s ease-out;
        }
        .reveal.active {
            opacity: 1;
            transform: translateY(0);
        }
    `;
    document.head.appendChild(style);
});

window.addEventListener('load', () => {
    document.body.classList.remove('loading');
    document.body.classList.add('loaded');
});

window.addEventListener('error', (e) => {
    console.error('Global error:', e.error);
});

// Дополнительные фиксы для кликабельности
document.addEventListener('DOMContentLoaded', () => {
    // Фикс для всех ссылок и кнопок
    const allClickable = document.querySelectorAll('a, button, .service-more, .hero-link, .nav-item, .social-btn, .filter-btn, .submit-new, .backtop-new, .masonry-item, .process-card, .testimonial-card, .nav-trigger, .cta-button');

    allClickable.forEach(el => {
        // Убеждаемся, что элемент кликабелен
        if (el.style.pointerEvents !== 'auto') {
            el.style.pointerEvents = 'auto';
        }

        // Для элементов без href или onclick, добавляем атрибуты
        if (el.tagName === 'DIV' && !el.hasAttribute('role')) {
            if (el.classList.contains('service-more') ||
                el.classList.contains('hero-link') ||
                el.classList.contains('masonry-link')) {
                el.setAttribute('role', 'button');
                el.setAttribute('tabindex', '0');
            }
        }
    });

    // Фикс для masonry overlay
    const masonryItems = document.querySelectorAll('.masonry-item');
    masonryItems.forEach(item => {
        item.addEventListener('click', () => {
            const link = item.querySelector('.masonry-link');
            if (link) {
                console.log('Project clicked:', item);
                // Добавьте здесь действие при клике
            }
        });
    });

    // Фикс для service cards
    const serviceMores = document.querySelectorAll('.service-more');
    serviceMores.forEach(service => {
        service.addEventListener('click', () => {
            console.log('Service clicked');
            // Добавьте здесь действие при клике
        });
    });

    // Фикс для кнопок фильтра
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const filter = btn.textContent;
            console.log('Filter:', filter);

            // Активная кнопка
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            // Здесь можно добавить логику фильтрации
        });
    });

    // Фикс для навигации - чтобы плавно скроллилось
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = item.getAttribute('href');
            if (targetId && targetId !== '#') {
                const target = document.querySelector(targetId);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });

    // Фикс для кнопки "Наверх"
    const backBtn = document.getElementById('backToTop');
    if (backBtn) {
        backBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
});

// Обработчик для отзывчивости на мобильных
const mobileFix = () => {
    if (window.innerWidth <= 768) {
        // Убираем кастомный курсор на мобильных
        const cursor = document.querySelector('.cursor');
        if (cursor) cursor.style.display = 'none';

        // Убеждаемся, что меню работает
        const navTrigger = document.querySelector('.nav-trigger');
        const navMenu = document.querySelector('.nav-menu');

        if (navTrigger && navMenu) {
            navTrigger.addEventListener('click', (e) => {
                e.stopPropagation();
                if (navMenu.style.display === 'flex') {
                    navMenu.style.display = 'none';
                } else {
                    navMenu.style.display = 'flex';
                }
            });

            // Закрываем меню при клике вне
            document.addEventListener('click', (e) => {
                if (!navTrigger.contains(e.target) && !navMenu.contains(e.target)) {
                    navMenu.style.display = 'none';
                }
            });
        }
    }
};

window.addEventListener('load', mobileFix);
window.addEventListener('resize', mobileFix);

// Навигационное меню
class Navigation {
    constructor() {
        this.nav = document.querySelector('.top-nav');
        this.menuToggle = document.querySelector('.mobile-toggle');
        this.navMenu = document.querySelector('.nav-menu-full');
        this.navLinks = document.querySelectorAll('.nav-link');
        this.navBtn = document.querySelector('.nav-btn');

        this.init();
    }

    init() {
        // Эффект скролла
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                this.nav.classList.add('scrolled');
            } else {
                this.nav.classList.remove('scrolled');
            }
            this.updateActiveLink();
        });

        // Мобильное меню
        if (this.menuToggle) {
            this.menuToggle.addEventListener('click', () => {
                this.menuToggle.classList.toggle('active');
                this.navMenu.classList.toggle('active');
                document.body.style.overflow = this.navMenu.classList.contains('active') ? 'hidden' : '';
            });
        }

        // Плавная прокрутка по ссылкам
        this.navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('href');
                const target = document.querySelector(targetId);

                if (target) {
                    // Закрываем мобильное меню
                    this.menuToggle.classList.remove('active');
                    this.navMenu.classList.remove('active');
                    document.body.style.overflow = '';

                    // Плавный скролл
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });

                    // Обновляем активную ссылку
                    this.updateActiveLink();
                }
            });
        });

        // Кнопка "Связаться"
        if (this.navBtn) {
            this.navBtn.addEventListener('click', () => {
                const contact = document.querySelector('#contact');
                if (contact) {
                    contact.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        }

        // Закрываем меню при клике вне
        document.addEventListener('click', (e) => {
            if (this.navMenu && this.navMenu.classList.contains('active')) {
                if (!this.navMenu.contains(e.target) && !this.menuToggle.contains(e.target)) {
                    this.menuToggle.classList.remove('active');
                    this.navMenu.classList.remove('active');
                    document.body.style.overflow = '';
                }
            }
        });

        // Обновляем активную ссылку при скролле
        this.updateActiveLink();
    }

    updateActiveLink() {
        const sections = document.querySelectorAll('section[id]');
        const scrollPos = window.scrollY + 100;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionBottom = sectionTop + section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollPos >= sectionTop && scrollPos < sectionBottom) {
                this.navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }
}

// Инициализация навигации
document.addEventListener('DOMContentLoaded', () => {
    new Navigation();
});