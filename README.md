# Template Builder App 🎨

Aplikasi Template Builder yang dibangun dengan **React**, **TypeScript**, dan **Konva.js** untuk membuat dan mengedit template card secara visual dengan drag & drop interface.

## 📋 Daftar Isi

- [Fitur](#-fitur)
- [Tech Stack](#-tech-stack)
- [Struktur Arsitektur](#-struktur-arsitektur)
- [Instalasi](#-instalasi)
- [Cara Penggunaan](#-cara-penggunaan)
- [Dokumentasi API](#-dokumentasi-api)
- [Struktur Folder](#-struktur-folder)
- [Type System](#-type-system)

## ✨ Fitur

### Core Features
- ✅ **Canvas** - Area kerja 800x600px dengan background putih
- ✅ **Add Text Component** - Tambah komponen text ke canvas
- ✅ **Add Image Component** - Tambah komponen image dengan placeholder
- ✅ **Drag & Drop** - Semua komponen bisa di-drag untuk ubah posisi
- ✅ **Resize Component** - Gunakan handle untuk resize komponen
- ✅ **Select/Deselect** - Klik komponen untuk select, klik canvas untuk deselect
- ✅ **Delete Component** - Hapus komponen yang dipilih

### Advanced Features
- ✅ **Edit Text** - Edit konten text dengan textarea editor
- ✅ **Default Placeholder** - Placeholder SVG otomatis untuk image baru
- ✅ **Upload Image** - Upload image dari komputer local (jpg, png, gif, svg, dll)
- ✅ **Save to JSON** - Export template ke file JSON dengan timestamp

## 🛠 Tech Stack

```yaml
Framework: React 18+ with Vite
Language: TypeScript
Canvas Library: Konva.js + React-Konva
Styling: Tailwind CSS
Icons: Lucide React
```

## 🏗 Struktur Arsitektur

Aplikasi ini mengikuti **Clean Architecture** dengan pemisahan layer yang jelas:

### 1. **Configuration Layer**
```typescript
// Konstanta dan konfigurasi aplikasi
- ComponentType (enum)
- CANVAS_CONFIG
- DEFAULT_PLACEHOLDER
```

### 2. **Type System Layer**
```typescript
// Interface dan type definitions
- ComponentType
- CanvasConfig
- BaseComponent
- TextComponentData
- ImageComponentData
- ComponentData (Union Type)
- Template
- ShapeComponentProps
```

### 3. **Component Layer**
```typescript
// React components untuk rendering
- TextComponent  // Render text di canvas
- ImageComponent // Render image di canvas
- TemplateBuilder // Main app component
```

### 4. **Business Logic Layer**
```typescript
// Fungsi untuk logic aplikasi
- generateId()             // Generate unique ID
- addTextComponent()       // Tambah text ke canvas
- addImageComponent()      // Tambah image ke canvas
- deleteSelectedComponent() // Hapus komponen
- updateComponent()        // Update properties komponen
- getSelectedComponent()   // Get komponen yang dipilih
- startEditingText()       // Mulai edit text
- saveTextEdit()           // Simpan text edit
- cancelTextEdit()         // Cancel text edit
- triggerImageUpload()     // Buka file picker
- handleImageUpload()      // Process upload image
- saveTemplate()           // Export ke JSON
- checkDeselect()          // Handle deselect
```

## 📦 Instalasi

### Prerequisites
- Node.js 16+ 
- npm atau yarn

### Steps

```bash
# Clone repository
git clone <repository-url>

# Masuk ke direktori project
cd template-builder

# Install dependencies
npm install

# Jalankan development server
npm run dev
```

### Install Dependencies Manual

```bash
npm install react react-dom
npm install konva react-konva
npm install lucide-react
npm install -D typescript @types/react @types/react-dom
npm install -D tailwindcss postcss autoprefixer
```

## 🎯 Cara Penggunaan

### 1. Menambah Komponen

**Text Component:**
```
1. Klik tombol "Add Text" di sidebar
2. Text akan muncul di canvas pada posisi (50, 50)
3. Default text: "Double click to edit"
```

**Image Component:**
```
1. Klik tombol "Add Image" di sidebar
2. Image placeholder akan muncul di canvas pada posisi (100, 100)
3. Default size: 200x200px dengan placeholder "Click to upload"
```

### 2. Edit Komponen

**Edit Text:**
```
1. Klik komponen text di canvas untuk select
2. Klik tombol "Edit Text" yang muncul di sidebar
3. Ubah text dalam textarea
4. Klik "Save" untuk simpan atau "Cancel" untuk batal
```

**Upload Image:**
```
1. Klik komponen image di canvas untuk select
2. Klik tombol "Upload Image" yang muncul di sidebar
3. Pilih file image dari komputer (jpg, png, gif, svg, dll)
4. Image akan otomatis terupdate di canvas
```

### 3. Manipulasi Komponen

**Move Position:**
```
- Drag komponen ke posisi yang diinginkan
- Position akan otomatis tersimpan
```

**Resize:**
```
- Klik komponen untuk munculkan transformer handles
- Drag handles di sudut untuk resize
- Shift + Drag untuk maintain aspect ratio
```

**Delete:**
```
1. Klik komponen untuk select
2. Klik tombol "Delete Selected" di sidebar
```

### 4. Save Template

```
1. Klik tombol "Save Template" di sidebar
2. File JSON akan otomatis ter-download
3. Filename format: template_[timestamp].json
```

**Contoh Output JSON:**
```json
{
  "canvas": {
    "width": 800,
    "height": 600,
    "background": "#ffffff"
  },
  "components": [
    {
      "id": "component_1699123456789_abc123",
      "type": "text",
      "x": 50,
      "y": 50,
      "text": "Hello World",
      "fontSize": 24,
      "fill": "#000000",
      "width": 200
    },
    {
      "id": "component_1699123456790_def456",
      "type": "image",
      "x": 100,
      "y": 100,
      "width": 200,
      "height": 200,
      "src": "data:image/png;base64,..."
    }
  ],
  "createdAt": "2024-11-07T12:34:56.789Z"
}
```

## 📚 Dokumentasi API

### State Management

```typescript
// Component state
const [components, setComponents] = useState<ComponentData[]>([]);
const [selectedId, setSelectedId] = useState<string | null>(null);
const [editingTextId, setEditingTextId] = useState<string | null>(null);
const [editTextValue, setEditTextValue] = useState<string>('');

// Refs
const stageRef = useRef<Konva.Stage>(null);
const fileInputRef = useRef<HTMLInputElement>(null);
```

### Core Functions

#### `generateId(): string`
Generate ID unik untuk setiap komponen baru.

**Returns:** String dengan format `component_[timestamp]_[random]`

**Example:**
```typescript
const id = generateId();
// Output: "component_1699123456789_abc123xyz"
```

---

#### `addTextComponent(): void`
Menambahkan komponen text baru ke canvas dengan properties default.

**Default Properties:**
```typescript
{
  x: 50,
  y: 50,
  text: 'Double click to edit',
  fontSize: 24,
  fill: '#000000',
  width: 200
}
```

---

#### `addImageComponent(): void`
Menambahkan komponen image baru dengan placeholder default.

**Default Properties:**
```typescript
{
  x: 100,
  y: 100,
  width: 200,
  height: 200,
  src: DEFAULT_PLACEHOLDER // SVG placeholder
}
```

---

#### `updateComponent(id: string, newAttrs: ComponentData): void`
Update properties komponen berdasarkan ID.

**Parameters:**
- `id` - ID komponen yang akan diupdate
- `newAttrs` - Object berisi properties baru

**Example:**
```typescript
updateComponent('component_123', {
  ...existingProps,
  x: 150,
  y: 200
});
```

---

#### `deleteSelectedComponent(): void`
Menghapus komponen yang sedang dipilih dari canvas.

**Side Effects:**
- Reset `selectedId` menjadi null
- Reset `editingTextId` menjadi null

---

#### `getSelectedComponent(): ComponentData | undefined`
Mendapatkan data komponen yang sedang dipilih.

**Returns:** Object komponen atau undefined jika tidak ada yang dipilih

---

#### `startEditingText(): void`
Memulai mode edit untuk text component yang dipilih.

**Requirements:**
- Komponen yang dipilih harus bertipe TEXT
- Set `editingTextId` dengan ID komponen
- Populate `editTextValue` dengan text saat ini

---

#### `saveTextEdit(): void`
Menyimpan perubahan text yang telah diedit.

**Process:**
1. Validasi `editingTextId` ada
2. Update component dengan text baru
3. Reset editing state

---

#### `cancelTextEdit(): void`
Membatalkan edit text dan reset state.

---

#### `triggerImageUpload(): void`
Membuka file picker untuk upload image.

**Implementation:**
```typescript
fileInputRef.current?.click();
```

---

#### `handleImageUpload(e: React.ChangeEvent<HTMLInputElement>): void`
Process file upload dan convert ke base64.

**Parameters:**
- `e` - Event dari input file

**Process:**
1. Validasi file dan selectedId
2. Validasi komponen bertipe IMAGE
3. Read file menggunakan FileReader
4. Convert ke base64 data URL
5. Update komponen dengan src baru
6. Reset input value

---

#### `saveTemplate(): void`
Export template ke JSON file.

**Output Format:**
```typescript
{
  canvas: CanvasConfig,
  components: ComponentData[],
  createdAt: string (ISO format)
}
```

**Filename:** `template_[timestamp].json`

---

#### `checkDeselect(e: KonvaEventObject): void`
Handle klik pada canvas kosong untuk deselect.

**Parameters:**
- `e` - Konva event object

**Logic:**
```typescript
if (klik pada canvas, bukan komponen) {
  deselect komponen
  cancel edit mode
}
```

## 📁 Struktur Folder

### Struktur Saat Ini (Single File)
```
src/
└── App.tsx (All in one)
```

### Struktur Rekomendasi (Scalable)

```
src/
├── types/
│   ├── index.ts                 # Export semua types
│   ├── component.types.ts       # ComponentData, TextComponent, ImageComponent
│   └── canvas.types.ts          # CanvasConfig, Template
│
├── config/
│   ├── canvas.config.ts         # CANVAS_CONFIG
│   └── constants.ts             # DEFAULT_PLACEHOLDER, ComponentType
│
├── components/
│   ├── canvas/
│   │   ├── TextComponent.tsx    # Text rendering component
│   │   ├── ImageComponent.tsx   # Image rendering component
│   │   └── CanvasStage.tsx      # Main canvas stage
│   │
│   ├── sidebar/
│   │   ├── ComponentPalette.tsx # Add component buttons
│   │   ├── EditPanel.tsx        # Edit component panel
│   │   └── ActionPanel.tsx      # Delete & Save buttons
│   │
│   └── TemplateBuilder.tsx      # Main container
│
├── hooks/
│   ├── useComponents.ts         # Component state management
│   ├── useSelection.ts          # Selection state management
│   └── useTextEditor.ts         # Text editing logic
│
├── utils/
│   ├── idGenerator.ts           # generateId()
│   ├── fileExporter.ts          # saveTemplate()
│   └── imageUploader.ts         # handleImageUpload()
│
└── App.tsx                      # Root component
```

### Contoh Implementasi File Terpisah

**types/component.types.ts**
```typescript
export enum ComponentType {
  TEXT = 'text',
  IMAGE = 'image'
}

export interface BaseComponent {
  id: string;
  type: ComponentType;
  x: number;
  y: number;
}

export interface TextComponentData extends BaseComponent {
  type: ComponentType.TEXT;
  text: string;
  fontSize: number;
  fill: string;
  width: number;
  height?: number;
}

export interface ImageComponentData extends BaseComponent {
  type: ComponentType.IMAGE;
  src: string;
  width: number;
  height: number;
}

export type ComponentData = TextComponentData | ImageComponentData;
```

**config/canvas.config.ts**
```typescript
import { CanvasConfig } from '../types';

export const CANVAS_CONFIG: CanvasConfig = {
  width: 800,
  height: 600,
  background: '#ffffff'
};

export const DEFAULT_PLACEHOLDER = 'data:image/svg+xml,...';
```

**utils/idGenerator.ts**
```typescript
/**
 * Generate ID unik untuk komponen
 * @returns {string} ID dengan format component_timestamp_random
 */
export const generateId = (): string => {
  return `component_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
};
```

**hooks/useComponents.ts**
```typescript
import { useState } from 'react';
import { ComponentData } from '../types';

export const useComponents = () => {
  const [components, setComponents] = useState<ComponentData[]>([]);

  const addComponent = (component: ComponentData) => {
    setComponents(prev => [...prev, component]);
  };

  const updateComponent = (id: string, newAttrs: ComponentData) => {
    setComponents(prev =>
      prev.map(comp => (comp.id === id ? { ...comp, ...newAttrs } : comp))
    );
  };

  const deleteComponent = (id: string) => {
    setComponents(prev => prev.filter(comp => comp.id !== id));
  };

  return {
    components,
    addComponent,
    updateComponent,
    deleteComponent
  };
};
```

## 🔷 Type System

### Enums

```typescript
enum ComponentType {
  TEXT = 'text',
  IMAGE = 'image'
}
```

### Interfaces

```typescript
// Canvas Configuration
interface CanvasConfig {
  width: number;
  height: number;
  background: string;
}

// Base Component
interface BaseComponent {
  id: string;
  type: ComponentType;
  x: number;
  y: number;
}

// Text Component
interface TextComponentData extends BaseComponent {
  type: ComponentType.TEXT;
  text: string;
  fontSize: number;
  fill: string;
  width: number;
  height?: number;
}

// Image Component
interface ImageComponentData extends BaseComponent {
  type: ComponentType.IMAGE;
  src: string;
  width: number;
  height: number;
}

// Union Type
type ComponentData = TextComponentData | ImageComponentData;

// Template Export
interface Template {
  canvas: CanvasConfig;
  components: ComponentData[];
  createdAt: string;
}

// Component Props
interface ShapeComponentProps {
  shapeProps: ComponentData;
  isSelected: boolean;
  onSelect: () => void;
  onChange: (newAttrs: ComponentData) => void;
}
```

## 🎨 Styling

Aplikasi menggunakan **Tailwind CSS** untuk styling dengan utility classes:

### Color Palette
```css
Primary (Blue):   bg-blue-500, hover:bg-blue-600
Success (Green):  bg-green-500, hover:bg-green-600
Danger (Red):     bg-red-500, hover:bg-red-600
Secondary (Purple): bg-purple-500, hover:bg-purple-600
Disabled:         bg-gray-300
```

### Layout
```css
Sidebar:  w-64, bg-white, shadow-lg
Canvas:   800x600, bg-white, rounded-lg, shadow-2xl
```

## 🚀 Development Tips

### Tips untuk Development
1. **Always use TypeScript** - Type safety mencegah bugs
2. **Component composition** - Break down jadi komponen kecil
3. **Custom hooks** - Extract logic ke hooks untuk reusability
4. **Error handling** - Always validate props dan state
5. **Performance** - Use React.memo untuk komponen yang re-render sering

### Debug Tips
```typescript
// Log selected component
console.log('Selected:', getSelectedComponent());

// Log all components
console.log('Components:', components);

// Check stage reference
console.log('Stage:', stageRef.current);
```

## 📝 To-Do / Future Features

- [ ] Undo/Redo functionality
- [ ] Layer management (bring forward, send backward)
- [ ] Multiple selection
- [ ] Copy/Paste components
- [ ] Custom fonts untuk text
- [ ] Color picker untuk text
- [ ] Shape components (rectangle, circle, line)
- [ ] Load template from JSON
- [ ] Export as image (PNG/JPG)
- [ ] Grid dan snap to grid
- [ ] Alignment tools
- [ ] Grouping components
- [ ] Keyboard shortcuts

## 📄 License

MIT License - Feel free to use this project for your needs.

## 👨‍💻 Author

Created with ❤️ using React + TypeScript + Konva.js

---

**Happy Building! 🎉**