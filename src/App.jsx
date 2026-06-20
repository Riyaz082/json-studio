import { useState, useMemo } from 'react';
import Header from './components/Header';
import EditorPane from './components/EditorPane';
import ViewerPane from './components/ViewerPane';
import ToastContainer from './components/Toast';
import StatsPanel from './components/StatsPanel';
import { validateJSON, formatJSON, minifyJSON, calculateJSONStats } from './utils/jsonUtils';
import { AlertCircle, CheckCircle } from 'lucide-react';



export default function App() {
  const [inputJSON, setInputJSON] = useState('');
  const [outputJSON, setOutputJSON] = useState('');
  const [error, setError] = useState(null);
  const [validationStatus, setValidationStatus] = useState('idle'); // 'idle' | 'success' | 'error'
  const [toasts, setToasts] = useState([]);

  // Reactive JSON statistics panel
  const stats = useMemo(() => {
    return calculateJSONStats(inputJSON);
  }, [inputJSON]);

  // Toast notification handlers
  const addToast = (message, type = 'info') => {
    const id = `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    setToasts((prev) => [...prev, { id, message, type }]);
  };

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Operation triggers
  const handleFormat = () => {
    if (!inputJSON.trim()) {
      addToast('Please enter some JSON first!', 'error');
      return;
    }
    
    try {
      const result = formatJSON(inputJSON);
      if (result.success) {
        setOutputJSON(result.output);
        setError(null);
        setValidationStatus('success');
        addToast('JSON formatted successfully', 'success');
      } else {
        setError(result.error);
        setValidationStatus('error');
        addToast('Formatting failed: Invalid JSON', 'error');
      }
    } catch (err) {
      addToast('An unexpected error occurred during formatting', 'error');
      console.error(err);
    }
  };

  const handleMinify = () => {
    if (!inputJSON.trim()) {
      addToast('Please enter some JSON first!', 'error');
      return;
    }

    try {
      const result = minifyJSON(inputJSON);
      if (result.success) {
        setOutputJSON(result.output);
        setError(null);
        setValidationStatus('success');
        addToast('JSON minified successfully', 'success');
      } else {
        setError(result.error);
        setValidationStatus('error');
        addToast('Minification failed: Invalid JSON', 'error');
      }
    } catch (err) {
      addToast('An unexpected error occurred during minification', 'error');
      console.error(err);
    }
  };

  const handleValidate = () => {
    if (!inputJSON.trim()) {
      addToast('Please enter some JSON first!', 'error');
      return;
    }

    try {
      const result = validateJSON(inputJSON);
      if (result.isValid) {
        setError(null);
        setValidationStatus('success');
        addToast('JSON structure is valid!', 'success');
      } else {
        setError(result.error);
        setValidationStatus('error');
        addToast('Validation failed: Invalid JSON syntax', 'error');
      }
    } catch (err) {
      addToast('An unexpected error occurred during validation', 'error');
      console.error(err);
    }
  };

  const handleClear = () => {
    setInputJSON('');
    setOutputJSON('');
    setError(null);
    setValidationStatus('idle');
    addToast('Workspace cleared', 'info');
  };

  // Compression statistics calculation
  const compressionStats = useMemo(() => {
    if (!inputJSON.trim() || !outputJSON.trim()) return null;
    const inSize = new Blob([inputJSON]).size;
    const outSize = new Blob([outputJSON]).size;
    if (inSize === 0) return null;
    const diff = inSize - outSize;
    if (diff <= 0) return null;
    const ratio = ((diff / inSize) * 100).toFixed(0);
    return { ratio, saved: diff };
  }, [inputJSON, outputJSON]);

  return (
    <div className="app-container">
      {/* Brand Header */}
      <Header />

      {/* JSON Statistics Panel */}
      <StatsPanel stats={stats} />

      {/* Inline Error Detail Banner if validation fails */}
      {error && (
        <div className="error-banner" id="error-validation-banner">
          <div className="error-header">
            <AlertCircle size={18} />
            <span>Syntax Error: {error.message} (Line {error.line}, Column {error.column})</span>
          </div>
          {error.snippet && (
            <pre className="error-snippet">
              <code>{error.snippet}</code>
            </pre>
          )}
        </div>
      )}

      {/* Main Workspace Layout */}
      <main className="workspace-grid">
        <EditorPane 
          value={inputJSON}
          onChange={setInputJSON}
          onValidate={handleValidate}
          onFormat={handleFormat}
          onMinify={handleMinify}
          onClear={handleClear}
          addToast={addToast}
        />
        
        <ViewerPane 
          value={outputJSON}
          addToast={addToast}
        />
      </main>

      {/* Bottom Global Status Bar */}
      <footer className="status-bar">
        <div className="status-left">
          <div className="status-item">
            <span className={`status-dot ${validationStatus}`} />
            <span style={{ textTransform: 'capitalize' }}>
              Status: {validationStatus === 'idle' ? 'Ready' : validationStatus === 'success' ? 'Valid JSON' : 'Invalid JSON'}
            </span>
          </div>
          {compressionStats && (
            <div className="status-item" style={{ color: 'var(--success)' }}>
              <CheckCircle size={12} />
              <span>Minified: Saved {compressionStats.ratio}% of original payload ({compressionStats.saved} bytes)</span>
            </div>
          )}
        </div>
        
        <div style={{ display: 'flex', gap: '16px' }}>
          <span>Mohd Riyaz &copy; 2026</span>
          <a href="https://digitalheroesco.com" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}>
            digitalheroesco.com
          </a>
        </div>
      </footer>

      {/* Stacked Floating Notifications */}
      <ToastContainer toasts={toasts} removeToast={removeToast} />
    </div>
  );
}
