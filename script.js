function mostrarPeliculas(listaPeliculas) {
  const catalogo = document.getElementById("catalogo");
  catalogo.innerHTML = "";

  if (listaPeliculas.length === 0) {
    catalogo.innerHTML = "<p>No se encontraron películas.</p>";
    return;
  }

  listaPeliculas.forEach(pelicula => {
    const link = document.createElement("a");
    link.href = pelicula.enlace;
    link.classList.add("pelicula");

    const img = document.createElement("img");
    img.src = pelicula.imagen;
    img.alt = pelicula.titulo;

    link.appendChild(img);
    catalogo.appendChild(link);
  });
}

function buscarPelicula(event) {
  event.preventDefault();

  const texto = document.getElementById("search-input").value.toLowerCase().trim();

  if (texto === "") {
    mostrarPeliculas(peliculas);
    return;
  }

  const filtradas = peliculas.filter(pelicula =>
    pelicula.titulo.toLowerCase().includes(texto)
  );

  mostrarPeliculas(filtradas);
}

const formularioBuscar = document.getElementById("form-buscar");
formularioBuscar.addEventListener("submit", buscarPelicula);

const menuBtn = document.getElementById("menu-btn");
const menu = document.getElementById("menu");

menuBtn.addEventListener("click", () => {
  menu.classList.toggle("activo");

  const menuEstaAbierto = menu.classList.contains("activo");
  menuBtn.setAttribute("aria-expanded", menuEstaAbierto);
});

mostrarPeliculas(peliculas);