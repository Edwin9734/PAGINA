// Funcionalidad de pestañas
document.addEventListener('DOMContentLoaded', function() {
    // Referencias a elementos
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    // Función para cambiar pestañas
    function switchTab(targetTab) {
        // Remover clases activas
        tabButtons.forEach(btn => btn.classList.remove('active'));
        tabContents.forEach(content => content.classList.remove('active'));

        // Agregar clase activa al botón clickeado
        const activeButton = document.querySelector(`[data-tab="${targetTab}"]`);
        activeButton.classList.add('active');

        // Mostrar contenido correspondiente
        const activeContent = document.getElementById(targetTab);
        activeContent.classList.add('active');

        // Efectos especiales por pestaña
        if (targetTab === 'arquitectura') {
            initializeStarDiagram();
        } else if (targetTab === 'equipo') {
            animateTeamMembers();
        }
    }

    // Event listeners para botones de pestañas
    tabButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const targetTab = this.getAttribute('data-tab');
            switchTab(targetTab);
            
            // Scroll suave hacia arriba
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    });

    // Inicializar diagrama de estrella
    function initializeStarDiagram() {
        const starPoints = document.querySelectorAll('.star-point');
        const connectorLines = document.querySelectorAll('.connector-line');
        
        // Resetear opacidades
        starPoints.forEach(point => {
            point.style.opacity = '0';
            point.style.transform = point.style.transform + ' scale(0.5)';
        });
        
        connectorLines.forEach(line => {
            line.style.opacity = '0';
            line.style.transform = line.style.transform + ' scaleX(0)';
        });
        
        // Animar líneas conectoras primero
        connectorLines.forEach((line, index) => {
            setTimeout(() => {
                line.style.transition = 'all 0.8s ease';
                line.style.opacity = '1';
                line.style.transform = line.style.transform.replace('scaleX(0)', 'scaleX(1)');
            }, index * 100);
        });
        
        // Luego animar puntos
        starPoints.forEach((point, index) => {
            setTimeout(() => {
                point.style.transition = 'all 0.6s ease';
                point.style.opacity = '1';
                point.style.transform = point.style.transform.replace('scale(0.5)', 'scale(1)');
            }, 600 + (index * 150));

            // Event listener para mostrar descripción
            point.addEventListener('mouseenter', function() {
                const description = this.querySelector('.point-description');
                if (description) {
                    positionDescription(this, description);
                }
            });
        });

        // Animar centro de la estrella al final
        const starCenter = document.querySelector('.star-center');
        if (starCenter) {
            setTimeout(() => {
                starCenter.style.transform = 'translate(-50%, -50%) scale(1.05)';
                setTimeout(() => {
                    starCenter.style.transform = 'translate(-50%, -50%) scale(1)';
                }, 300);
            }, 1500);
        }
    }

    // Posicionar descripciones de la arquitectura
    function positionDescription(point, description) {
        const position = point.getAttribute('data-position');
        
        // Reset positioning
        description.style.left = '';
        description.style.right = '';
        description.style.top = '';
        description.style.bottom = '';
        description.style.transform = '';
        description.style.margin = '';
        
        switch(position) {
            case 'top-left':
                description.style.top = '100%';
                description.style.left = '0';
                description.style.marginTop = '10px';
                break;
            case 'top-right':
                description.style.top = '100%';
                description.style.right = '0';
                description.style.marginTop = '10px';
                break;
            case 'right':
                description.style.top = '50%';
                description.style.left = '-230px';
                description.style.transform = 'translateY(-50%)';
                break;
            case 'bottom-right':
                description.style.bottom = '100%';
                description.style.right = '0';
                description.style.marginBottom = '10px';
                break;
            case 'bottom-left':
                description.style.bottom = '100%';
                description.style.left = '0';
                description.style.marginBottom = '10px';
                break;
            case 'left':
                description.style.top = '50%';
                description.style.right = '-230px';
                description.style.transform = 'translateY(-50%)';
                break;
        }
    }

    // Animar miembros del equipo
    function animateTeamMembers() {
        const teamMembers = document.querySelectorAll('.team-member');
        
        teamMembers.forEach((member, index) => {
            member.style.opacity = '0';
            member.style.transform = 'translateY(50px)';
            
            setTimeout(() => {
                member.style.transition = 'all 0.6s ease';
                member.style.opacity = '1';
                member.style.transform = 'translateY(0)';
            }, index * 150);
        });
    }

    // Efectos de hover mejorados para características del producto
    const features = document.querySelectorAll('.feature');
    features.forEach(feature => {
        feature.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
            this.style.boxShadow = '0 10px 30px rgba(102, 126, 234, 0.2)';
        });
        
        feature.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
            this.style.boxShadow = 'none';
        });
    });

    // Animación para servicios
    const serviceItems = document.querySelectorAll('.service-item');
    serviceItems.forEach((item, index) => {
        item.addEventListener('mouseenter', function() {
            this.style.backgroundColor = '#f8f9ff';
            this.style.borderLeft = '4px solid #667eea';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.backgroundColor = 'white';
            this.style.borderLeft = 'none';
        });
    });

    // Efectos para los escritorios en ubicación
    const desks = document.querySelectorAll('.desk');
    desks.forEach(desk => {
        desk.addEventListener('mouseenter', function() {
            this.style.transform = 'translateX(10px)';
            this.style.backgroundColor = '#f8f9ff';
            this.style.borderLeft = '4px solid #667eea';
        });
        
        desk.addEventListener('mouseleave', function() {
            this.style.transform = 'translateX(0)';
            this.style.backgroundColor = 'white';
            this.style.borderLeft = 'none';
        });
    });

    // Función para detectar scroll y animar elementos
    function animateOnScroll() {
        const elements = document.querySelectorAll('.animate-on-scroll');
        elements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const elementBottom = element.getBoundingClientRect().bottom;
            
            if (elementTop < window.innerHeight && elementBottom > 0) {
                element.classList.add('animated');
            }
        });
    }

    // Listener para scroll
    window.addEventListener('scroll', animateOnScroll);

    // Funcionalidad de búsqueda (opcional)
    function createSearchFunctionality() {
        const searchInput = document.createElement('input');
        searchInput.type = 'text';
        searchInput.placeholder = 'Buscar en la página...';
        searchInput.className = 'search-input';
        searchInput.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 0.5rem 1rem;
            border: 2px solid #667eea;
            border-radius: 25px;
            outline: none;
            background: white;
            box-shadow: 0 2px 10px rgba(0,0,0,0.1);
            z-index: 1001;
            display: none;
        `;
        
        document.body.appendChild(searchInput);

        // Toggle búsqueda con Ctrl+F
        document.addEventListener('keydown', function(e) {
            if (e.ctrlKey && e.key === 'f') {
                e.preventDefault();
                searchInput.style.display = searchInput.style.display === 'none' ? 'block' : 'none';
                if (searchInput.style.display === 'block') {
                    searchInput.focus();
                }
            }
        });

        // Funcionalidad de búsqueda
        searchInput.addEventListener('input', function() {
            const query = this.value.toLowerCase();
            const allText = document.querySelectorAll('p, h1, h2, h3, h4, h5, span');
            
            allText.forEach(element => {
                if (element.textContent.toLowerCase().includes(query) && query !== '') {
                    element.style.backgroundColor = '#ffeb3b';
                    element.style.transition = 'background-color 0.3s ease';
                } else {
                    element.style.backgroundColor = 'transparent';
                }
            });
        });
    }

    // Inicializar funcionalidades adicionales
    createSearchFunctionality();

    // Función para mostrar notificaciones
    function showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background: ${type === 'success' ? '#4CAF50' : type === 'warning' ? '#FF9800' : '#667eea'};
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 10px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
            z-index: 1002;
            transform: translateX(300px);
            transition: transform 0.3s ease;
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);
        
        setTimeout(() => {
            notification.style.transform = 'translateX(300px)';
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 3000);
    }

    // Funcionalidad de impresión mejorada
    function setupPrintFunctionality() {
        const printButton = document.createElement('button');
        printButton.innerHTML = '<i class="fas fa-print"></i> Imprimir';
        printButton.className = 'print-btn';
        printButton.style.cssText = `
            position: fixed;
            bottom: 20px;
            right: 20px;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            border: none;
            padding: 1rem 1.5rem;
            border-radius: 50px;
            cursor: pointer;
            box-shadow: 0 4px 15px rgba(102, 126, 234, 0.3);
            z-index: 1000;
            transition: transform 0.3s ease;
            font-weight: bold;
        `;
        
        printButton.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.1)';
        });
        
        printButton.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
        
        printButton.addEventListener('click', function() {
            // Preparar página para impresión
            document.body.classList.add('print-mode');
            
            // Mostrar todas las pestañas para impresión
            tabContents.forEach(content => {
                content.style.display = 'block';
                content.style.pageBreakAfter = 'always';
            });
            
            showNotification('Preparando página para impresión...', 'info');
            
            setTimeout(() => {
                window.print();
                
                // Restaurar vista normal después de imprimir
                setTimeout(() => {
                    document.body.classList.remove('print-mode');
                    tabContents.forEach((content, index) => {
                        if (index === 0) {
                            content.style.display = 'block';
                        } else {
                            content.style.display = 'none';
                        }
                    });
                    // Reactivar pestaña activa
                    const activeTab = document.querySelector('.tab-btn.active');
                    if (activeTab) {
                        const targetTab = activeTab.getAttribute('data-tab');
                        switchTab(targetTab);
                    }
                }, 1000);
            }, 500);
        });
        
        document.body.appendChild(printButton);
    }

    // Inicializar funcionalidades adicionales
    setupPrintFunctionality();

    // Función para manejar el redimensionamiento de ventana
    function handleResize() {
        const starDiagram = document.querySelector('.star-diagram');
        if (starDiagram && window.innerWidth < 768) {
            starDiagram.style.transform = 'scale(0.8)';
        } else if (starDiagram) {
            starDiagram.style.transform = 'scale(1)';
        }
    }

    // Listener para redimensionamiento
    window.addEventListener('resize', handleResize);

    // Ejecutar al cargar
    handleResize();
    
    // Mostrar notificación de bienvenida
    setTimeout(() => {
        showNotification('¡Bienvenido a SoftTech Solutions! Explora nuestras pestañas.', 'success');
    }, 1000);

    // Inicializar primera pestaña con animación
    animateTeamMembers();

    // Preloading de imágenes y recursos
    function preloadResources() {
        const images = [
            'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css'
        ];
        
        images.forEach(src => {
            const link = document.createElement('link');
            link.rel = 'prefetch';
            link.href = src;
            document.head.appendChild(link);
        });
    }

    preloadResources();

    // Analytics simulados (para demostración)
    function trackPageView(section) {
        console.log(`Vista de sección: ${section} - Timestamp: ${new Date().toISOString()}`);
        
        // Aquí se podría integrar con Google Analytics o similar
        // gtag('event', 'page_view', { page_title: section });
    }

    // Track cambios de pestaña
    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            const section = this.getAttribute('data-tab');
            trackPageView(section);
        });
    });

    console.log('🚀 SoftTech Solutions - Página cargada satisfactoriamente');
    console.log('💡 Usa Ctrl+F para buscar contenido en la página');
    console.log('🖨️  Usa el botón flotante para imprimir toda la información');
});