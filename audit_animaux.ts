import * as fs from 'fs';
import * as path from 'path';

const categoryPath = path.join(process.cwd(), 'src/data/questions/chunks/animaux');
const files = fs.readdirSync(categoryPath).filter(f => f.endsWith('.ts'));

console.log(`Phase 1 : Audit Structurel de la catégorie "animaux"\n`);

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
  
  // Extraire les objets QuestionItem (très basique via regex ou parsing astucieux)
  // Plutôt que d'importer (car cela nécessiterait d'exécuter tous les fichiers liés), on va compter les occurrences de certaines clés.
  const questionMatches = content.match(/id:\s*['"][^'"]+['"]/g);
  const nbQuestions = questionMatches ? questionMatches.length : 0;
  
  console.log(`\nFichier : ${file}`);
  if (nbQuestions !== 20) {
    console.log(`❌ Problème structurel : ${nbQuestions} questions trouvées (attendu : 20).`);
    hasMajorIssue = true;
  } else {
    console.log(`✅ 20 questions trouvées.`);
  }

  // Vérifier les niveaux : 5, 6, 7, 8
  const level5 = (content.match(/level:\s*5/g) || []).length;
  const level6 = (content.match(/level:\s*6/g) || []).length;
  const level7 = (content.match(/level:\s*7/g) || []).length;
  const level8 = (content.match(/level:\s*8/g) || []).length;
  
  if (level5 !== 20 || level6 !== 20 || level7 !== 20 || level8 !== 20) {
    console.log(`❌ Problème de niveaux. Niveaux 5: ${level5}, 6: ${level6}, 7: ${level7}, 8: ${level8} (attendu : 20 pour chaque)`);
    hasMajorIssue = true;
  } else {
    console.log(`✅ Niveaux de réponse complets (20 niveaux 5, 6, 7, 8).`);
  }

  // Vérifier la présence d'activité (au moins 20 activités 'title:', 'description:')
  const activityTitleMatches = (content.match(/title:\s*['"]/g) || []).length;
  // Note: il peut y avoir d'autres 'title' donc on reste prudent, mais au moins vérifier 'activity:'
  const activityMatches = (content.match(/activity:\s*\{/g) || []).length;
  
  if (activityMatches !== 20) {
    console.log(`❌ Problème d'activité : ${activityMatches} activités trouvées (attendu : 20).`);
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
