import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { getSkillProficiency, SKILL_PERCENTAGES } from './skillProficiency';
import { getExternalLinkProps, isValidHttpUrl } from './projectLinks';

test('every skill in PORTFOLIO_DATA has deterministic proficiency percentage and detail', () => {
  for (const category of PORTFOLIO_DATA.skills) {
    for (const skill of category.skills) {
      assert.ok(
        SKILL_PERCENTAGES[skill] !== undefined,
        `Missing explicit proficiency percentage for ${skill}`
      );
      const info = getSkillProficiency(skill);
      assert.ok(info.percentage >= 70 && info.percentage <= 100);
      assert.ok(info.level.length > 0);
      assert.ok(info.detail.length > 10);
    }
  }
});

test('every public project has valid live site and GitHub external link props', () => {
  for (const project of PORTFOLIO_DATA.projects) {
    if (project.isPrivateRepo) continue;
    assert.equal(isValidHttpUrl(project.url), true, `Invalid live URL for ${project.id}`);
    assert.equal(isValidHttpUrl(project.githubUrl), true, `Invalid GitHub URL for ${project.id}`);
    const linkProps = getExternalLinkProps(project.url);
    assert.equal(linkProps.href, project.url);
    assert.equal(linkProps.target, '_blank');
    assert.equal(linkProps.rel, 'noopener noreferrer');
  }
});

test('getExternalLinkProps falls back safely for malformed URLs', () => {
  const fallback = getExternalLinkProps('javascript:alert(1)');
  assert.equal(fallback.href, 'https://sednium.com');
  assert.equal(fallback.target, '_blank');
  assert.equal(fallback.rel, 'noopener noreferrer');
});

test('portfolio copy prominently anchors Loid with Ankush Das and Sednium Technologies', () => {
  assert.match(PORTFOLIO_DATA.personal.bio, /\bLoid\b/);
  assert.match(PORTFOLIO_DATA.personal.bio, /Ankush Das/);
  assert.match(PORTFOLIO_DATA.personal.bio, /Sednium Technologies/);
  assert.match(PORTFOLIO_DATA.about.paragraphs[0], /\bLoid\b/);
  assert.match(PORTFOLIO_DATA.about.paragraphs[0], /Sednium Technologies/);
  assert.match(PORTFOLIO_DATA.about.paragraphs[2], /OnyxChat/);
  assert.match(PORTFOLIO_DATA.about.paragraphs[2], /Kryptonide/);
  assert.match(PORTFOLIO_DATA.about.paragraphs[2], /Sednicon/);
});

test('portfolio data excludes legacy organization label and unreleased projects', () => {
  const serialized = JSON.stringify(PORTFOLIO_DATA);
  for (const forbidden of ['Sednium Systems', 'TerraVox', 'Sednium Drive', 'Sednium Iris', 'PayLink']) {
    assert.equal(serialized.includes(forbidden), false, `Unexpected forbidden term: ${forbidden}`);
  }
});

test('Kryptonide project card uses lowercase ide branding', () => {
  const kryptonide = PORTFOLIO_DATA.projects.find((p) => p.id === 'kryptonide');
  assert.ok(kryptonide);
  assert.equal(kryptonide.name, 'Kryptonide');
  assert.match(kryptonide.description, /\bKryptonide\b/);
  assert.equal(kryptonide.description.includes('KryptonIDE'), false);
});

test('index.html JSON-LD validates ProfilePage mainEntity without mainEntityOfPage', () => {
  const html = fs.readFileSync(path.resolve(process.cwd(), 'index.html'), 'utf8');
  const matches = [...html.matchAll(/<script type="application\/ld\+json">\s*([\s\S]*?)\s*<\/script>/g)];
  assert.equal(matches.length, 1, 'Expected a single unified JSON-LD script block');

  const rawJson = matches[0][1];
  assert.equal(rawJson.includes('mainEntityOfPage'), false, 'JSON-LD must not include unrecognised mainEntityOfPage');

  const parsed = JSON.parse(rawJson) as { '@graph': Array<Record<string, unknown>> };
  assert.ok(Array.isArray(parsed['@graph']), 'Expected @graph array');

  const profilePage = parsed['@graph'].find((node) => node['@type'] === 'ProfilePage');
  assert.ok(profilePage, 'ProfilePage node is required');

  const mainEntity = profilePage.mainEntity as Record<string, unknown> | undefined;
  assert.ok(mainEntity, 'ProfilePage must contain inline mainEntity');
  assert.equal(mainEntity['@type'], 'Person');
  assert.equal(mainEntity.name, 'Ankush Das');
  assert.equal(mainEntity['@id'], 'https://loid.sednium.com/#person');
  assert.equal('mainEntityOfPage' in mainEntity, false);
});
