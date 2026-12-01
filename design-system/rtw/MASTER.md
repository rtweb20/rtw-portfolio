# Sistema de diseño — RTW

## Propósito
Portafolio de una agencia de diseño y desarrollo web. La interfaz presenta proyectos reales primero, explica servicios sin relleno y lleva a una consulta directa.

## Dirección visual
Minimalismo de alto contraste con precisión de estudio digital. El monograma RTW monocromático es la firma. El contenido y las páginas de clientes llevan el peso visual; el sistema de interfaz queda en segundo plano. Sin degradados, brillos, textura de fondo ni sombras pesadas.

## Paleta

| Token | Valor | Uso |
|---|---|---|
| `--ink` | `#171717` | Texto principal, navegación y botones primarios |
| `--paper` | `#FFFFFF` | Fondo principal |
| `--surface` | `#FAFAFA` | Fondos de apoyo y marcos de vista previa |
| `--surface-raised` | `#F5F5F5` | Controles seleccionados, superficies alternas |
| `--body` | `#4D4D4D` | Texto de lectura |
| `--muted` | `#777777` | Metadatos, solo cuando mantiene contraste suficiente |
| `--line` | `#EBEBEB` | Divisiones y marcos |
| `--line-strong` | `#A1A1A1` | Controles y bordes activos |
| `--accent` | `#0070F3` | Enlaces y pequeños indicadores interactivos |
| `--accent-hover` | `#0761D1` | Estado hover de enlaces |

El azul es un acento puntual heredado del sistema de referencia; no usarlo como fondo grande ni en degradados.

## Tipografía
- Interfaz y titulares: Geist, con pesos 400–600 y titulares sentence case.
- Datos técnicos: Geist Mono en tamaño pequeño y uso moderado.
- Cuerpo: Geist 16px / 1.55; mantener párrafos entre 55 y 75 caracteres por línea.
- No usar titulares en mayúsculas sostenidas ni peso 700 como recurso por defecto.

## Espaciado y forma
- Escala base: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128px.
- Contenedor máximo: 1320px; gutters fluidos de 24px móvil a 64px escritorio.
- Grilla de doce columnas en escritorio; en portafolio, alternar anchos para dar jerarquía real a los dos proyectos existentes.
- Marcos de navegador rectos y discretos, borde de 1px; radios de 6–10px solo donde los controles los necesiten.
- Elevación: borde fino y sombra corta solo para separar capas cuando haga falta.

## Componentes
- Navegación sencilla con logo a la izquierda y tres enlaces cortos.
- Botón primario negro con texto blanco; secundario sin relleno y borde fino.
- Proyectos como piezas visuales grandes: marco de navegador, título, categoría, descripción breve y enlace al sitio real.
- Filtros derivados de las categorías reales. No mostrar categorías vacías como contenido ficticio.
- Contacto editable desde un solo módulo de configuración. Sin números o perfiles inventados mientras no existan.
- Campos de formulario con etiquetas persistentes, foco visible y mensajes junto al campo.

## Movimiento
- Una entrada de letras para el titular, breve y ejecutada una sola vez.
- En el scroll, proyectos revelan una capa por vez con desplazamiento corto y opacidad; sin bloquear el desplazamiento normal.
- Hover de enlaces y botones de 140–220ms; vista previa escala como máximo 1.02.
- No usar scroll hijacking, tilt, parallax intenso ni movimiento constante detrás del texto.
- Con `prefers-reduced-motion`, mostrar todo en estado final y desactivar el fondo animado.

## Responsive y accesibilidad
- Una columna en móvil; las vistas previas mantienen ancho completo sin recorte.
- Menú accesible por teclado y táctil; focos visibles; contraste AA para textos y controles.
- Evitar contenido oculto solo en hover. Respetar `prefers-reduced-motion` y zonas seguras móviles.

## Límites de contenido
Mostrar únicamente Mon-Parfum y la tienda de limpieza hasta que haya nuevos materiales aprobados. No inventar resultados, clientes, tecnologías, precios, handles o capturas. El sistema de barbería existe, pero queda fuera del portafolio hasta contar con imágenes o una demo aprobada.

## Referencias aplicadas
- CapaZero y VOX: trabajos grandes, curados y fáciles de recorrer, dentro de marcos sobrios que hacen protagonista a cada web. No se copia su identidad visual ni sus interacciones específicas.
- VOX: presentar el desarrollo a medida con claridad práctica. No adoptar sus afirmaciones comerciales.
- Emprebit: lenguaje cercano y concreto para negocios y emprendedores; explicar cómo consultar y qué esperar sin prometer prestaciones no confirmadas.
- Grupo Vansur: separar proyectos, servicios y proceso con una secuencia legible. No reutilizar métricas, reseñas, clientes ni contenido de la agencia.

En RTW, las referencias informan la jerarquía y la forma de presentar el trabajo; la marca, el contenido y las pruebas siguen siendo propios y reales.
