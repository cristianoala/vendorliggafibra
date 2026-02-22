/**
 * Ligga Telecom - Script de Interatividade
 */

// Função para abrir o WhatsApp com mensagem personalizada
function handleWhatsApp() {
    const phoneNumber = "5541987600220";
    const message = "Olá! Gostaria de saber mais sobre os planos de internet da Ligga Telecom.";
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
    
    window.open(whatsappUrl, "_blank");
}

// Função para rolar suavemente até a seção de planos
function scrollToPlans() {
    const plansSection = document.getElementById('plans');
    if (plansSection) {
        plansSection.scrollIntoView({ behavior: 'smooth' });
    }
}

// Efeito de transparência na Navbar ao rolar a página
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.padding = '10px 0';
        navbar.style.backgroundColor = 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = '0 5px 15px rgba(0,0,0,0.1)';
    } else {
        navbar.style.padding = '15px 0';
        navbar.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = 'none';
    }
});

// Log de inicialização (opcional)
console.log("Site da Ligga Telecom carregado com sucesso! 🚀");
