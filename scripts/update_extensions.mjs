import { readFileSync, writeFileSync } from 'fs';
import { resolve } from 'path';

const files = [
    'src/components/sections/Hero.tsx',
    'src/pages/TourDetailsPage.tsx',
    'src/components/sections/Gallery.tsx',
    'src/components/sections/ImageMarquee.tsx',
    'src/components/sections/Packages.tsx',
    'src/components/sections/Guides.tsx',
    'src/components/sections/Faq.tsx'
];

console.log('Starting text replacement in source files...');

files.forEach(file => {
    const path = resolve(file);
    try {
        let content = readFileSync(path, 'utf8');
        // Replace .jpg, .jpeg, .png with .webp if it's in an image path or string
        // We look for patterns like '/images/something.jpg' or similar extensions in quotes
        const newContent = content.replace(/\.(jpg|jpeg|png)(?=['"`])/g, '.webp');

        if (content !== newContent) {
            writeFileSync(path, newContent);
            console.log(`  [OK] Updated: ${file}`);
        } else {
            console.log(`  [SKIPPED] No changes in: ${file}`);
        }
    } catch (e) {
        console.error(`  [ERROR] Processing ${file}: ${e.message}`);
    }
});

console.log('Replacement complete.');
