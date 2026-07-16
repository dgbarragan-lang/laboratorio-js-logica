const btnEvaluar = document.getElementById("btnEvaluar");
const btnLimpiar = document.getElementById("btnLimpiar");
const btnHistorial = document.getElementById("btnHistorial");
const btnBuscar = document.getElementById("btnBuscar");
const btnRanking = document.getElementById("btnRanking");
const buscarNombre = document.getElementById("buscarNombre");
const historialEvaluados = JSON.parse(localStorage.getItem("historialEvaluados")) || [];

btnEvaluar.addEventListener("click", evaluarEstudiante);
btnLimpiar.addEventListener("click", limpiarFormulario);
btnHistorial.addEventListener("click", mostrarHistorial);
btnBuscar.addEventListener("click", buscarEstudiante);
btnRanking.addEventListener("click", mostrarRanking);
buscarNombre.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        buscarEstudiante();
    }
});

mostrarEstadisticas();
mostrarJSON();

function evaluarEstudiante() {
    const nombre = document.getElementById("nombre").value.trim();
    const carrera = document.getElementById("carrera").value;
    const nota1 = document.getElementById("nota1").value;
    const nota2 = document.getElementById("nota2").value;
    const nota3 = document.getElementById("nota3").value;
    const nota4 = document.getElementById("nota4").value;

    if (nombre === "" || carrera === "" || nota1 === "" || nota2 === "" || nota3 === "" || nota4 === "") {
        alert("Por favor, complete todos los campos correctamente.");
        return;
    }

    if (nombre.length < 5) {
        alert("El nombre debe tener al menos 5 caracteres.");
        return;
    }

    if (nombreRepetido(nombre)) {
        alert("El nombre ya fue registrado. Ingrese un nombre diferente.");
        return;
    }

    const notas = [Number(nota1), Number(nota2), Number(nota3), Number(nota4)];

    if (notas.some((nota) => Number.isNaN(nota))) {
        alert("Las notas deben ser valores numéricos válidos.");
        return;
    }

    if (existenotaInvalidad(notas)) {
        alert("Las notas deben estar entre 0 y 20.");
        return;
    }

    const promedio = calcularPromedio(notas);
    const promedioEspecial = calcularPromedioSinNotaMin(notas);
    const notaMayor = obtenerNotaMayor(notas);
    const notaMenor = obtenerNotaMenor(notas);
    const { aprobadas, recuperacion, reprobadas } = contarNotasPorEstado(notas);
    const estado = clasificarEstado(promedio);
    const rendimiento = clasificarRendimiento(promedio);
    const recomendacionAcademica = obtenerRecomendacion(promedio);
    const beca = obtenerBeca(carrera, promedio);

    const estudiante = {
        nombre: formatearNombre(nombre),
        carrera: obtenerNombreCarrera(carrera),
        notas: notas.map((nota) => Number(nota.toFixed(2))),
        promedio: Number(promedio.toFixed(2)),
        promedioEspecial: Number(promedioEspecial.toFixed(2)),
        notaMayor: Number(notaMayor.toFixed(2)),
        notaMenor: Number(notaMenor.toFixed(2)),
        estado,
        rendimiento,
        beca,
        recomendacionAcademica,
        aprobadas,
        recuperacion,
        reprobadas
    };

    historialEvaluados.push(estudiante);
    guardarHistorial();

    mostrarResultados(construirMensaje(estudiante), obtenerColorEstado(estado));
    mostrarBeca(estudiante);
    mostrarEstadisticas();
    mostrarJSON();
    limpiarFormulario();
}

function calcularPromedio(notas) {
    const suma = notas.reduce((total, nota) => total + nota, 0);
    return suma / notas.length;
}

function obtenerNotaMayor(notas) {
    return Math.max(...notas);
}

function obtenerNotaMenor(notas) {
    return Math.min(...notas);
}

function existenotaInvalidad(notas) {
    return notas.some((nota) => nota < 0 || nota > 20);
}

function clasificarEstado(promedio) {
    if (promedio >= 14) {
        return "Aprobado";
    } else if (promedio >= 10) {
        return "Recuperación";
    }
    return "Reprobado";
}

function clasificarRendimiento(promedio) {
    if (promedio >= 18) {
        return "Alto";
    } else if (promedio >= 14) {
        return "Medio";
    } else if (promedio >= 10) {
        return "Básico";
    }
    return "Bajo";
}

function obtenerRecomendacion(promedio) {
    if (promedio >= 18) {
        return "Mantener el desempeño y apoyar a compañeros.";
    } else if (promedio >= 14) {
        return "Reforzar temas específicos.";
    } else if (promedio >= 10) {
        return "Asistir a tutorías y practicar ejercicios.";
    }
    return "Repetir contenidos base y solicitar acompañamiento.";
}

