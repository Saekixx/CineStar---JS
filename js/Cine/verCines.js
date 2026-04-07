import { getCines } from "../cinestarService.js";

const cines = document.getElementById("contenido-interno");

const data = await getCines();

let html = `<br/><h1>Nuestros Cines</h1><br/>`;

data.map((cine) => {
  html += `<div class="contenido-cine">
	            <img src="img/cine/${cine.id}.1.jpg" width="227" height="170"/>
            	<div class="datos-cine">
       				<h4>${cine.RazonSocial}</h4><br/>
                	<span>${cine.Direccion} - ${cine.Distrito}<br/><br/>Teléfono: ${cine.Telefonos} anexo 865</span>
                </div>
                <br/>
                <a href="cine.html?id=${cine.id}">
                	<img src="img/varios/ico-info2.png" width="150" height="40"/>
                </a>
			</div>`;
});

cines.innerHTML = html;
