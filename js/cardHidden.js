function closeAndOpenCard(btn) {
    const card = btn.closest(".card");
    const hidden = card.querySelector(".hidden");
    const show = card.querySelector(".show");

    hidden.classList.toggle("show");
    hidden.classList.toggle("hidden");

    show.classList.toggle("hidden");
    show.classList.toggle("show");
}