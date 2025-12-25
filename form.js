const form = document.querySelector("form")

form.addEventListener("submit", (event) => {
    event.preventDefault();
    const formData = event.target
    const newAnime = {
        name: formData.name.value,
        image: formData.image.value,
        raiting: formData.raiting.value,
        data: formData.data.value
    }
    console.log("work", newAnime);
    createAnime(newAnime)

})

function createAnime(anime) {
    fetch("https://693687b9f8dc350aff313013.mockapi.io/api/v1/animes", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(anime)
    })
        .then(res => res.json())
        .then(anime => {
            console.log(anime);
            window.location.href = "index.html"

        })
}