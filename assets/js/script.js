  const toggleBtn = document.querySelector('.menu-toggle');
  const mobileMenu = document.getElementById('mobileMenu');

  toggleBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('open');
  });





document.addEventListener('DOMContentLoaded', function() {
  // Duplicate brand logos for infinite effect
  const sliderTrack = document.querySelector('.slider-track');
  const brandLogos = document.querySelectorAll('.brand-logo');
  
  // Clone all brand logos and append them to create seamless loop
  brandLogos.forEach(logo => {
    const clone = logo.cloneNode(true);
    sliderTrack.appendChild(clone);
  });
  
  // Count-up animation
  const countUpElements = document.querySelectorAll('.count-up');
  
  const animateCountUp = (element, target) => {
    const duration = 2000; // Animation duration in ms
    const start = 0;
    const increment = target / (duration / 16); // 60fps
    
    const updateCount = () => {
      const current = +element.innerText;
      if (current < target) {
        element.innerText = Math.ceil(current + increment);
        requestAnimationFrame(updateCount);
      } else {
        element.innerText = target;
      }
    };
    
    updateCount();
  };
  
  countUpElements.forEach(element => {
    const target = parseInt(element.getAttribute('data-target'));
    animateCountUp(element, target);
  });
  
  // Create floating particles
  const particlesContainer = document.querySelector('.trust-particles');
  const particleCount = 30;
  
  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement('div');
    particle.classList.add('particle');
    
    // Random size between 2px and 6px
    const size = Math.random() * 4 + 2;
    particle.style.width = `${size}px`;
    particle.style.height = `${size}px`;
    
    // Random position
    particle.style.left = `${Math.random() * 100}%`;
    particle.style.top = `${Math.random() * 100}%`;
    
    // Random animation
    const duration = Math.random() * 20 + 10;
    const delay = Math.random() * 5;
    particle.style.animation = `float ${duration}s linear ${delay}s infinite`;
    
    particlesContainer.appendChild(particle);
  }
});






   document.addEventListener('DOMContentLoaded', function() {
            // Intersection Observer for scroll animations
            const observerOptions = {
                threshold: 0.2,
                rootMargin: '0px 0px -100px 0px'
            };

            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                    }
                });
            }, observerOptions);

            // Observe elements
            const elementsToAnimate = document.querySelectorAll('.section-header, .testimonial-card');
            elementsToAnimate.forEach(el => observer.observe(el));

            // 3D tilt effect with improved performance
            const cards = document.querySelectorAll('.testimonial-card');
            const animateCard = (card, e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                const angleY = (x - centerX) / 20;
                const angleX = (centerY - y) / 20;
                
                card.style.transform = `perspective(1000px) rotateX(${angleX}deg) rotateY(${angleY}deg) translateY(-10px)`;
            };

            let isHovering = false;
            
            cards.forEach(card => {
                card.addEventListener('mouseenter', () => {
                    isHovering = true;
                    card.style.transition = 'transform 0.1s ease-out';
                });

                card.addEventListener('mousemove', (e) => {
                    if (isHovering) {
                        requestAnimationFrame(() => {
                            animateCard(card, e);
                        });
                    }
                });

                card.addEventListener('mouseleave', () => {
                    isHovering = false;
                    card.style.transition = 'transform 0.5s ease';
                    card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(-10px)';
                });
            });

            // Mobile slider with improved touch support
            const container = document.getElementById('testimonialsContainer');
            const prevBtn = document.getElementById('prevBtn');
            const nextBtn = document.getElementById('nextBtn');
            
            if (container && prevBtn && nextBtn) {
                let currentIndex = 0;
                const cards = document.querySelectorAll('.testimonial-card');
                const cardWidth = cards[0].offsetWidth + 32; // including gap
                const maxIndex = cards.length - 1;
                let isDragging = false;
                let startX, scrollLeft;
                
                function updateSlider() {
                    container.scrollTo({
                        left: currentIndex * cardWidth,
                        behavior: 'smooth'
                    });
                }
                
                nextBtn.addEventListener('click', () => {
                    currentIndex = currentIndex < maxIndex ? currentIndex + 1 : 0;
                    updateSlider();
                });
                
                prevBtn.addEventListener('click', () => {
                    currentIndex = currentIndex > 0 ? currentIndex - 1 : maxIndex;
                    updateSlider();
                });
                
                // Touch and drag support
                container.addEventListener('touchstart', (e) => {
                    isDragging = true;
                    startX = e.touches[0].pageX - container.offsetLeft;
                    scrollLeft = container.scrollLeft;
                }, { passive: true });
                
                container.addEventListener('touchmove', (e) => {
                    if (!isDragging) return;
                    e.preventDefault();
                    const x = e.touches[0].pageX - container.offsetLeft;
                    const walk = (x - startX) * 2;
                    container.scrollLeft = scrollLeft - walk;
                }, { passive: false });
                
                container.addEventListener('touchend', () => {
                    isDragging = false;
                    const newIndex = Math.round(container.scrollLeft / cardWidth);
                    currentIndex = Math.max(0, Math.min(newIndex, maxIndex));
                    updateSlider();
                }, { passive: true });
                
                // Auto-slide with pause on hover
                let slideInterval = setInterval(() => {
                    if (!isHovering) {
                        currentIndex = currentIndex < maxIndex ? currentIndex + 1 : 0;
                        updateSlider();
                    }
                }, 5000);
                
                container.addEventListener('mouseenter', () => {
                    isHovering = true;
                });
                
                container.addEventListener('mouseleave', () => {
                    isHovering = false;
                });
            }
            
            // Dynamic floating elements with optimized performance
            const floatingContainer = document.querySelector('.floating-elements');
            const floatingElements = [];
            const colors = [
                'rgba(206, 255, 0, 0.05)',
                'rgba(206, 255, 0, 0.03)',
                'rgba(206, 255, 0, 0.07)'
            ];
            
            function createFloatingElements() {
                for (let i = 0; i < 5; i++) {
                    const element = document.createElement('div');
                    element.className = 'floating-element';
                    const size = Math.random() * 200 + 100;
                    const posX = Math.random() * 100;
                    const posY = Math.random() * 100;
                    const duration = Math.random() * 20 + 10;
                    const delay = Math.random() * 10;
                    const color = colors[Math.floor(Math.random() * colors.length)];
                    
                    element.style.width = `${size}px`;
                    element.style.height = `${size}px`;
                    element.style.top = `${posY}%`;
                    element.style.right = `${posX}%`;
                    element.style.animationDuration = `${duration}s`;
                    element.style.animationDelay = `${delay}s`;
                    element.style.opacity = Math.random() * 0.3 + 0.1;
                    element.style.background = color;
                    
                    floatingContainer.appendChild(element);
                    floatingElements.push({
                        element,
                        x: Math.random() * 100,
                        y: Math.random() * 100,
                        speed: Math.random() * 0.02 + 0.01
                    });
                }
            }
            
            createFloatingElements();
            
            // Pulse animation for cards
            const pulseElements = document.querySelectorAll('.pulse-effect');
            pulseElements.forEach(el => {
                el.style.animationDelay = `${Math.random() * 2}s`;
            });
        });





        // معالجة إرسال النموذج
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // الحصول على قيم النموذج
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const message = document.getElementById('message').value;
    
    // هنا عادةً ما ترسل البيانات إلى الخادم
    console.log({ name, email, phone, message });
    
    // عرض رسالة نجاح
    alert('شكراً على رسالتك! سنتواصل معك قريباً.');
    
    // إعادة تعيين النموذج
    this.reset();
});

