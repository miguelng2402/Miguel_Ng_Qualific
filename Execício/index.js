function mostrarDetalhes() {
    let detalhes = document.getElementById("Relatorio erro");

    if (detalhes.style.display == "none") {
        detalhes.style.display = "block";
    } else {
        detalhes.style.display = "none";
    }
}

function reaparecertd() {
    let detalhes = document.getElementById("aparecerTudo");

    // Invertido: checa primeiro se está visível
    if (detalhes.style.display === "block") {
        detalhes.style.display = "none";  // Se estava aparecendo, esconde
    } else {
        detalhes.style.display = "block"; // Se estava escondido (ou vazio), mostra
    }
}


