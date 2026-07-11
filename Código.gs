/**
 * ==========================================================
 * TP KIOSCO v2.0.0
 * Archivo: Código.gs
 * ----------------------------------------------------------
 * Punto de entrada de la aplicación.
 * ==========================================================
 */

/**
 * Incluye archivos HTML dentro de Index.html
 * Uso:
 * <?!= include('Styles'); ?>
 * <?!= include('Scripts'); ?>
 */
function include(nombreArchivo) {
  return HtmlService
    .createHtmlOutputFromFile(nombreArchivo)
    .getContent();
}

/**
 * Crea la interfaz principal de la WebApp.
 */
function doGet() {

  return HtmlService
    .createTemplateFromFile("Index")
    .evaluate()
    .setTitle("Todo Plástico | Consulta de Productos")
    .setXFrameOptionsMode(
      HtmlService.XFrameOptionsMode.ALLOWALL
    )
    .addMetaTag("viewport", "width=device-width, initial-scale=1");

}
