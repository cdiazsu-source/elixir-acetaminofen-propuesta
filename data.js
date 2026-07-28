/* ============================================================================
   DATA.JS — Contenido editable de la propuesta de Elixir de Acetaminofén
   ============================================================================
   Este es el único archivo que necesitas tocar para actualizar cifras de la
   fórmula o los pasos del procedimiento. La estructura (index.html), el estilo
   (style.css) y la lógica de la calculadora/checklist (script.js) no deberían
   necesitar cambios para eso.

   - INGREDIENTS: cada fila de la tabla de fórmula, referenciada a 100 mL.
     phase: "alc" (fase alcohólica/orgánica) o "acu" (fase acuosa).
     decimals: cuántos decimales mostrar al escalar la cantidad.
     mg: true si además de gramos quieres ver el equivalente en miligramos.
   - SOP_GROUPS: pasos del procedimiento, agrupados por etapa. Cada paso tiene
     un id único (no lo repitas: se usa para guardar el progreso marcado).
   - TEAM: autores de la propuesta. Para poner la foto de alguien, agrega
     "photo: \"assets/team/nombre-archivo.jpg\"" (copia la imagen a esa carpeta
     primero); mientras "photo" sea null se muestra un círculo con sus iniciales.
   ============================================================================ */

var ELIXIR_DATA = {
  team: [
    { name: "César Díaz Suárez", photo: null },
    { name: "Paula Andrea Rojas", photo: null }
  ],

  ingredients: [
    { name: "Acetaminofén", phase: "acu", base: 2.4, unit: "g", decimals: 3, role: "Principio activo analgésico/antipirético" },
    { name: "Agua purificada", phase: "acu", base: 60, unit: "mL", decimals: 1, role: "Vehículo principal, ajusta volumen final (c.s.p.)" },
    { name: "Etanol 96%", phase: "alc", base: 15, unit: "mL", decimals: 2, role: "Cosolvente del sistema hidroalcohólico" },
    { name: "Propilenglicol", phase: "alc", base: 10, unit: "mL", decimals: 2, role: "Cosolvente principal del fármaco y del conservante" },
    { name: "Sorbitol solución 70%", phase: "acu", base: 15, unit: "mL", decimals: 2, role: "Vehículo viscoso, edulcorante, enmascara sabor" },
    { name: "Sacarosa", phase: "acu", base: 4, unit: "g", decimals: 2, role: "Edulcorante adicional, mejora palatabilidad" },
    { name: "Sacarina sódica", phase: "acu", base: 0.008, unit: "g", decimals: 4, mg: true, role: "Edulcorante intenso, refuerza dulzor" },
    { name: "Ácido cítrico anhidro", phase: "acu", base: 0.18, unit: "g", decimals: 3, role: "Ajuste de pH a 5,0–5,5, mejora estabilidad" },
    { name: "Propilparabeno", phase: "alc", base: 0.20, unit: "g", decimals: 3, role: "Conservante antimicrobiano" },
    { name: "Aroma frambuesa/tutti-frutti", phase: "alc", base: 0.5, unit: "mL", decimals: 2, role: "Saborizante, enmascara sabor amargo" },
    { name: "Colorante Rojo 40", phase: "acu", base: 0.2, unit: "mL", decimals: 2, role: "Colorante, aspecto homogéneo" }
  ],

  sopGroups: [
    {
      title: "Fase alcohólica / orgánica",
      items: [
        { id: "s1", html: "Medir <span class=\"qty\">10 mL</span> de propilenglicol y <span class=\"qty\">15 mL</span> de etanol 96%; mezclar suavemente sin agitación vigorosa." },
        { id: "s2", html: "Pesar <span class=\"qty\">0,20 g</span> de propilparabeno e incorporarlo a la mezcla etanol–propilenglicol bajo agitación suave (no exceder ~40 °C; enfriar a temperatura ambiente antes de continuar)." },
        { id: "s3", html: "Añadir <span class=\"qty\">0,5 mL</span> de aroma frambuesa/tutti-frutti y mezclar hasta dispersión completa; mantener el vaso tapado." }
      ]
    },
    {
      title: "Fase acuosa",
      items: [
        { id: "s4", html: "Medir <span class=\"qty\">40 mL</span> de agua purificada y añadir <span class=\"qty\">15 mL</span> de sorbitol solución 70%; mezclar hasta homogeneizar." },
        { id: "s5", html: "Disolver <span class=\"qty\">4 g</span> de sacarosa y, aparte, <span class=\"qty\">8 mg</span> de sacarina sódica en 1–2 mL de agua antes de incorporarla." },
        { id: "s6", html: "Añadir gradualmente <span class=\"qty\">0,18 g</span> de ácido cítrico anhidro con agitación moderada; verificar que el pH se desplace hacia 5,0–5,5." },
        { id: "s7", html: "Incorporar <span class=\"qty\">0,2 mL</span> de colorante Rojo 40 y mezclar hasta coloración homogénea." }
      ]
    },
    {
      title: "Disolución del acetaminofén",
      items: [
        { id: "s8", html: "Pesar <span class=\"qty\">2,4 g</span> de acetaminofén e incorporarlo lentamente y por porciones a la fase acuosa, con agitación constante pero suave, evitando espuma." },
        { id: "s9", html: "Mantener la mezcla a temperatura ambiente (~25 °C); si se templa para facilitar disolución, no superar 40 °C y enfriar antes de continuar." }
      ]
    },
    {
      title: "Mezcla de fases y ajuste de volumen",
      items: [
        { id: "s10", html: "Añadir la fase alcohólica/orgánica a la fase acuosa en chorro fino o por porciones, nunca de golpe; detener si aparece opalescencia y retomar tras clarificar." },
        { id: "s11", html: "Transferir a un matraz aforado de 100 mL, enjuagar el vaso y completar con agua purificada c.s.p. 100 mL." },
        { id: "s12", html: "Medir nuevamente el pH; debe mantenerse en 5,0–6,5, ajustando con ácido cítrico si fuera necesario." }
      ]
    },
    {
      title: "Filtración, control visual y envasado",
      items: [
        { id: "s13", html: "Filtrar solo si hay partículas visibles, evitando filtros muy finos que adsorban fármaco o conservante." },
        { id: "s14", html: "Inspeccionar visualmente: solución límpida u opalescente leve, color homogéneo, sin cristales ni espuma estacionaria." },
        { id: "s15", html: "Envasar en frascos ámbar de 100 mL, tapar de inmediato y rotular con producto, concentración, lote, fecha, caducidad, conservación y «agitar antes de usar»." }
      ]
    }
  ]
};
