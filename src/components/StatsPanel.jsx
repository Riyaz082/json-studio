import { Key, Database, Layers, FileCode, ShieldCheck, ShieldAlert } from 'lucide-react';

export default function StatsPanel({ stats }) {
  const { isValid, totalKeys, totalObjects, totalArrays, sizeBytes, statusMessage } = stats;

  const formatSize = (bytes) => {
    if (bytes >= 1024) return `${(bytes / 1024).toFixed(2)} KB`;
    return `${bytes} Bytes`;
  };

  return (
    <div className="stats-grid" id="stats-panel-container">
      {/* Validation Status Card */}
      <div className={`stats-card ${isValid ? 'valid' : 'invalid'}`}>
        <div className="stats-card-header">
          <span>Validation Status</span>
          {isValid ? (
            <ShieldCheck size={16} className="stats-icon text-success" />
          ) : (
            <ShieldAlert size={16} className="stats-icon text-error" />
          )}
        </div>
        <div className="stats-card-value" id="stats-validation-status">
          {statusMessage}
        </div>
      </div>

      {/* Size Card */}
      <div className="stats-card">
        <div className="stats-card-header">
          <span>JSON Size</span>
          <FileCode size={16} className="stats-icon" />
        </div>
        <div className="stats-card-value" id="stats-size">
          {formatSize(sizeBytes)}
        </div>
      </div>

      {/* Keys Card */}
      <div className="stats-card">
        <div className="stats-card-header">
          <span>Total Keys</span>
          <Key size={16} className="stats-icon" />
        </div>
        <div className="stats-card-value" id="stats-keys">
          {totalKeys}
        </div>
      </div>

      {/* Objects Card */}
      <div className="stats-card">
        <div className="stats-card-header">
          <span>Total Objects</span>
          <Database size={16} className="stats-icon" />
        </div>
        <div className="stats-card-value" id="stats-objects">
          {totalObjects}
        </div>
      </div>

      {/* Arrays Card */}
      <div className="stats-card">
        <div className="stats-card-header">
          <span>Total Arrays</span>
          <Layers size={16} className="stats-icon" />
        </div>
        <div className="stats-card-value" id="stats-arrays">
          {totalArrays}
        </div>
      </div>
    </div>
  );
}
