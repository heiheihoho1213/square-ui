const fs = require('fs');
const path = require('path');
const sass = require('node-sass');
const shell = require('shelljs');
const chalk = require('chalk');

const SRC_FOLDER = 'projects/ui';
const STYLE_DIR = process.argv[2] || 'publish/styles/';

shell.echo(chalk.green(`Styles`));
// Build sass
const indexFile = `${SRC_FOLDER}/styles/theme.sass`;
const cssStr = buildSass(null, indexFile);
shell.mkdir(`-p`, `${STYLE_DIR}`);
fs.writeFileSync(`${STYLE_DIR}/theme.css`, cssStr);
// Move util
['util', 'mixins', 'variables'].forEach((sassFile) => {
  shell.cp(`-Rf`, `${SRC_FOLDER}/styles/${sassFile}.sass`, `${STYLE_DIR}`);
});

function buildSass(content, sourceFile) {
  try {
    const result = sass.renderSync({
      data: content,
      file: sourceFile,
      indentedSyntax: true,
      importer: function(url, prev, done) {
        if (url[0] === '~') {
          return tildeImport(url.slice(1));
        }

        return {file: url};
      }
    });
    return result.css.toString()
  } catch (e) {
    console.error('\x1b[41m');
    console.error('at ' + sourceFile + ':' + e.line + ":" + e.column);
    console.error(e.formatted);
    console.error('\x1b[0m');
    return "";
  }
}

function tildeImport(targetUrl) {
  var packageRoot = path.join(__dirname, '..');
  var filePath = path.resolve(packageRoot, 'node_modules', targetUrl);

  if (!fs.existsSync(path.dirname(filePath))) {
    throw Error('style file not exists', url, filePath);
  }
  return {
    file: filePath,
    contents: fs.readFileSync(filePath, 'utf-8'),
  }
}
