async function searchMovie() {
    const query = document.getElementById("searchInput").value;

    if (query === "") {
        alert("Please enter a movie name");
        return;
    }

    const apiKey = "2138d3d0";
    const url = `https://www.omdbapi.com/?s=${query}&apikey=${apiKey}`;

    try {
        const response = await fetch(url);
        const data = await response.json();
        console.log(data);

        let output = "";

        if (data.Response === "False") {
    output = `<p style="color:red;">${data.Error}</p>`;
        } else {
            data.Search.forEach(movie => {
                output += `
                    <div class="movie">
                        <h3>${movie.Title}</h3>
                        <img src="${movie.Poster}" width="100">
                        <p>${movie.Year}</p>
                    </div>
                `;
            });
        }

        document.getElementById("movieContainer").innerHTML = output;

    } catch (error) {
        console.log(error);
    }
}