import { getPeliculas } from "../cinestarService.js";

const peliculas = document.getElementById("contenido-interno");

const urlparams = new URLSearchParams(window.location.search);
const id = urlparams.get("id");

const data = await getPeliculas(id);

let html = `<br/><h1>Cartelera</h1><br/>`;

data.map((peli) => {
  html += `<div class="contenido-pelicula">
			    <div class="datos-pelicula">
					<h2>${peli.Titulo}</h2><br/>
					<p>${peli.Sinopsis}</p>
					<br/>
                    <div class="boton-pelicula"> 
                       	<a href="pelicula.html?id=${peli.id}" >
                       		<img src="img/varios/btn-mas-info.jpg" width="120" height="30" alt="Ver info"/>
                       	</a>
               		</div>
               		<div class="boton-pelicula"> 
               			<a href="https://www.youtube.com/v/${peli.Link}" target=_blank  onclick="return hs.htmlExpand(this, { objectType: 'iframe' } )" >
               				<img src="img/varios/btn-trailer.jpg" width="120" height="30" alt="Ver trailer"/>
               			</a>
                      </div> 
				</div>
				<img src="img/pelicula/${peli.id}.jpg" width="160" height="226"/><br/><br/>
			</div>`;
});

peliculas.innerHTML = html;
