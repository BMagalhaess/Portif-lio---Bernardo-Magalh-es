// script.js
document.addEventListener('DOMContentLoaded', function() {
    // Tema escuro/claro
    const themeToggle = document.getElementById('theme-toggle');
    const themeIcon = themeToggle.querySelector('i');

    // Alternar tema
    themeToggle.addEventListener('click', function() {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        
        if (currentTheme === 'dark') {
            document.documentElement.removeAttribute('data-theme');
            themeIcon.classList.remove('fa-sun');
            themeIcon.classList.add('fa-moon');
            localStorage.setItem('theme', 'light');
        } else {
            document.documentElement.setAttribute('data-theme', 'dark');
            themeIcon.classList.remove('fa-moon');
            themeIcon.classList.add('fa-sun');
            localStorage.setItem('theme', 'dark');
        }
    });
    
    // Menu mobile
    const menuToggle = document.getElementById('menu-toggle');
    const navMenu = document.getElementById('pagscabecalho');
    
    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            
            // Alternar ícone do menu
            const menuIcon = menuToggle.querySelector('i');
            if (navMenu.classList.contains('active')) {
                menuIcon.classList.remove('fa-bars');
                menuIcon.classList.add('fa-times');
            } else {
                menuIcon.classList.remove('fa-times');
                menuIcon.classList.add('fa-bars');
            }
        });
        
        // Fechar menu ao clicar em um link
        const navLinks = navMenu.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                navMenu.classList.remove('active');
                const menuIcon = menuToggle.querySelector('i');
                menuIcon.classList.remove('fa-times');
                menuIcon.classList.add('fa-bars');
            });
        });
    }
    
    // Formulário de contato
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Validação básica
            const nome = this.querySelector('input[type="text"]').value;
            const email = this.querySelector('input[type="email"]').value;
            const mensagem = this.querySelector('textarea').value;
            
            if (!nome || !email || !mensagem) {
                alert('Por favor, preencha todos os campos.');
                return;
            }
            
            if (!isValidEmail(email)) {
                alert('Por favor, insira um email válido.');
                return;
            }
            
            // Simular envio
            alert('Mensagem enviada com sucesso! Entrarei em contato em breve.');
            this.reset();
        });
    }
    
 // Botão de download do currículo
    const downloadBtn = document.getElementById('curriculo');
    if (downloadBtn) {
        downloadBtn.addEventListener('click', function(e) {
            e.preventDefault();
            // Substituir pela URL real do currículo
            alert('Ainda colocarei meu currículo aqui :)');
            // window.open('URL_DO_MEU_CURRICULO.pdf', '_blank');
        });
    }
    
    // Botões de redes sociais
    const linkedinBtn = document.querySelector('.button-redes:nth-child(1)');
    const githubBtn = document.querySelector('.button-redes:nth-child(2)');
    
    if (linkedinBtn) {
        linkedinBtn.addEventListener('click', function() {
            window.open('https://www.linkedin.com/in/bernardo-magalh%C3%A3es-089653391/', '_blank');
        });
    }
    
    if (githubBtn) {
        githubBtn.addEventListener('click', function() {
            window.open('https://github.com/BMagalhaess', '_blank');
        });
    }
    
});