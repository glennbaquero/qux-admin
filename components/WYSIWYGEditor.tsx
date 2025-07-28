// WYSIWYGEditor.tsx - Fixed version with working image insertion
import React, { forwardRef, useCallback, useEffect, useImperativeHandle, useRef, useState } from 'react';

// Types
export interface TableData {
  headers: string[];
  rows: string[][];
}

export interface ContentBlock {
  type: 'text' | 'table';
  data: string | TableData;
  id: number;
}

export interface WYSIWYGEditorProps {
  value?: ContentBlock[];
  onChange?: (content: ContentBlock[]) => void;
  placeholder?: string;
  className?: string;
  style?: React.CSSProperties;
  readOnly?: boolean;
  showToolbar?: boolean;
  maxHeight?: string;
}

export interface WYSIWYGEditorRef {
  getHTML: () => string;
  getContent: () => ContentBlock[];
  setContent: (content: ContentBlock[]) => void;
  addTable: (tableData: TableData) => void;
  addText: (text: string) => void;
}

interface TableModalProps {
  isOpen: boolean;
  onClose: () => void;
  onInsert: (tableData: TableData) => void;
  editData?: TableData | null;
}

interface ImageModalProps {
  isOpen: boolean;
  onClose: () => void;
  onInsert: (imageData: { url: string; alt: string; width?: string; height?: string }) => void;
}

interface ToolbarProps {
  onInsertTable: () => void;
  onInsertImage: () => void;
  onBold: () => void;
  onItalic: () => void;
  onUnderline: () => void;
  readOnly?: boolean;
  currentTextColor?: string;
  currentBgColor?: string;
  onTextColorChange?: (color: string) => void;
  onBgColorChange?: (color: string) => void;
}

interface TableComponentProps {
  tableData: TableData;
  onEdit: () => void;
  onDelete: () => void;
  readOnly?: boolean;
}

// Image Modal Component
const ImageModal: React.FC<ImageModalProps> = ({ isOpen, onClose, onInsert }) => {
  const [url, setUrl] = useState<string>('');
  const [alt, setAlt] = useState<string>('');
  const [width, setWidth] = useState<string>('');
  const [height, setHeight] = useState<string>('');
  const [preview, setPreview] = useState<string>('');

  const handleInsert = (): void => {
    if (url.trim()) {
      onInsert({
        url: url.trim(),
        alt: alt.trim() || 'Image',
        width: width.trim() || undefined,
        height: height.trim() || undefined
      });
      // Reset form
      setUrl('');
      setAlt('');
      setWidth('');
      setHeight('');
      setPreview('');
      onClose();
    }
  };

  const handleUrlChange = (value: string) => {
    setUrl(value);
    setPreview(value);
  };

  if (!isOpen) return null;

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0,0,0,0.5)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000,
      color: 'black'
    }}>
      <div style={{
        backgroundColor: 'white',
        padding: '20px',
        borderRadius: '8px',
        maxWidth: '500px',
        width: '90%',
        maxHeight: '80vh',
        overflow: 'auto',
        boxShadow: '0 4px 20px rgba(0,0,0,0.15)'
      }}>
        <h3 style={{ margin: '0 0 20px 0' }}>Insert Image</h3>
        
        <div style={{ marginBottom: '15px' }}>
          <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
            Image URL *
          </label>
          <input
            type="url"
            value={url}
            onChange={(e) => handleUrlChange(e.target.value)}
            placeholder="https://example.com/image.jpg"
            style={{
              width: '100%',
              padding: '8px',
              border: '1px solid #ddd',
              borderRadius: '4px',
              fontSize: '14px'
            }}
          />
        </div>

        <div style={{ marginBottom: '15px' }}>
          <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
            Alt Text
          </label>
          <input
            type="text"
            value={alt}
            onChange={(e) => setAlt(e.target.value)}
            placeholder="Description of the image"
            style={{
              width: '100%',
              padding: '8px',
              border: '1px solid #ddd',
              borderRadius: '4px',
              fontSize: '14px'
            }}
          />
        </div>

        <div style={{ display: 'flex', gap: '10px', marginBottom: '15px' }}>
          <div style={{ flex: 1 }}>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
              Width (px)
            </label>
            <input
              type="number"
              value={width}
              onChange={(e) => setWidth(e.target.value)}
              placeholder="Auto"
              style={{
                width: '100%',
                padding: '8px',
                border: '1px solid #ddd',
                borderRadius: '4px',
                fontSize: '14px'
              }}
            />
          </div>
          <div style={{ flex: 1 }}>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
              Height (px)
            </label>
            <input
              type="number"
              value={height}
              onChange={(e) => setHeight(e.target.value)}
              placeholder="Auto"
              style={{
                width: '100%',
                padding: '8px',
                border: '1px solid #ddd',
                borderRadius: '4px',
                fontSize: '14px'
              }}
            />
          </div>
        </div>

        {preview && (
          <div style={{ marginBottom: '15px' }}>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
              Preview
            </label>
            <div style={{ 
              border: '1px solid #ddd', 
              borderRadius: '4px', 
              padding: '10px',
              textAlign: 'center',
              backgroundColor: '#f9f9f9'
            }}>
              <img
                src={preview}
                alt="Preview"
                style={{
                  maxWidth: '100%',
                  maxHeight: '200px',
                  width: width ? `${width}px` : 'auto',
                  height: height ? `${height}px` : 'auto'
                }}
                onError={() => setPreview('')}
              />
            </div>
          </div>
        )}

        <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
          <button 
            onClick={onClose} 
            style={{ 
              padding: '10px 20px',
              border: '1px solid #ddd',
              borderRadius: '4px',
              backgroundColor: '#f8f9fa',
              cursor: 'pointer'
            }}
          >
            Cancel
          </button>
          <button 
            onClick={handleInsert}
            disabled={!url.trim()}
            style={{ 
              padding: '10px 20px', 
              backgroundColor: url.trim() ? '#007bff' : '#ccc', 
              color: 'white', 
              border: 'none', 
              borderRadius: '4px',
              cursor: url.trim() ? 'pointer' : 'not-allowed'
            }}
          >
            Insert Image
          </button>
        </div>
      </div>
    </div>
  );
};

