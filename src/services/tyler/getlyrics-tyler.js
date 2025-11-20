// Função para pegar letra via API lyrics.ovh
async function pegarLetra(artista, musica) {
    try {
        const res = await fetch(`https://api.lyrics.ovh/v1/${encodeURIComponent(artista)}/${encodeURIComponent(musica)}`);
        if (!res.ok) throw new Error("Letra não encontrada");
        const data = await res.json();
        return data.lyrics;
    } catch (err) {
        console.error(err);
        return "Letra não disponível.";
    }
}

// Função para carregar letras em todos os accordions
async function carregarLetrasAccordion() {
    const accordions = document.querySelectorAll(".accordion");

    for (const acc of accordions) {
        const artist = acc.dataset.artist;
        const track = acc.dataset.track;
        const body = acc.querySelector(".accordion-body p");

        body.textContent = "Carregando letra...";
        const letra = await pegarLetra(artist, track);
        body.textContent = letra;
    }
}

// Inicializa
window.addEventListener("DOMContentLoaded", carregarLetrasAccordion);

// Aqui você pode adicionar a lógica do accordion toggle
document.querySelectorAll(".accordion-header").forEach(header => {
    header.addEventListener("click", () => {
        const body = header.nextElementSibling;
        body.style.display = body.style.display === "block" ? "none" : "block";
    });
});
