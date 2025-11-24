function mostrar(msg) {
  document.getElementById("resultado").innerText = msg;
}

document.addEventListener("DOMContentLoaded", function() {
  const btn = document.getElementById("resolverBtn");
  if (!btn) {
    console.error("No se encontró el botón resolverBtn en el HTML.");
    return;
  }

  btn.addEventListener("click", function() {
    // Leer valores
    const a11 = parseFloat(document.getElementById("a11").value);
    const a12 = parseFloat(document.getElementById("a12").value);
    const a21 = parseFloat(document.getElementById("a21").value);
    const a22 = parseFloat(document.getElementById("a22").value);
    const b1  = parseFloat(document.getElementById("b1").value);
    const b2  = parseFloat(document.getElementById("b2").value);

    // Validar que se hayan ingresado números válidos
    if ([a11,a12,a21,a22,b1,b2].some(v => Number.isNaN(v))) {
      mostrar("Por favor completa todos los campos con números válidos.");
      console.warn("Valores inválidos detectados:", {a11,a12,a21,a22,b1,b2});
      return;
    }

    // Determinantes
    const D  = a11 * a22 - a12 * a21;
    const Dx = b1  * a22 - a12 * b2;
    const Dy = a11 * b2  - b1  * a21;

    // Mostrar determinantes en consola (útil para depurar)
    console.log("D=", D, "Dx=", Dx, "Dy=", Dy);

    if (D === 0) {
      mostrar("El sistema no tiene solución única (D = 0).");
    } else {
      const x = Dx / D;
      const y = Dy / D;
      mostrar("x = " + x + "   |   y = " + y);
    }
  });
});