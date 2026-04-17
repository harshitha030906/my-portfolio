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

files.forEach(file => {
    let content = fs.readFileSync(file, 'utf8');
    let newContent = content
        .replace(/--accent-cyan/g, '--accent-blue')
        .replace(/--accent-purple/g, '--accent-blue')
        .replace(/text-glow-cyan/g, 'text-glow-blue')
        .replace(/text-glow-purple/g, 'text-glow-blue');
    if (content !== newContent) {
        fs.writeFileSync(file, newContent, 'utf8');
        console.log('Updated', file);
    }
});
