import { useState, useMemo } from 'react';
import { Copy, Download, Code, Eye } from 'lucide-react';
import { highlightJSON } from '../utils/jsonUtils';


export default function ViewerPane({ value, addToast }) {
  const [viewMode, setViewMode] = useState('code'); // 'code' (highlighted) or 'raw' (textarea)

  // Use memoization for the regex-based syntax highlighter to avoid recalculating on every render
  const highlightedCode = useMemo(() => {
    return highlightJSON(value);
  }, [value]);

  const handleCopy = () => {
    if (!value) {
      addToast('No content to copy!', 'error');
      return;
    }
    navigator.clipboard.writeText(value)
      .then(() => {
        addToast('Copied formatted JSON to clipboard', 'success');
      })
      .catch((err) => {
        addToast(`Copy failed: ${err.message}`, 'error');
      });
  };

  const handleDownload = () => {
    if (!value) {
      addToast('No content to download!', 'error');
      return;
    }
    try {
      const blob = new Blob([value], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      // Use timestamp for unique filename
      a.download = `json_studio_${new Date().toISOString().slice(0, 10)}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      addToast('Download started successfully', 'success');
    } catch (err) {
      addToast(`Download failed: ${err.message}`, 'error');
    }
  };

  const lines = value ? value.split('\n') : [];
  const lineCount = value ? lines.length : 0;
  const byteSize = new Blob([value || '']).size;
  const formattedSize = byteSize > 1024 
    ? `${(byteSize / 1024).toFixed(2)} KB` 
    : `${byteSize} Bytes`;

  return (
    <div className="pane glass-panel">
      <div className="pane-header">
        <div className="pane-title">
          <Eye size={18} style={{ color: 'var(--accent)' }} />
          <span>Formatted Output</span>
        </div>

        <div className="pane-actions-row">
          {/* View toggle */}
          <div className="tabs-container">
            <button 
              className={`tab-btn ${viewMode === 'code' ? 'active' : ''}`}
              onClick={() => setViewMode('code')}
              title="Syntax Highlighted View"
            >
              <Code size={12} style={{ display: 'inline', marginRight: '4px', verticalAlign: 'middle' }} />
              Code
            </button>
            <button 
              className={`tab-btn ${viewMode === 'raw' ? 'active' : ''}`}
              onClick={() => setViewMode('raw')}
              title="Raw Plaintext View"
            >
              Text
            </button>
          </div>

          <button 
            className="btn btn-icon-only" 
            onClick={handleCopy} 
            title="Copy Output"
            disabled={!value}
            id="btn-copy-output"
          >
            <Copy size={16} />
          </button>
          <button 
            className="btn btn-icon-only" 
            onClick={handleDownload} 
            title="Download JSON File"
            disabled={!value}
            id="btn-download-json"
          >
            <Download size={16} />
          </button>
        </div>
      </div>

      {/* Output screen */}
      <div className="viewer-content">
        {viewMode === 'code' && value ? (
          <pre className="code-viewer">
            <code dangerouslySetInnerHTML={{ __html: highlightedCode }} />
          </pre>
        ) : (
          <textarea
            className="editor-textarea"
            style={{ flex: 1, backgroundColor: 'transparent' }}
            readOnly
            value={value}
            placeholder="Formatted output will appear here..."
            id="json-output-textarea"
          />
        )}
      </div>

      {/* Metrics footer */}
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', color: 'var(--text-muted)' }}>
        <span>Lines: {lineCount}</span>
        <span>Size: {formattedSize}</span>
      </div>
    </div>
  );
}
