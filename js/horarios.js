const palco = new URLSearchParams(location.search).get("palco");
const tipo = new URLSearchParams(location.search).get("tipo");
const titulo = document.querySelector("h1");

document.addEventListener("DOMContentLoaded", () => {
    if (!palco) return;

    document.querySelectorAll(".horario-tabela tbody tr").forEach(tr => {
        const palcoLinha = tr.cells[2].textContent.trim();
        tr.hidden = palcoLinha !== palco;
    });
});

function pesquisar_horarios() {
    const termo = document.getElementById("barra_pesquisa").value.toLowerCase();
    document.querySelectorAll(".horario-tabela tbody tr").forEach(tr => {
        const artista = tr.cells[0].textContent.toLowerCase();
        const linhaPalco = tr.cells[2].textContent.trim();
        tr.hidden = (palco && linhaPalco !== palco) || !artista.includes(termo);
    });
}

document.addEventListener("DOMContentLoaded", pesquisar_horarios);

document.addEventListener("DOMContentLoaded", () => {
    if (!tipo) return;

    titulo.textContent = "Artistas";
    document.querySelector(".horario-tabela").hidden = true;
    document.querySelector(".barra").hidden = true;

    const main = document.querySelector("main");
    const div = document.createElement('div');
    div.className = 'listaArtistas';

    document.querySelectorAll(".horario-tabela tbody tr").forEach(tr => {
        const artista = tr.cells[0].textContent;
        const dia = tr.cells[3].textContent;
        const div_artista = document.createElement('div');
        div_artista.className = 'div_artista';

        const artistaSpan = document.createElement('p');
        artistaSpan.textContent = artista;
        artistaSpan.className = 'artistaSpan';
        const diaSpan = document.createElement('p');
        diaSpan.textContent = "Dia: " + dia;

        div_artista.appendChild(artistaSpan);
        div_artista.appendChild(diaSpan);
        div.appendChild(div_artista);
    });

    main.appendChild(div);
});


//sort da tabela
const ordem = {};

function sortTable(n) {
    const tbody = document.querySelector(".horario-tabela tbody");
    ordem[n] = ordem[n] === 1 ? -1 : 1;


    const chave = tr => {
        const t = tr.cells[n].textContent.trim();
        if (n === 0) return t;
        if (n !== 1) return Number(t);
        const [, h, m] = t.match(/^(\d+)h(\d+)?/);
        return Number(tr.cells[3].textContent) * 2000 + Number(h) * 60 + Number(m || 0);
    };

    Array.from(tbody.rows)
        .sort((a, b) => {
            const x = chave(a), y = chave(b);
            return ordem[n] * (n === 0 ? x.localeCompare(y, "pt") : x - y);
        })
        .forEach(tr => tbody.appendChild(tr));

    document.querySelectorAll(".horario-tabela th").forEach((th, i) => {
        if (i !== n) ordem[i] = 0;
        th.dataset.dir = i === n ? (ordem[n] === 1 ? "asc" : "desc") : "";
    });

}

let dia = "";

function filtrarDia(d) {
    dia = d;
    pesquisar_horarios();
}
