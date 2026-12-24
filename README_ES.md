# @elberpg/ex-select-modal

Selector de columnas componible para React Native / Expo.  
1, 2 o 3 columnas de scroll independientes — sin dependencias nativas, sin necesidad de `@elberpg/ex-modal`.

[![npm version](https://img.shields.io/npm/v/@elberpg/ex-select-modal.svg)](https://www.npmjs.com/package/@elberpg/ex-select-modal)
[![license](https://img.shields.io/npm/l/@elberpg/ex-select-modal.svg)](./LICENSE)
[![platform](https://img.shields.io/badge/platform-React%20Native%20%7C%20Expo-blue.svg)](https://reactnative.dev)

> **English docs:** [README.md](./README.md)

---

## Vista previa

| 1 Columna | 2 Columnas | 3 Columnas |
|:-:|:-:|:-:|
| ![Una columna](./screenshots/select-one-column.png) | ![Dos columnas](./screenshots/select-two-columns.png) | ![Tres columnas](./screenshots/select-three-columns.png) |

Totalmente personalizable con objetos de estilos globales — sin props adicionales.

| Dark ☕ | Square ⬛ |
|:-:|:-:|
| ![Dark select](./screenshots/theme-dark-select.png) | ![Square select](./screenshots/theme-square-select.png) |

---

## Instalación

```bash
npm install @elberpg/ex-select-modal
```

---

## Compatibilidad y desarrollo

La versión `2.1.2` se verifica con **React 19.3.1**, **React Native 0.88.0** y **Node.js 24**. Son dependencias de desarrollo/pruebas; la aplicación consumidora aporta React y React Native mediante peer dependencies. Los rangos amplios existentes no certifican todas las combinaciones de versiones.

Las comprobaciones incluyen TypeScript, pruebas de componentes/regresión con Jest, compilación ESM/CommonJS, instalación de los tarballs en un consumidor independiente y bundles Metro para Android/iOS. Quedan por validar gestos nativos, áreas seguras y apariencia en dispositivos físicos Android/iOS; las pruebas unitarias no acreditan compatibilidad completa con cada SDK de Expo.

Metro utiliza la entrada `react-native` que apunta a `src/`; otros bundlers utilizan ESM compilado (`lib/index.mjs`) o CommonJS (`lib/index.cjs`), con declaraciones TypeScript generadas.

```bash
nvm use
npm ci
npm run typecheck
npm test
npm run build
npm pack
```

Se utiliza TypeScript 6 porque la generación de declaraciones con tsup 9 no es compatible con la API de compilador de TypeScript 7. `npm pack` y `npm publish` ejecutan `prepack`, que exige tipos, pruebas y compilación correctos. Antes de publicar, iniciar sesión con la cuenta npm autorizada para `@elberpg`:

```bash
npm login
npm whoami
npm publish --dry-run
npm publish --access public
```

Las dependencias de desarrollo heredan avisos npm de `braces` y `sprintf-js` mediante las herramientas Jest/Metro; sus últimas versiones publicadas no los resuelven. No se agrega ni empaqueta ninguna dependencia de ejecución. Revisar `npm audit` antes de publicar; no forzar una bajada de React Native o Jest para ocultar el informe.

### Cambios en 2.1.2

iOS: el modal nativo ahora admite horizontal, así que ya no gira a vertical una app que está en horizontal. Android: el botón Atrás ahora cierra el overlay en lugar de salir de la pantalla.

### Cambios en 2.1.1

Las selecciones sin value controlado conservan los valores de las otras columnas. Las columnas vacías no fallan; los cambios de opciones reposicionan la rueda y un cierre interrumpido no desmonta el contenido reabierto.

El paquete incluye archivos compilados, fuentes, ambos README, capturas y la licencia MIT. Ver [CHANGELOG.md](./CHANGELOG.md).

## Concepto — patrón composable

El picker de columnas y el modal son componentes independientes que se componen:

```tsx
<SelectModal visible={open} onClose={onClose} onConfirm={() => onConfirm(draft)}>
  <Select columns={columns} value={draft} onChange={setDraft} />
</SelectModal>
```

Esto permite controlar los estilos de cada parte de forma independiente.

---

## Select

Picker de columnas de scroll con 1, 2 o 3 columnas independientes. Úsalo solo o dentro de cualquier modal.

```tsx
import { Select, SelectColumn } from '@elberpg/ex-select-modal';

const COL_QTY:  SelectColumn = { title: 'Cant.',  items: ['1','2','3','4','5'], titleNull: '—' };
const COL_UNIT: SelectColumn = { title: 'Unidad', items: ['kg', 'lb', 'g', 'oz'] };

<Select
  columns={[COL_QTY, COL_UNIT]}
  value={draft}
  onChange={setDraft}
/>
```

### Props

| Prop | Tipo | Default | Descripción |
|------|------|---------|-------------|
| `columns` | `SelectColumns` | — | 1, 2 o 3 columnas |
| `value` | `(string \| null)[]` | — | Valor actual; un elemento por columna |
| `onChange` | `(values: (string \| null)[], item?: SelectItem \| null) => void` | — | Se llama en cada cambio de scroll |

---

## SelectColumn

```ts
interface SelectColumn {
  title:       string;            // Título encima de la columna
  items:       SelectItemInput[]; // string o { label, value, extra? }
  titleNull?:  string;            // Opción vacía al inicio (devuelve null al seleccionarse)
  renderItem?: (item: SelectItem, selected: boolean) => ReactNode; // Render personalizado
}
```

### Strings simples

```tsx
const COL_UNIT: SelectColumn = {
  title: 'Unidad',
  items: ['kg', 'lb', 'g', 'oz'],
};
```

### Objetos label / value

Muestra un label largo en el picker pero guarda un `value` corto en el estado:

```tsx
const COL_UNIT: SelectColumn = {
  title: 'Unidad',
  items: [
    { label: 'Kilogramos', value: 'kg' },
    { label: 'Libras',     value: 'lb' },
    { label: 'Gramos',     value: 'g'  },
  ],
};

// onChange recibe:
// values → ['kg']                   valor corto — lo que guardas
// item   → { label: 'Kilogramos', value: 'kg' }  objeto completo
<Select
  columns={[COL_UNIT]}
  value={draft}
  onChange={(values, item) => {
    setDraft(values);
    console.log(item?.label); // 'Kilogramos'
  }}
/>
```

### Extra + renderItem

Usa `extra` para adjuntar cualquier dato (iconos, símbolos, banderas…) y `renderItem` para controlar totalmente cómo se ve cada fila:

```tsx
const COL_MONEDA: SelectColumn = {
  title: 'Moneda',
  items: [
    { label: 'Dólar',   value: 'USD', extra: { icon: '🇺🇸', symbol: '$' } },
    { label: 'Euro',    value: 'EUR', extra: { icon: '🇪🇺', symbol: '€' } },
    { label: 'Peso MX', value: 'MXN', extra: { icon: '🇲🇽', symbol: '$' } },
  ],
  renderItem: (item, selected) => {
    const ex = item.extra as { icon: string; symbol: string };
    return (
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
        <Text>{ex.icon}</Text>
        <Text style={{ flex: 1, color: selected ? '#111' : '#999', fontWeight: selected ? '600' : '400' }}>
          {item.label}
        </Text>
        <Text style={{ color: selected ? '#2563eb' : '#bbb' }}>{ex.symbol}</Text>
      </View>
    );
  },
};

// onChange sigue dando el value corto + el item completo:
<Select
  columns={[COL_MONEDA]}
  value={draft}
  onChange={(values, item) => {
    setDraft(values);
    // values[0]   → 'USD'
    // item.extra  → { icon: '🇺🇸', symbol: '$' }
  }}
/>
```

### Tipo `SelectItem`

```ts
interface SelectItem {
  label:  string;   // Texto mostrado en la columna
  value:  string;   // Valor guardado en el estado
  extra?: unknown;  // Cualquier metadata (icono, color, símbolo…)
}

type SelectItemInput = string | SelectItem; // ambas formas son válidas en items[]
```

### titleNull — opción vacía

```tsx
const COL_TONO: SelectColumn = {
  title: 'Tono',
  items: ['Claro', 'Medio', 'Oscuro'],
  titleNull: 'Normal', // Primera opción — la columna devuelve null al seleccionarse
};
```

---

## SelectModal — Modal nativo de RN

Bottom-sheet usando el componente `Modal` de React Native.

```tsx
import { Select, SelectModal } from '@elberpg/ex-select-modal';

const [open,  setOpen]  = useState(false);
const [val,   setVal]   = useState<(string | null)[]>([null, 'kg']);
const [draft, setDraft] = useState<(string | null)[]>([null, 'kg']);

<Pressable onPress={() => { setDraft(val); setOpen(true); }}>
  <Text>{val.filter(Boolean).join(' · ') || 'Seleccionar...'}</Text>
</Pressable>

<SelectModal
  visible={open}
  onClose={() => setOpen(false)}
  onConfirm={() => { setVal(draft); setOpen(false); }}
  title="Cantidad y unidad"
  clearable
  onClear={() => { setVal([null, null]); setOpen(false); }}
>
  <Select columns={[COL_QTY, COL_UNIT]} value={draft} onChange={setDraft} />
</SelectModal>
```

---

## SelectModalOverlay — Overlay por estilos

Mismo API que `SelectModal` pero usa `position: absolute` en vez del `Modal` nativo.  
Evita conflictos con toasts, sheets y otros overlays. Debe colocarse en el nivel raíz.

```tsx
import { Select, SelectModalOverlay } from '@elberpg/ex-select-modal';

<SelectModalOverlay
  visible={open}
  onClose={() => setOpen(false)}
  onConfirm={() => { setVal(draft); setOpen(false); }}
  title="Cantidad y unidad"
>
  <Select columns={[COL_QTY, COL_UNIT]} value={draft} onChange={setDraft} />
</SelectModalOverlay>
```

---

## Props del modal — `SelectModalProps`

Compartidas por `SelectModal` y `SelectModalOverlay`.

| Prop | Tipo | Default | Descripción |
|------|------|---------|-------------|
| `visible` | `boolean` | — | Muestra u oculta el modal |
| `onClose` | `() => void` | — | Se llama al tocar el backdrop o Cancelar |
| `onConfirm` | `() => void` | — | Se llama al tocar Confirmar |
| `children` | `ReactNode` | — | El `<Select>` a renderizar dentro |
| `title` | `string` | — | Título del modal |
| `confirmLabel` | `string` | `'Confirm'` | Texto del botón confirmar |
| `cancelLabel` | `string` | `'Cancel'` | Texto del botón cancelar |
| `clearable` | `boolean` | `false` | Mostrar botón limpiar |
| `clearLabel` | `string` | `'Clear'` | Texto del botón limpiar |
| `onClear` | `() => void` | — | Se llama al limpiar |
| `btnConfirm` | `({ onPress }) => ReactNode` | — | Reemplaza el botón Confirmar |
| `btnCancel` | `({ onPress }) => ReactNode` | — | Reemplaza el botón Cancelar |
| `btnClear` | `({ onPress }) => ReactNode` | — | Reemplaza el botón Limpiar |

---

## onChange — flujo de parámetros

```
items: [{ label: 'Kilogramos', value: 'kg', extra: {...} }, ...]
         │
         │  usuario scrollea
         ▼
onChange(values, item)
  values  →  ['kg']                               un value por columna (lo que guardas)
  item    →  { label: 'Kilogramos', value: 'kg' } el item que acaba de cambiar (opcional)
```

- `values[i]` — el string `value` corto (o `null` si `titleNull` está seleccionado)
- `item` — el `SelectItem` completo que acaba de cambiar; úsalo para leer `label` o `extra`

---

## Estilos globales

Dos objetos de estilos separados: uno para el picker y otro para el shell del modal.

### `ExSelect.styles` — picker (columnas de scroll)

```ts
import { ExSelect } from '@elberpg/ex-select-modal';

ExSelect.styles.selectedColor   = '#0a84ff';
ExSelect.styles.unselectedColor = '#8e8e93';
ExSelect.styles.itemHeight      = 52;
ExSelect.styles.fontFamily      = 'Georgia';
ExSelect.styles.lineColor       = '#3a3a3c';
ExSelect.styles.columnTitle     = { fontSize: 11, color: '#888', textTransform: 'uppercase' };
```

| Campo | Tipo | Descripción |
|-------|------|-------------|
| `selectedColor` | `string` | Color del ítem seleccionado |
| `unselectedColor` | `string` | Color de ítems no seleccionados |
| `itemHeight` | `number` | Altura de cada fila en px |
| `fontFamily` | `string` | Familia tipográfica del texto del scroll |
| `lineColor` | `string` | Color de las dos líneas indicadoras de selección |
| `columnTitle` | `TextStyle` | Etiqueta encima de cada columna |

### `ExSelectModal.styles` — shell del modal

```ts
import { ExSelectModal } from '@elberpg/ex-select-modal';

ExSelectModal.styles.card = {
  backgroundColor: '#1c1c1e',
  borderTopLeftRadius: 28,
  borderTopRightRadius: 28,
};
ExSelectModal.styles.title          = { fontSize: 17, fontWeight: '700', color: '#fff' };
ExSelectModal.styles.btnConfirm     = { backgroundColor: '#0a84ff' };
ExSelectModal.styles.btnConfirmText = { fontSize: 15, fontWeight: '600', color: '#fff' };
ExSelectModal.styles.backdropColor  = 'rgba(0,0,0,0.65)';
```

| Campo | Tipo | Descripción |
|-------|------|-------------|
| `card` | `ViewStyle` | Tarjeta principal (fondo, radio, padding) |
| `pill` | `ViewStyle` | Pastilla de arrastre |
| `title` | `TextStyle` | Título del modal (fontSize, color, fontFamily…) |
| `headerBorder` | `ViewStyle` | Separador debajo del título |
| `btnConfirm` | `ViewStyle` | Contenedor botón Confirmar |
| `btnCancel` | `ViewStyle` | Contenedor botón Cancelar |
| `btnClear` | `ViewStyle` | Contenedor botón Limpiar |
| `btnConfirmText` | `TextStyle` | Texto botón Confirmar |
| `btnCancelText` | `TextStyle` | Texto botón Cancelar |
| `btnClearText` | `TextStyle` | Texto botón Limpiar |
| `backdropColor` | `string` | Color + opacidad del backdrop (`rgba(…)`) |

---

## Ejemplo con botón personalizado

```tsx
<SelectModal
  btnConfirm={({ onPress }) => (
    <Pressable onPress={onPress} style={{ backgroundColor: '#0a84ff', borderRadius: 12, flex: 1, height: 48, alignItems: 'center', justifyContent: 'center' }}>
      <Text style={{ color: '#fff', fontWeight: '700' }}>Listo</Text>
    </Pressable>
  )}
>
  <Select columns={[COL_UNIT]} value={draft} onChange={setDraft} />
</SelectModal>
```

---

## Regla importante

Coloca los modales **fuera** de cualquier `ScrollView`.

```tsx
// ✅ Correcto
return (
  <>
    <SafeAreaView>
      <ScrollView>...</ScrollView>
    </SafeAreaView>
    <SelectModal visible={open} onClose={onClose} onConfirm={onConfirm}>
      <Select columns={columns} value={draft} onChange={setDraft} />
    </SelectModal>
  </>
);

// ❌ Incorrecto — el modal se desplazará con el scroll
return (
  <ScrollView>
    <SelectModal visible={open} .../>
  </ScrollView>
);
```
