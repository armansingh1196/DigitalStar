const fs = require('fs');
const path = require('path');

const sectionsDir = path.join(__dirname, 'src/components/sections');
const files = fs.readdirSync(sectionsDir).filter(f => f.endsWith('.tsx'));

files.forEach(file => {
  const filePath = path.join(sectionsDir, file);
  let content = fs.readFileSync(filePath, 'utf8');
  let original = content;

  // Match classNames that end with relative z-10 (or text-center) but don't have w-full
  content = content.replace(/className="(max-w-[a-z0-9]+ mx-auto px-6 lg:px-8 relative z-10)"/g, 'className="$1 w-full"');
  content = content.replace(/className="(max-w-[a-z0-9]+ mx-auto px-6 lg:px-8 relative z-10 text-center)"/g, 'className="$1 text-center w-full"');

  if (original !== content) {
    fs.writeFileSync(filePath, content);
    console.log('Fixed', file);
  }
});
