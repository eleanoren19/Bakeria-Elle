document.querySelectorAll(".recipediv").forEach(card => {
    card.addEventListener("click", () => {
        card.classList.toggle("open");
    });
});