// تهيئة خرائط جوجل
function initMap() {
    // استبدل بالإحداثيات المطلوبة
    const location = { lat: 24.7136, lng: 46.6753 }; // إحداثيات الرياض كمثال
    
    const map = new google.maps.Map(document.getElementById('map'), {
        zoom: 14,
        center: location,
        styles: [
            {
                "featureType": "all",
                "elementType": "geometry",
                "stylers": [
                    {
                        "color": "#1d1d1d"
                    }
                ]
            },
            {
                "featureType": "all",
                "elementType": "labels.text.fill",
                "stylers": [
                    {
                        "gamma": 0.01
                    },
                    {
                        "lightness": 20
                    },
                    {
                        "color": "#ceff00"
                    }
                ]
            },
            {
                "featureType": "all",
                "elementType": "labels.text.stroke",
                "stylers": [
                    {
                        "saturation": -31
                    },
                    {
                        "lightness": -33
                    },
                    {
                        "weight": 2
                    },
                    {
                        "gamma": 0.8
                    }
                ]
            },
            {
                "featureType": "all",
                "elementType": "labels.icon",
                "stylers": [
                    {
                        "visibility": "off"
                    }
                ]
            },
            {
                "featureType": "administrative",
                "elementType": "geometry",
                "stylers": [
                    {
                        "lightness": 40
                    }
                ]
            },
            {
                "featureType": "landscape",
                "elementType": "geometry",
                "stylers": [
                    {
                        "lightness": 30
                    },
                    {
                        "color": "#000000"
                    }
                ]
            },
            {
                "featureType": "poi",
                "elementType": "geometry",
                "stylers": [
                    {
                        "saturation": 20
                    }
                ]
            },
            {
                "featureType": "poi.park",
                "elementType": "geometry",
                "stylers": [
                    {
                        "lightness": 20
                    },
                    {
                        "saturation": -20
                    }
                ]
            },
            {
                "featureType": "road",
                "elementType": "geometry",
                "stylers": [
                    {
                        "lightness": 10
                    },
                    {
                        "saturation": -30
                    }
                ]
            },
            {
                "featureType": "road",
                "elementType": "geometry.stroke",
                "stylers": [
                    {
                        "saturation": 25
                    },
                    {
                        "lightness": 25
                    }
                ]
            },
            {
                "featureType": "water",
                "elementType": "all",
                "stylers": [
                    {
                        "lightness": -20
                    }
                ]
            }
        ]
    });
    
    // إضافة علامة
    new google.maps.Marker({
        position: location,
        map: map,
        title: 'موقعنا',
        icon: {
            path: google.maps.SymbolPath.CIRCLE,
            scale: 10,
            fillColor: '#ceff00',
            fillOpacity: 1,
            strokeWeight: 0
        }
    });
}

