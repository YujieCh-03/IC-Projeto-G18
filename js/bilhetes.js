const lista = document.getElementById("lista-bilhetes");
const vazio = document.getElementById("sem-bilhetes");

function atualizarLista() {
    const carteira = lerCarteira();
    const bilhetes = carteira.bilhetes;
    lista.textContent = '';
    vazio.hidden = bilhetes.length > 0;

    for (let i = 0; i < bilhetes.length; i++) {
        const bilhete = bilhetes[i];
        const compra = carteira.compras[bilhete.compra];
        const cartao = document.createElement("a");
        cartao.className = "ticket-card";
        cartao.href = 'verbilhete.html?id=' + bilhete.id;

        const div1 = document.createElement("div");
        div1.className = "div1";
        const div2 = document.createElement("div");
        div2.className = "div2";

        const titulo = document.createElement("h3");
        titulo.textContent = compra.festival;
        const tipo = document.createElement("p");
        tipo.textContent = compra.tipo + ' · ' + compra.datas;
        div2.appendChild(titulo);
        div2.appendChild(tipo);

        const img = document.createElement("img");
        img.src = '../files/festivais/logo' + compra.idFestival + '.png';
        img.alt = "Logo " + compra.festival;
        img.className = "ticket-logo";
        div1.appendChild(img);

        cartao.appendChild(div1);
        cartao.appendChild(div2);
        lista.appendChild(cartao);
    }
}

function mostrarBilhete() {
    const id = new URLSearchParams(location.search).get("id");
    const carteira = lerCarteira();
    let bilhete = null;
    for (let i = 0; i < carteira.bilhetes.length; i++) {
        if (carteira.bilhetes[i].id === id) {
            bilhete = carteira.bilhetes[i];
            break;
        }
    }
    if (bilhete === null) {
        location.replace("bilhetes.html");
        return;
    }

    const compra = carteira.compras[bilhete.compra];
    document.getElementById("festival-bilhete").textContent = compra.festival;
    document.getElementById("tipo-bilhete").textContent = compra.tipo;
    document.getElementById("datas-bilhete").textContent = compra.datas;
    document.getElementById("nome-bilhete").textContent = compra.nome;

    const remover = document.getElementById("remover-bilhete");
    remover.addEventListener('click', function () {
        remover.disabled = true;
        try {
            localStorage.setItem(prefixoRemocao + id, 'sim');
        } catch {
            const erro = document.getElementById("erro-remocao");
            erro.textContent = "Não foi possível remover o bilhete. Tente novamente.";
            erro.hidden = false;
            remover.disabled = false;
            return;
        }
        location.replace("bilhetes.html");
    });
}

if (lista !== null) {
    atualizarLista();
    window.addEventListener('pageshow', function (event) {
        if (event.persisted) {
            atualizarLista();
        }
    });
} else {
    mostrarBilhete();
}
