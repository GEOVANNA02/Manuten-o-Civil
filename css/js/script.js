document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();

    // Simula envio do formulário
    document.getElementById('formMsg').style.display = 'block';

    // Limpar campos
    this.reset();
});
