const botaoMensagem = document.querySelector('#botaoMensagem');
const mensagem = document.querySelector('#mensagem');

botaoMensagem.addEventListener('click', () => {
    mensagem.textContent = 'Obrigado por visitar o Olhar Perfeito!';
});