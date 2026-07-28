# Elixir de Acetaminofén 120 mg/5 mL · Propuesta de Formulación

Propuesta técnica interactiva de un elixir pediátrico de acetaminofén: racional del vehículo cosolvente, fórmula cuali-cuantitativa con calculadora de lote, procedimiento de manufactura (SOP), control de calidad y estudio de estabilidad acelerada — elaborada en el marco de Farmacotecnia I, Universidad Nacional de Colombia.

## 🚀 Cómo verla

Abre `index.html` en cualquier navegador (doble clic), o visita la versión publicada:
**https://cdiazsu-source.github.io/elixir-acetaminofen-propuesta/**

No requiere servidor ni instalación: es HTML, CSS y JavaScript puro.

## ✏️ Cómo actualizar el contenido

Todo el contenido editable de la fórmula y del procedimiento vive en `data.js` — el archivo que necesitas tocar para cambiar cantidades o pasos. Tiene instrucciones al inicio.

```js
{ name: "Propilenglicol", phase: "alc", base: 10, unit: "mL", decimals: 2, role: "..." }
```

Cambia `base` para ajustar la cantidad de referencia a 100 mL; la calculadora escala el resto automáticamente. Los textos narrativos (justificación, control de calidad, estabilidad) viven directamente en `index.html`, ya que son prosa fija y no una lista repetible.

## 📁 Estructura

```
index.html     Estructura y contenido narrativo de las 7 secciones
style.css      Identidad visual (paleta ámbar/frambuesa, tipografía, componentes)
script.js      Renderiza la calculadora, el checklist y las interacciones desde data.js
data.js        ⭐ Contenido editable (fórmula e ingredientes, pasos del SOP)
assets/
  logos/         Logo institucional (Universidad Nacional de Colombia)
```

## 🎨 Secciones

1. **Resumen** — ficha rápida del producto
2. **Racional del vehículo** — justificación técnica del sistema cosolvente
3. **Fórmula y calculadora** — tabla de la fórmula con filtro por fase y escalado por volumen de lote
4. **Manufactura (SOP)** — checklist en acordeón por etapa, con progreso guardado en el dispositivo
5. **Control de calidad** — ensayos, rangos de aceptación y criterios de aprobación/rechazo de lote
6. **Estabilidad acelerada** — condiciones ICH Q1A(R2), línea de tiempo t0/t1/t2 interactiva y criterios de decisión
7. **Consideraciones finales** — alcance y límites de la propuesta

## 🌐 Publicar en la web (GitHub Pages)

En el repositorio: **Settings → Pages → Branch: main → / (root) → Save**. En unos minutos queda disponible en `https://<usuario>.github.io/<repo>/`.

## ⚠️ Nota

Esta es una propuesta de diseño galénico con fines educativos, no una fórmula industrial aprobada. Valida siempre seguridad pediátrica, compatibilidades y normativa local antes de cualquier uso clínico.
