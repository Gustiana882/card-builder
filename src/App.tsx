import React, { useState, useRef } from 'react';
import { Stage, Layer, Text, Image as KonvaImage, Transformer } from 'react-konva';
import { Trash2, Type, Image, Save, Upload } from 'lucide-react';
import Konva from 'konva';

// ===== TYPES & INTERFACES =====
/**
 * Enum untuk tipe komponen yang tersedia
 */
enum ComponentType {
  TEXT = 'text',
  IMAGE = 'image'
}

/**
 * Interface untuk konfigurasi canvas
 */
interface CanvasConfig {
  width: number;
  height: number;
  background: string;
}

/**
 * Base interface untuk semua komponen
 */
interface BaseComponent {
  id: string;
  type: ComponentType;
  x: number;
  y: number;
}

/**
 * Interface untuk komponen text
 */
interface TextComponentData extends BaseComponent {
  type: ComponentType.TEXT;
  text: string;
  fontSize: number;
  fill: string;
  width: number;
  height?: number;
}

/**
 * Interface untuk komponen image
 */
interface ImageComponentData extends BaseComponent {
  type: ComponentType.IMAGE;
  src: string;
  width: number;
  height: number;
}

/**
 * Union type untuk semua tipe komponen
 */
type ComponentData = TextComponentData | ImageComponentData;

/**
 * Interface untuk template yang akan disimpan
 */
interface Template {
  canvas: CanvasConfig;
  components: ComponentData[];
  createdAt: string;
}

/**
 * Props untuk komponen shape (Text/Image)
 */
interface ShapeComponentProps {
  shapeProps: ComponentData;
  isSelected: boolean;
  onSelect: () => void;
  onChange: (newAttrs: ComponentData) => void;
}

// ===== CANVAS CONFIGURATION =====
/**
 * Konfigurasi ukuran canvas
 */
const CANVAS_CONFIG: CanvasConfig = {
  width: 800,
  height: 600,
  background: '#ffffff'
};

/**
 * Default placeholder image untuk komponen image
 */
const DEFAULT_PLACEHOLDER = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="200" height="200"%3E%3Crect width="200" height="200" fill="%23e2e8f0"/%3E%3Ctext x="50%25" y="50%25" dominant-baseline="middle" text-anchor="middle" font-family="Arial" font-size="16" fill="%2394a3b8"%3EClick to upload%3C/text%3E%3C/svg%3E';

// ===== COMPONENTS =====
/**
 * Component untuk menampilkan Text di canvas
 * @param {ShapeComponentProps} props - Props komponen
 */
const TextComponent: React.FC<ShapeComponentProps> = ({ 
  shapeProps, 
  isSelected, 
  onSelect, 
  onChange 
}) => {
  const shapeRef = useRef<Konva.Text>(null);
  const trRef = useRef<Konva.Transformer>(null);

  React.useEffect(() => {
    if (isSelected && trRef.current && shapeRef.current) {
      trRef.current.nodes([shapeRef.current]);
      trRef.current.getLayer()?.batchDraw();
    }
  }, [isSelected]);

  const textProps = shapeProps as TextComponentData;

  return (
    <>
      <Text
        onClick={onSelect}
        onTap={onSelect}
        ref={shapeRef}
        {...textProps}
        draggable
        onDragEnd={(e) => {
          onChange({
            ...textProps,
            x: e.target.x(),
            y: e.target.y(),
          });
        }}
        onTransformEnd={() => {
          const node = shapeRef.current;
          if (!node) return;

          const scaleX = node.scaleX();
          const scaleY = node.scaleY();

          node.scaleX(1);
          node.scaleY(1);
          
          onChange({
            ...textProps,
            x: node.x(),
            y: node.y(),
            width: Math.max(5, node.width() * scaleX),
            height: Math.max((node.height() || 0) * scaleY),
          });
        }}
      />
      {isSelected && (
        <Transformer
          ref={trRef}
          boundBoxFunc={(oldBox, newBox) => {
            if (newBox.width < 5 || newBox.height < 5) {
              return oldBox;
            }
            return newBox;
          }}
        />
      )}
    </>
  );
};

