// Builds index.html (English) and he/index.html (Hebrew) from src/page.mjs.
import { mkdirSync, writeFileSync } from 'node:fs';
import { page } from './src/page.mjs';

mkdirSync('he', { recursive: true });
writeFileSync('index.html', page('en'));
writeFileSync('he/index.html', page('he'));
console.log('built index.html and he/index.html');
