
/* =========================
   MODAL DE REDIRECIONAMENTO
========================= */

// Guarda o estado original do botão Jogos.
let estadoAnteriorJogos = false;

// Localiza o botão principal do submenu Jogos.
function obterBotaoJogos() {

    const linkAventura = document.querySelector(
        '#header-container .link-jogo-externo'
    );

    return linkAventura
        ?.closest('.menu-item')
        ?.querySelector('.menu-link');
}


// Aguarda o carregamento do componente HTML.
document.addEventListener('click', function (evento) {

    const modal = document.querySelector('#modal-redirecionamento');

    // Verifica se o clique veio de um elemento que abre o modal.
    const linkExterno = evento.target.closest('.link-jogo-externo');

    if (linkExterno) {

        evento.preventDefault();

        // Abre o popup.
        if (modal) {
            modal.classList.add('ativo');
            modal.setAttribute('aria-hidden', 'false');
        }

        // Destaca Jogos enquanto o popup estiver aberto.
        const botaoJogos = obterBotaoJogos();

        if (botaoJogos) {
            estadoAnteriorJogos = botaoJogos.classList.contains('ativo');
            botaoJogos.classList.add('ativo');
        }

        return;
    }

    // Fecha o popup ao clicar em Cancelar.
    if (evento.target.closest('#cancelar-redirecionamento')) {
        fecharModal(modal);
        return;
    }

    // Fecha o popup ao clicar fora do conteúdo.
    if (evento.target === modal) {
        fecharModal(modal);
        return;
    }

    // Redireciona ao clicar em Continuar.
    if (evento.target.closest('#continuar-redirecionamento')) {
        window.open(
            'https://marvinicius.itch.io/pegada-ecolgica',
            '_blank',
            'noopener,noreferrer'
        );
    }
});


// Função responsável por fechar o popup.
function fecharModal(modal) {

    if (!modal) return;

    modal.classList.remove('ativo');
    modal.setAttribute('aria-hidden', 'true');

    // Restaura o destaque original de Jogos.
    const botaoJogos = obterBotaoJogos();

    if (botaoJogos) {
        botaoJogos.classList.toggle('ativo', estadoAnteriorJogos);
    }
}


// Fecha o popup ao pressionar ESC.
document.addEventListener('keydown', function (evento) {

    if (evento.key === 'Escape') {

        const modal = document.querySelector('#modal-redirecionamento');

        fecharModal(modal);
    }
});
