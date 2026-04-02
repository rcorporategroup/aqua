/**
 * AquaMSK Website JavaScript
 * Premium functionality for water services website
 */

(function() {
    'use strict';

    // ============================================
    // DOM Elements
    // ============================================
    const header = document.getElementById('header');
    const mobileToggle = document.getElementById('mobileToggle');
    const nav = document.getElementById('nav');
    const modal = document.getElementById('callbackModal');
    const lightbox = document.getElementById('lightbox');
    const lightboxImage = document.getElementById('lightboxImage');
    const lightboxCaption = document.getElementById('lightboxCaption');

    // Gallery images for lightbox
    let galleryImages = [];
    let currentImageIndex = 0;

    // ============================================
    // Header Scroll Effect
    // ============================================
    function handleHeaderScroll() {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    }

    window.addEventListener('scroll', handleHeaderScroll);
    handleHeaderScroll(); // Initial check

    // ============================================
    // Mobile Navigation
    // ============================================
    if (mobileToggle && nav) {
        mobileToggle.addEventListener('click', function() {
            this.classList.toggle('active');
            nav.classList.toggle('mobile-open');
            document.body.style.overflow = nav.classList.contains('mobile-open') ? 'hidden' : '';
        });

        // Close menu when clicking on a link
        nav.querySelectorAll('.nav-link').forEach(function(link) {
            link.addEventListener('click', function() {
                mobileToggle.classList.remove('active');
                nav.classList.remove('mobile-open');
                document.body.style.overflow = '';
            });
        });

        // Close menu when clicking outside
        document.addEventListener('click', function(e) {
            if (nav.classList.contains('mobile-open') &&
                !nav.contains(e.target) &&
                !mobileToggle.contains(e.target)) {
                mobileToggle.classList.remove('active');
                nav.classList.remove('mobile-open');
                document.body.style.overflow = '';
            }
        });
    }

    // ============================================
    // Smooth Scroll
    // ============================================
    document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                const headerOffset = 80;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ============================================
    // Active Navigation Link
    // ============================================
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    function updateActiveLink() {
        let current = '';

        sections.forEach(function(section) {
            const sectionTop = section.offsetTop - 100;
            if (window.pageYOffset >= sectionTop) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(function(link) {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
            }
        });
    }

    window.addEventListener('scroll', updateActiveLink);
    updateActiveLink();

    // ============================================
    // Modal Functions
    // ============================================
    window.openModal = function() {
        if (modal) {
            modal.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    };

    window.closeModal = function() {
        if (modal) {
            modal.classList.remove('active');
            document.body.style.overflow = '';
        }
    };

    // Close modal on overlay click
    if (modal) {
        modal.addEventListener('click', function(e) {
            if (e.target === modal || e.target.classList.contains('modal-overlay')) {
                closeModal();
            }
        });
    }

    // Close modal on Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeModal();
            closeLightbox();
        }
    });

    // ============================================
    // Lightbox Functions
    // ============================================
    function initGallery() {
        const galleryItems = document.querySelectorAll('.gallery-item');
        galleryImages = [];

        galleryItems.forEach(function(item, index) {
            const img = item.querySelector('img');
            const overlay = item.querySelector('.gallery-overlay');

            if (img) {
                galleryImages.push({
                    src: img.src,
                    title: overlay ? overlay.querySelector('h4')?.textContent || '' : '',
                    desc: overlay ? overlay.querySelector('p')?.textContent || '' : ''
                });

                item.addEventListener('click', function() {
                    openLightbox(index);
                });
            }
        });
    }

    function openLightbox(index) {
        if (!lightbox || galleryImages.length === 0) return;

        currentImageIndex = index;
        updateLightboxImage();
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    window.closeLightbox = function() {
        if (lightbox) {
            lightbox.classList.remove('active');
            document.body.style.overflow = '';
        }
    };

    function updateLightboxImage() {
        if (!lightboxImage || !galleryImages[currentImageIndex]) return;

        const imageData = galleryImages[currentImageIndex];
        lightboxImage.src = imageData.src;
        lightboxImage.alt = imageData.title;

        if (lightboxCaption) {
            lightboxCaption.innerHTML = imageData.title ?
                '<strong>' + imageData.title + '</strong>' + (imageData.desc ? '<br>' + imageData.desc : '') : '';
        }
    }

    window.prevImage = function() {
        currentImageIndex = (currentImageIndex - 1 + galleryImages.length) % galleryImages.length;
        updateLightboxImage();
    };

    window.nextImage = function() {
        currentImageIndex = (currentImageIndex + 1) % galleryImages.length;
        updateLightboxImage();
    };

    // Keyboard navigation for lightbox
    document.addEventListener('keydown', function(e) {
        if (!lightbox || !lightbox.classList.contains('active')) return;

        if (e.key === 'ArrowLeft') {
            prevImage();
        } else if (e.key === 'ArrowRight') {
            nextImage();
        }
    });

    // Initialize gallery
    initGallery();

    // ============================================
    // Gallery Filter
    // ============================================
    const filterBtns = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');

    filterBtns.forEach(function(btn) {
        btn.addEventListener('click', function() {
            const filter = this.dataset.filter;

            // Update active button
            filterBtns.forEach(function(b) {
                b.classList.remove('active');
            });
            this.classList.add('active');

            // Filter items
            galleryItems.forEach(function(item) {
                if (filter === 'all' || item.dataset.category === filter) {
                    item.classList.remove('hidden');
                } else {
                    item.classList.add('hidden');
                }
            });

            // Re-initialize gallery after filter
            initGallery();
        });
    });

    // ============================================
    // Phone Input Mask
    // ============================================
    const phoneInputs = document.querySelectorAll('input[type="tel"]');

    phoneInputs.forEach(function(input) {
        input.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\D/g, '');

            if (value.length > 0) {
                if (value[0] === '7' || value[0] === '8') {
                    value = value.substring(1);
                }

                let formattedValue = '+7';

                if (value.length > 0) {
                    formattedValue += ' (' + value.substring(0, 3);
                }
                if (value.length >= 3) {
                    formattedValue += ') ' + value.substring(3, 6);
                }
                if (value.length >= 6) {
                    formattedValue += '-' + value.substring(6, 8);
                }
                if (value.length >= 8) {
                    formattedValue += '-' + value.substring(8, 10);
                }

                e.target.value = formattedValue;
            }
        });

        input.addEventListener('focus', function(e) {
            if (e.target.value === '') {
                e.target.value = '+7 ';
            }
        });

        input.addEventListener('blur', function(e) {
            if (e.target.value === '+7 ' || e.target.value === '+7') {
                e.target.value = '';
            }
        });

        input.addEventListener('keydown', function(e) {
            if (e.key === 'Backspace' && (e.target.value === '+7 ' || e.target.value === '+7')) {
                e.preventDefault();
            }
        });
    });

    // ============================================
    // Form Handling
    // ============================================
    function handleFormSubmit(e) {
        e.preventDefault();

        const form = e.target;
        const formData = new FormData(form);
        const data = {};

        formData.forEach(function(value, key) {
            data[key] = value;
        });

        // Check consent checkbox
        const consentCheckbox = form.querySelector('input[name="consent"]');
        if (consentCheckbox && !consentCheckbox.checked) {
            showNotification('Пожалуйста, дайте согласие на обработку персональных данных', 'error');
            return;
        }

        // Validate phone
        const phoneInput = form.querySelector('input[type="tel"]');
        if (phoneInput && phoneInput.value.replace(/\D/g, '').length < 11) {
            showNotification('Пожалуйста, введите корректный номер телефона', 'error');
            return;
        }

        console.log('Form submitted:', data);

        // Send to Telegram via backend
        const submitBtn = form.querySelector('button[type="submit"]');
        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.textContent = 'Отправляем...';
        }

        fetch('/api/contact', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                name: data.name || '',
                phone: data.phone || '',
                message: data.message || data.service || ''
            })
        })
        .then(function(res) { return res.json(); })
        .then(function(result) {
            if (result.ok) {
                showNotification('Спасибо! Мы свяжемся с вами в ближайшее время.');
                form.reset();
                if (form.closest('.modal')) {
                    setTimeout(closeModal, 500);
                }
            } else {
                showNotification('Ошибка отправки. Позвоните нам: +7 (968) 797-17-07', 'error');
            }
        })
        .catch(function() {
            showNotification('Ошибка отправки. Позвоните нам: +7 (968) 797-17-07', 'error');
        })
        .finally(function() {
            if (submitBtn) {
                submitBtn.disabled = false;
                submitBtn.textContent = submitBtn.dataset.originalText || 'Отправить';
            }
        });
    }

    // Attach to all forms
    document.querySelectorAll('.contact-form, .modal-form').forEach(function(form) {
        form.addEventListener('submit', handleFormSubmit);
    });

    // ============================================
    // Notification System
    // ============================================
    function showNotification(message, type) {
        type = type || 'success';

        // Remove existing notifications
        const existing = document.querySelector('.notification');
        if (existing) {
            existing.remove();
        }

        const notification = document.createElement('div');
        notification.className = 'notification' + (type === 'error' ? ' error' : '');
        notification.textContent = message;

        document.body.appendChild(notification);

        setTimeout(function() {
            notification.style.opacity = '0';
            notification.style.transform = 'translateX(100px)';
            setTimeout(function() {
                notification.remove();
            }, 300);
        }, 4000);
    }

    // Make showNotification global
    window.showNotification = showNotification;

    // ============================================
    // Scroll Animations
    // ============================================
    const animatedElements = document.querySelectorAll('.service-card, .trust-item, .step-item, .gallery-item, .why-us-item');

    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('scroll-animate', 'visible');
            }
        });
    }, observerOptions);

    animatedElements.forEach(function(el, index) {
        el.classList.add('scroll-animate');
        el.style.transitionDelay = (index % 5) * 0.1 + 's';
        observer.observe(el);
    });


    // ============================================
    // Counter Animation
    // ============================================
    function animateCounter(element, target, duration) {
        duration = duration || 2000;
        let current = 0;
        const increment = target / (duration / 16);
        const timer = setInterval(function() {
            current += increment;
            if (current >= target) {
                element.textContent = target;
                clearInterval(timer);
            } else {
                element.textContent = Math.floor(current);
            }
        }, 16);
    }

    // Animate stat numbers when they come into view
    const statNumbers = document.querySelectorAll('.stat-number');
    const statsObserver = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting && !entry.target.dataset.animated) {
                const text = entry.target.textContent;
                const number = parseInt(text.replace(/\D/g, ''));
                const suffix = text.replace(/[0-9]/g, '');

                if (!isNaN(number)) {
                    entry.target.dataset.animated = 'true';
                    let current = 0;
                    const duration = 2000;
                    const increment = number / (duration / 16);

                    const timer = setInterval(function() {
                        current += increment;
                        if (current >= number) {
                            entry.target.textContent = number + suffix;
                            clearInterval(timer);
                        } else {
                            entry.target.textContent = Math.floor(current) + suffix;
                        }
                    }, 16);
                }
            }
        });
    }, { threshold: 0.5 });

    statNumbers.forEach(function(el) {
        statsObserver.observe(el);
    });

    // ============================================
    // Lazy Loading Images
    // ============================================
    if ('loading' in HTMLImageElement.prototype) {
        // Native lazy loading is supported
        document.querySelectorAll('img[loading="lazy"]').forEach(function(img) {
            img.src = img.dataset.src || img.src;
        });
    } else {
        // Fallback for browsers without native lazy loading
        const lazyImages = document.querySelectorAll('img[loading="lazy"]');
        const imageObserver = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src || img.src;
                    imageObserver.unobserve(img);
                }
            });
        });

        lazyImages.forEach(function(img) {
            imageObserver.observe(img);
        });
    }

    // ============================================
    // Prevent zoom on input focus (iOS)
    // ============================================
    if (/iPhone|iPad|iPod/.test(navigator.userAgent)) {
        document.querySelectorAll('input, textarea').forEach(function(el) {
            el.style.fontSize = '16px';
        });
    }

    // ============================================
    // Service Page Gallery
    // ============================================
    function initServiceGallery() {
        const serviceMediaItems = document.querySelectorAll('.service-media-item');
        const videoModal = document.getElementById('videoModal');
        const videoPlayer = document.getElementById('videoPlayer');
        const videoModalClose = document.querySelector('.video-modal-close');

        if (!serviceMediaItems.length) return;

        // Collect all images for service gallery
        const serviceImages = [];
        const imageItems = [];

        serviceMediaItems.forEach(function(item) {
            const mediaType = item.dataset.type;
            if (mediaType === 'image') {
                const img = item.querySelector('img');
                if (img) {
                    serviceImages.push({
                        src: item.dataset.src || img.src,
                        title: '',  // No caption for service gallery
                        desc: ''
                    });
                    imageItems.push(item);
                }
            }
        });

        // Handle gallery item clicks
        serviceMediaItems.forEach(function(item) {
            item.addEventListener('click', function() {
                const mediaType = item.dataset.type;
                const mediaSrc = item.dataset.src;

                if (mediaType === 'video') {
                    // Show video modal
                    if (videoModal && videoPlayer) {
                        videoPlayer.src = mediaSrc;
                        videoModal.classList.add('active');
                        videoPlayer.play();
                    }
                } else if (mediaType === 'image') {
                    // Open in lightbox
                    const imageIndex = imageItems.indexOf(item);
                    if (imageIndex !== -1) {
                        // Update gallery images array for lightbox
                        galleryImages = serviceImages;
                        openLightbox(imageIndex);
                    }
                }
            });
        });

        // Close video modal
        if (videoModalClose) {
            videoModalClose.addEventListener('click', function() {
                closeVideoModal();
            });
        }

        // Close video modal on overlay click
        if (videoModal) {
            videoModal.addEventListener('click', function(e) {
                if (e.target === videoModal) {
                    closeVideoModal();
                }
            });
        }

        // Close video modal on Escape key
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && videoModal && videoModal.classList.contains('active')) {
                closeVideoModal();
            }
        });

        function closeVideoModal() {
            if (videoModal && videoPlayer) {
                videoModal.classList.remove('active');
                videoPlayer.pause();
                videoPlayer.src = '';
            }
        }
    }

    // Initialize service gallery if on service page
    if (document.querySelector('.service-gallery-section')) {
        initServiceGallery();
    }

    // ============================================
    // Preloader
    // ============================================
    var preloader = document.getElementById('preloader');
    if (preloader) {
        var hidePreloader = function() {
            preloader.classList.add('hidden');
            setTimeout(function() {
                preloader.style.display = 'none';
            }, 700);
        };

        if (document.readyState === 'complete') {
            setTimeout(hidePreloader, 600);
        } else {
            window.addEventListener('load', function() {
                setTimeout(hidePreloader, 600);
            });
        }
        // Failsafe: always hide after 3s
        setTimeout(hidePreloader, 3000);
    }

    // ============================================
    // Legal Document Modals
    // ============================================
    var docModals = {};

    window.openDocModal = function(docType) {
        var modal = document.getElementById('docModal_' + docType);
        if (!modal) return;
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
        docModals[docType] = true;
    };

    window.closeDocModal = function(docType) {
        var modal = document.getElementById('docModal_' + docType);
        if (!modal) return;
        modal.classList.remove('active');
        docModals[docType] = false;
        // Restore scroll only if no other modals are open
        var anyOpen = Object.values(docModals).some(function(v) { return v; });
        if (!anyOpen) document.body.style.overflow = '';
    };

    // Close doc modals on overlay click
    document.querySelectorAll('.doc-modal').forEach(function(modal) {
        var overlay = modal.querySelector('.doc-modal-overlay');
        if (overlay) {
            overlay.addEventListener('click', function() {
                var id = modal.id.replace('docModal_', '');
                closeDocModal(id);
            });
        }
    });

    // Close all doc modals on Escape
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            document.querySelectorAll('.doc-modal.active').forEach(function(modal) {
                var id = modal.id.replace('docModal_', '');
                closeDocModal(id);
            });
        }
    });

    // ============================================
    // LOS (Local Treatment Stations) Selector
    // ============================================
    function initLosSelector() {
        var filterBtns = document.querySelectorAll('.los-filter-btn');
        var brandCards = document.querySelectorAll('.los-brand-card');
        if (!filterBtns.length || !brandCards.length) return;

        var selectedPeople = 'all';
        var selectedSoil = 'all';

        function updateLosResults() {
            brandCards.forEach(function(card) {
                var minPeople = parseInt(card.dataset.minPeople || 0);
                var maxPeople = parseInt(card.dataset.maxPeople || 999);
                var soils = (card.dataset.soils || 'all').split(',');

                var peopleMatch = selectedPeople === 'all' || (function() {
                    var n = parseInt(selectedPeople);
                    return n >= minPeople && n <= maxPeople;
                }());
                var soilMatch = selectedSoil === 'all' || soils.indexOf(selectedSoil) !== -1 || soils.indexOf('all') !== -1;

                if (peopleMatch && soilMatch) {
                    card.classList.remove('los-brand-hidden');
                } else {
                    card.classList.add('los-brand-hidden');
                }
            });

            // Check if all hidden
            var visible = document.querySelectorAll('.los-brand-card:not(.los-brand-hidden)').length;
            var noResults = document.getElementById('losNoResults');
            if (noResults) {
                noResults.style.display = visible === 0 ? 'block' : 'none';
            }
        }

        filterBtns.forEach(function(btn) {
            btn.addEventListener('click', function() {
                var filterType = this.dataset.filterType;
                var value = this.dataset.value;

                // Update active state within same group
                document.querySelectorAll('.los-filter-btn[data-filter-type="' + filterType + '"]').forEach(function(b) {
                    b.classList.remove('active');
                });
                this.classList.add('active');

                if (filterType === 'people') selectedPeople = value;
                if (filterType === 'soil') selectedSoil = value;

                updateLosResults();
            });
        });
    }
    initLosSelector();

    // ============================================
    // Console Message
    // ============================================
    console.log('%cAquaMSK', 'font-size: 24px; font-weight: bold; color: #2563eb;');
    console.log('%cКолодцы и инженерные системы под ключ', 'font-size: 14px; color: #6b7280;');
    console.log('%c+7 (968) 797-17-07', 'font-size: 14px; color: #2563eb;');

})();
