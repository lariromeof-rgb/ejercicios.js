/* ejercicio 1 */
const nombre = "Lucía";
const carrera = "Diseño";
let edad = 21;
let ciudad = "Buenos Aires";
let leGustaProgramar = true;

console.log("Hola mi nombre es " + nombre + ".")
console.log("Tengo " + edad + " años y estudio " + carrera + ".");
console.log("Vivo en " + ciudad + ".");
console.log("¿Me gusta programar? " + leGustaProgramar);




/* ejercicio 2 */
const nombreAlumna = "Lucía";
let entregoTrabajo = true;
let trabajoCompleto = false;

if (entregoTrabajo && trabajoCompleto) {
    console.log (nombreAlumna + "entregó el trabajo completo.");

} else if (entregoTrabajo && !trabajoCompleto) {
    console.log(nombreAlumna + "entregó el trabajo, pero tiene que corregirlo.")

}else {
    console.log(nombreAlumna + "todavía no entregó el trabajo.");
}




/* ejercicio 3 */
const secciones = ["Inicio", "Sobre mi", "Portfolio", "Servicios", "Contacto"];

function mostrarSecciones(lista) {
    for (let i = 0; i < lista.length; i++) {
        console.log("Seción disponibles: " + lista[i]);
    }
}

mostrarSecciones (secciones);






/* ejercicio 4 */
function buscarSeccion(lista, seccionBuscada) {

    let encontrada = false;

    for (let i = 0; i < lista.length; i++) {
        if (lista[i] == seccionBuscada) {
            encontrada = true;
        }
    }
    if (encontrada == true) {
        console.log("La sección " + seccionBuscada + " existe en el sitio. ");
    } else {
        console.log("La sección " + seccionBuscada + " no existe en el sitio. ");
    }
}

buscarSeccion(secciones, "Portfolio");
buscarSeccion(secciones, "Blog");








/* ejercicio 5 */
const servicios = ["Diseño web", "Branding", "Community managent", "Edición de video"];

function generarMensajesServicios(listaServicios) {
    for (let i =0; i < listaServicios.length; i++) {
        console.log ("Servicio disponible: " + listaServicios[i] + ". Consultanos para mas inormación.");
    }
}
generarMensajesServicios(servicios);






/* ejercicio 6 */
const producto = {
    nombre: "Agenda creativa", 
    categoria: "Papelería", 
    color: "Lila", 
    disponible: true, 
    destacado: true
};

function mostrarProducto(p) {
    console.log("Producto: " + p.nombre);
    console.log("Categoria: " + p.categoria);
    console.log( "Color: " + p.color);

    if (p.disponible) {
        console.log("Disponible: Sí");
    } else {
        console.log("Disponible: No");
    }

    if (p.destacado) {
        console.log ("Destacado: Sí");
    } else {
        console.log("Destacado: No");
    }
}

mostrarProducto(producto);


/* ejercicio 7 */
const personaje = {
    nombre: "Luna",
    rol: "Exploradora",
    energia: "alta",
    tieneMapa: true
};

function presentarPersonaje(p) {
    console.log(p.nombre + " es una " + p.rol + ".");

    if (p.energia == "alta") {
        console.log("Está lista para comenzar la aventura.");
    } else if (p.energia == "media") {
        console.log("Puede avanzar, pero debería descansar pronto.");
    } else {
        console.log("Necesita recuperar energía antes de seguir.");
    }

    if (p.tieneMapa) {
        console.log("Tiene un mapa para orientarse.");
    } else {
        console.log("No tiene mapa. Puede perderse.");
    }
}

presentarPersonaje(personaje);



/* ejercicio 8 */
const publicaciones = [
    { titulo: "Nuevo lanzamiento", red: "Instagram", estado: "aprobada" },
    { titulo: "Promo de temporada", red: "Facebook", estado: "pendiente" },
    { titulo: "Video institucional", red: "TikTok", estado: "corregir" }
];

function mostrarPublicaciones(lista) {
    for (let i = 0; i < lista.length; i++) {
        let p = lista[i];

        if (p.estado == "aprobada") {
            console.log(p.titulo + " - " + p.red + ": lista para publicar.");
        } else if (p.estado == "pendiente") {
            console.log(p.titulo + " - " + p.red + ": falta aprobación.");
        } else {
            console.log(p.titulo + " - " + p.red + ": necesita correcciones.");
        }
    }
}

