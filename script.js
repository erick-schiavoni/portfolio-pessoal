// Aguarda o DOM ready antes de executar os scripts
document.addEventListener('DOMContentLoaded', () => {

    // Alternar temas (claro / escuro)
    const btnTema = document.getElementById('btn-tema');
    const body = document.body;

    btnTema.addEventListener('click', () => {
        body.classList.toggle('tema-escuro');

        // Atualiza o texto do botão conforme o tema ativo
        if (body.classList.contains('tema-escuro')) {
            btnTema.textContent = '☀️ Modo Claro';
        } else {
            btnTema.textContent = '🌙 Modo Escuro';
        }
    });

    // Menu para dispositivos móveis
    const btnMenu = document.getElementById('btn-menu');
    const menuPrincipal = document.getElementById('menu-principal');
    const linksMenu = document.querySelectorAll('.nav-link');

    btnMenu.addEventListener('click', () => {
        const aberto = menuPrincipal.classList.toggle('aberto');
        btnMenu.setAttribute('aria-expanded', aberto);
    });

    // Fecha o menu mobile automaticamente ao clicar em uma âncora
    linksMenu.forEach((link) => {
        link.addEventListener('click', () => {
            menuPrincipal.classList.remove('aberto');
            btnMenu.setAttribute('aria-expanded', 'false');
        });
    });

    // Simulação e validação de formulário de contato
    const formContato = document.getElementById('form-contato');
    const inputNome = document.getElementById('nome');
    const inputEmail = document.getElementById('email');
    const inputMensagem = document.getElementById('mensagem');

    const erroNome = document.getElementById('erro-nome');
    const erroEmail = document.getElementById('erro-email');
    const erroMensagem = document.getElementById('erro-mensagem');
    const feedbackEnvio = document.getElementById('feedback-envio');

    // Expressão regular simples para validar formato usuario@dominio.com
    function validarFormatoEmail(email) {
        const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regexEmail.test(email);
    }

    formContato.addEventListener('submit', (evento) => {
        // Impede o recarregamento padrão da página ao enviar o formulário
        evento.preventDefault();

        let formularioValido = true;

        // Limpa mensagens de erro e feedback anteriores
        erroNome.textContent = '';
        erroEmail.textContent = '';
        erroMensagem.textContent = '';
        inputNome.classList.remove('invalido');
        inputEmail.classList.remove('invalido');
        inputMensagem.classList.remove('invalido');
        feedbackEnvio.classList.add('oculto');

        // Validação do campo "nome"
        if (inputNome.value.trim() === '') {
            erroNome.textContent = 'Por favor, preencha o seu nome.';
            inputNome.classList.add('invalido');
            formularioValido = false;
        }

        // Validação do campo "e-mail" 
        const emailDigitado = inputEmail.value.trim();
        if (emailDigitado === '') {
            erroEmail.textContent = 'Por favor, informe o seu e-mail.';
            inputEmail.classList.add('invalido');
            formularioValido = false;
        } else if (!validarFormatoEmail(emailDigitado)) {
            erroEmail.textContent = 'Informe um e-mail válido (ex: usuario@dominio.com).';
            inputEmail.classList.add('invalido');
            formularioValido = false;
        }

        // Validação do campo "mensagem"
        if (inputMensagem.value.trim() === '') {
            erroMensagem.textContent = 'Por favor, escreva uma mensagem antes de enviar.';
            inputMensagem.classList.add('invalido');
            formularioValido = false;
        }

        // Se todos os campos estiverem válidos, simula o envio
        if (formularioValido) {
            const nomeRemetente = inputNome.value.trim();

            // Limpa os campos do formulário
            formContato.reset();

            // Exibe mensagem de confirmação visual e alerta
            feedbackEnvio.textContent = `Mensagem enviada com sucesso! Obrigado pelo contato, ${nomeRemetente}.`;
            feedbackEnvio.classList.remove('oculto');
            alert('Mensagem enviada com sucesso!');
        }
    });
});
