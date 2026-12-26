# MiPorfolio

Portfolio personal de Alejandro Martinez, desarrollador backend y analista en sistemas de Misiones, Argentina.

Sitio publicado: https://alejandromartinez0912.github.io/MiPorfolio/

## Qué hay en el repo

| Carpeta o archivo | Contenido |
| --- | --- |
| `index.html` | La página completa: portada, experiencia, proyectos, cómo trabajo, habilidades, formación y contacto |
| `estilos.css` | Estilos. Los colores y tamaños están como variables al principio del archivo |
| `script.js` | Menú del celular, sección activa en el menú y año del pie |
| `fonts/` | IBM Plex Sans e IBM Plex Mono, alojadas en el repo (no dependen de Google Fonts) |
| `images/` | Foto y capturas de los proyectos, optimizadas en WebP |
| `cv/` | Los 4 CVs en PDF, uno por tipo de puesto |
| `cv/fuente/` | El HTML de cada CV, para editarlos |
| `pdfs/` | Planes de estudio |

## Cómo actualizar un CV

1. Editá el HTML del CV en `cv/fuente/`.
2. Abrilo en Chrome desde el sitio publicado o con un servidor local (`python3 -m http.server` en la raíz del repo y entrá a `http://localhost:8000/cv/fuente/...`). Si lo abrís como archivo suelto, las fuentes pueden no cargarse.
3. Imprimí con **Guardar como PDF**, tamaño A4, márgenes "Predeterminados" y con "Gráficos de fondo" activado.
4. Reemplazá el PDF en `cv/` con el mismo nombre, así los enlaces del sitio siguen funcionando.
