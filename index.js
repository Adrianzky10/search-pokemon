async function fetchData() {
  try {
    const searchPokemon = document
      .getElementById("searchPokemon")
      .value.toLowerCase();

    const response = await fetch(
      `https://pokeapi.co/api/v2/pokemon/${searchPokemon}`
    );

    console.log(response);

    if (!response.ok) {
      throw new Error("Data not Found! Search any keywords");
      return;
    }
    const data = await response.json();

    console.log(data);

    const pokemonSprite = data.sprites.front_default;
    const imgElement = document.getElementById("pokemonSprite");

    imgElement.src = pokemonSprite;
    imgElement.style.display = "block";
  } catch (error) {
    alert("Pokemon tidak ditemukan!");

    searchPokemon.value = "";
  }
}
