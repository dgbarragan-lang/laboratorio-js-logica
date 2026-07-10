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
    if(nombre === "" || carrera === "" || nota1 === "" || nota2 === "" || nota3 === "") {
        //mostrarresultados("Debe completar todos los campos correctamente.", "danger");
        alert("Por favor, complete todos los campos correctamente.", "danger");
        return;
    }

    const notas = [Number(nota1), Number(nota2), Number(nota3)];

    if (existenotaInvalidad([notas])) {
        alert("Las notas deben estar entre 0 y 20.", "warning");
        return;
    }

    const promedio = calcularPromedio(notas);
    const estado = determinarEstado(promedio);

    const estudiante = {
        nombre: nombre,
        carrera: carrera,
        notas: notas,
        promedio: promedio,
        estado: estado
    }; 
    mostrarResultados(construirMensaje(estudiante), obtenerColorEstado(estado));
    mostrarJSON(estudiante);
    console.table(estudiante);
}

function calcularPromedio(notas) {
    const suma = 0;
    for (let i = 0; i < notas.length; i++) {
        suma += notas[i];
    }
    return suma / notas.length;
}


function limpiarFormulario() {
    document.getElementById("nombre").value = "";
    document.getElementById("carrera").value = "";
    document.getElementById("nota1").value = "";
    document.getElementById("nota2").value = "";
    document.getElementById("nota3").value = "";
}