const api_url = "https://693687b9f8dc350aff313013.mockapi.io/api/v1/animes"

const animesDiv = document.querySelector(".animes");
const btn = document.querySelector("button");
// event- onchange , onclick
btn.addEventListener("click", (event) => {
    window.location.href = "form.html"
 })

// [] array
//  forof

fetch(api_url)
    .then(response => response.json())
    .then(animes => {
        console.log(animes);
        for (const anime of animes) {
            animesDiv.innerHTML += `
<div class="anime">
<img src="${anime.image}" alt="" />
<h2>${anime.name}</h2>
<p>${anime.data}</p>
<p>${anime.raiting}</p>
</div>`
        }
    })