// Table Component (unchanged from original)
const TableComponent: React.FC<TableComponentProps> = ({ 
  tableData, 
  onEdit, 
  onDelete, 
  readOnly = false 
}) => {
  return (
    <div 
      className="table-wrapper" 
      style={{ 
        margin: '10px 0', 
        border: '2px solid #e1e5e9', 
        borderRadius: '8px',
        position: 'relative',
        backgroundColor: '#fff',
        color: 'black'
      }}
    >
      {!readOnly && (
        <div style={{ 
          position: 'absolute', 
          top: '-10px', 
          right: '10px', 
          display: 'flex', 
          gap: '5px' 
        }}>
          <button
            onClick={onEdit}
            style={{
              background: '#007bff',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              padding: '4px 8px',
              fontSize: '12px',
              cursor: 'pointer'
            }}
          >
            Edit
          </button>
          <button
            onClick={onDelete}
            style={{
              background: '#dc3545',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              padding: '4px 8px',
              fontSize: '12px',
              cursor: 'pointer'
            }}
          >
            Delete
          </button>
        </div>
      )}
      <table style={{ 
        width: '100%', 
        borderCollapse: 'collapse',
        margin: '10px'
      }}>
        <thead>
          <tr>
            {tableData.headers.map((header, index) => (
              <th 
                key={index} 
                style={{ 
                  border: '1px solid #ddd', 
                  padding: '12px', 
                  backgroundColor: '#f8f9fa',
                  fontWeight: 'bold',
                  textAlign: 'left'
                }}
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {tableData.rows.map((row, rowIndex) => (
            <tr key={rowIndex}>
              {row.map((cell, cellIndex) => (
                <td 
                  key={cellIndex} 
                  style={{ 
                    border: '1px solid #ddd', 
                    padding: '12px' 
                  }}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

// Table Modal Component (unchanged from original)
const TableModal: React.FC<TableModalProps> = ({ 
  isOpen, 
  onClose, 
  onInsert, 
  editData = null 
}) => {
  const [rows, setRows] = useState<number>(editData?.rows.length || 2);
  const [cols, setCols] = useState<number>(editData?.headers.length || 3);
  const [headers, setHeaders] = useState<string[]>(
    editData?.headers || ['Header 1', 'Header 2', 'Header 3']
  );
  const [tableRows, setTableRows] = useState<string[][]>(
    editData?.rows || [
      ['Cell 1', 'Cell 2', 'Cell 3'],
      ['Cell 4', 'Cell 5', 'Cell 6']
    ]
  );

  useEffect(() => {
    if (editData) {
      setRows(editData.rows.length);
      setCols(editData.headers.length);
      setHeaders(editData.headers);
      setTableRows(editData.rows);
    }
  }, [editData]);

  const updateHeaders = (index: number, value: string): void => {
    const newHeaders = [...headers];
    newHeaders[index] = value;
    setHeaders(newHeaders);
  };

  const updateCell = (rowIndex: number, colIndex: number, value: string): void => {
    const newRows = [...tableRows];
    newRows[rowIndex][colIndex] = value;
    setTableRows(newRows);
  };

  const adjustTableSize = (newRows: number, newCols: number): void => {
    const newHeaders = [...headers];
    while (newHeaders.length < newCols) {
      newHeaders.push(`Header ${newHeaders.length + 1}`);
    }
    while (newHeaders.length > newCols) {
      newHeaders.pop();
    }

    const newTableRows = [...tableRows];
    while (newTableRows.length < newRows) {
      const newRow = Array(newCols).fill('').map((_, i) => 
        `Cell ${newTableRows.length * newCols + i + 1}`
      );
      newTableRows.push(newRow);
    }
    while (newTableRows.length > newRows) {
      newTableRows.pop();
    }

    newTableRows.forEach(row => {
      while (row.length < newCols) {
        row.push('');
      }
      while (row.length > newCols) {
        row.pop();
      }
    });

    setHeaders(newHeaders);
    setTableRows(newTableRows);
    setRows(newRows);
    setCols(newCols);
  };

  const handleInsert = (): void => {
    onInsert({
      headers,
      rows: tableRows
    });
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0,0,0,0.5)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000,
      color: 'black'
    }}>
      <div style={{
        backgroundColor: 'white',
        padding: '20px',
        borderRadius: '8px',
        maxWidth: '700px',
        maxHeight: '80vh',
        overflow: 'auto',
        boxShadow: '0 4px 20px rgba(0,0,0,0.15)'
      }}>
        <h3 style={{ margin: '0 0 20px 0' }}>
          {editData ? 'Edit Table' : 'Insert Table'}
        </h3>
        
        <div style={{ marginBottom: '15px' }}>
          <label style={{ marginRight: '20px' }}>
            Rows: 
            <input 
              type="number" 
              min="1" 
              max="10" 
              value={rows} 
              onChange={(e) => adjustTableSize(parseInt(e.target.value) || 1, cols)}
              style={{ 
                marginLeft: '10px', 
                width: '60px',
                padding: '4px',
                border: '1px solid #ddd',
                borderRadius: '4px'
              }}
            />
          </label>
          <label>
            Columns: 
            <input 
              type="number" 
              min="1" 
              max="10" 
              value={cols} 
              onChange={(e) => adjustTableSize(rows, parseInt(e.target.value) || 1)}
              style={{ 
                marginLeft: '10px', 
                width: '60px',
                padding: '4px',
                border: '1px solid #ddd',
                borderRadius: '4px'
              }}
            />
          </label>
        </div>

        <div style={{ marginBottom: '15px' }}>
          <h4 style={{ margin: '0 0 10px 0' }}>Headers:</h4>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {headers.map((header, index) => (
              <input
                key={index}
                value={header}
                onChange={(e) => updateHeaders(index, e.target.value)}
                style={{ 
                  padding: '8px', 
                  border: '1px solid #ddd', 
                  borderRadius: '4px',
                  minWidth: '100px',
                  fontWeight: 'bold'
                }}
              />
            ))}
          </div>
        </div>

        <div style={{ marginBottom: '20px' }}>
          <h4 style={{ margin: '0 0 10px 0' }}>Table Data:</h4>
          {tableRows.map((row, rowIndex) => (
            <div key={rowIndex} style={{ 
              display: 'flex', 
              gap: '8px', 
              marginBottom: '8px', 
              flexWrap: 'wrap' 
            }}>
              {row.map((cell, cellIndex) => (
                <input
                  key={cellIndex}
                  value={cell}
                  onChange={(e) => updateCell(rowIndex, cellIndex, e.target.value)}
                  style={{ 
                    padding: '8px', 
                    border: '1px solid #ddd', 
                    borderRadius: '4px',
                    minWidth: '100px'
                  }}
                />
              ))}
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
          <button 
            onClick={onClose} 
            style={{ 
              padding: '10px 20px',
              border: '1px solid #ddd',
              borderRadius: '4px',
              backgroundColor: '#f8f9fa',
              cursor: 'pointer'
            }}
          >
            Cancel
          </button>
          <button 
            onClick={handleInsert} 
            style={{ 
              padding: '10px 20px', 
              backgroundColor: '#007bff', 
              color: 'white', 
              border: 'none', 
              borderRadius: '4px',
              cursor: 'pointer'
            }}
          >
            {editData ? 'Update Table' : 'Insert Table'}
          </button>
        </div>
      </div>
    </div>
  );
};

// Toolbar Component - Updated with proper image insertion
const Toolbar: React.FC<ToolbarProps> = ({ 
  onInsertTable, 
  onInsertImage,
  onBold, 
  onItalic, 
  onUnderline, 
  readOnly = false,
  currentTextColor = '#000000',
  currentBgColor = '#ffffff',
  onTextColorChange,
  onBgColorChange
}) => {
  const [fontSize, setFontSize] = useState<string>('16');
  const [fontFamily, setFontFamily] = useState<string>('Arial');
  const [textAlign, setTextAlign] = useState<string>('left');
  const [showColorPicker, setShowColorPicker] = useState<boolean>(false);
  const [showBgColorPicker, setShowBgColorPicker] = useState<boolean>(false);

  if (readOnly) return null;

  const buttonStyle = {
    padding: '6px 10px',
    border: '1px solid #ccc',
    borderRadius: '3px',
    backgroundColor: 'white',
    cursor: 'pointer',
    fontSize: '14px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: '28px',
    height: '28px',
    color: 'black'
  };

  const activeButtonStyle = {
    ...buttonStyle,
    backgroundColor: '#e6f3ff',
    borderColor: '#0066cc'
  };

  const separatorStyle = {
    width: '1px',
    height: '24px',
    backgroundColor: '#ddd',
    margin: '0 4px'
  };

  const selectStyle = {
    padding: '4px 8px',
    border: '1px solid #ccc',
    borderRadius: '3px',
    backgroundColor: 'white',
    cursor: 'pointer',
    fontSize: '14px',
    height: '28px',
    color: 'black'
  };

  const colorPickerStyle = {
    position: 'absolute' as const,
    top: '35px',
    left: '0',
    zIndex: 1000,
    backgroundColor: 'white',
    border: '1px solid #ccc',
    borderRadius: '4px',
    padding: '8px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
    display: 'grid',
    gridTemplateColumns: 'repeat(8, 1fr)',
    gap: '2px',
    width: '160px'
  };

  const colorSwatchStyle = {
    width: '16px',
    height: '16px',
    cursor: 'pointer',
    border: '1px solid #ddd',
    borderRadius: '2px'
  };

  const predefinedColors = [
    '#000000', '#333333', '#666666', '#999999', '#cccccc', '#ffffff', '#ff0000', '#00ff00',
    '#0000ff', '#ffff00', '#ff00ff', '#00ffff', '#800000', '#008000', '#000080', '#808000',
    '#800080', '#008080', '#ffa500', '#ffc0cb', '#a52a2a', '#dda0dd', '#98fb98', '#f0e68c',
    '#87ceeb', '#deb887', '#dc143c', '#00ced1', '#ff1493', '#00bfff', '#ff6347', '#40e0d0'
  ];

  const applyCommand = (command: string, value?: string) => {
    document.execCommand(command, false, value);
  };

  const applyTextAlign = (align: string) => {
    setTextAlign(align);
    applyCommand('justify' + align.charAt(0).toUpperCase() + align.slice(1));
  };

  const applyFontSize = (size: string) => {
    setFontSize(size);
    applyCommand('fontSize', '3');
    const selection = document.getSelection();
    if (selection && selection.rangeCount > 0) {
      const span = document.createElement('span');
      span.style.fontSize = size + 'px';
      try {
        selection.getRangeAt(0).surroundContents(span);
      } catch (e) {
        console.log('Font size applied');
      }
    }
  };

  const applyFontFamily = (font: string) => {
    setFontFamily(font);
    applyCommand('fontName', font);
  };

  const applyTextColor = (color: string) => {
    if (onTextColorChange) {
      onTextColorChange(color);
    }
    
    const selection = window.getSelection();
    if (selection && selection.rangeCount > 0) {
      const range = selection.getRangeAt(0);
      
      if (range.collapsed) {
        const span = document.createElement('span');
        span.style.color = color;
        span.innerHTML = '&#8203;';
        range.insertNode(span);
        
        const newRange = document.createRange();
        newRange.setStartAfter(span);
        newRange.collapse(true);
        selection.removeAllRanges();
        selection.addRange(newRange);
      } else {
        try {
          const contents = range.extractContents();
          const span = document.createElement('span');
          span.style.color = color;
          span.appendChild(contents);
          range.insertNode(span);
          
          selection.removeAllRanges();
        } catch (e) {
          document.execCommand('foreColor', false, color);
        }
      }
    } else {
      document.execCommand('foreColor', false, color);
    }
    
    setShowColorPicker(false);
  };

  const applyBackgroundColor = (color: string) => {
    if (onBgColorChange) {
      onBgColorChange(color);
    }
    
    const selection = window.getSelection();
    if (selection && selection.rangeCount > 0) {
      const range = selection.getRangeAt(0);
      
      if (range.collapsed) {
        const span = document.createElement('span');
        span.style.backgroundColor = color;
        span.innerHTML = '&#8203;';
        range.insertNode(span);
        
        const newRange = document.createRange();
        newRange.setStartAfter(span);
        newRange.collapse(true);
        selection.removeAllRanges();
        selection.addRange(newRange);
      } else {
        try {
          const contents = range.extractContents();
          const span = document.createElement('span');
          span.style.backgroundColor = color;
          span.appendChild(contents);
          range.insertNode(span);
          
          selection.removeAllRanges();
        } catch (e) {
          document.execCommand('backColor', false, color);
        }
      }
    } else {
      document.execCommand('backColor', false, color);
    }
    
    setShowBgColorPicker(false);
  };

  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: '4px',
      padding: '8px',
      borderBottom: '1px solid #ddd',
      backgroundColor: '#f8f9fa',
      flexWrap: 'wrap',
      fontSize: '14px'
    }}>
      {/* Text Formatting */}
      <button type="button" onClick={onBold} style={buttonStyle} title="Bold (Ctrl+B)">
        <strong>B</strong>
      </button>
      <button type="button" onClick={onItalic} style={buttonStyle} title="Italic (Ctrl+I)">
        <em>I</em>
      </button>
      <button type="button" onClick={onUnderline} style={buttonStyle} title="Underline (Ctrl+U)">
        <u>U</u>
      </button>
      <button type="button"
        onClick={() => applyCommand('strikeThrough')} 
        style={buttonStyle} 
        title="Strikethrough"
      >
        <s>S</s>
      </button>

      <div style={separatorStyle} />

      {/* Text Color */}
      <div style={{ position: 'relative' }}>
        <button type="button"
          onClick={() => {
            setShowColorPicker(!showColorPicker);
            setShowBgColorPicker(false);
          }}
          style={{
            ...buttonStyle,
            flexDirection: 'column',
            padding: '4px 6px',
            gap: '1px'
          }}
          title="Text Color"
        >
          <span style={{ fontSize: '12px' }}>A</span>
          <div style={{ 
            width: '20px', 
            height: '3px', 
            backgroundColor: currentTextColor,
            border: '1px solid #ccc'
          }} />
        </button>
        {showColorPicker && (
          <div style={colorPickerStyle}>
            <input
              type="color"
              value={currentTextColor}
              onChange={(e) => applyTextColor(e.target.value)}
              style={{ 
                width: '100%', 
                height: '24px', 
                border: 'none', 
                borderRadius: '2px',
                cursor: 'pointer',
                gridColumn: 'span 8',
                marginBottom: '4px'
              }}
            />
            {predefinedColors.map((color, index) => (
              <div
                key={index}
                style={{
                  ...colorSwatchStyle,
                  backgroundColor: color
                }}
                onClick={() => applyTextColor(color)}
                title={color}
              />
            ))}
          </div>
        )}
      </div>

      {/* Background Color */}
      <div style={{ position: 'relative' }}>
        <button type="button"
          onClick={() => {
            setShowBgColorPicker(!showBgColorPicker);
            setShowColorPicker(false);
          }}
          style={{
            ...buttonStyle,
            flexDirection: 'column',
            padding: '4px 6px',
            gap: '1px'
          }}
          title="Background Color"
        >
          <span style={{ fontSize: '10px' }}>🎨</span>
          <div style={{ 
            width: '20px', 
            height: '3px', 
            backgroundColor: currentBgColor,
            border: '1px solid #ccc'
          }} />
        </button>
        {showBgColorPicker && (
          <div style={colorPickerStyle}>
            <input
              type="color"
              value={currentBgColor}
              onChange={(e) => applyBackgroundColor(e.target.value)}
              style={{ 
                width: '100%', 
                height: '24px', 
                border: 'none', 
                borderRadius: '2px',
                cursor: 'pointer',
                gridColumn: 'span 8',
                marginBottom: '4px'
              }}
            />
            {predefinedColors.map((color, index) => (
              <div
                key={index}
                style={{
                  ...colorSwatchStyle,
                  backgroundColor: color
                }}
                onClick={() => applyBackgroundColor(color)}
                title={color}
              />
            ))}
          </div>
        )}
      </div>

      <div style={separatorStyle} />

      {/* Font controls */}
      <select 
        style={{ ...selectStyle, minWidth: '80px' }}
        onChange={(e) => {
          const value = e.target.value;
          if (value === 'normal') {
            applyCommand('formatBlock', '<p>');
          } else {
            applyCommand('formatBlock', `<${value}>`);
          }
        }}
        title="Text Style"
      >
        <option value="normal">Normal</option>
        <option value="h1">Heading 1</option>
        <option value="h2">Heading 2</option>
        <option value="h3">Heading 3</option>
        <option value="h4">Heading 4</option>
        <option value="h5">Heading 5</option>
        <option value="h6">Heading 6</option>
      </select>

      <select 
        style={{ ...selectStyle, minWidth: '50px' }}
        value={fontSize}
        onChange={(e) => applyFontSize(e.target.value)}
        title="Font Size"
      >
        <option value="8">8</option>
        <option value="10">10</option>
        <option value="12">12</option>
        <option value="14">14</option>
        <option value="16">16</option>
        <option value="18">18</option>
        <option value="20">20</option>
        <option value="24">24</option>
        <option value="28">28</option>
        <option value="32">32</option>
        <option value="36">36</option>
      </select>

      <select 
        style={{ ...selectStyle, minWidth: '100px' }}
        value={fontFamily}
        onChange={(e) => applyFontFamily(e.target.value)}
        title="Font Family"
      >
        <option value="Arial">Arial</option>
        <option value="Helvetica">Helvetica</option>
        <option value="Times New Roman">Times New Roman</option>
        <option value="Georgia">Georgia</option>
        <option value="Verdana">Verdana</option>
        <option value="Courier New">Courier New</option>
        <option value="Impact">Impact</option>
        <option value="Comic Sans MS">Comic Sans MS</option>
      </select>

      <div style={separatorStyle} />

      {/* Lists */}
      <button type="button"
        onClick={() => applyCommand('insertUnorderedList')} 
        style={buttonStyle} 
        title="Bullet List"
      >
        •
      </button>
      <button type="button"
        onClick={() => applyCommand('insertOrderedList')} 
        style={buttonStyle} 
        title="Numbered List"
      >
        1.
      </button>
      <button type="button"
        onClick={() => applyCommand('outdent')} 
        style={buttonStyle} 
        title="Decrease Indent"
      >
        ⬅
      </button>
      <button type="button"
        onClick={() => applyCommand('indent')} 
        style={buttonStyle} 
        title="Increase Indent"
      >
        ➡
      </button>

      <div style={separatorStyle} />

      {/* Text Alignment */}
      <button type="button"
        onClick={() => applyTextAlign('left')} 
        style={textAlign === 'left' ? activeButtonStyle : buttonStyle}
        title="Align Left"
      >
        ⬅
      </button>
      <button type="button"
        onClick={() => applyTextAlign('center')} 
        style={textAlign === 'center' ? activeButtonStyle : buttonStyle}
        title="Align Center"
      >
        ═
      </button>
      <button type="button"
        onClick={() => applyTextAlign('right')} 
        style={textAlign === 'right' ? activeButtonStyle : buttonStyle}
        title="Align Right"
      >
        ➡
      </button>
      <button type="button"
        onClick={() => applyTextAlign('full')} 
        style={textAlign === 'full' ? activeButtonStyle : buttonStyle}
        title="Justify"
      >
        ≡
      </button>

      <div style={separatorStyle} />

      {/* Insert Options */}
      <button type="button"
        onClick={() => {
          const url = prompt('Enter link URL:');
          if (url) {
            applyCommand('createLink', url);
          }
        }} 
        style={buttonStyle} 
        title="Insert Link"
      >
        🔗
      </button>
      <button type="button"
        onClick={() => applyCommand('unlink')} 
        style={buttonStyle} 
        title="Remove Link"
      >
        ⛓💥
      </button>
      <button type="button"
        onClick={onInsertImage} 
        style={buttonStyle} 
        title="Insert Image"
      >
        🖼
      </button>
      <button type="button"
        onClick={onInsertTable} 
        style={buttonStyle} 
        title="Insert Table"
      >
        📊
      </button>

      <div style={separatorStyle} />

      {/* Special Characters */}
      <button type="button"
        onClick={() => {
          const selection = document.getSelection();
          if (selection && selection.rangeCount > 0) {
            const range = selection.getRangeAt(0);
            range.deleteContents();
            range.insertNode(document.createTextNode('©'));
          }
        }} 
        style={buttonStyle} 
        title="Copyright Symbol"
      >
        ©
      </button>
      <button type="button"
        onClick={() => applyCommand('insertHorizontalRule')} 
        style={buttonStyle} 
        title="Insert Horizontal Line"
      >
        ―
      </button>

      <div style={separatorStyle} />

      {/* Undo/Redo */}
      <button type="button"
        onClick={() => applyCommand('undo')} 
        style={buttonStyle} 
        title="Undo (Ctrl+Z)"
      >
        ↶
      </button>
      <button type="button"
        onClick={() => applyCommand('redo')} 
        style={buttonStyle} 
        title="Redo (Ctrl+Y)"
      >
        ↷
      </button>

      <div style={separatorStyle} />

      {/* Clear Formatting */}
      <button type="button"
        onClick={() => applyCommand('removeFormat')} 
        style={buttonStyle} 
        title="Clear Formatting"
      >
        🧹
      </button>

      {/* Click outside to close color pickers */}
      {(showColorPicker || showBgColorPicker) && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            zIndex: 999
          }}
          onClick={() => {
            setShowColorPicker(false);
            setShowBgColorPicker(false);
          }}
        />
      )}
    </div>
  );
};

// Main WYSIWYG Editor Component
const WYSIWYGEditor = forwardRef<WYSIWYGEditorRef, WYSIWYGEditorProps>(({
  value = [],
  onChange,
  placeholder = "Type your content here... Press Shift+Enter to add as paragraph",
  className = '',
  style = {},
  readOnly = false,
  showToolbar = true,
  maxHeight = '400px'
}, ref) => {
  const [content, setContent] = useState<ContentBlock[]>(value);
  const [showTableModal, setShowTableModal] = useState<boolean>(false);
  const [showImageModal, setShowImageModal] = useState<boolean>(false);
  const [editingTable, setEditingTable] = useState<number | null>(null);
  const [currentText, setCurrentText] = useState<string>('');
  const [currentTextColor, setCurrentTextColor] = useState<string>('#000000');
  const [currentBgColor, setCurrentBgColor] = useState<string>('#ffffff');
  const editorRef = useRef<HTMLDivElement>(null);

  // Helper function to convert RGB to Hex
  const rgbToHex = useCallback((rgb: string): string => {
    const result = rgb.match(/\d+/g);
    if (result && result.length >= 3) {
      const r = parseInt(result[0]);
      const g = parseInt(result[1]);
      const b = parseInt(result[2]);
      return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
    }
    return '#000000';
  }, []);

  // Sync with external value changes
  useEffect(() => {
    setContent(value);
  }, [value]);

  // Notify parent of content changes
  const updateContent = useCallback((newContent: ContentBlock[]) => {
    setContent(newContent);
    if (onChange) {
      onChange(newContent);
    }
  }, [onChange]);

  // Insert or update table
  const insertTable = useCallback((tableData: TableData): void => {
    const newContent = [...content];
    if (editingTable !== null) {
      newContent[editingTable] = { 
        type: 'table', 
        data: tableData, 
        id: newContent[editingTable].id 
      };
      setEditingTable(null);
    } else {
      newContent.push({ type: 'table', data: tableData, id: Date.now() });
    }
    updateContent(newContent);
  }, [content, editingTable, updateContent]);

  // Insert image into the contentEditable div
  const insertImage = useCallback((imageData: { url: string; alt: string; width?: string; height?: string }): void => {
    if (editorRef.current) {
      const selection = window.getSelection();
      const range = selection && selection.rangeCount > 0 ? selection.getRangeAt(0) : null;
      
      // Create the image element
      const img = document.createElement('img');
      img.src = imageData.url;
      img.alt = imageData.alt;
      img.style.maxWidth = '100%';
      img.style.height = 'auto';
      img.style.display = 'block';
      img.style.margin = '10px 0';
      
      // Apply custom dimensions if provided
      if (imageData.width) {
        img.style.width = imageData.width + 'px';
      }
      if (imageData.height) {
        img.style.height = imageData.height + 'px';
      }
      
      // Make image resizable
      img.style.resize = 'both';
      img.style.overflow = 'hidden';
      
      // Add some styling for better UX
      img.style.border = '2px solid transparent';
      img.style.borderRadius = '4px';
      img.onmouseover = () => {
        img.style.border = '2px solid #007bff';
      };
      img.onmouseout = () => {
        img.style.border = '2px solid transparent';
      };
      
      // Insert the image
      if (range) {
        range.deleteContents();
        range.insertNode(img);
        
        // Move cursor after the image
        const newRange = document.createRange();
        newRange.setStartAfter(img);
        newRange.collapse(true);
        selection?.removeAllRanges();
        selection?.addRange(newRange);
      } else {
        // If no selection, append to the end
        editorRef.current.appendChild(img);
      }
      
      // Focus back to the editor
      editorRef.current.focus();
    }
  }, []);

  // Add text content with formatting
  const addTextContent = useCallback((): void => {
    if (editorRef.current && editorRef.current.innerHTML.trim()) {
      const htmlContent = editorRef.current.innerHTML.trim();
      const textContent = editorRef.current.textContent?.trim() || '';
      
      if (textContent) {
        const newContent = [...content];
        newContent.push({ 
          type: 'text', 
          data: htmlContent, 
          id: Date.now() 
        });
        updateContent(newContent);
        
        // Clear the editor
        editorRef.current.innerHTML = '';
        setCurrentText('');
        
        // Reset colors to default
        setCurrentTextColor('#000000');
        setCurrentBgColor('#ffffff');
      }
    }
  }, [content, updateContent]);

  // Delete content block
  const deleteBlock = useCallback((index: number): void => {
    const newContent = content.filter((_, i) => i !== index);
    updateContent(newContent);
  }, [content, updateContent]);

  // Edit table
  const editTable = useCallback((index: number): void => {
    setEditingTable(index);
    setShowTableModal(true);
  }, []);

  // Apply text formatting
  const applyFormatting = useCallback((format: string): void => {
    if (!readOnly) {
      const selection = window.getSelection();
      if (selection && selection.rangeCount > 0) {
        document.execCommand(format, false);
      }
    }
  }, [readOnly]);

  // Handle key press in text editor
  const handleKeyPress = useCallback((e: React.KeyboardEvent<HTMLDivElement>): void => {
    if (e.key === 'Enter' && e.shiftKey) {
      e.preventDefault();
      addTextContent();
    }
  }, [addTextContent]);

  // Convert content to HTML
  const getHTML = useCallback((): string => {
    return content.map(item => {
      if (item.type === 'text') {
        return `<p>${item.data}</p>`;
      } else if (item.type === 'table') {
        const tableData = item.data as TableData;
        const tableHTML = `
          <table>
            <thead>
              <tr>
                ${tableData.headers.map(header => `<th>${header}</th>`).join('')}
              </tr>
            </thead>
            <tbody>
              ${tableData.rows.map(row => 
                `<tr>${row.map(cell => `<td>${cell}</td>`).join('')}</tr>`
              ).join('')}
            </tbody>
          </table>
        `;
        return tableHTML;
      }
      return '';
    }).join('\n');
  }, [content]);

  // Export HTML from contentEditable div
  const getContentEditableHTML = useCallback((): string => {
    if (editorRef.current) {
      return editorRef.current.innerHTML;
    }
    return '';
  }, []);

  // Export methods for parent component access (if using ref)
  useImperativeHandle(ref, () => ({
    getHTML: () => {
      const blockContent = content.map(item => {
        if (item.type === 'text') {
          return `<div>${item.data}</div>`;
        } else if (item.type === 'table') {
          const tableData = item.data as TableData;
          return `
            <table>
              <thead>
                <tr>
                  ${tableData.headers.map(header => `<th>${header}</th>`).join('')}
                </tr>
              </thead>
              <tbody>
                ${tableData.rows.map(row => 
                  `<tr>${row.map(cell => `<td>${cell}</td>`).join('')}</tr>`
                ).join('')}
              </tbody>
            </table>
          `;
        }
        return '';
      }).join('\n');
      
      const editableContent = getContentEditableHTML();
      return blockContent + (editableContent ? `\n<div>${editableContent}</div>` : '');
    },
    getContent: () => content,
    setContent: updateContent,
    addTable: (tableData: TableData) => insertTable(tableData),
    addText: (text: string) => {
      const newContent = [...content];
      newContent.push({ type: 'text', data: text, id: Date.now() });
      updateContent(newContent);
    }
  }), [content, getContentEditableHTML, updateContent, insertTable]);

  const containerStyle: React.CSSProperties = {
    border: '1px solid #ddd',
    borderRadius: '8px',
    backgroundColor: 'white',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
    ...style
  };

  return (
    <div className={`wysiwyg-editor ${className}`} style={containerStyle}>
      {showToolbar && (
        <Toolbar
          onInsertTable={() => {
            setEditingTable(null);
            setShowTableModal(true);
          }}
          onInsertImage={() => setShowImageModal(true)}
          onBold={() => applyFormatting('bold')}
          onItalic={() => applyFormatting('italic')}
          onUnderline={() => applyFormatting('underline')}
          readOnly={readOnly}
          currentTextColor={currentTextColor}
          currentBgColor={currentBgColor}
          onTextColorChange={setCurrentTextColor}
          onBgColorChange={setCurrentBgColor}
        />
      )}
      
      <div style={{ padding: '20px', maxHeight, overflowY: 'auto' }}>
        {/* Text Input Area */}
        {!readOnly && (
          <>
            <div
              ref={editorRef}
              contentEditable
              onInput={(e) => {
                const htmlContent = e.currentTarget.innerHTML || '';
                const textContent = e.currentTarget.textContent || '';
                setCurrentText(textContent);
                
                // Update current colors based on cursor position
                const selection = window.getSelection();
                if (selection && selection.rangeCount > 0) {
                  const range = selection.getRangeAt(0);
                  const container = range.commonAncestorContainer;
                  const element = container.nodeType === Node.TEXT_NODE ? container.parentElement : container as Element;
                  
                  if (element) {
                    const computedStyle = window.getComputedStyle(element);
                    const color = computedStyle.color;
                    const backgroundColor = computedStyle.backgroundColor;
                    
                    // Convert RGB to hex if needed
                    if (color && color.startsWith('rgb') && color !== 'rgb(0, 0, 0)') {
                      setCurrentTextColor(rgbToHex(color));
                    }
                    if (backgroundColor && backgroundColor.startsWith('rgb') && backgroundColor !== 'rgba(0, 0, 0, 0)' && backgroundColor !== 'rgb(255, 255, 255)') {
                      setCurrentBgColor(rgbToHex(backgroundColor));
                    }
                  }
                }
              }}
              onKeyPress={handleKeyPress}
              onKeyDown={(e) => {
                // Handle special keys
                if (e.key === 'Backspace' || e.key === 'Delete') {
                  // Clean up empty spans after deletion
                  setTimeout(() => {
                    const emptySpans = editorRef.current?.querySelectorAll('span:empty');
                    emptySpans?.forEach(span => span.remove());
                  }, 0);
                }
              }}
              style={{
                minHeight: '150px',
                padding: '15px',
                border: '1px solid #eee',
                borderRadius: '4px',
                marginBottom: '15px',
                backgroundColor: '#ffffff',
                outline: 'none',
                lineHeight: '1.6',
                fontFamily: 'Arial, sans-serif',
                color: '#000000'
              }}
              data-placeholder={placeholder}
              suppressContentEditableWarning={true}
            />
            
            <button
              onClick={addTextContent}
              disabled={!currentText.trim()}
              style={{
                padding: '8px 16px',
                backgroundColor: currentText.trim() ? '#28a745' : '#ccc',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: currentText.trim() ? 'pointer' : 'not-allowed',
                marginBottom: '20px'
              }}
            >
              Add Formatted Paragraph
            </button>
          </>
        )}

        {/* Rendered Content */}
        <div style={{ minHeight: readOnly ? 'auto' : '100px' }}>
          {content.map((item, index) => (
            <div key={item.id} style={{ marginBottom: '15px' }}>
              {item.type === 'text' ? (
                <div style={{ 
                  padding: '10px',
                  backgroundColor: readOnly ? 'transparent' : '#f9f9f9',
                  borderRadius: '4px',
                  position: 'relative'
                }}>
                  {!readOnly && (
                    <button
                      onClick={() => deleteBlock(index)}
                      style={{
                        position: 'absolute',
                        top: '5px',
                        right: '5px',
                        background: '#dc3545',
                        color: 'white',
                        border: 'none',
                        borderRadius: '3px',
                        padding: '2px 6px',
                        fontSize: '10px',
                        cursor: 'pointer'
                      }}
                    >
                      ×
                    </button>
                  )}
                  <p style={{ 
                    margin: 0, 
                    paddingRight: readOnly ? '0' : '25px' 
                  }}
                  dangerouslySetInnerHTML={{ __html: item.data as string }}
                  />
                </div>
              ) : (
                <TableComponent
                  tableData={item.data as TableData}
                  onEdit={() => editTable(index)}
                  onDelete={() => deleteBlock(index)}
                  readOnly={readOnly}
                />
              )}
            </div>
          ))}
          
          {content.length === 0 && (
            <div style={{ 
              textAlign: 'center', 
              color: '#666', 
              padding: '40px',
              fontStyle: 'italic'
            }}>
              {readOnly ? 'No content available.' : 'Start typing or insert a table/image to begin...'}
            </div>
          )}
        </div>
      </div>

      <TableModal
        isOpen={showTableModal}
        onClose={() => {
          setShowTableModal(false);
          setEditingTable(null);
        }}
        onInsert={insertTable}
        editData={editingTable !== null ? content[editingTable]?.data as TableData : null}
      />

      <ImageModal
        isOpen={showImageModal}
        onClose={() => setShowImageModal(false)}
        onInsert={insertImage}
      />
    </div>
  );
});

WYSIWYGEditor.displayName = 'WYSIWYGEditor';

export default WYSIWYGEditor;