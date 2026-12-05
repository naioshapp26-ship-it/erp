'use strict';

const fs = require('fs');
const path = require('path');
const assert = require('assert');

const root = __dirname;
const files = {
  js: path.join(root, 'newhome/voice-guide.js'),
  css: path.join(root, 'newhome/voice-guide.css'),
  html: path.join(root, 'newhome/index.html')
};

const js = fs.readFileSync(files.js, 'utf8');
const css = fs.readFileSync(files.css, 'utf8');
const html = fs.readFileSync(files.html, 'utf8');

assert.ok(js.includes('speechSynthesis'), 'voice-guide.js should use speechSynthesis');
assert.ok(js.includes('ar-SA'), 'should include formal Arabic locale');
assert.ok(js.includes('ar-EG'), 'should include Egyptian dialect');
assert.ok(js.includes("'en'"), 'should include English language');
assert.ok(js.includes("'ur'"), 'should include Urdu language');
assert.ok(js.includes('rate'), 'should include speech rate control');
assert.ok(js.includes('الدليل الصوتي'), 'should include Arabic UI label');

assert.ok(css.includes('.hero-voice-guide-btn'), 'css should style hero button');
assert.ok(css.includes('.voice-guide-panel'), 'css should style panel');

assert.ok(html.includes('hero-voice-guide-btn'), 'homepage should include hero voice guide button');
assert.ok(html.includes('voice-guide-fab'), 'homepage should include floating voice guide icon');
assert.ok(html.includes('/newhome/voice-guide.css'), 'homepage should load voice-guide.css');
assert.ok(html.includes('/newhome/voice-guide.js'), 'homepage should load voice-guide.js');

console.log('voice-guide checks passed');