function contarNotasPorEstado(notas) {
    let aprobadas = 0;
    let recuperacion = 0;
    let reprobadas = 0;

    for (const nota of notas) {
        if (nota >= 14) {
            aprobadas++;
        } else if (nota >= 10) {
            recuperacion++;
        } else {
            reprobadas++;
        }
    }

    return { aprobadas, recuperacion, reprobadas };
}

function obtenerColorEstado(estado) {
    switch (estado) {
        case "Aprobado":
            return "success";
        case "Recuperación":
            return "warning";
        case "Reprobado":
            return "danger";
        default:
            return "secondary";
    }
}

function obtenerNombreCarrera(codigo) {
    const carreras = {
        TI: "Tecnologías de la Información",
        Software: "Software",
        Sistemas: "Sistemas"
    };
    return carreras[codigo] || codigo;
}

function obtenerBeca(carrera, promedio) {
    if (carrera === "TI" && promedio > 18) {
        return "Beca del 100%";
    } else if (carrera === "Software" && promedio > 17) {
        return "Beca del 80%";
    } else if (carrera === "Sistemas" && promedio > 16) {
        return "Beca del 60%";
    }
    return "Sin beca";
}

function calcularPromedioSinNotaMin(notas) {
    const notasCopia = [...notas];
    const minNota = Math.min(...notasCopia);
    const indiceMin = notasCopia.findIndex((nota) => nota === minNota);

    if (indiceMin === -1) {
        return 0;
    }

    notasCopia.splice(indiceMin, 1);
    return calcularPromedio(notasCopia);
}

function formatearNombre(nombre) {
    return nombre
        .toLowerCase()
        .split(" ")
        .map((palabra) => palabra.charAt(0).toUpperCase() + palabra.slice(1))
        .join(" ");
}

function guardarHistorial() {
    localStorage.setItem("historialEvaluados", JSON.stringify(historialEvaluados));
}

function construirMensaje(estudiante) {
    return `El estudiante ${estudiante.nombre} de la carrera ${estudiante.carrera} tiene un promedio general de ${estudiante.promedio.toFixed(2)}, un promedio especial de ${estudiante.promedioEspecial.toFixed(2)}, una nota mayor de ${estudiante.notaMayor.toFixed(2)} y una nota menor de ${estudiante.notaMenor.toFixed(2)}. Aprobadas: ${estudiante.aprobadas}; en recuperación: ${estudiante.recuperacion}; reprobadas: ${estudiante.reprobadas}. Rendimiento: ${estudiante.rendimiento}. Beca: ${estudiante.beca}. Recomendación: ${estudiante.recomendacionAcademica}`;
}

function mostrarBeca(estudiante) {
    const becaDiv = document.getElementById("beca");
    let clase = "alert alert-secondary mt-3";

    if (estudiante.beca.includes("100")) {
        clase = "alert alert-success mt-3";
    } else if (estudiante.beca.includes("80")) {
        clase = "alert alert-primary mt-3";
    } else if (estudiante.beca.includes("60")) {
        clase = "alert alert-warning mt-3";
    }

    becaDiv.className = clase;
    becaDiv.innerHTML = `<strong>Beca obtenida:</strong> ${estudiante.beca}`;
}

function mostrarResultados(mensaje, color) {
    const resultadoDiv = document.getElementById("resultado");
    resultadoDiv.className = `alert alert-${color} mt-4`;
    resultadoDiv.innerHTML = mensaje;
}

function mostrarJSON() {
    const jsonDiv = document.getElementById("salidaJSON");
    jsonDiv.className = "bg-dark text-white p-3 rounded mt-3";
    jsonDiv.textContent = JSON.stringify(historialEvaluados, null, 2);
}

function limpiarFormulario() {
    document.getElementById("nombre").value = "";
    document.getElementById("carrera").value = "";
    document.getElementById("nota1").value = "";
    document.getElementById("nota2").value = "";
    document.getElementById("nota3").value = "";
    document.getElementById("nota4").value = "";
}

