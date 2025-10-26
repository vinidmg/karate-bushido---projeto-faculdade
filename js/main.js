document.addEventListener('DOMContentLoaded', function() {
   
    const ALERTA_MENSAGEM = "PROCESSO EM DESENVOLVIMENTO: Esta funcionalidade ou página está sendo finalizada pela equipe de desenvolvimento web. Agradecemos sua compreensão!";

    // --- 1. CONFIGURAÇÃO PARA LINKS (TAG <a>) ---
   
    // Seleciona todos os links que tenham a classe 'dev-alert'
    const linksEmDesenvolvimento = document.querySelectorAll('a.dev-alert');
   
    linksEmDesenvolvimento.forEach(link => {
        link.addEventListener('click', function(event) {
            // Impede a ação padrão do link (navegar)
            event.preventDefault();
            alert(ALERTA_MENSAGEM);
        });
    });

    // --- 2. CONFIGURAÇÃO PARA BOTÕES DE SUBMISSÃO DE FORMULÁRIO (TAG <button type="submit">) ---

    // Seleciona todos os botões com a classe 'dev-alert-submit'
    const submitsEmDesenvolvimento = document.querySelectorAll('.dev-alert-submit');

    submitsEmDesenvolvimento.forEach(button => {
       
        // Verifica se o botão está dentro de um formulário
        const form = button.closest('form');
       
        if (form) {
            // Adiciona o ouvinte de evento ao FORMULÁRIO (mais seguro para submissão)
            form.addEventListener('submit', function(event) {
                // Impede a submissão padrão do formulário
                event.preventDefault();
                alert(ALERTA_MENSAGEM);
            });
        }
    });

    // --- 3. CONFIGURAÇÃO PARA BOTÃO COPIAR PIX (Se você o implementou como <button>) ---
   
    const btnCopiarPix = document.querySelector('.btn-copiar-pix');
    if (btnCopiarPix) {
        btnCopiarPix.addEventListener('click', function(event) {
            event.preventDefault();
            alert(ALERTA_MENSAGEM); // Reutilizando a mensagem genérica
        });
    }

});

// CÓDIGO CHAVE NO main.js:
// ...
    // Seleciona todos os links que tenham a classe 'dev-alert'
    const linksEmDesenvolvimento = document.querySelectorAll('a.dev-alert');
   
    linksEmDesenvolvimento.forEach(link => {
        link.addEventListener('click', function(event) {
            // Isso impede o navegador de ir para o href="#" ou para o PDF
            event.preventDefault();
            alert(ALERTA_MENSAGEM);
        });
    });