function contarPendientes(lista) {
    let contador = 0;
    for (let i = 0; i < lista.length; i++) {
        if (lista[i].estado != "aprobada") {
            contador = contador + 1;
        }
    }
    console.log("Publicaciones sin aprobar: " + contador);
}

mostrarPublicaciones(publicaciones);
contarPendientes(publicaciones);




/* ejercicio 9 */
function cambiarContenidoPrincipal() {
    document.getElementById("tituloPrincipal").innerHTML = "Bienvenidas a mi sitio web";
    document.getElementById("descripcionPrincipal").innerHTML = "Este contenido fue modificado con JavaScript.";
}

cambiarContenidoPrincipal();



/* ejercicio 10 */
const perfil = {
    nombre: "Camila",
    bio: "Estudiante de diseño multimedial.",
    interes: "Diseño web interactivo",
};

function mostrarPerfil() {

    document.getElementById("nombrePerfil").innerHTML = perfil.nombre;

    document.getElementById("bioPerfil").innerHTML = perfil.bio;

    document.getElementById("interesPerfil").innerHTML = "Interés principal: " + perfil.interes;

}

mostrarPerfil();



/* ejercicio 11 */
const peliculas = [
    {
        titulo: "Coco",
        genero: "animación",
        recomendada: true
    },
    {
        titulo: "Interestelar",
        genero: "ciencia ficción",
        recomendada: true
    },
    {
        titulo: "Una película aburrida",
        genero: "drama",
        recomendada: false
    }
];

function mostrarPeliculasRecomendadas() {

    let texto = "";

    for (let i = 0; i < peliculas.length; i++) {

        if (peliculas[i].recomendada == true) {
            texto = texto + peliculas[i].titulo + " - " + peliculas[i].genero + "";
        }

    }

    document.getElementById("resultadoPeliculas").innerHTML = texto;

}

mostrarPeliculasRecomendadas();



/* ejercicio 12 */
const marca = {
    nombre: "Estudio Creativo Aurora",
    descripcion: "Diseñamos soluciones visuales para marcas que quieren crecer."
};

const servicios2 = [
    {
        nombre: "Diseño web",
        disponible: true
    },
    {
        nombre: "Identidad visual",
        disponible: true
    },
    {
        nombre: "Gestión de redes",
        disponible: false
    },
    {
        nombre: "Edición de video",
        disponible: true
    }
];

function mostrarMarca() {

    document.getElementById("tituloLanding").innerHTML = marca.nombre;

    document.getElementById("subtituloLanding").innerHTML = marca.descripcion;

}

function mostrarServiciosDisponibles() {

    let texto = "";

    for (let i = 0; i < servicios2.length; i++) {

        if (servicios2[i].disponible == true) {
            texto = texto + "Servicio: " + servicios2[i].nombre + "";
        }

    }

    document.getElementById("serviciosLanding").innerHTML = texto;

}

mostrarMarca();
mostrarServiciosDisponibles();




/* ejercicio 13 */
const frases = [
    "La práctica hace que el código salga mejor.",
    "Programar también es aprender a equivocarse.",
    "Una línea de código a la vez.",
    "No hace falta entender todo hoy, pero sí intentarlo.",
    "El error también es parte del proceso."
];

function mostrarFrase() {

    document.getElementById("fraseDelDia").innerHTML = frases[0];

}

mostrarFrase();


/* ejercicio 14 */
const banda = {
    nombre: "Las Cósmicas",
    descripcion: "Banda indie pop formada en Buenos Aires.",
    canciones: ["Luces de neón", "Verano lunar", "Planeta azul", "Nada que perder"],
};

function mostrarBanda() {

    document.getElementById("nombreBanda").innerHTML = banda.nombre;

    document.getElementById("descripcionBanda").innerHTML = banda.descripcion;

    let textoCanciones = "Canciones:<br>";

    for (let i = 0; i < banda.canciones.length; i++) {
        textoCanciones = textoCanciones + "- " + banda.canciones[i] + "";
    }

    document.getElementById("listaCanciones").innerHTML = textoCanciones;

}

mostrarBanda();