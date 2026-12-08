const linkPedidos = document.getElementById("linkPedidos");

if (linkPedidos && typeof lerPedidosPagos === "function") {
    const num = lerPedidosPagos().length;

    if (num > 0) {
        const div = document.createElement("div");
        div.className = "notif";
        div.textContent = num;
        linkPedidos.appendChild(div);
    }
}