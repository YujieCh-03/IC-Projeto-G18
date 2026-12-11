const chaveSocorro = "bandy.socorroAtivo";
const estadoSocorro = document.getElementById("estado-socorro");
const avisoSocorro = document.getElementById("socorro-enviado");
const fecharSocorro = document.getElementById("fechar-socorro");
const cancelarSocorro = document.getElementById("cancelar-socorro");
const btnPedir = document.getElementById("btn-socorro");
const confirmarSocorro = document.getElementById("pedir-ajuda");

function atualizarSocorro() {
    const ativo = sessionStorage.getItem(chaveSocorro) === "1";
    estadoSocorro.hidden = !ativo;
    avisoSocorro.hidden = !ativo;

    btnPedir.classList.toggle("ativo", ativo);
    if (btnPedir.classList.contains("mapa-ponto")) {
    btnPedir.setAttribute("aria-label", ativo ? "Ver pedido de socorro" : "Pedir primeiros socorros");
} else {
    btnPedir.textContent = ativo ? "Cancelar socorro" : "Primeiros socorros";
}
    btnPedir.href = ativo ? "#socorro-enviado" : "#pedir-socorro";
}

function fecharAvisoSocorro() {
    window.location.replace("#estado-socorro");
}

confirmarSocorro.addEventListener("click", () => {
    sessionStorage.setItem(chaveSocorro, "1");
    atualizarSocorro();
});

fecharSocorro.addEventListener("click", () => {
    fecharAvisoSocorro();
    estadoSocorro.focus();
});

cancelarSocorro.addEventListener("click", () => {
    sessionStorage.removeItem(chaveSocorro);
    fecharAvisoSocorro();
    atualizarSocorro();
    btnPedir.focus();
});

window.addEventListener("pageshow", atualizarSocorro);
atualizarSocorro();
