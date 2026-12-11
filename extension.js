// Qbit Toolkit for VS Code: a launcher. It holds no scripts and sends nothing anywhere.
// Each command opens the matching page on tryqbit.com in your browser, where the work scripts
// are shown and downloaded after a free sign-in.
const vscode = require('vscode');
const DATA = require('./topics.json');
const SITE = 'https://www.tryqbit.com/';
const UTM = 'utm_source=vscode&utm_medium=extension&utm_campaign=qbit_toolkit';

function open(path) { return vscode.env.openExternal(vscode.Uri.parse(SITE + path + (path.indexOf('?') >= 0 ? '&' : '?') + UTM)); }

async function pickTopic(placeHolder) {
  const items = DATA.topics.map(function (t) { return { label: t.name, description: t.ts.length + ' guides', detail: t.ts.join(' · '), t: t }; });
  const pick = await vscode.window.showQuickPick(items, { placeHolder: placeHolder, matchOnDetail: true });
  return pick ? pick.t : null;
}

async function scripts() {
  const t = await pickTopic('Which work scripts do you need? (signed-in download on tryqbit.com)');
  if (t) open('toolkit.html?t=' + t.id);
  return t ? t.id : null;
}

async function troubleshoot() {
  const t = await pickTopic('Which area is the problem in?');
  if (t) open('toolkit.html?t=' + t.id);
  return t ? t.id : null;
}

async function lab() {
  const items = DATA.topics.map(function (t) { return { label: t.name, description: t.lab, t: t }; });
  const pick = await vscode.window.showQuickPick(items, { placeHolder: 'Practise first, with no risk' });
  if (pick) open(pick.t.lab);
  return pick ? pick.t.lab : null;
}

function activate(context) {
  context.subscriptions.push(
    vscode.commands.registerCommand('qbit.scripts', scripts),
    vscode.commands.registerCommand('qbit.troubleshoot', troubleshoot),
    vscode.commands.registerCommand('qbit.rca', function () { return open('telecom-rca.html'); }),
    vscode.commands.registerCommand('qbit.starter', function () { return open('devops-starters.html'); }),
    vscode.commands.registerCommand('qbit.lab', lab)
  );
}
function deactivate() {}
module.exports = { activate: activate, deactivate: deactivate };
