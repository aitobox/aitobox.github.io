import assert from 'node:assert/strict';
import { brandInfo, softwareProjects, publications, mediaItems, socialLinks } from '../src/data/projects.ts';
import { ui } from '../src/i18n/ui.ts';

// 1. Verify Brand
assert.ok(brandInfo.name.includes('AIToBox'), 'Brand name must include AIToBox');
assert.equal(brandInfo.slogan, '汇聚智能，启发未来', 'Brand slogan must match requested text');

// 2. Verify Projects
assert.equal(softwareProjects.length, 6, 'Must have 6 software projects');
assert.deepEqual(
  softwareProjects.map(p => p.id),
  ['atb-cmder', 'atb-clone', 'atb-player', 'atb-office', 'atb-novel', 'atb-bard'],
  'Software projects order must place ATBPlayer and ATBOffice in the middle row'
);
const cmder = softwareProjects.find(p => p.id === 'atb-cmder');
assert.ok(cmder && cmder.github, 'ATBCmder must have github link');
assert.equal(cmder.url, 'https://cmder.aitobox.com/', 'ATBCmder website must be https://cmder.aitobox.com/');
assert.equal(cmder.github, 'https://github.com/aitobox/ATBCmder', 'ATBCmder github link must be https://github.com/aitobox/ATBCmder');
assert.equal(cmder.badge, 'Open Source', 'ATBCmder must be Open Source');
assert.equal(cmder.platform, 'macOS / Linux', 'ATBCmder platform must be macOS / Linux');

const clone = softwareProjects.find(p => p.id === 'atb-clone');
assert.ok(clone && clone.github, 'ATBClone must have github link');
assert.equal(clone.url, 'https://clone.aitobox.com', 'ATBClone website must be https://clone.aitobox.com');

const novel = softwareProjects.find(p => p.id === 'atb-novel');
assert.ok(novel && novel.github, 'ATBNovel must have github link');

const bard = softwareProjects.find(p => p.id === 'atb-bard');
assert.ok(bard && bard.github, 'ATBard must have github link');

const office = softwareProjects.find(p => p.id === 'atb-office');
assert.ok(office && office.github, 'ATBOffice must have github link');
assert.equal(office.url, 'https://office.aitobox.com', 'ATBOffice website must be https://office.aitobox.com');
assert.equal(office.badge, 'Open Source', 'ATBOffice must be Open Source');

const player = softwareProjects.find(p => p.id === 'atb-player');
assert.ok(player, 'ATBPlayer missing');
assert.equal(player.url, 'https://player.aitobox.com/', 'ATBPlayer website must be https://player.aitobox.com/');
assert.equal(player.github, undefined, 'ATBPlayer is commercial, must not have github source link');
assert.equal(player.badge, 'Commercial', 'ATBPlayer must be Commercial');

// 3. Verify Publications
assert.equal(publications.length, 2, 'Must have 2 publications');
assert.ok(publications.some(p => p.id === 'newsweekly'), 'newsweekly missing');
assert.ok(publications.some(p => p.id === 'atb-insight'), 'atb-insight missing');

// 4. Verify Media
assert.equal(mediaItems.length, 2, 'Must have 2 media items');
assert.ok(mediaItems.some(m => m.id === 'silicon-business-talk'), 'Silicon Business Talk missing');

// 5. Verify Social Links
assert.equal(socialLinks.length, 5, 'Must have 5 social links');
const platforms = socialLinks.map(s => s.platform);
['x', 'youtube', 'bilibili', 'zhihu', 'github'].forEach(p => {
  assert.ok(platforms.includes(p), `Missing platform ${p}`);
});

// 6. Verify i18n dictionary completeness
const zhKeys = Object.keys(ui.zh);
const enKeys = Object.keys(ui.en);
assert.equal(zhKeys.length, enKeys.length, 'zh and en UI keys must be identical in count');
zhKeys.forEach(key => {
  assert.ok(ui.en[key], `Missing en translation for key: ${key}`);
});

// 7. Verify getLocalizedPath
import { getLocalizedPath } from '../src/i18n/utils.ts';
assert.equal(getLocalizedPath('/', 'en'), '/en');
assert.equal(getLocalizedPath('/en', 'en'), '/en');
assert.equal(getLocalizedPath('/en/', 'en'), '/en/');
assert.equal(getLocalizedPath('/en', 'zh'), '/');
assert.equal(getLocalizedPath('/en/', 'zh'), '/');
assert.equal(getLocalizedPath('/en/about', 'zh'), '/about');
assert.equal(getLocalizedPath('/about', 'en'), '/en/about');
assert.equal(getLocalizedPath('/enterprise', 'zh'), '/enterprise');
assert.equal(getLocalizedPath('/enterprise', 'en'), '/en/enterprise');

console.log('✓ All data and i18n validations passed successfully!');
