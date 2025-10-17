
        // Menú móvil
        document.addEventListener('DOMContentLoaded', function() {
            const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
            const mobileMenu = document.querySelector('.mobile-menu');
            
            if (mobileMenuToggle) {
                mobileMenuToggle.addEventListener('click', function() {
                    mobileMenu.classList.toggle('hidden');
                });
                
                // Cerrar menú al hacer clic en un enlace
                const mobileMenuLinks = mobileMenu.querySelectorAll('a');
                mobileMenuLinks.forEach(link => {
                    link.addEventListener('click', function() {
                        mobileMenu.classList.add('hidden');
                    });
                });
            }
            
            // Carrusel de fotos automático
            initCarousel();
            
            // Formulario de contacto
            const contactForm = document.getElementById('contact-form');
            if (contactForm) {
                contactForm.addEventListener('submit', handleFormSubmit);
            }

            // Manejo del desplazamiento suave para las anclas
            document.querySelectorAll('a[href^="#"]').forEach(anchor => {
                anchor.addEventListener('click', function (e) {
                    e.preventDefault();
                    const targetId = this.getAttribute('href');
                    const targetElement = document.querySelector(targetId);
                    
                    if (targetElement) {
                        window.scrollTo({
                            top: targetElement.offsetTop - 80, // Ajuste para el navbar
                            behavior: 'smooth'
                        });
                    }
                });
            });
        });
        
        // Función para el carrusel
        function initCarousel() {
            const carousels = document.querySelectorAll('.carousel-container');
            
            carousels.forEach(carousel => {
                let currentSlide = 0;
                const slides = carousel.querySelectorAll('.carousel-slide');
                const indicators = carousel.querySelectorAll('.carousel-indicator');
                let autoplayInterval;
                
                if (slides.length === 0) return;
                
                // Función para mostrar un slide específico
                function showSlide(n) {
                    // Remover clase active de todas las slides e indicadores
                    slides.forEach(slide => slide.classList.remove('active'));
                    indicators.forEach(indicator => indicator.classList.remove('active'));
                    
                    // Agregar clase active al slide actual e indicador
                    slides[currentSlide].classList.add('active');
                    indicators[currentSlide].classList.add('active');
                }
                
                // Inicializar primer slide
                showSlide(0);
                
                // Función para ir a un slide específico
                window.carouselGoTo = function(n) {
                    currentSlide = n;
                    showSlide(currentSlide);
                    resetAutoplay();
                };
                
                // Función para resetear el autoplay
                function resetAutoplay() {
                    clearInterval(autoplayInterval);
                    startAutoplay();
                }
                
                // Función para iniciar autoplay
                function startAutoplay() {
                    autoplayInterval = setInterval(() => {
                        currentSlide = (currentSlide + 1) % slides.length;
                        showSlide(currentSlide);
                    }, 4000);
                }
                
                // Iniciar autoplay
                startAutoplay();
            });
        }
        
        // Manejo del formulario de contacto
        function handleFormSubmit(e) {
            e.preventDefault();
            
            const nombre = document.getElementById('nombre').value;
            const correo = document.getElementById('correo').value;
            const telefono = document.getElementById('telefono').value;
            const horario = document.getElementById('horario').value;
            const personas = document.getElementById('personas').value;
            const mensaje = document.getElementById('mensaje').value;
            
            // Validar campos
            if (!nombre || !correo || !telefono || !horario || !personas) {
                alert('Por favor completa todos los campos requeridos.');
                return;
            }
            
            // Validar formato de correo
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(correo)) {
                alert('Por favor ingresa un correo electrónico válido.');
                return;
            }
            
            // Validar formato de teléfono (básico)
            const phoneRegex = /^[0-9\s\+\-\(\)]{7,15}$/;
            if (!phoneRegex.test(telefono)) {
                alert('Por favor ingresa un número de teléfono válido.');
                return;
            }
            
            // Validar rango de horario (11:00 - 21:00)
            const [horas, minutos] = horario.split(':').map(Number);
            const horaEnMinutos = horas * 60 + minutos;
            const horaAperturaMinutos = 11 * 60; // 11:00
            const horaCierreMinutos = 21 * 60; // 21:00 (9:00 PM)
            
            if (horaEnMinutos < horaAperturaMinutos || horaEnMinutos > horaCierreMinutos) {
                alert('⏰ El restaurante abre a las 11:00 am y cierra a las 9:00 pm.\n\nPor favor selecciona un horario dentro de este rango.');
                return;
            }
            
            // Crear mensaje para WhatsApp o email
            const whatsappMessage = `Hola El Bombazo,\n\nMe gustaría hacer una reserva:\n\nNombre: ${nombre}\nCorreo: ${correo}\nTeléfono: ${telefono}\nHorario: ${horario}\nCantidad de personas: ${personas}\nMensaje: ${mensaje || 'Sin mensaje adicional'}`;
            
            // Abrir WhatsApp (si deseas enviar por WhatsApp)
            const whatsappNumber = '17028610029'; // Sin el +
            const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;
            
            // Aquí puedes elegir entre WhatsApp o email
            // Para WhatsApp:
            window.open(whatsappURL, '_blank');
            
            // Limpiar formulario
            e.target.reset();
            
            // Mostrar mensaje de éxito con estilo
            const successMessage = document.createElement('div');
            successMessage.className = 'fixed inset-0 flex items-center justify-center z-50';
            successMessage.innerHTML = `
                <div class="bg-black/50 absolute inset-0"></div>
                <div class="bg-white p-6 rounded-lg shadow-xl max-w-md mx-4 relative z-10">
                    <div class="text-center">
                        <i class="fas fa-check-circle text-green-500 text-5xl mb-4"></i>
                        <h3 class="text-xl font-bold mb-2">¡Reserva Enviada!</h3>
                        <p class="text-gray-600 mb-6">Gracias por tu reserva. Nos pondremos en contacto contigo pronto.</p>
                        <button class="btn-primary w-full" id="closeSuccessMessage">Entendido</button>
                    </div>
                </div>
            `;
            
            document.body.appendChild(successMessage);
            document.body.style.overflow = 'hidden';
            
            document.getElementById('closeSuccessMessage').addEventListener('click', function() {
                document.body.removeChild(successMessage);
                document.body.style.overflow = '';
            });
        }
        
        // ===== SLIDER SOBRE NOSOTROS (basado en ejemplo) =====
        let currentSlideAbout = 0;
        const slidesAbout = document.querySelectorAll(".slide-item");
        const dotsAbout = document.querySelectorAll(".dot-about");
        const slidesContainerAbout = document.querySelector(".slides-about");
        
        function showSobreNosotrosSlide(index) {
            if (index < 0) index = slidesAbout.length - 1;
            if (index >= slidesAbout.length) index = 0;
            currentSlideAbout = index;
            
            // Mover slides con transform translateX
            if (slidesContainerAbout) {
                slidesContainerAbout.style.transform = `translateX(-${currentSlideAbout * 100}%)`;
            }
            
            // Actualizar indicadores
            dotsAbout.forEach((dot) => dot.classList.remove("active"));
            if (dotsAbout[currentSlideAbout]) {
                dotsAbout[currentSlideAbout].classList.add("active");
            }
        }
        
        // Autoplay cada 4 segundos
        let autoplayIntervalAbout = setInterval(() => {
            showSobreNosotrosSlide(currentSlideAbout + 1);
        }, 4000);
        
        // Reanudar autoplay al hacer clic en dots
        dotsAbout.forEach((dot, idx) => {
            dot.addEventListener("click", () => {
                clearInterval(autoplayIntervalAbout);
                showSobreNosotrosSlide(idx);
                autoplayIntervalAbout = setInterval(() => {
                    showSobreNosotrosSlide(currentSlideAbout + 1);
                }, 4000);
            });
        });

        // ===== FUNCIONALIDAD DEL MENÚ =====
        document.addEventListener('DOMContentLoaded', function() {
            const categoryButtons = document.querySelectorAll('.menu-category-btn');
            const categorySections = document.querySelectorAll('.menu-category-section');

            if (categoryButtons.length > 0) {
                categoryButtons.forEach(button => {
                    button.addEventListener('click', function() {
                        const category = this.getAttribute('data-category');
                        
                        // Remover clase active de todos los botones
                        categoryButtons.forEach(btn => {
                            btn.classList.remove('active');
                        });
                        
                        // Remover clase active de todas las secciones
                        categorySections.forEach(section => {
                            section.classList.remove('active');
                        });
                        
                        // Agregar clase active al botón clickeado
                        this.classList.add('active');
                        
                        // Mostrar la sección correspondiente
                        const activeSection = document.getElementById(category);
                        if (activeSection) {
                            activeSection.classList.add('active');
                        }
                    });
                });
            }
        });
    

/* ===== PRELOADER SCRIPT ===== */
window.addEventListener('load', function() {
    const preloader = document.getElementById('preloader');
    if (preloader) {
        setTimeout(function() {
            preloader.classList.add('hidden');
        }, 800);
    }
});

// Fallback: Ocultar preloader después de 3 segundos si hay un problema
setTimeout(function() {
    const preloader = document.getElementById('preloader');
    if (preloader && !preloader.classList.contains('hidden')) {
        preloader.classList.add('hidden');
    }
}, 3000);