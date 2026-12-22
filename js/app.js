//função adicionar: Pegar os valores dos nomes e colocar dentro de amigos incluidos
//função sortear: Pegar os nome colocados na caixa amigos incluidos e aleatoriamente sorte-los
//função reiniciar: Deixa todos os inputs e outpouts em branco
let amigo = [];

function adicionar() {
    let nome = document.getElementById('nome-amigo').value;
    let lista = document.getElementById('lista-amigos');
    amigo.push(nome);
    if (amigo.includes(lista.innerHTML)) {
        alert ('Nome já adicionado');
        return;
    }

    if (nome == ''){
        alert('Insira um nome');
        lista = '';
    }

    if (lista.innerHTML == '') {
        lista.innerHTML = nome + '<br>';
    } else {
        lista.innerHTML += nome + '<br>';
    }
    document.getElementById('nome-amigo').value = '';
}

function embaralhar(lista) {

    for (let indice = lista.length; indice; indice--) {

        let indiceAleatorio = Math.floor(Math.random()* indice);

        [lista[indice - 1], lista[indiceAleatorio]] =
            [lista[indiceAleatorio], lista[indice - 1]];
    }
}

function sortear() {
    let amigos = document.getElementById('lista-amigos').textContent.split(',');
    if (amigos.length < 3) {
        alert ('Insira no minímo 3 nomes para sortear');
        return;
    } else {
        document.getElementById('lista-amigos').textContent = '';
    }

    let sorteio = document.getElementById('lista-sorteio');
    embaralhar(amigo);

    for (let i = 0; i < amigo.length; i++) {

        if (i == amigo.length - 1) {
            sorteio.innerHTML += amigo[i] + '=>' + amigo[0] + '<br>';
        } else {
            sorteio.innerHTML += amigo[i] + '=>' + amigo[i + 1] + '<br>';
        }
    }
}

function reiniciar() {
    amigo = [];
    document.getElementById('lista-amigos').textContent = '';
    document.getElementById('lista-sorteio').innerHTML = '';
}