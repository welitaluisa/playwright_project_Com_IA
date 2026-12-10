// scripts/validate_report.js
const fs = require('fs');
const path = require('path');

console.log("🚀 [QA AUTOMATION]: Starting report structure validation...");

const filePath = process.argv[2];

if (!filePath || !fs.existsSync(filePath)) {
    console.error(`❌ ERROR: File template invalid or not found at path: ${filePath}`);
    process.exit(1);
}

const content = fs.readFileSync(filePath, 'utf8');
const requiredBlocks = ["Issues found", "Suggested test cases"];
const missing = requiredBlocks.filter(block => !content.includes(block));

if (missing.length > 0) {
    console.error(`❌ VALIDATION FAILED: Missing mandatory QA sections: [${missing.join(', ')}]`);
    process.exit(1);
} else {
    console.log(`✅ SUCCESS: File '${path.basename(filePath)}' matches company standards. All mandatory sections are present!`);
}