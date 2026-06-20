import { useState, useRef, useEffect } from 'react';
import { Upload, Trash2, Code2 } from 'lucide-react';


const SAMPLES = {
  empty: '',
  profile: `{
  "id": "dh-9821",
  "name": "Mohd Riyaz",
  "email": "mohdriyaz8209@gmail.com",
  "role": "Full Stack Developer",
  "active": true,
  "skills": ["React", "Vite", "Modern CSS", "Node.js"],
  "socials": {
    "website": "https://digitalheroesco.com",
    "github": "https://github.com/mohdriyaz"
  }
}`,
  config: `{
  "server": {
    "port": 8080,
    "host": "localhost",
    "enableCors": true,
    "timeoutMs": 30000
  },
  "database": {
    "engine": "postgres",
    "connectionLimit": 10,
    "credentials": {
      "user": "postgres_admin",
      "dbName": "hero_store"
    }
  },
  "features": {
    "useGzip": true,
    "cacheDurationSec": 3600,
    "allowedOrigins": [
      "https://digitalheroesco.com",
      "http://localhost:3000"
    ]
  }
}`,
  users: `[
  {
    "index": 0,
    "guid": "5c1f0d36-db12-4ebf-a185-998f804595e8",
    "isActive": false,
    "balance": "$3,240.50",
    "tags": ["hero", "developer", "digital"]
  },
  {
    "index": 1,
    "guid": "e5c4a45a-c0b9-4a41-b0e6-14ee7cf9b6f6",
    "isActive": true,
    "balance": "$1,999.00",
    "tags": ["web", "vite", "react"]
  }
]`
};

export default function EditorPane({ 
  value, 
  onChange, 
  onValidate, 
  onFormat, 
  onMinify, 
  onClear, 
  addToast 
}) {
  const [isDragging, setIsDragging] = useState(false);
  const textareaRef = useRef(null);
  const gutterRef = useRef(null);
  const fileInputRef = useRef(null);

  // Split lines to generate line numbers
  const lines = value.split('\n');
  const lineCount = Math.max(lines.length, 1);

  // Sync scrolling of textarea and gutter
  const handleScroll = () => {
    if (textareaRef.current && gutterRef.current) {
      gutterRef.current.scrollTop = textareaRef.current.scrollTop;
    }
  };

  // Adjust scroll when value changes (e.g. paste or sample load)
  useEffect(() => {
    handleScroll();
  }, [value]);

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    
    const files = e.dataTransfer?.files;
    if (files && files.length > 0) {
      const file = files[0];
      const reader = new FileReader();
      reader.onload = (event) => {
        const text = event.target.result;
        onChange(text);
        addToast(`Successfully loaded file: ${file.name}`, 'success');
      };
      reader.readAsText(file);
    }
  };

  const handleFileChange = (e) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      const file = files[0];
      const reader = new FileReader();
      reader.onload = (event) => {
        const text = event.target.result;
        onChange(text);
        addToast(`Loaded file: ${file.name}`, 'success');
      };
      reader.readAsText(file);
    }
  };

  const handleSampleChange = (e) => {
    const key = e.target.value;
    if (SAMPLES[key] !== undefined) {
      onChange(SAMPLES[key]);
      if (key !== 'empty') {
        addToast(`Loaded ${key} sample JSON`, 'info');
      }
    }
  };

  // Calculate size in KB/bytes
  const byteSize = new Blob([value]).size;
  const formattedSize = byteSize > 1024 
    ? `${(byteSize / 1024).toFixed(2)} KB` 
    : `${byteSize} Bytes`;

  return (
    <div className="pane glass-panel">
      <div className="pane-header">
        <div className="pane-title">
          <Code2 size={18} style={{ color: 'var(--primary)' }} />
          <span>Input JSON Raw</span>
        </div>
        
        <div className="pane-actions-row">
          <select 
            className="select-dropdown" 
            onChange={handleSampleChange}
            defaultValue="empty"
            title="Load a sample JSON"
          >
            <option value="empty">-- Load Sample --</option>
            <option value="profile">User Profile</option>
            <option value="config">System Config</option>
            <option value="users">User Database Array</option>
          </select>
          
          <button 
            className="btn btn-icon-only" 
            onClick={() => fileInputRef.current?.click()}
            title="Upload JSON File"
          >
            <Upload size={16} />
          </button>
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleFileChange} 
            accept=".json,.txt,.js"
            style={{ display: 'none' }}
          />

          <button 
            className="btn btn-icon-only btn-danger" 
            onClick={onClear}
            title="Clear Input"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>

      {/* Editor Main Canvas */}
      <div 
        className="editor-container"
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        <div className="editor-wrapper">
          <div className="line-numbers" ref={gutterRef}>
            {Array.from({ length: lineCount }, (_, i) => (
              <span key={i} className="line-number-item">{i + 1}</span>
            ))}
          </div>
          <textarea
            ref={textareaRef}
            className="editor-textarea"
            placeholder={`Paste or type raw JSON here... \nOr drop a JSON file here`}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onScroll={handleScroll}
            spellCheck="false"
            id="json-input-textarea"
          />
        </div>

        {isDragging && (
          <div className="dropzone-overlay">
            <Upload size={32} />
            <p style={{ fontWeight: 600 }}>Drop JSON file here</p>
          </div>
        )}
      </div>

      {/* Control row */}
      <div style={{ display: 'flex', gap: '10px', marginTop: '4px' }}>
        <button 
          className="btn btn-primary" 
          style={{ flex: 1 }}
          onClick={onFormat}
          id="btn-format-json"
        >
          Format JSON
        </button>
        <button 
          className="btn btn-accent" 
          style={{ flex: 1 }}
          onClick={onMinify}
          id="btn-minify-json"
        >
          Minify JSON
        </button>
        <button 
          className="btn" 
          style={{ flex: 1 }}
          onClick={onValidate}
          id="btn-validate-json"
        >
          Validate JSON
        </button>
      </div>

      {/* Metrics footer */}
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', color: 'var(--text-muted)' }}>
        <span>Lines: {lineCount}</span>
        <span>Size: {formattedSize}</span>
      </div>
    </div>
  );
}