/**
 * Component untuk menampilkan Image di canvas
 * @param {ShapeComponentProps} props - Props komponen
 */
const ImageComponent: React.FC<ShapeComponentProps> = ({ 
  shapeProps, 
  isSelected, 
  onSelect, 
  onChange 
}) => {
  const shapeRef = useRef<Konva.Image>(null);
  const trRef = useRef<Konva.Transformer>(null);
  const [image, setImage] = useState<HTMLImageElement | null>(null);

  React.useEffect(() => {
    const imageProps = shapeProps as ImageComponentData;
    const img = new window.Image();
    img.src = imageProps.src;
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      setImage(img);
    };
  }, [(shapeProps as ImageComponentData).src]);

  React.useEffect(() => {
    if (isSelected && trRef.current && shapeRef.current) {
      trRef.current.nodes([shapeRef.current]);
      trRef.current.getLayer()?.batchDraw();
    }
  }, [isSelected]);

  const imageProps = shapeProps as ImageComponentData;

  return (
    <>
      <KonvaImage
        onClick={onSelect}
        onTap={onSelect}
        ref={shapeRef}
        image={image as any}
        x={imageProps.x}
        y={imageProps.y}
        width={imageProps.width}
        height={imageProps.height}
        draggable
        onDragEnd={(e) => {
          onChange({
            ...imageProps,
            x: e.target.x(),
            y: e.target.y(),
          });
        }}
        onTransformEnd={() => {
          const node = shapeRef.current;
          if (!node) return;

          const scaleX = node.scaleX();
          const scaleY = node.scaleY();

          node.scaleX(1);
          node.scaleY(1);
          
          onChange({
            ...imageProps,
            x: node.x(),
            y: node.y(),
            width: Math.max(5, node.width() * scaleX),
            height: Math.max(node.height() * scaleY),
          });
        }}
      />
      {isSelected && (
        <Transformer
          ref={trRef}
          boundBoxFunc={(oldBox, newBox) => {
            if (newBox.width < 5 || newBox.height < 5) {
              return oldBox;
            }
            return newBox;
          }}
        />
      )}
    </>
  );
};

// ===== MAIN APP =====
/**
 * Komponen utama aplikasi Template Builder
 */
