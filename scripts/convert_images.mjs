import { execSync } from 'child_process';
import { readdirSync, unlinkSync } from 'fs';
import { join, extname, basename, resolve } from 'path';

const dir = resolve('public/images');
const files = readdirSync(dir);

console.log(`Target directory: ${dir}`);
console.log(`Found ${files.length} items. Starting batch conversion and cleanup...`);

for (const file of files) {
    const ext = extname(file).toLowerCase();
    if (['.jpg', '.jpeg', '.png'].includes(ext)) {
        const inputPath = join(dir, file);
        const outputPath = join(dir, basename(file, ext) + '.webp');

        console.log(`Converting: ${file} -> ${basename(file, ext)}.webp`);
        try {
            // Use -i and -o which are shorter and often more reliable in CLI wrappers
            execSync(`npx -y sharp-cli -i "${inputPath}" -o "${outputPath}"`, { stdio: 'inherit' });
            console.log(`  - Success. Deleting original: ${file}`);
            unlinkSync(inputPath);
        } catch (e) {
            console.error(`  - Failed: ${file}. Error: ${e.message}`);
        }
    }
}
console.log('--- Finished batch processing ---');
