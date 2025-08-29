class PortfolioApp {
    constructor() {
        this.init();
    }

    init() {
       
        this.setupLoader();
        
       
        setTimeout(() => {
            this.setupAOS();
            this.setupMobileMenu();
            this.setupSmoothScroll();
            this.setupNavbarEffects();
            this.setupContactForm();
            this.setupThemeToggle();
            this.setupProjectsFilter();
            this.setupStatsAnimation();
            this.setupSkillsAnimation();
            this.setupMusicPlayer();
            this.setupCurrentYear();
            this.setupBackToTop();
            this.setupProjectAnimations();
            this.setupPageTransitions();
            
            
            this.hideLoader();
        }, 100);
    }

    setupLoader() {
        
        const loadingText = document.querySelector('.loading-text');
        if (loadingText) {
            const loadingPhrases = [
                "Przygotowuję portfolio...",
                "Ładuję zasoby...",
                "Prawie gotowe...",
                "Dziękuję za cierpliwość!"
            ];
            
            let currentIndex = 0;
            loadingText.textContent = loadingPhrases[currentIndex];
            
            const textInterval = setInterval(() => {
                currentIndex = (currentIndex + 1) % loadingPhrases.length;
                loadingText.style.opacity = 0;
                
                setTimeout(() => {
                    loadingText.textContent = loadingPhrases[currentIndex];
                    loadingText.style.opacity = 1;
                }, 500);
            }, 3000);
            
            
            document.querySelector('.loader-wrapper').addEventListener('transitionend', () => {
                clearInterval(textInterval);
            });
        }
    }

    hideLoader() {
        const loader = document.querySelector('.loader-wrapper');
        if (loader) {
            loader.classList.add('hidden');
            
           
            loader.addEventListener('transitionend', () => {
                loader.remove();
                
             
                document.querySelector('body').classList.add('page-loaded');
            });
        }
    }

    setupAOS() {
        if (typeof AOS !== 'undefined') {
            AOS.init({
                duration: 800,
                easing: 'ease-in-out',
                once: true,
                mirror: false,
                startEvent: 'DOMContentLoaded'
            });
        }
    }

    setupMobileMenu() {
        const hamburger = document.querySelector('.hamburger');
        if (!hamburger) return;

        const mobileMenu = document.querySelector('.mobile-menu');
        
        hamburger.addEventListener('click', () => {
            const isExpanded = hamburger.getAttribute('aria-expanded') === 'true';
            hamburger.classList.toggle('active');
            mobileMenu.classList.toggle('active');
            hamburger.setAttribute('aria-expanded', !isExpanded);
            
            if (!isExpanded) {
                hamburger.children[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
                hamburger.children[1].style.opacity = '0';
                hamburger.children[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
            } else {
                hamburger.children[0].style.transform = '';
                hamburger.children[1].style.opacity = '';
                hamburger.children[2].style.transform = '';
            }
        });
        
        document.querySelectorAll('.mobile-menu a').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                mobileMenu.classList.remove('active');
                hamburger.setAttribute('aria-expanded', 'false');
                hamburger.children[0].style.transform = '';
                hamburger.children[1].style.opacity = '';
                hamburger.children[2].style.transform = '';
            });
        });
    }

    setupSmoothScroll() {
        document.querySelectorAll('a[href^="#"]:not(.back-to-top)').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                const targetId = this.getAttribute('href');
                if (targetId === '#') return;
                
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    
                    document.body.style.opacity = '0.7';
                    document.body.style.transition = 'opacity 0.3s ease';
                    
                    setTimeout(() => {
                        window.scrollTo({
                            top: targetElement.offsetTop - 80,
                            behavior: 'smooth'
                        });
                        
                        setTimeout(() => {
                            document.body.style.opacity = '1';
                        }, 300);
                    }, 100);
                }
            });
        });
    }

    setupNavbarEffects() {
        const navbar = document.querySelector('.navbar');
        if (!navbar) return;
        
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                navbar.style.background = 'rgba(26, 26, 30, 0.95)';
                navbar.style.padding = '15px 0';
                navbar.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.1)';
            } else {
                navbar.style.background = 'rgba(26, 26, 30, 0.9)';
                navbar.style.padding = '20px 0';
                navbar.style.boxShadow = 'none';
            }
        });
    }

    setupBackToTop() {
        const backToTop = document.querySelector('.back-to-top');
        if (!backToTop) return;

        window.addEventListener('scroll', () => {
            const scrollThreshold = 300;
            const isScrolled = window.scrollY > scrollThreshold;
            
            backToTop.classList.toggle('active', isScrolled);
            
            if (window.scrollY > 100 && window.scrollY < scrollThreshold) {
                const progress = (window.scrollY - 100) / (scrollThreshold - 100);
                backToTop.style.opacity = progress.toString();
                backToTop.style.transform = `translateY(0) scale(${0.8 + (0.2 * progress)})`;
            }
        });

        backToTop.addEventListener('click', (e) => {
            e.preventDefault();
            
            backToTop.classList.add('clicked');
            setTimeout(() => backToTop.classList.remove('clicked'), 300);
            
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
            
            const icon = backToTop.querySelector('i');
            if (icon) {
                icon.style.transform = 'translateY(-8px)';
                setTimeout(() => {
                    icon.style.transform = 'translateY(0)';
                }, 300);
            }
        });
    }

    setupProjectAnimations() {
        const projects = document.querySelectorAll('.project-card');
        
    
        projects.forEach(project => {
            project.style.opacity = '0';
            project.style.transform = 'translateY(30px)';
            project.style.willChange = 'opacity, transform';
            project.style.transition = 'opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1), transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)';
        });

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    requestAnimationFrame(() => {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0)';
                        
                        setTimeout(() => {
                            entry.target.style.willChange = 'auto';
                        }, 600);
                    });

                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -100px 0px'
        });

        projects.forEach(project => {
            observer.observe(project);
        });
    }

    setupPageTransitions() {
        const links = document.querySelectorAll('a:not([href^="#"]):not([target="_blank"])');
        
        links.forEach(link => {
            link.addEventListener('click', (e) => {
                if (link.href.includes(window.location.hostname)) {
                    e.preventDefault();
                    document.body.style.opacity = '0';
                    document.body.style.transition = 'opacity 0.3s ease';
                    
                    setTimeout(() => {
                        window.location.href = link.href;
                    }, 300);
                }
            });
        });
    }

    setupContactForm() {
        const contactForm = document.getElementById('contactForm');
        if (contactForm) {
            contactForm.addEventListener('submit', (e) => {
                e.preventDefault();
                const name = contactForm.querySelector('#name')?.value;
                const email = contactForm.querySelector('#email')?.value;
                const message = contactForm.querySelector('#message')?.value;
                
                if (name && email && message) {
                  
                    const submitBtn = contactForm.querySelector('button[type="submit"]');
                    if (submitBtn) {
                        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Wysyłanie...';
                        submitBtn.disabled = true;
                        
               
                        setTimeout(() => {
                            submitBtn.innerHTML = '<i class="fas fa-check"></i> Wysłano!';
                            contactForm.reset();
                            
                            setTimeout(() => {
                                submitBtn.innerHTML = 'Wyślij wiadomość';
                                submitBtn.disabled = false;
                            }, 2000);
                        }, 1500);
                    }
                } else {
         
                    const inputs = contactForm.querySelectorAll('input, textarea');
                    inputs.forEach(input => {
                        if (!input.value) {
                            input.style.borderColor = 'red';
                            setTimeout(() => {
                                input.style.borderColor = '';
                            }, 2000);
                        }
                    });
                }
            });
        }
    }

    setupThemeToggle() {
        const themeToggle = document.getElementById('theme-toggle');
        if (themeToggle) {
            themeToggle.addEventListener('click', () => {
                document.body.classList.toggle('light-mode');
                const isLightMode = document.body.classList.contains('light-mode');
                themeToggle.innerHTML = `<i class="fas ${isLightMode ? 'fa-sun' : 'fa-moon'}"></i>`;
                localStorage.setItem('theme', isLightMode ? 'light' : 'dark');
                
         
                themeToggle.style.transform = 'scale(0.8)';
                setTimeout(() => {
                    themeToggle.style.transform = 'scale(1.1)';
                    setTimeout(() => {
                        themeToggle.style.transform = 'scale(1)';
                    }, 100);
                }, 100);
            });
            
            if (localStorage.getItem('theme') === 'light') {
                document.body.classList.add('light-mode');
                themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
            }
        }
    }

    setupProjectsFilter() {
        const filterButtons = document.querySelectorAll('.filter-btn');
        const projectCards = document.querySelectorAll('.project-card');
        
        filterButtons.forEach(button => {
            button.addEventListener('click', () => {
                filterButtons.forEach(btn => btn.classList.remove('active'));
                button.classList.add('active');
                
               
                button.style.transform = 'scale(0.95)';
                setTimeout(() => {
                    button.style.transform = 'scale(1)';
                }, 200);
                
                const filterValue = button.getAttribute('data-filter');
                projectCards.forEach(card => {
                    if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {
                        card.style.display = 'block';
                        card.style.animation = 'fadeInUp 0.5s ease forwards';
                    } else {
                        card.style.animation = 'fadeOut 0.5s ease forwards';
                        setTimeout(() => {
                            card.style.display = 'none';
                        }, 500);
                    }
                });
            });
        });
    }

    setupStatsAnimation() {
        const statsSection = document.querySelector('.stats');
        if (!statsSection) return;
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.animateStats();
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        
        observer.observe(statsSection);
    }

    animateStats() {
        document.querySelectorAll('.stat-number').forEach(number => {
            const target = parseInt(number.getAttribute('data-count'));
            const duration = 2000;
            const start = 0;
            const increment = target / (duration / 16);
            
            let current = start;
            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    clearInterval(timer);
                    current = target;
                }
                number.textContent = Math.floor(current);
            }, 16);
        });
    }

    setupSkillsAnimation() {
        document.querySelectorAll('.skill-card').forEach(card => {
            const progressBar = card.querySelector('.progress-bar');
            const percent = parseInt(progressBar.style.width);
            progressBar.style.width = '0%';
            
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        progressBar.style.width = percent + '%';
                        
                     
                        card.style.transform = 'translateY(20px)';
                        card.style.opacity = '0';
                        card.style.transition = 'all 0.6s ease';
                        
                        setTimeout(() => {
                            card.style.transform = 'translateY(0)';
                            card.style.opacity = '1';
                        }, 100);
                        
                        observer.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.5 });
            
            observer.observe(card);
        });
    }

    setupMusicPlayer() {
        try {
            this.musicPlayer = new MusicPlayer();
        } catch (e) {
            console.error('Błąd inicjalizacji odtwarzacza muzyki:', e);
        }
    }

    setupCurrentYear() {
        const yearElement = document.getElementById('current-year');
        if (yearElement) {
            yearElement.textContent = new Date().getFullYear();
        }
    }
}

