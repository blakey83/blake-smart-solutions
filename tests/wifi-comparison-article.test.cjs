/* eslint-disable @typescript-eslint/no-require-imports -- Validate approved editorial copy against the implementation. */
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const ts = require('typescript');
const root = path.join(__dirname, '..');
function load(file) {
  const exports = {};
  vm.runInNewContext(ts.transpileModule(fs.readFileSync(path.join(root, file), 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS } }).outputText, { exports });
  return exports;
}
const article = load('src/content/articles/wifi/meshWifiComparison.ts').meshWifiComparisonContent;
function normalise(text) {
  return text.replace(/<!--[^]*?-->/g, '').replace(/^\|[ :|-]+\|\s*$/gm, '')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*/g, '')
    .replace(/^#{1,3} /gm, '').replace(/^- /gm, '').replace(/\|/g, ' ').replace(/\s+/g, ' ').trim();
}
function blocks(items) {
  return items.flatMap(item => ['diagram', 'photo'].includes(item.kind) ? [] : item.kind === 'list' ? item.items : item.kind === 'table' ? [item.columns.join(' '), ...item.rows.map(row => row.join(' '))] : item.text);
}
test('preserves every word of the approved editorial copy, including ordering, lists, table and nine FAQs', () => {
  const implemented = [article.title, ...article.intro, 'The Quick Answer', ...blocks(article.quickAnswer),
    ...article.sections.flatMap(section => [section.title, ...blocks(section.blocks)]), 'Frequently Asked Questions',
    ...article.faqs.flatMap(faq => [faq.question, ...faq.paragraphs]), article.conclusion.title, ...blocks(article.conclusion.blocks)].join('\n');
  const approved = fs.readFileSync(path.join(root, 'docs/articles/mesh-wifi-comparison/approved-source.md'), 'utf8');
  assert.equal(normalise(implemented), normalise(approved));
  assert.equal(article.faqs.length, 9);
});
test('diagrams are placed before the specified subsections and have local, self-contained accessible assets', () => {
  const expected = {
    'wifi-extender.svg': 'When Does a Wi-Fi Extender Make Sense?',
    'wireless-mesh.svg': 'Is Adding More Mesh Nodes Always Better?',
    'hardwired-access-points.svg': 'What About Power?',
  };
  let count = 0;
  for (const section of article.sections) for (let i = 0; i < section.blocks.length; i++) {
    const block = section.blocks[i];
    if (block.kind !== 'diagram') continue;
    count++;
    assert.equal(section.blocks[i + 1].text, expected[path.basename(block.src)]);
    assert.ok(block.alt && block.caption);
    const svg = fs.readFileSync(path.join(root, 'public', block.src), 'utf8');
    assert.match(svg, /viewBox="0 0 960 520"/);
    assert.doesNotMatch(svg, /<script|<image|(?:href|src)=["']https?:\/\//);
  }
  assert.equal(count, 3);
});
test('new Wi-Fi campaigns use distinct genuine library photographs and the approved service destination', () => {
  const ads = load('src/content/articles/advertisements.ts').articleAdvertisements;
  assert.notEqual(ads.wifiInstallation.image.src, ads.wifiAssessment.image.src);
  for (const ad of [ads.wifiInstallation, ads.wifiAssessment]) {
    assert.equal(ad.href, '/wifi-solutions-perth');
    assert.ok(fs.existsSync(path.join(root, 'public', ad.image.src)));
    assert.equal(ad.pricing, undefined);
  }
});

test('supplied photographs and redacted heatmap are placed in their relevant sections without cropping dimensions', () => {
  const expected = {
    'how-do-hardwired-access-points-work': 'wired-ceiling-access-point.jpg',
    'can-you-hardwire-a-mesh-wi-fi-system': 'deco-x55-home.jpeg',
    'is-a-professional-wi-fi-assessment-worth-it': 'wifi-survey-heatmap-redacted.png',
  };
  for (const [id, filename] of Object.entries(expected)) {
    const section = article.sections.find(section => section.id === id);
    const photos = section.blocks.filter(block => block.kind === 'photo');
    assert.equal(photos.length, 1);
    assert.equal(path.basename(photos[0].src), filename);
    assert.ok(photos[0].width > 0 && photos[0].height > 0);
    assert.ok(fs.existsSync(path.join(root, 'public', photos[0].src)));
  }
});
