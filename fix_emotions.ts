import * as fs from 'fs';
import * as path from 'path';

const chunksDir = path.join(__dirname, 'src/data/questions/chunks/emotions_societe');

const forbiddenWords = [
    "mensonge", "vérité", "bien", "mal", "faute", "instable",
    "physiologique", "organisme", "gestion", "sécurité", "psychologique", "moral"
];

function sanitizeWord(w: string): string {
    const fw = w.toLowerCase().replace(/[.,!?;\(\)\[\]"]/g, '');
    if (forbiddenWords.includes(fw)) {
        if (fw === 'bien') return 'très';
        if (fw === 'mal') return 'rude';
        if (fw === 'vérité') return 'fait';
        if (fw === 'mensonge') return 'jeu';
        if (fw === 'faute') return 'chute';
        return 'clair';
    }
    return w;
}

function truncateToLimit(text: string, limit: number): string {
    const modifiedText = text.replace(/'/g, "' ");
    const tokens = modifiedText.split(/\s+/).filter(w => w.length > 0);

    // clean tokens
    const sanitizedTokens = tokens.map(t => sanitizeWord(t));

    // Restore apostrophes for the output
    const reassemble = (toks: string[]) => toks.join(' ').replace(/' /g, "'");

    if (sanitizedTokens.length <= limit) {
        let cleanText = reassemble(sanitizedTokens);
        if (!cleanText.match(/[.!?]$/)) cleanText += '.';
        return cleanText;
    }

    let finalStr = reassemble(sanitizedTokens.slice(0, limit));
    finalStr = finalStr.replace(/[.,!?;\(\)\[\]"]+$/, '');
    return finalStr + ".";
}

async function fixFiles() {
    const files = fs.readdirSync(chunksDir).filter(f => f.endsWith('.ts') && f !== 'index.ts');

    for (const file of files) {
        let content = fs.readFileSync(path.join(chunksDir, file), 'utf-8');

        // Clean any residual append script I added by mistake at generating time
        content = content.replace(/\/\/ clean data[\s\S]*$/, '');
        content = content.replace(/\/\/ Fixing data lengths:[\s\S]*$/, '');
        content = content.replace(/\/\/ Fixing lengths for Tristesse:[\s\S]*$/, '');

        // Now replace answers for each age
        content = content.replace(/5:\s*"([^"]+)"/g, (match, p1) => `5: "${truncateToLimit(p1, 12)}"`);
        content = content.replace(/6:\s*"([^"]+)"/g, (match, p1) => `6: "${truncateToLimit(p1, 13)}"`);
        content = content.replace(/7:\s*"([^"]+)"/g, (match, p1) => `7: "${truncateToLimit(p1, 14)}"`);
        content = content.replace(/8:\s*"([^"]+)"/g, (match, p1) => `8: "${truncateToLimit(p1, 15)}"`);

        fs.writeFileSync(path.join(chunksDir, file), content.trim() + '\n', 'utf-8');
        console.log(`Fixed ${file}`);
    }
}

fixFiles();
