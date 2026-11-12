import fs from 'node:fs';
import path from 'node:path';
import postcss from 'postcss';

const root = path.resolve('dist');
if (!fs.existsSync(root)) {
  console.error('dist/ does not exist. Run npm run build before the CSS audit.');
  process.exit(1);
}

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    return entry.isDirectory() ? walk(full) : [full];
  });
}

const files = walk(root);
const stylesheets = files.filter((file) => file.endsWith('.css'));
const htmlFiles = files.filter((file) => file.endsWith('.html'));
const errors = [];
let parsed = 0;

for (const file of stylesheets) {
  try {
    postcss.parse(fs.readFileSync(file, 'utf8'), { from: file });
    parsed += 1;
  } catch (error) {
    errors.push(`${path.relative(root, file)}: ${error.message}`);
  }
}

for (const file of htmlFiles) {
  const html = fs.readFileSync(file, 'utf8');
  const inlineStyles = [...html.matchAll(/<style\\b[^>]*>([\\s\\S]*?)<\\/style>/gi)];
  inlineStyles.forEach(([block, css], index) => {
    try {
      postcss.parse(css, { from: `${file} inline style #${index + 1}` });
      parsed += 1;
    } catch (error) {
      errors.push(`${path.relative(root, file)} inline style #${index + 1}: ${error.message}`);
    }
  });
}

if (stylesheets.length === 0 && parsed === 0) {
  errors.push('No generated CSS or inline style blocks were found.');
}

if (errors.length) {
  console.error(`CSS audit failed with ${errors.length} issue(s):`);
  errors.forEach((error) => console.error(`- ${error}`));
  process.exit(1);
}

console.log(`CSS audit passed: ${stylesheets.length} external stylesheet(s), ${htmlFiles.length} HTML page(s), ${parsed} CSS block(s) parsed.`);
