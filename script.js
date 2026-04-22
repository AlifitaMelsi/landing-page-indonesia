const input = document.getElementById("searchInput");
const cards = document.querySelectorAll(".card-prov");

input.addEventListener("keyup", function () {
    const value = input.value.toLowerCase();

    cards.forEach(card => {
        const text = card.innerText.toLowerCase();
        card.style.display = text.includes(value) ? "block" : "none";
    });
});

// klik artikel
document.querySelectorAll(".card-artikel").forEach(card => {
    card.addEventListener("click", () => {
        alert("Buka artikel...");
    });
});
function scrollLeft() {
    document.querySelector('.card-container')
        .scrollBy({ left: -250, behavior: 'smooth' });
}

function scrollRight() {
    document.querySelector('.card-container')
        .scrollBy({ left: 250, behavior: 'smooth' });
}
function goToProvinsi() {
    document.getElementById("provinsi").scrollIntoView({
        behavior: "smooth"
    });
}
