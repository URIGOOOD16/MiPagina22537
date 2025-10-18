// Espera a que todo el contenido del HTML se cargue
document.addEventListener('DOMContentLoaded', () => {

    // --- Funcionalidad del botón para cambiar tema ---
    const themeToggleButton = document.getElementById('theme-toggle');
    
    themeToggleButton.addEventListener('click', () => {
        // Añade o quita la clase 'dark-theme' del body
        document.body.classList.toggle('dark-theme');
    });

    // --- Funcionalidad para los botones de Servicios ---
    const serviceButtons = document.querySelectorAll('.service-btn');
    
    serviceButtons.forEach(button => {
        button.addEventListener('click', () => {
            alert(`Has hecho clic en: ${button.textContent}`);
        });
    });

    // --- Funcionalidad para el formulario de Contacto ---
    const contactForm = document.getElementById('contact-form');
    
    contactForm.addEventListener('submit', (event) => {
        // Evita que la página se recargue al enviar el formulario
        event.preventDefault(); 
        alert('¡Formulario enviado! (simulación)');
        // Limpia el formulario después de enviarlo
        contactForm.reset();
    });

});