# SVG Shapes — notas

> Documentación opcional. La fuente de verdad es `entry.json`. Si hay contradicción, gana `entry.json`.

Colección de formas/paneles SVG anchos para fondos y hero (Cult UI). Registry: `dependencies: []`, `registryDependencies: []`. Exporta props compartidas `ShapeSvgProps` (`ShapeShapeFlip = keyof flipClasses`), `CrosshairReticleSvgProps extends ShapeSvgProps`, y **muchos** componentes de forma nombrados: básicas (`TriangleShapeSvg`, `CircleShapeSvg`, `EllipseShapeSvg`, `SquircleShapeSvg`…), paneles (`GothicArchPanelSvg`, `QuarterCircleShapeSvg`…), geometría sagrada (`VesicaPiscisSvg`, `SeedOfLifeSvg`, `FlowerOfLifeSvg`, `MetatronsCubeSvg`, `SriYantraSvg`) y wireshapes 3D (`TetrahedronWireshapeSvg`, `CubeWireshapeSvg`, `OctahedronWireshapeSvg`, `IcosahedronWireshapeSvg`, `DodecahedronWireshapeSvg`, `GoldenSpiralSvg`, `TorusTubeSvg`). Versión animada: [[svg-shapes-animated]]. Código fuente real capturado verbatim en `source/svg-shapes.tsx`.
