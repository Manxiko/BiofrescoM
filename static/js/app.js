// ----------------------
//  LOGIN
// ----------------------
const form = document.querySelector("#form");

// Crea el div del mensaje de error
function crearDivError() {
    const bodyLogin = document.querySelector(".login-body");
    const errorDiv = document.createElement("DIV");
    errorDiv.classList.add("error-msj");
    bodyLogin.append(errorDiv);
}

// Crea el texto dentro del mensaje de error
function crearTextoError() {
    const errorDiv = document.querySelector(".error-msj");
    const errorMensaje = document.createElement("P");
    errorMensaje.textContent = "Error: Campos vacíos";
    errorDiv.append(errorMensaje);
}

// Validación de formulario de login
if (form) {
    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const correo = document.querySelector("#correo").value;
        const password = document.querySelector("#password").value;
        validarDatos(correo, password);

        function validarDatos(correo, password) {
            const errorExiste = document.querySelector(".error-msj:not(.django-msj)");           

            if (!errorExiste) {
                if (correo === "" || password === "") {
                    crearDivError();
                    crearTextoError();
                    form.reset();
                } else {
                    form.submit();
                }
            } else {
                if (correo === "" || password === "") {
                    form.reset();
                } else {
                    errorExiste.remove();
                    setTimeout(() => {
                        form.submit();
                    }, 200);
                }
            }
        }
    });
}

// ----------------------
//  PANEL DE INVENTARIO
// ----------------------

(function () {
    // estado actual del filtro
    let currentCategory = "todos";

    // Helper: retorna todas las filas visibles de la tabla
    function obtenerFilas() {
        return Array.from(document.querySelectorAll(".tabla-productos tbody tr"));
    }

    // Aplica tanto filtro de categoría como búsqueda
    function aplicarFiltros() {
        const texto = (document.querySelector("#buscador")?.value || "").toLowerCase().trim();
        const filas = obtenerFilas();
        console.log("[filtrado] filas detectadas:", filas.length, "categoria:", currentCategory, "texto:", texto);

        filas.forEach(fila => {
            // lee datos
            const tipo = (fila.dataset.categoria || "").toLowerCase().trim();
            // columna del nombre está en la 3ª columna (td:nth-child(3))
            const nombreCelda = fila.querySelector("td:nth-child(3)");
            const nombre = (nombreCelda?.textContent || "").toLowerCase().trim();

            // condición categoría
            const pasaCategoria = (currentCategory === "" || currentCategory === "todos" || tipo === currentCategory.toLowerCase());
            // condición búsqueda
            const pasaBusqueda = nombre.includes(texto);

            // si ambas true => mostrar, si no => ocultar
            fila.style.display = (pasaCategoria && pasaBusqueda) ? "" : "none";
        });
    }

    // Función expuesta para filtrar por categoría (llamada desde botones inline)
    function filtrarCategoria(categoria) {
        currentCategory = (categoria || "").toString();
        console.log("[filtrarCategoria] seleccionada:", currentCategory);
        aplicarFiltros();
    }

    // Función expuesta para buscar (llamada desde input onkeyup)
    function buscarProducto() {
        aplicarFiltros();
    }

    // Exportar a window para que onclick inline funcione
    window.filtrarCategoria = filtrarCategoria;
    window.buscarProducto = buscarProducto;

    // Conexiones DOM y eventos
    window.addEventListener("DOMContentLoaded", () => {
        // Si hay buscador, conectar evento input (más reactivo que keyup)
        const buscador = document.getElementById("buscador");
        if (buscador) {
            buscador.addEventListener("input", buscarProducto);
        }

        // Si hay botones sin onclick (por si quieres), también los vinculamos por clase
        // (no obligatorio porque ya usas onclick inline)
        const botones = document.querySelectorAll(".categorias button");
        botones.forEach(btn => {
            // si el botón ya usa onclick inline no es necesario, pero esto evita inconsistencias
            btn.addEventListener("click", (e) => {
                const val = btn.getAttribute("data-categoria") || btn.textContent;
                // normalizar: usar texto del botón si no hay data-categoria
                filtrarCategoria(val.trim());
            });
        });

        // Mensaje de depuración
        console.log("✅ app.js cargado: filtrarCategoria y buscarProducto disponibles globalmente");
    });
})();