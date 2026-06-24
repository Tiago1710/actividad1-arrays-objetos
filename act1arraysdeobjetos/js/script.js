let empleados = [];

function calcularBruto(categoria){
    if(categoria==="A") return 1840;
    if(categoria==="B") return 1080;
    return 2000;
}

function liquidar(emp){

    let bruto = calcularBruto(emp.categoria);

    let jubilacion = bruto * 0.11;
    let sindicato = bruto * 0.04;
    let obraSocial = bruto * 0.03;

    let premio = emp.antiguedad > 17 ? 100 : 0;

    let neto = bruto + premio - jubilacion - sindicato - obraSocial;

    return {
        ...emp,
        bruto,
        jubilacion,
        sindicato,
        obraSocial,
        premio,
        neto
    };
}

document.getElementById("formEmpleado").addEventListener("submit", function(e){
    e.preventDefault();

    let empleado = {
        nombre: document.getElementById("nombre").value,
        categoria: document.getElementById("categoria").value,
        antiguedad: Number(document.getElementById("antiguedad").value)
    };

    empleados.push(empleado);
    this.reset();
    mostrarTodos();
});

function cargarTabla(lista){

    let tabla = document.getElementById("tabla");
    tabla.innerHTML = "";

    lista.forEach(emp => {
        let datos = liquidar(emp);
        let clase = "";
        if(datos.antiguedad < 15){
            clase = "rojo";
        }
        else if(datos.antiguedad > 20){
            clase = "azul";
        }

        tabla.innerHTML += `
        <tr class="${clase}">
            <td>${datos.nombre}</td>
            <td>${datos.categoria}</td>
            <td>${datos.antiguedad}</td>
            <td>$${datos.bruto.toFixed(2)}</td>
            <td>$${datos.jubilacion.toFixed(2)}</td>
            <td>$${datos.sindicato.toFixed(2)}</td>
            <td>$${datos.obraSocial.toFixed(2)}</td>
            <td>$${datos.premio.toFixed(2)}</td>
            <td>$${datos.neto.toFixed(2)}</td>
        </tr>
        `;
    });
}

function mostrarTodos(){
    cargarTabla(empleados);
}

function mostrarCategoriaA(){
    cargarTabla(
        empleados.filter(emp => emp.categoria==="A")
    );
}

function mostrarCategoriaC(){

    let total = empleados
    .filter(emp => emp.categoria==="C")
    .reduce((acum, emp) => acum + liquidar(emp).neto,0);

    document.getElementById("resultado").innerHTML =
    `Total Neto Categoria C: $${total.toFixed(2)}`;
}

function cantidadPorCategoria(){
    let a = empleados.filter(e=>e.categoria==="A").length;
    let b = empleados.filter(e=>e.categoria==="B").length;
    let c = empleados.filter(e=>e.categoria==="C").length;

    document.getElementById("resultado").innerHTML =
    `A: ${a} | B: ${b} | C: ${c}`;
}

function netosMayores1200(){
    cargarTabla(
        empleados.filter(emp => liquidar(emp).neto > 1200)
    );
}

function antiguedadMayor6(){
    cargarTabla(
        empleados.filter(emp => emp.antiguedad > 6)
    );
}

function buscarEmpleado(){
    let nombre = document
    .getElementById("buscarNombre").value.toLowerCase();

    let encontrado = empleados.find(
        emp => emp.nombre.toLowerCase() === nombre
    );

    if(encontrado){
        cargarTabla([encontrado]);
    }else{
        alert("Empleado no encontrado");
    }
}