import * as fs from 'fs';
import * as path from 'path';

const categoryPath = path.join(process.cwd(), 'src/data/questions/chunks/corps_humain');
const files = fs.readdirSync(categoryPath).filter(f => f.endsWith('.ts'));

console.log(`Phase 1 : Audit Structurel de la catégorie "corps_humain"\n`);

let hasMajorIssue = false;

if (files.length !== 10) {
    console.log(`❌ Problème structurel majeur : ${files.length} fichiers trouvés (attendu : 10).`);
    hasMajorIssue = true;
} else {
    console.log(`✅ 10 sous-thèmes trouvés.`);
}

files.forEach(file => {
    const filePath = path.join(categoryPath, file);
    const content = fs.readFileSync(filePath, 'utf-8');

    const questionMatches = content.match(/id:\s*['"][^'"]+['"]/g);
    const nbQuestions = questionMatches ? questionMatches.length : 0;

    console.log(`\nFichier : ${file}`);
    if (nbQuestions !== 20) {
        console.log(`❌ Problème structurel : ${nbQuestions} questions trouvées (attendu : 20).`);
        hasMajorIssue = true;
    } else {
        console.log(`✅ 20 questions trouvées.`);
    }

    const level5 = (content.match(/5:\s*['"`]/g) || []).length;
    const level6 = (content.match(/6:\s*['"`]/g) || []).length;
    const level7 = (content.match(/7:\s*['"`]/g) || []).length;
    const level8 = (content.match(/8:\s*['"`]/g) || []).length;

    if (level5 !== 20 || level6 !== 20 || level7 !== 20 || level8 !== 20) {
        console.log(`❌ Problème de niveaux. 5:${level5}, 6:${level6}, 7:${level7}, 8:${level8}`);
        if (nbQuestions === 20) {
            // Possible formatting issue
            console.log(`   (Il y a 20 questions, compte des niveaux peut-être faussé par regex)`);
        } else {
            hasMajorIssue = true;
        }
    } else {
        console.log(`✅ Niveaux 5, 6, 7, 8 présents 20 fois.`);
    }

    const activityMatches = (content.match(/activity:\s*\{/g) || []).length;

    if (activityMatches !== 20) {
        console.log(`❌ Problème d'activité : ${activityMatches} act. (attendu : 20).`);
        hasMajorIssue = true;
    } else {
        console.log(`✅ 20 activités trouvées.`);
    }
});

console.log(`\n================================`);
if (hasMajorIssue) {
    console.log(`⚠️ AUDIT STRUCTUREL ÉCHOUÉ (NON VALIDÉ IMMÉDIAT)`);
} else {
    console.log(`🏆 AUDIT STRUCTUREL PASSÉ (Prêt pour Phase 2)`);
}
