import { getCine } from "../cinestarService.js";

const cine = document.getElementById("contenido-interno");

const urlparams = new URLSearchParams(window.location.search);
const id = urlparams.get("id");

const data = await getCine(id);

let html = `<h2>Cinestar Excelsior</h2>`;

let tarifas = "";
var css = false;

data.tarifas.map((tarifa) => {
  tarifas += `<div class="${css ? "fila" : "fila impar"}">
        <div class="celda-titulo">${tarifa.DiasSemana}</div>
		<div class="celda">${tarifa.Precio}0</div>
    </div>`;

  css = !css;
});

let horarios = "";

data.peliculas.map((horario) => {
  horarios += `<div class="${css ? "fila" : "fila impar"}">
					<div class="celda-titulo">${horario.Titulo}</div>
					<div class="celda">${horario.Horarios}</div>
				</div>`;

  css = !css;
});

html += `<div class="cine-info">
			<div class="cine-info datos">
				<p>${data.Direccion} - ${data.Distrito}</p>
				<p>Teléfono: ${data.Telefonos} anexo 865</p>
				<br/>
				    <div class="tabla">
                        ${tarifas}
					</div>
					<div class="aviso">
						<p>A partir del 1ro de julio de 2016, Cinestar Multicines realizará el cobro de la comisión de S/. 1.00 adicional al tarifario vigente, a los usuarios que compren sus entradas por el aplicativo de Cine Papaya para Cine Star Comas, Excelsior, Las Américas, Benavides, Breña, San Juan, UNI, Aviación, Sur, Porteño, Tumbes y Tacna.</p>
					</div>
				</div>
				<img src="img/cine/1.2.jpg"/>
				<br/><br/><h4>Los horarios de cada función están sujetos a cambios sin previo aviso.</h4><br/>
				<div class="cine-info peliculas">
					<div class="tabla">
						<div class="fila">
							<div class="celda-cabecera">Películas</div>
							<div class="celda-cabecera">Horarios</div>
						</div>
                        ${horarios}
					</div>
				</div>
			</div>
			<div>
				<img style="float:left;" src="img/cine/1.3.jpg" alt="Imagen del cine"/>
				<span class="tx_gris">Precios de los juegos: desde S/1.00 en todos los Cine Star.<br/>
					Horario de atención de juegos es de 12:00 m hasta las 10:30 pm. 
					<br/><br/>
        			Visitános y diviértete con nosotros. 
					<br/><br/>
					<b>CINESTAR</b>, siempre pensando en tí. 
				</span>		
			</div>`;

cine.innerHTML = html;
