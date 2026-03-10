document.addEventListener("DOMContentLoaded", () => {

    // =========================================
    // LÓGICA 1: Magic Social Share Menu 
    // =========================================
    const menu = document.querySelector('.menu');

    // Abre el menú cuando el ratón entra en el área
    menu.addEventListener('mouseenter', () => {
        menu.classList.add('active');
    });

    // Cierra el menú cuando el ratón sale del área
    menu.addEventListener('mouseleave', () => {
        menu.classList.remove('active');
    });


    // =========================================
    // LÓGICA 2: Animated Navbar Inferior
    // =========================================
    const navItems = document.querySelectorAll('.navigation ul li');
    const bottomNav = document.getElementById('bottom-nav');

    function activeLink(event) {
        // 1. Quitar la clase 'active' de todos los elementos
        navItems.forEach((item) => {
            item.classList.remove('active');
        });

        // 2. Añadir la clase 'active' al elemento sobre el que está el ratón
        this.classList.add('active');

        // 3. Crear el efecto "Ripple" (onda) al pasar el ratón
        // Calculamos la posición exacta por donde entró el ratón
        let x = event.clientX - bottomNav.getBoundingClientRect().left;
        let y = event.clientY - bottomNav.getBoundingClientRect().top;

        let ripples = document.createElement('span');
        ripples.classList.add('ripple');
        ripples.style.left = x + 'px';
        ripples.style.top = y + 'px';

        this.appendChild(ripples);

        // Limpiar la onda después de que termine la animación visual
        setTimeout(() => {
            ripples.remove();
        }, 500);
    }

    // Cambiamos el evento de 'click' a 'mouseenter' para cada icono
    navItems.forEach((item) => {
        item.addEventListener('mouseenter', activeLink);
    });

});