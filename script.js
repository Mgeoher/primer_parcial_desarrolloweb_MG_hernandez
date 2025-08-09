document.getElementById("calcular").addEventListener("click", function() {
    let cuenta = parseFloat(document.getElementById("cuenta").value);

    if (isNaN(cuenta) || cuenta <= 0) {
        alert("Por favor ingresa un monto válido.");
        return;
    }

    const porcentaje = 10; // Propina fija del 10%
    let propina = cuenta * (porcentaje / 100);
    let total = cuenta + propina;

    // Verificar mínimo de Q5
    if (propina < 5) {
        propina = 5;
        total = cuenta + propina;
        alert("La propina mínima es de Q5, se ha ajustado automáticamente.");
    }

    // Alerta si es menor a Q2
    if (propina < 2) {
        alert("Monto de propina menor a Q2");
    }

    // Clasificar propina
    let resultadoDiv = document.getElementById("resultado");
    resultadoDiv.className = ""; // Resetear clases

    if (propina < 10) {
        resultadoDiv.classList.add("bajo");
    } else if (propina < 20) {
        resultadoDiv.classList.add("medio");
    } else {
        resultadoDiv.classList.add("alto");
    }

    // Mostrar resultados
    document.getElementById("propina").textContent = propina.toFixed(2);
    document.getElementById("total").textContent = total.toFixed(2);
});

document.getElementById("cancelar").addEventListener("click", function() {
    document.getElementById("cuenta").value = "";
    document.getElementById("propina").textContent = "0.00";
    document.getElementById("total").textContent = "0.00";
    document.getElementById("resultado").className = "";
});

