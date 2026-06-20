/**
 * Locates the exact line and column numbers of a JSON syntax error,
 * and builds a visual text pointer pointing to the error position.
 * 
 * @param {string} jsonString - The raw input JSON string
 * @param {Error} error - The caught SyntaxError object
 * @returns {object} Details of the error including line, column, and visual snippet
 */
export function getJSONErrorDetails(jsonString, error) {
  if (!jsonString) {
    return { line: 1, column: 1, message: 'Input is empty', snippet: '^' };
  }

  let line = 1;
  let column = 1;
  let position = -1;

  // Try to parse position from common JS engine error messages
  // Example: "Unexpected token } in JSON at position 15"
  const posMatch = error.message.match(/position\s+(\d+)/i);
  if (posMatch) {
    position = parseInt(posMatch[1], 10);
  } else {
    // Check for "line X column Y" pattern (some environments)
    const lineColMatch = error.message.match(/line\s+(\d+)\s+column\s+(\d+)/i);
    if (lineColMatch) {
      line = parseInt(lineColMatch[1], 10);
      column = parseInt(lineColMatch[2], 10);
    }
  }

  // If we found a character index, calculate line and column precisely
  if (position !== -1 && position <= jsonString.length) {
    const preErrorSubstring = jsonString.slice(0, position);
    const lines = preErrorSubstring.split('\n');
    line = lines.length;
    column = lines[lines.length - 1].length + 1;
  }

  // Generate visual code snippet pointing to the error
  const lines = jsonString.split('\n');
  const errorLineIndex = line - 1;
  let snippet;

  if (errorLineIndex >= 0 && errorLineIndex < lines.length) {
    const targetLine = lines[errorLineIndex];
    // Show the line above (if exists), the error line, and the pointer
    const prevLine = errorLineIndex > 0 ? `${errorLineIndex}: ${lines[errorLineIndex - 1]}\n` : '';
    const currentLine = `${line}: ${targetLine}\n`;
    const pointerOffset = String(line).length + 2 + (column - 1);
    const pointerLine = `${' '.repeat(Math.max(0, pointerOffset))}^\n`;
    const nextLine = errorLineIndex < lines.length - 1 ? `${line + 1}: ${lines[errorLineIndex + 1]}` : '';
    
    snippet = `${prevLine}${currentLine}${pointerLine}${nextLine}`;
  } else {
    snippet = '^';
  }

  return {
    line,
    column,
    message: error.message.replace(/in JSON at position \d+/i, '').trim(),
    snippet
  };
}

/**
 * Validates a JSON string.
 * @param {string} text - The input JSON text
 * @returns {object} Result containing valid state and optional error details
 */
export function validateJSON(text) {
  const trimmed = text.trim();
  if (!trimmed) {
    return { isValid: false, error: { line: 1, column: 1, message: 'Input is empty', snippet: '^' } };
  }

  try {
    JSON.parse(trimmed);
    return { isValid: true, error: null };
  } catch (err) {
    const errorDetails = getJSONErrorDetails(text, err);
    return { isValid: false, error: errorDetails };
  }
}

/**
 * Formats JSON with 2-space indentation.
 * @param {string} text - The input JSON text
 * @returns {object} Contains formatting status and formatted output string
 */
export function formatJSON(text) {
  const trimmed = text.trim();
  if (!trimmed) {
    return { success: false, output: '', error: 'Input is empty' };
  }

  try {
    const parsed = JSON.parse(trimmed);
    const formatted = JSON.stringify(parsed, null, 2);
    return { success: true, output: formatted, error: null };
  } catch (err) {
    const errorDetails = getJSONErrorDetails(text, err);
    return { success: false, output: '', error: errorDetails };
  }
}

/**
 * Minifies JSON into a single line.
 * @param {string} text - The input JSON text
 * @returns {object} Contains minification status and compact output string
 */
export function minifyJSON(text) {
  const trimmed = text.trim();
  if (!trimmed) {
    return { success: false, output: '', error: 'Input is empty' };
  }

  try {
    const parsed = JSON.parse(trimmed);
    const minified = JSON.stringify(parsed);
    return { success: true, output: minified, error: null };
  } catch (err) {
    const errorDetails = getJSONErrorDetails(text, err);
    return { success: false, output: '', error: errorDetails };
  }
}

/**
 * Custom color highlighters for JSON strings to generate static HTML.
 * Renders key/value syntax highlighting safely.
 * @param {string} jsonString - Formatted or minified JSON string
 * @returns {string} Safe HTML string containing styled spans
 */
export function highlightJSON(jsonString) {
  if (!jsonString) return '';
  
  // Safe HTML escaping
  let escaped = jsonString
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

  // Regex matches: strings (with keys indicated by terminal colon), numbers, booleans, null
  const tokenRegex = /("(\\u[a-zA-Z0-9]{4}|\\[^u]|[^\\"])*"(\s*:)?|\b(true|false|null)\b|-?\d+(?:\.\d*)?(?:[eE][+-]?\d+)?)/g;

  return escaped.replace(tokenRegex, (match) => {
    let className = 'json-number';
    
    if (/^"/.test(match)) {
      if (/:$/.test(match)) {
        className = 'json-key';
      } else {
        className = 'json-string';
      }
    } else if (/true|false/.test(match)) {
      className = 'json-boolean';
    } else if (/null/.test(match)) {
      className = 'json-null';
    }

    if (className === 'json-key') {
      // Return key formatted without the colon inside the colored span, plus the colon outside
      const keyText = match.slice(0, -1);
      return `<span class="${className}">${keyText}</span>:`;
    }
    return `<span class="${className}">${match}</span>`;
  });
}

/**
 * Calculates statistics for a JSON string, including total keys,
 * total objects, total arrays, byte size, and validation state message.
 * 
 * @param {string} jsonString - The input JSON string
 * @returns {object} JSON statistics containing keys, objects, arrays, size, and status message
 */
export function calculateJSONStats(jsonString) {
  const trimmed = jsonString ? jsonString.trim() : '';
  let sizeBytes = 0;
  if (trimmed) {
    try {
      sizeBytes = new TextEncoder().encode(trimmed).length;
    } catch {
      sizeBytes = trimmed.length;
    }
  }

  if (!trimmed) {
    return {
      isValid: false,
      totalKeys: 0,
      totalObjects: 0,
      totalArrays: 0,
      sizeBytes: 0,
      statusMessage: '❌ Invalid JSON'
    };
  }

  try {
    const parsed = JSON.parse(trimmed);
    
    let totalKeys = 0;
    let totalObjects = 0;
    let totalArrays = 0;

    function traverse(node) {
      if (node === null || typeof node !== 'object') {
        return;
      }
      
      if (Array.isArray(node)) {
        totalArrays++;
        for (const item of node) {
          traverse(item);
        }
      } else {
        totalObjects++;
        for (const key in node) {
          if (Object.prototype.hasOwnProperty.call(node, key)) {
            totalKeys++;
            traverse(node[key]);
          }
        }
      }
    }

    traverse(parsed);

    return {
      isValid: true,
      totalKeys,
      totalObjects,
      totalArrays,
      sizeBytes,
      statusMessage: '✅ Valid JSON'
    };
  } catch {
    return {
      isValid: false,
      totalKeys: 0,
      totalObjects: 0,
      totalArrays: 0,
      sizeBytes,
      statusMessage: '❌ Invalid JSON'
    };
  }
}