class MusicPlayer {
    constructor() {
        this.audio = document.getElementById('bgMusic');
        this.playBtn = document.getElementById('playBtn');
        
        if (!this.audio || !this.playBtn) {
            console.log('Elementy odtwarzacza nie znalezione - pomijam inicjalizację');
            return;
        }

        this.progressBar = document.getElementById('progressBar');
        this.volumeSlider = document.getElementById('volumeSlider');
        this.currentTimeEl = document.querySelector('.current-time');
        this.totalTimeEl = document.querySelector('.total-time');
        this.musicCover = document.querySelector('.music-cover');
        this.playerElement = document.querySelector('.music-player');
        this.debugInfo = document.getElementById('audio-debug');

        if (!this.audio.src) {
            this.audio.src = 'medusa.mp3';
        }

        this.isPlaying = false;
        this.init();
    }

    init() {
        this.audio.volume = 0.5;
        if (this.volumeSlider) {
            this.volumeSlider.value = 0.5;
        }
        
        this.setupEventListeners();
    }

    setupEventListeners() {
        if (this.playBtn) {
            this.playBtn.addEventListener('click', () => this.togglePlay());
        }
        
        if (this.progressBar) {
            this.progressBar.addEventListener('input', () => this.setProgress());
        }
        
        if (this.volumeSlider) {
            this.volumeSlider.addEventListener('input', () => this.setVolume());
        }
        
        this.audio.addEventListener('timeupdate', () => this.updateProgress());
        this.audio.addEventListener('loadedmetadata', () => this.setupSong());
        this.audio.addEventListener('ended', () => this.songEnded());
        this.audio.addEventListener('error', (e) => this.handleError(e));
    }