// الاحتياط في حالة عدم تحميل واجهة برمجة تطبيقات خرائط جوجل
window.onload = function() {
    if (typeof google === 'undefined') {
        document.getElementById('map').innerHTML = 
            '<div style="height:100%; display:flex; align-items:center; justify-content:center; background:#111; color:#ceff00; border-radius:10px;">' +
            'فشل تحميل خرائط جوجل. يرجى التحقق من اتصال الإنترنت.' +
            '</div>';
    }
};






document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    
    const targetId = this.getAttribute('href');
    const targetElement = document.querySelector(targetId);
    
    if(targetElement) {
      const navbarHeight = document.querySelector('.navbar').offsetHeight;
      const targetPosition = targetElement.offsetTop - navbarHeight;
      
      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
      
      history.pushState(null, null, targetId);
    }
  });
});





    // Preloader Functionality
    document.addEventListener('DOMContentLoaded', function() {
      const preloader = document.querySelector('.preloader');
      const loadingProgress = document.querySelector('.loading-progress');
      
      // Simulate loading progress
      let progress = 0;
      const interval = setInterval(() => {
        progress += Math.random() * 10;
        if (progress >= 100) {
          progress = 100;
          clearInterval(interval);
          
          // Add fade-out class
          preloader.classList.add('fade-out');
          
          // Remove preloader after animation
          setTimeout(() => {
            preloader.style.display = 'none';
          }, 5000);
        }
        loadingProgress.style.width = `${progress}%`;
      }, 500);
    });




    AOS.init({
  disable: false, // تعطيل AOS على أجهزة معينة (false يعني مفعل على جميع الأجهزة)
  startEvent: 'DOMContentLoaded', // الحدث الذي يبدأ عنده AOS
  initClassName: 'aos-init', // كلاس يضاف عند التهيئة
  animatedClassName: 'aos-animate', // كلاس يضاف عند التشغيل
  useClassNames: false, // إذا كنت تريد استخدام الكلاسات بدلاً من data-aos
  disableMutationObserver: false, // تعطيل مراقبة DOM (غير موصى به)
  debounceDelay: 50, // تأخير إعادة الحساب عند تغيير حجم النافذة
  throttleDelay: 99, // تأخير التمرير لتحسين الأداء
  
  // إعدادات التمرير:
  offset: 120, // الإزاحة (بكسل) من العنصر
  delay: 0, // تأخير الانتقال (يجب تحديده لكل عنصر)
  duration: 400, // مدة الانتقال
  easing: 'ease', // نوع الحركة
  once: false, // هل يتم تشغيله مرة واحدة
  mirror: false, // هل يعكس الانتقال عند التمرير للأسفل
  anchorPlacement: 'top-bottom', // موضع الربط للعنصر
});