const TemplateBuilder: React.FC = () => {
  const [components, setComponents] = useState<ComponentData[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [editingTextId, setEditingTextId] = useState<string | null>(null);
  const [editTextValue, setEditTextValue] = useState<string>('');
  const stageRef = useRef<Konva.Stage>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  /**
   * Generate ID unik untuk setiap komponen
   * @returns {string} ID unik dengan format component_timestamp_random
   */
  const generateId = (): string => {
    return `component_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  };

  /**
   * Menambahkan komponen text ke canvas
   * Text akan ditambahkan pada posisi default (50, 50)
   */
  const addTextComponent = (): void => {
    const newText: TextComponentData = {
      id: generateId(),
      type: ComponentType.TEXT,
      x: 50,
      y: 50,
      text: 'Double click to edit',
      fontSize: 24,
      fill: '#000000',
      width: 200,
    };
    setComponents([...components, newText]);
  };

  /**
   * Menambahkan komponen image ke canvas dengan placeholder default
   * Image akan ditambahkan pada posisi default (100, 100)
   */
  const addImageComponent = (): void => {
    const newImage: ImageComponentData = {
      id: generateId(),
      type: ComponentType.IMAGE,
      x: 100,
      y: 100,
      width: 200,
      height: 200,
      src: DEFAULT_PLACEHOLDER,
    };
    setComponents([...components, newImage]);
  };

  /**
   * Menghapus komponen yang sedang dipilih dari canvas
   * Jika tidak ada komponen yang dipilih, fungsi tidak melakukan apa-apa
   */
  const deleteSelectedComponent = (): void => {
    if (selectedId) {
      setComponents(components.filter(comp => comp.id !== selectedId));
      setSelectedId(null);
      setEditingTextId(null);
    }
  };

  /**
   * Update properties komponen tertentu berdasarkan ID
   * @param {string} id - ID komponen yang akan diupdate
   * @param {ComponentData} newAttrs - Atribut baru untuk komponen
   */
  const updateComponent = (id: string, newAttrs: ComponentData): void => {
    setComponents(
      components.map(comp =>
        comp.id === id ? { ...comp, ...newAttrs } : comp
      )
    );
  };

  /**
   * Mendapatkan komponen yang sedang dipilih
   * @returns {ComponentData | undefined} Komponen yang dipilih atau undefined
   */
  const getSelectedComponent = (): ComponentData | undefined => {
    return components.find(comp => comp.id === selectedId);
  };

  /**
   * Memulai edit text untuk komponen yang dipilih
   * Hanya berlaku untuk komponen text
   */
  const startEditingText = (): void => {
    const selected = getSelectedComponent();
    if (selected && selected.type === ComponentType.TEXT) {
      setEditingTextId(selected.id);
      setEditTextValue(selected.text);
    }
  };

  /**
   * Menyimpan perubahan text yang telah diedit
   */
  const saveTextEdit = (): void => {
    if (editingTextId) {
      const component = components.find(c => c.id === editingTextId);
      if (component && component.type === ComponentType.TEXT) {
        updateComponent(editingTextId, {
          ...component,
          text: editTextValue
        });
      }
      setEditingTextId(null);
      setEditTextValue('');
    }
  };

  /**
   * Membatalkan edit text
   */
  const cancelTextEdit = (): void => {
    setEditingTextId(null);
    setEditTextValue('');
  };

  /**
   * Trigger file input untuk upload image
   */
  const triggerImageUpload = (): void => {
    fileInputRef.current?.click();
  };

  /**
   * Handle upload image dari file local
   * Mengkonversi file menjadi base64 data URL
   * @param {React.ChangeEvent<HTMLInputElement>} e - Event dari input file
   */
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>): void => {
    const file = e.target.files?.[0];
    if (!file || !selectedId) return;

    const selected = getSelectedComponent();
    if (!selected || selected.type !== ComponentType.IMAGE) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const result = event.target?.result;
      if (typeof result === 'string') {
        updateComponent(selectedId, {
          ...selected,
          src: result
        });
      }
    };
    reader.readAsDataURL(file);

    // Reset input untuk allow upload file yang sama
    e.target.value = '';
  };

  /**
   * Menyimpan template sebagai file JSON
   * File akan di-download dengan nama template_timestamp.json
   */
  const saveTemplate = (): void => {
    const template: Template = {
      canvas: CANVAS_CONFIG,
      components: components,
      createdAt: new Date().toISOString()
    };
    
    const dataStr = JSON.stringify(template, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `template_${Date.now()}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  /**
   * Handle klik pada canvas kosong untuk deselect komponen
   * @param {Konva.KonvaEventObject<MouseEvent | TouchEvent>} e - Event dari Konva
   */
  const checkDeselect = (e: Konva.KonvaEventObject<MouseEvent> | Konva.KonvaEventObject<TouchEvent>): void => {
    const clickedOnEmpty = e.target === e.target.getStage();
    if (clickedOnEmpty) {
      setSelectedId(null);
      setEditingTextId(null);
    }
  };

  const selectedComponent = getSelectedComponent();
  const isTextSelected = selectedComponent?.type === ComponentType.TEXT;
  const isImageSelected = selectedComponent?.type === ComponentType.IMAGE;

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Hidden file input untuk upload image */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleImageUpload}
        className="hidden"
      />

      {/* Sidebar - Component Palette */}
      <div className="w-64 bg-white shadow-lg p-6 overflow-y-auto">
        <h2 className="text-2xl font-bold mb-6 text-gray-800">Components</h2>
        
        <div className="space-y-3">
          <button
            onClick={addTextComponent}
            className="w-full flex items-center gap-3 px-4 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors"
          >
            <Type size={20} />
            <span>Add Text</span>
          </button>
          
          <button
            onClick={addImageComponent}
            className="w-full flex items-center gap-3 px-4 py-3 bg-green-500 hover:bg-green-600 text-white rounded-lg transition-colors"
          >
            <Image size={20} />
            <span>Add Image</span>
          </button>
        </div>

        {/* Edit Panel - Muncul saat ada komponen yang dipilih */}
        {selectedId && (
          <div className="mt-6 p-4 bg-blue-50 rounded-lg border-2 border-blue-200">
            <h3 className="text-lg font-semibold mb-3 text-gray-800">Edit Component</h3>
            
            {/* Edit Text */}
            {isTextSelected && !editingTextId && (
              <button
                onClick={startEditingText}
                className="w-full px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors"
              >
                Edit Text
              </button>
            )}

            {/* Text Editor */}
            {editingTextId && (
              <div className="space-y-2">
                <textarea
                  value={editTextValue}
                  onChange={(e) => setEditTextValue(e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded-lg resize-none"
                  rows={3}
                  placeholder="Enter text..."
                  autoFocus
                />
                <div className="flex gap-2">
                  <button
                    onClick={saveTextEdit}
                    className="flex-1 px-3 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg text-sm transition-colors"
                  >
                    Save
                  </button>
                  <button
                    onClick={cancelTextEdit}
                    className="flex-1 px-3 py-2 bg-gray-400 hover:bg-gray-500 text-white rounded-lg text-sm transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}

            {/* Upload Image */}
            {isImageSelected && (
              <button
                onClick={triggerImageUpload}
                className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg transition-colors"
              >
                <Upload size={18} />
                <span>Upload Image</span>
              </button>
            )}
          </div>
        )}

        <div className="mt-8 pt-6 border-t border-gray-200">
          <h3 className="text-lg font-semibold mb-4 text-gray-700">Actions</h3>
          
          <button
            onClick={deleteSelectedComponent}
            disabled={!selectedId}
            className="w-full flex items-center gap-3 px-4 py-3 bg-red-500 hover:bg-red-600 disabled:bg-gray-300 disabled:cursor-not-allowed text-white rounded-lg transition-colors mb-3"
          >
            <Trash2 size={20} />
            <span>Delete Selected</span>
          </button>

          <button
            onClick={saveTemplate}
            className="w-full flex items-center gap-3 px-4 py-3 bg-purple-500 hover:bg-purple-600 text-white rounded-lg transition-colors"
          >
            <Save size={20} />
            <span>Save Template</span>
          </button>
        </div>

        <div className="mt-6 p-4 bg-gray-50 rounded-lg">
          <p className="text-sm text-gray-600">
            <strong>Tips:</strong><br />
            • Click component to select<br />
            • Drag to move position<br />
            • Use handles to resize<br />
            • Select text to edit content<br />
            • Select image to upload<br />
            • Click canvas to deselect
          </p>
        </div>
      </div>

      {/* Canvas Area */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="bg-white rounded-lg shadow-2xl" style={{ 
          width: CANVAS_CONFIG.width, 
          height: CANVAS_CONFIG.height 
        }}>
          <Stage
            width={CANVAS_CONFIG.width}
            height={CANVAS_CONFIG.height}
            ref={stageRef}
            onMouseDown={checkDeselect}
            onTouchStart={checkDeselect}
          >
            <Layer>
              {components.map((comp) => {
                if (comp.type === ComponentType.TEXT) {
                  return (
                    <TextComponent
                      key={comp.id}
                      shapeProps={comp}
                      isSelected={comp.id === selectedId}
                      onSelect={() => setSelectedId(comp.id)}
                      onChange={(newAttrs) => updateComponent(comp.id, newAttrs)}
                    />
                  );
                } else if (comp.type === ComponentType.IMAGE) {
                  return (
                    <ImageComponent
                      key={comp.id}
                      shapeProps={comp}
                      isSelected={comp.id === selectedId}
                      onSelect={() => setSelectedId(comp.id)}
                      onChange={(newAttrs) => updateComponent(comp.id, newAttrs)}
                    />
                  );
                }
                return null;
              })}
            </Layer>
          </Stage>
        </div>
      </div>
    </div>
  );
};

export default TemplateBuilder;