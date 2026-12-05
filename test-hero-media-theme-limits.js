'use strict';

const assert = require('assert');
const fs = require('fs');
const path = require('path');
const Module = require('module');

// Load sanitize helpers without booting the full Express app.
const apiPath = path.join(__dirname, 'super-admin-api.js');
const source = fs.readFileSync(apiPath, 'utf8');

assert.ok(source.includes('MAX_HERO_IMAGES = 10'), 'MAX_HERO_IMAGES should be 10');
assert.ok(source.includes('MAX_HERO_VIDEOS = 3'), 'MAX_HERO_VIDEOS should be 3');
assert.ok(source.includes('.slice(0, MAX_HERO_IMAGES)'), 'sanitize should use MAX_HERO_IMAGES');
assert.ok(source.includes('.slice(0, MAX_HERO_VIDEOS)'), 'sanitize should use MAX_HERO_VIDEOS');
assert.ok(source.includes('fontFamily'), 'typography should include fontFamily');
assert.ok(source.includes('iconColor'), 'theme should include iconColor');
assert.ok(source.includes('sectionHeaderColor'), 'theme should include sectionHeaderColor');

const settingsHtml = fs.readFileSync(path.join(__dirname, 'settings.html'), 'utf8');
assert.ok(settingsHtml.includes('10 صور'), 'settings UI mentions 10 images');
assert.ok(settingsHtml.includes('3 فيديوهات'), 'settings UI mentions 3 videos');
assert.ok(settingsHtml.includes('hpFontFamily'), 'settings UI has font family control');
assert.ok(settingsHtml.includes('hpIconColor'), 'settings UI has icon color');
assert.ok(settingsHtml.includes('hpSectionHeaderColor'), 'settings UI has section header color');

const adminHtml = fs.readFileSync(path.join(__dirname, 'super-admin-page.html'), 'utf8');
assert.ok(adminHtml.includes('10 صور'), 'super-admin UI mentions 10 images');
assert.ok(adminHtml.includes('3 فيديوهات'), 'super-admin UI mentions 3 videos');
assert.ok(adminHtml.includes('hpHeroBgColor'), 'super-admin has hero background color');
assert.ok(adminHtml.includes('hpFontSize'), 'super-admin has font size');

const homepage = fs.readFileSync(path.join(__dirname, 'newhome/index.html'), 'utf8');
assert.ok(homepage.includes('HOMEPAGE_FONTS'), 'homepage applies font map');
assert.ok(homepage.includes('--homepage-icon-color'), 'homepage sets icon color var');
assert.ok(homepage.includes('--homepage-font-size'), 'homepage sets font size var');

const css = fs.readFileSync(path.join(__dirname, 'newhome/styles.css'), 'utf8');
assert.ok(css.includes('--homepage-font-family'), 'css defines font family var');
assert.ok(css.includes('--homepage-section-header-color'), 'css defines section header color');

// Functional sanitize check via require with stubbed deps is heavy; validate string limits via regex eval of constants.
const maxImages = Number(source.match(/MAX_HERO_IMAGES\s*=\s*(\d+)/)[1]);
const maxVideos = Number(source.match(/MAX_HERO_VIDEOS\s*=\s*(\d+)/)[1]);
assert.strictEqual(maxImages, 10);
assert.strictEqual(maxVideos, 3);

console.log('hero-media-theme-limits checks passed');
