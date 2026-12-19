// Run after npm run build to refresh the landing without replacing portal scripts.
const fs = require('node:fs');
const path = require('node:path');
const sass = require('sass');
const root = path.resolve(__dirname, '..');
const baseline = path.join(root, 'production-baseline');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const built = read('build/prod/index.html');
const sections = built.match(/<section id="app" class="nd-demo"[\s\S]*?(?=<section class="pricing container")/)?.[0];
if (!sections?.includes('id="downloads"')) throw Error('Build Nordel first');
const downloads = read('src/modules/downloads.js').replace(
  "const { getLanguage } = require('./i18n');",
  "const getLanguage = () => document.documentElement.lang.split('-')[0];"
);
const css = sass.compile(path.join(root, 'src/styles/pages/downloads.scss')).css;
const files = new Map();
for (const name of fs.readdirSync(baseline).filter(name => name.endsWith('.html'))) {
  let html = read('production-baseline/' + name)
    .replace('<html lang="en">', '<html lang="en" data-theme="dark">')
    .replace(/<button class="theme-toggle"[\s\S]*?<\/button>/g, '')
    .replace(/var t=null;try\{t=localStorage.getItem\('nordel-theme'\)[\s\S]*?d.setAttribute\('data-theme',t\);/,
      "try{localStorage.setItem('nordel-theme','dark')}catch(e){}d.setAttribute('data-theme','dark');");
  if (name === 'index.html') {
    const target = /<section [^>]*id="app"[^>]*>[\s\S]*?(?=<section class="pricing container")/;
    if (!target.test(html)) throw Error('Unexpected baseline layout');
    html = html.replace(target, () => sections);
    if (!html.includes('./nordel/showcase.css')) {
      html = html.replace('</head>', '<link rel="stylesheet" href="./nordel-downloads.css"><link rel="stylesheet" href="./nordel/showcase.css"></head>')
        .replace('</body>', '<script defer src="./nordel-downloads.js"></script><script defer src="./nordel/showcase.js"></script></body>');
    }
  }
  files.set(name, html);
}
fs.cpSync(path.join(root, 'src/assets/nordel'), path.join(baseline, 'nordel'), { recursive: true });
files.set('nordel/showcase.js', read('src/modules/app-preview.js'));
files.set('nordel-downloads.js', '(() => {\n' + downloads + '\n})();\n');
files.set('nordel-downloads.css', css + '\nmain > section#downloads.nd-downloads { width: min(1152px, calc(100% - 32px)); }\n');
for (const [name, content] of files) fs.writeFileSync(path.join(baseline, name), content);
fs.chmodSync(path.join(baseline, 'nordel/showcase.css'), 0o644);
