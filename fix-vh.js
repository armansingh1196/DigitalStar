const fs = require('fs');
const path = require('path');

const sectionsDir = path.join(__dirname, 'src/components/sections');
const files = fs.readdirSync(sectionsDir).filter(f => f.endsWith('.tsx'));
files.push('../../app/page.tsx');

files.forEach(file => {
  const filePath = path.join(sectionsDir, file);
  if (!fs.existsSync(filePath)) return;
  let content = fs.readFileSync(filePath, 'utf8');
  let original = content;

  content = content.replace(/min-h-screen/g, 'min-h-[100dvh]');

  if (original !== content) {
    fs.writeFileSync(filePath, content);
    console.log('Fixed', file);
  }
});
