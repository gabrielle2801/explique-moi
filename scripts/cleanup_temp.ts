
import fs from 'fs';
import path from 'path';

const FILES_TO_DELETE = [
    'scripts/audit_animaux_ts.ts',
    'scripts/generate_animaux_chunks.ts',
    'scripts/cleanup_animaux.ts',
    'scripts/analyze_animaux_balance.ts',
    'scripts/analyze_animaux_v2.ts',
    'scripts/transform_animaux_data.ts',
    'analysis_output.txt'
];

FILES_TO_DELETE.forEach(file => {
    const filePath = path.resolve(__dirname, '../' + file);
    if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
        console.log(`Deleted ${file}`);
    }
});