function mostrarEstadisticas() {
    const estadisticasDiv = document.getElementById("estadisticas");
    const total = historialEvaluados.length;
    const aprobados = historialEvaluados.filter((estudiante) => estudiante.estado === "Aprobado").length;
    const recuperacion = historialEvaluados.filter((estudiante) => estudiante.estado === "Recuperación").length;
    const reprobados = historialEvaluados.filter((estudiante) => estudiante.estado === "Reprobado").length;
    const promedioGeneral = total > 0
        ? calcularPromedio(historialEvaluados.map((estudiante) => estudiante.promedio))
        : 0;

    const mejorPromedio = total > 0
        ? historialEvaluados.reduce((mejor, estudiante) => (estudiante.promedio > mejor.promedio ? estudiante : mejor), historialEvaluados[0])
        : null;

    const menorPromedio = total > 0
        ? historialEvaluados.reduce((menor, estudiante) => (estudiante.promedio < menor.promedio ? estudiante : menor), historialEvaluados[0])
        : null;

    estadisticasDiv.innerHTML = `
        <strong>Estudiantes evaluados:</strong> ${total}<br>
        <strong>Aprobados:</strong> ${aprobados}<br>
        <strong>Recuperación:</strong> ${recuperacion}<br>
        <strong>Reprobados:</strong> ${reprobados}<br>
        <strong>Promedio general del curso:</strong> ${promedioGeneral.toFixed(2)}<br>
        <strong>Mejor promedio:</strong> ${mejorPromedio ? `${mejorPromedio.nombre} (${mejorPromedio.promedio.toFixed(2)})` : "Sin datos"}<br>
        <strong>Menor promedio:</strong> ${menorPromedio ? `${menorPromedio.nombre} (${menorPromedio.promedio.toFixed(2)})` : "Sin datos"}
    `;
}

function mostrarHistorial() {
    const contenedor = document.getElementById("tablaHistorial");

    if (historialEvaluados.length === 0) {
        contenedor.innerHTML = "<p class='text-muted'>Aún no hay estudiantes evaluados.</p>";
        return;
    }

    const filas = historialEvaluados.map((estudiante, index) => `
        <tr>
            <td>${index + 1}</td>
            <td>${estudiante.nombre}</td>
            <td>${estudiante.carrera}</td>
            <td>${estudiante.promedio.toFixed(2)}</td>
            <td>${estudiante.promedioEspecial.toFixed(2)}</td>
            <td>${estudiante.estado}</td>
            <td>${estudiante.beca}</td>
        </tr>
    `).join("");

    contenedor.innerHTML = `
        <table class="table table-striped table-bordered mt-3">
            <thead>
                <tr>
                    <th>#</th>
                    <th>Nombre</th>
                    <th>Carrera</th>
                    <th>Promedio</th>
                    <th>Promedio especial</th>
                    <th>Estado</th>
                    <th>Beca</th>
                </tr>
            </thead>
            <tbody>${filas}</tbody>
        </table>
    `;
}

function buscarEstudiante() {
    const texto = document.getElementById("buscarNombre").value.trim().toLowerCase();
    const contenedor = document.getElementById("tablaHistorial");

    if (texto === "") {
        mostrarHistorial();
        return;
    }

    const filtrados = historialEvaluados.filter((estudiante) => estudiante.nombre.toLowerCase().includes(texto));

    if (filtrados.length === 0) {
        contenedor.innerHTML = "<p class='text-muted'>No se encontró ningún estudiante con ese nombre.</p>";
        return;
    }

    const filas = filtrados.map((estudiante, index) => `
        <tr>
            <td>${index + 1}</td>
            <td>${estudiante.nombre}</td>
            <td>${estudiante.carrera}</td>
            <td>${estudiante.promedio.toFixed(2)}</td>
            <td>${estudiante.promedioEspecial.toFixed(2)}</td>
            <td>${estudiante.estado}</td>
            <td>${estudiante.beca}</td>
        </tr>
    `).join("");

    contenedor.innerHTML = `
        <table class="table table-striped table-bordered mt-3">
            <thead>
                <tr>
                    <th>#</th>
                    <th>Nombre</th>
                    <th>Carrera</th>
                    <th>Promedio</th>
                    <th>Promedio especial</th>
                    <th>Estado</th>
                    <th>Beca</th>
                </tr>
            </thead>
            <tbody>${filas}</tbody>
        </table>
    `;
}

function mostrarRanking() {
    const contenedor = document.getElementById("tablaHistorial");

    if (historialEvaluados.length === 0) {
        contenedor.innerHTML = "<p class='text-muted'>No hay estudiantes para rankear.</p>";
        return;
    }

    const ranking = [...historialEvaluados].sort((a, b) => b.promedio - a.promedio);
    const filas = ranking.map((estudiante, index) => `
        <tr>
            <td>${index + 1}</td>
            <td>${estudiante.nombre}</td>
            <td>${estudiante.carrera}</td>
            <td>${estudiante.promedio.toFixed(2)}</td>
            <td>${estudiante.rendimiento}</td>
        </tr>
    `).join("");

    contenedor.innerHTML = `
        <table class="table table-striped table-bordered mt-3">
            <thead>
                <tr>
                    <th>#</th>
                    <th>Nombre</th>
                    <th>Carrera</th>
                    <th>Promedio</th>
                    <th>Rendimiento</th>
                </tr>
            </thead>
            <tbody>${filas}</tbody>
        </table>
    `;
}

function nombreRepetido(nombre) {
    const nombreNormalizado = formatearNombre(nombre).toLowerCase();
    return historialEvaluados.some((estudiante) => estudiante.nombre.toLowerCase() === nombreNormalizado);
}