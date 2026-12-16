const cards = document.querySelectorAll(".card");
const input = document.querySelector(".search-card-input");
//Поиск будет по букве

input.addEventListener('input', (event) => {
    const text = event.target.value.trim(); //trim-убирает пробелы
    let flagMat = false;
    cards.forEach(function (card) {
        const name = card.querySelector(".card-name").textContent;
        if(name.includes(text)) {
            card.classList.remove("hidden");
            flagMat = true;
        } else {
            card.classList.add("hidden");
        }
    });

    if(!flagMat) {
        console.log("Тут ничего нет");
    }
});