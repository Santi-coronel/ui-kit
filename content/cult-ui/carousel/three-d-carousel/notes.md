# Three D Carousel — notas

> Documentación opcional. La fuente de verdad es `entry.json`. Si hay contradicción, gana `entry.json`.

Carrusel 3D con perspective/rotateY y drag (Cult UI). Registry: `dependencies: []`, `registryDependencies: []`. Exports incluyen `useMediaQuery`, `useIsomorphicLayoutEffect` y el componente del carrusel. Código fuente real capturado verbatim en `source/three-d-carousel.tsx`.

**Observación (manifiesto incompleto):** el source importa `motion/react`, pero el registry declara `dependencies: []`. No se deriva la dependencia desde el import; se documenta acá. Queda búsqueda-ble vía chunks `code`.
