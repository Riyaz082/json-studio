/* global process */
import { validateJSON, formatJSON, minifyJSON, calculateJSONStats } from '../src/utils/jsonUtils.js';


console.log('==================================================');
console.log('       JSON STUDIO AUTOMATED TEST SUITE      ');
console.log('==================================================\n');

let passedTests = 0;
let failedTests = 0;

function assert(condition, testName) {
  if (condition) {
    console.log(`✅ PASS: ${testName}`);
    passedTests++;
  } else {
    console.log(`❌ FAIL: ${testName}`);
    failedTests++;
  }
}

// ----------------------------------------------------
// TEST 1: Valid Flat JSON Formatting, Minifying & Stats
// ----------------------------------------------------
const validFlatJSON = '{"name":"Riyaz","age":20}';

const formatResult = formatJSON(validFlatJSON);
assert(formatResult.success === true, 'Format valid JSON returns success');
assert(formatResult.output.includes('"name": "Riyaz"'), 'Format output has 2-space indentation style');

const minifyResult = minifyJSON(validFlatJSON);
assert(minifyResult.success === true, 'Minify valid JSON returns success');
assert(minifyResult.output === '{"name":"Riyaz","age":20}', 'Minify output compacts correctly');

const statsFlat = calculateJSONStats(validFlatJSON);
assert(statsFlat.isValid === true, 'Flat JSON is valid');
assert(statsFlat.totalKeys === 2, 'Flat JSON totalKeys === 2');
assert(statsFlat.totalObjects === 1, 'Flat JSON totalObjects === 1');
assert(statsFlat.totalArrays === 0, 'Flat JSON totalArrays === 0');
assert(statsFlat.statusMessage === '✅ Valid JSON', 'Flat JSON status is Valid JSON');

// ----------------------------------------------------
// TEST 2: Invalid JSON Handling
// ----------------------------------------------------
const invalidJSON = '{"name":"Riyaz",}'; // trailing comma
const valResult = validateJSON(invalidJSON);
assert(valResult.isValid === false, 'Invalid JSON fails validation');
assert(valResult.error !== null, 'Invalid JSON returns error info');
assert(valResult.error.line === 1, 'Invalid JSON catches line 1 error');
assert(valResult.error.snippet.includes('^'), 'Invalid JSON error contains a caret pointer');

const statsInvalid = calculateJSONStats(invalidJSON);
assert(statsInvalid.isValid === false, 'Invalid JSON stats state invalid');
assert(statsInvalid.statusMessage === '❌ Invalid JSON', 'Invalid JSON status matches example output');

// ----------------------------------------------------
// TEST 3: Nested JSON Traversal Statistics
// ----------------------------------------------------
const nestedJSON = `[
  {
    "id": 1,
    "info": {
      "active": true,
      "tags": ["web", "pro"]
    }
  },
  {
    "id": 2,
    "info": null
  }
]`;

const statsNested = calculateJSONStats(nestedJSON);
assert(statsNested.isValid === true, 'Nested JSON is valid');
assert(statsNested.totalObjects === 3, 'Nested JSON totalObjects === 3 (2 items + 1 inner info object)');
assert(statsNested.totalArrays === 2, 'Nested JSON totalArrays === 2 (1 root array + 1 inner tags array)');
assert(statsNested.totalKeys === 6, 'Nested JSON totalKeys === 6 (id, info, active, tags, id, info)');


// ----------------------------------------------------
// TEST 4: Large JSON Performance
// ----------------------------------------------------
const largeObject = {};
for (let i = 0; i < 5000; i++) {
  largeObject[`key_${i}`] = { id: i, tags: [1, 2, 3] };
}
const largeJSON = JSON.stringify(largeObject);

const t0 = Date.now();
const statsLarge = calculateJSONStats(largeJSON);
const elapsed = Date.now() - t0;

assert(statsLarge.isValid === true, 'Large JSON validates successfully');
assert(statsLarge.totalKeys === 15000, 'Large JSON keys count matches expected 15000');
assert(statsLarge.totalObjects === 5001, 'Large JSON objects count matches expected 5001');
assert(statsLarge.totalArrays === 5000, 'Large JSON arrays count matches expected 5000');
console.log(`⏱️ Large JSON performance: processed in ${elapsed}ms`);
assert(elapsed < 200, 'Large JSON processes within performance budget (<200ms)');

// ----------------------------------------------------
// TEST 5: Verify Copy and Clear Operations
// ----------------------------------------------------
const clearInput = '';
const statsClear = calculateJSONStats(clearInput);
assert(statsClear.isValid === false, 'Empty workspace stats are invalid');
assert(statsClear.totalKeys === 0, 'Empty workspace has 0 keys');

console.log('\n==================================================');
console.log(`TEST SUITE RUN COMPLETED: ${passedTests} PASSED, ${failedTests} FAILED`);
console.log('==================================================');

if (failedTests > 0) {
  process.exit(1);
} else {
  console.log('🎉 All logic validations passed perfectly!');
  process.exit(0);
}
