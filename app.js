const btnEvaluar = document.getElementById("btnEvaluar");
const btnLimpiar = document.getElementById("btnLimpiar");

btnEvaluar.addEventListener("click", evaluarEstudiante);
btnLimpiar.addEventListener("click", limpiarFormulario);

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

    if(nombre.length < 5 ){
        alert("El nombre debe tener al menos 5 caracteres.");
        return;
    }

    const notas = [Number(nota1), Number(nota2), Number(nota3), Number(nota4)];

    if (existenotaInvalidad(notas)) {
        alert("Las notas deben estar entre 0 y 20.");
        return;
    }

    const promedio = calcularPromedio(notas);
    const { maxNota, minNota } = notaMaxMin(notas);
    const { aprobadas, reprobadas } = notasAprobadasReprobadas(notas);
    const estado = clasificarEstado(promedio);

    const estudiante = {
        nombre: nombre,
        carrera: carrera,
        notas: notas,
        promedio: promedio,
        notaMaxima: maxNota,
        notaMinima: minNota,
        aprobadas: aprobadas,
        reprobadas: reprobadas,
        ncaracteres: ncaracteres(nombre),
        estado: estado
    };

    mostrarResultados(construirMensaje(estudiante), obtenerColorEstado(estado), mostrarBeca(estudiante));
    mostrarJSON(estudiante);
    console.table(estudiante);
}

function calcularPromedio(notas) {
    let suma = 0;
    for (let i = 0; i < notas.length; i++) {
        suma += notas[i];
    }
    return suma / notas.length;
}

function notaMaxMin(notas) {
    let maxNota = notas[0];
    let minNota = notas[0];
    for (let i = 1; i < notas.length; i++) {
        if (notas[i] > maxNota) {
            maxNota = notas[i];
        }
        if (notas[i] < minNota) {
            minNota = notas[i];
        }
    }
    return { maxNota, minNota };
}

function existenotaInvalidad(notas) {
    for (let i = 0; i < notas.length; i++) {
        if (notas[i] < 0 || notas[i] > 20) {
            return true;
        }
    }
    return false;
}

function clasificarEstado(promedio) {
    if (promedio >= 14) {
        return "Aprobado";
    } else if (promedio >= 10) {
        return "Recuperación";
    } else {
        return "Reprobado";
    }
}
function notasAprobadasReprobadas(notas) {
    let aprobadas = 0;
    let reprobadas = 0;
    for (let i = 0; i < notas.length; i++) {
        if (notas[i] >= 14) {
            aprobadas++;
        } else {
            reprobadas++;
        }
    }
    return { aprobadas, reprobadas };
}

function ncaracteres(nombre) {
    return nombre.length;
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
function becas(carrera, promedio) {
    if (carrera === "Tecnologías de la Información" && promedio >= 18) {
        return "Beca del 100%";
    }else if(carrera === "Software" && promedio >= 17) {
        return "Beca del 80%";
    }else if (carrera === "Redes" && promedio >= 16) {
        return "Beca del 60%";
    }
    return "Sin beca";
}

function construirMensaje(estudiante) {
    return `El estudiante ${estudiante.nombre} de la carrera ${estudiante.carrera} 
    tiene un promedio de ${estudiante.promedio.toFixed(2)} tiene una nota máxima 
    de ${estudiante.notaMaxima} y una nota mínima de ${estudiante.notaMinima}, tiene aprobadas ${estudiante.aprobadas} y reprobadas ${estudiante.reprobadas}, y beca obtenida: ${becas(estudiante.carrera, estudiante.promedio)}
    y su estado es: ${estudiante.estado}.`;
}
function mostrarBeca(estudiante) {
    const beca = becas(estudiante.carrera, estudiante.promedio);
    const becaDiv = document.getElementById("beca");
    becaDiv.className = "alert alert-info mt-3";
    becaDiv.innerHTML = `Beca obtenida: ${beca}`;
}
function mostrarResultados(mensaje, color) {
    const resultadoDiv = document.getElementById("resultado");
    resultadoDiv.className = `alert alert-${color}`;
    resultadoDiv.innerHTML = mensaje;
}

function mostrarJSON(estudiante) {
    const jsonDiv = document.getElementById("salidaJSON");
    jsonDiv.className = "bg-dark text-white p-3 rounded";
    jsonDiv.textContent = JSON.stringify(estudiante, null, 2);
}

function limpiarFormulario() {
    document.getElementById("nombre").value = "";
    document.getElementById("carrera").value = "";
    document.getElementById("nota1").value = "";
    document.getElementById("nota2").value = "";
    document.getElementById("nota3").value = "";
    document.getElementById("nota4").value = "";
}