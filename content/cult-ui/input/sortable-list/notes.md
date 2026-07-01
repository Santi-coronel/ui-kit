# Sortable List — notas

> Documentación opcional. La fuente de verdad es `entry.json`. Si hay contradicción, gana `entry.json`.

Lista drag-and-drop reordenable (Cult UI). Registry: `dependencies: ["motion", "react-use-measure"]`, `registryDependencies: []`. `export type Item = { text, checked, id, description }`. Exporta `SortableList` (named + default) y `SortableListItem`. Usa `LayoutGroup` + `Reorder.Group` (axis 'y', `onReorder=setItems`) + `Reorder.Item` de Motion; render-prop `renderItem(item, index, onCompleteItem, onRemoveItem)`. Código fuente real capturado verbatim en `source/sortable-list.tsx`.