    async togglePlay() {
        try {
            if (this.isPlaying) {
                this.pause();
            } else {
                await this.play();
            }
        } catch (error) {
            this.handlePlayError(error);
        }
    }

    async play() {
        try {
            if (this.audio.ended) {
                this.audio.currentTime = 0;
            }
            
            await this.audio.play();
            
            this.isPlaying = true;
            if (this.playBtn) {
                this.playBtn.innerHTML = '<i class="fas fa-pause"></i>';
                this.playBtn.style.transform = 'scale(0.8)';
                setTimeout(() => {
                    this.playBtn.style.transform = 'scale(1.1)';
                    setTimeout(() => {
                        this.playBtn.style.transform = 'scale(1)';
                    }, 100);
                }, 100);
            }
            if (this.musicCover) {
                this.musicCover.style.animationPlayState = 'running';
            }
            if (this.playerElement) {
                this.playerElement.classList.add('playing');
            }
            this.showStatus('Odtwarzanie');
            
        } catch (error) {
            this.handlePlayError(error);
            throw error;
        }
    }

    pause() {
        this.audio.pause();
        this.isPlaying = false;
        if (this.playBtn) {
            this.playBtn.innerHTML = '<i class="fas fa-play"></i>';
        }
        if (this.musicCover) {
            this.musicCover.style.animationPlayState = 'paused';
        }
        if (this.playerElement) {
            this.playerElement.classList.remove('playing');
        }
        this.showStatus('Wstrzymane');
    }

