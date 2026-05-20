function generar() {

// Obtener valores de los inputs
let tablas = parseInt(document.getElementById("tablas").value);
let rango = parseInt(document.getElementById("rango").value);

// Contenedor donde se mostrarán los resultados
let resultado = document.getElementById("resultado");

// Limpiar resultados anteriores
resultado.innerHTML = "";

// Validación de datos
if (isNaN(tablas) || isNaN(rango) || tablas <= 0 || rango <= 0) {

resultado.innerHTML = `
<p style="color:red;">
Por favor ingrese números mayores a cero.
</p>
`;

return;
}

// Generar tablas
for (let i = 1; i <= tablas; i++) {

resultado.innerHTML += `<h3>Tabla del ${i}</h3>`;

for (let j = 1; j <= rango; j++) {

resultado.innerHTML += `
<p>${i} x ${j} = ${i * j}</p>
`;
}

resultado.innerHTML += "<hr>";
}
}

