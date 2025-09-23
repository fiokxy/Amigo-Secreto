let amigos = [];

function adicionarAmigo() {
    let inputAmigo = document.getElementById('amigo');
    let nomeAmigo = inputAmigo.value.trim();

    if (nomeAmigo === '') {
        alert('Por favor, digite um nome válido.');
        return;
    }
if (amigos.includes(nomeAmigo)) {
        alert('Este nome já foi adicionado. Por favor, insira um nome diferente.');
        inputAmigo.value = '';
        return;
    }

    amigos.push(nomeAmigo);
    atualizarLista();

    inputAmigo.value = '';
    inputAmigo.focus();
}
function atualizarLista() {
    let listaElemento = document.getElementById('listaAmigos');
    listaElemento.innerHTML = '';

    for (let i = 0; i < amigos.length; i++) {
        let item = document.createElement('li');
        item.textContent = amigos[i];
        listaElemento.appendChild(item);
    }
}
function sortearAmigo() {
    if (amigos.length < 2) {
        alert('Adicione pelo menos 2 amigos para realizar o sorteio!');
        return;
    }

    const indiceSorteado = Math.floor(Math.random() * amigos.length);
    const amigoSecreto = amigos[indiceSorteado];

    let resultadoElemento = document.getElementById('resultado');
    resultadoElemento.innerHTML = `<li>O amigo secreto é: <strong>${amigoSecreto}</strong></li>`;
}
document.getElementById('amigo').addEventListener('keyup', function(event) {
    
    if (event.key === 'Enter') {
        event.preventDefault(); 
        adicionarAmigo(); 
    }
});