    handlePlayError(error) {
        console.error('Błąd odtwarzania:', error);
        this.isPlaying = false;
        if (this.playBtn) {
            this.playBtn.innerHTML = '<i class="fas fa-play"></i>';
        }
        
        let errorMsg = 'Błąd: ';
        switch(error.name) {
            case 'NotAllowedError':
                errorMsg = 'Kliknij najpierw gdzieś na stronie, aby odblokować dźwięk';
                break;
            case 'NotSupportedError':
                errorMsg = 'Format pliku nie jest obsługiwany';
                break;
            default:
                errorMsg = error.message || 'Nieznany błąd odtwarzania';
        }
        
        this.showError(errorMsg);
    }

    setProgress() {
        if (!this.progressBar || isNaN(this.audio.duration)) return;
        
        const percent = this.progressBar.value;
        this.audio.currentTime = (percent / 100) * this.audio.duration;
        this.updateTimeDisplay();
    }

    updateProgress() {
        if (!this.progressBar || isNaN(this.audio.duration)) return;
        
        const percent = (this.audio.currentTime / this.audio.duration) * 100;
        this.progressBar.value = percent;
        this.updateTimeDisplay();
    }

    updateTimeDisplay() {
        if (!this.currentTimeEl || !this.totalTimeEl || isNaN(this.audio.duration)) return;
        
        this.currentTimeEl.textContent = this.formatTime(this.audio.currentTime);
        this.totalTimeEl.textContent = this.formatTime(this.audio.duration);
    }

    formatTime(seconds) {
        const minutes = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return `${minutes}:${secs < 10 ? '0' : ''}${secs}`;
    }

    setVolume() {
        if (!this.volumeSlider) return;
        this.audio.volume = this.volumeSlider.value;
        
        this.volumeSlider.style.transform = 'scaleY(1.2)';
        setTimeout(() => {
            this.volumeSlider.style.transform = 'scaleY(1)';
        }, 200);
    }

    setupSong() {
        if (!isNaN(this.audio.duration)) {
            if (this.progressBar) {
                this.progressBar.max = 100;
            }
            this.updateTimeDisplay();
        }
    }

    songEnded() {
        this.pause();
        this.audio.currentTime = 0;
    }

    handleError(e) {
        console.error('Błąd audio:', e);
        const error = this.audio.error;
        let errorMsg = 'Błąd: ';
        
        if (error) {
            switch(error.code) {
                case error.MEDIA_ERR_ABORTED:
                    errorMsg += 'Odtwarzanie przerwane';
                    break;
                case error.MEDIA_ERR_NETWORK:
                    errorMsg += 'Błąd sieci';
                    break;
                case error.MEDIA_ERR_DECODE:
                    errorMsg += 'Błąd dekodowania pliku';
                    break;
                case error.MEDIA_ERR_SRC_NOT_SUPPORTED:
                    errorMsg += 'Format nieobsługiwany';
                    break;
                default:
                    errorMsg += 'Nieznany błąd';
            }
        } else {
            errorMsg += e.message || 'Wystąpił błąd';
        }
        
        this.showError(errorMsg);
    }

    showStatus(message) {
        if (this.debugInfo) {
            this.debugInfo.textContent = message;
            this.debugInfo.style.color = 'var(--primary)';
        }
    }

    showError(message) {
        if (this.debugInfo) {
            this.debugInfo.textContent = message;
            this.debugInfo.style.color = 'red';
            
            this.debugInfo.style.transform = 'translateX(-5px)';
            setTimeout(() => {
                this.debugInfo.style.transform = 'translateX(5px)';
                setTimeout(() => {
                    this.debugInfo.style.transform = 'translateX(0)';
                }, 50);
            }, 50);
        }
    }
}


document.addEventListener('DOMContentLoaded', () => {
    try {
        new PortfolioApp();
    } catch (e) {
        console.error('Błąd inicjalizacji aplikacji:', e);
        
        const loader = document.querySelector('.loader-wrapper');
        if (loader) loader.remove();
    }
});


document.addEventListener('DOMContentLoaded', function() {
  const profileImage = document.getElementById('profileImage');
  const modal = document.getElementById('profileModal');
  const modalImg = document.getElementById('modalImage');
  const closeModal = document.querySelector('.close-modal');

  if (profileImage) {
    profileImage.addEventListener('click', function() {
      modal.style.display = 'block';
      modalImg.src = this.src;
    });
  }

  if (closeModal) {
    closeModal.addEventListener('click', function() {
      modal.style.display = 'none';
    });
  }


  modal.addEventListener('click', function(e) {
    if (e.target === modal) {
      modal.style.display = 'none';
    }
  });


  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && modal.style.display === 'block') {
      modal.style.display = 'none';
    }
  });
});