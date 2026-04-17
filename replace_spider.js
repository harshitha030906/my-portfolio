import fs from 'fs';
import path from 'path';

function walk(dir) {
    let results = [];
    const list = fs.readdirSync(dir);
    list.forEach(file => {
        file = path.join(dir, file);
        const stat = fs.statSync(file);
        if (stat && stat.isDirectory()) { 
            results = results.concat(walk(file));
        } else { 
            if(file.endsWith('.js') || file.endsWith('.jsx') || file.endsWith('.css')) results.push(file);
        }
    });
    return results;
}

const files = walk('c:/Users/HARSHITHA/OneDrive/Desktop/Harshitha-portfolio/harshitha-portfolio/src');

let count = 0;
files.forEach(file => {
    let content = fs.readFileSync(file, 'utf8');
    let newContent = content
        .replace(/--accent-pink/g, '--accent-red')
        .replace(/text-glow-pink/g, 'text-glow-red')
        .replace(/rgba\(236, 72, 153/g, 'rgba(229, 9, 20') // Replace pink rgb with red rgb
        .replace(/background: 'var\(--glass-bg\)'/g, 'background: \'var(--glass-bg)\'') // just in case
        
    // Let's add secondary accent-blue to some places specifically, like hover states for links:
    if (file.endsWith('Projects.jsx')) {
        newContent = newContent.replace(/linear-gradient\(90deg, var\(--accent-red\), var\(--accent-red\)\)/g, 'linear-gradient(90deg, var(--accent-red), var(--accent-blue))');
    }
    if (file.endsWith('SectionHeader.jsx')) {
        newContent = newContent.replace(/linear-gradient\(90deg, var\(--accent-red\), var\(--accent-red\)\)/g, 'linear-gradient(90deg, var(--accent-red), var(--accent-blue))');
    }

    if (content !== newContent) {
        fs.writeFileSync(file, newContent, 'utf8');
        console.log('Updated', file);
        count++;
    }
});
console.log('Total files updated:', count);
