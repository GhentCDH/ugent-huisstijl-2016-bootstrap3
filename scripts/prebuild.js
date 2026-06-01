#!/usr/bin/env node
// Copies vendor JS/fonts and generates main.min.js + minified bootstrap components.
// Runs before `vite build` via the `prebuild` npm hook.

const { cpSync, mkdirSync, readFileSync, writeFileSync } = require('fs')
const esbuild = require('esbuild')

mkdirSync('static/js/vendor/locale', { recursive: true })
mkdirSync('static/fonts/bootstrap', { recursive: true })
mkdirSync('static/fonts/font-awesome', { recursive: true })

// --- Fonts ---
cpSync('node_modules/bootstrap-sass/assets/fonts/bootstrap', 'static/fonts/bootstrap', { recursive: true })
cpSync('node_modules/font-awesome-4/fonts', 'static/fonts/font-awesome', { recursive: true })

// --- Vendor JS (pre-minified copies) ---
const vendorCopies = [
  ['node_modules/jquery/dist/jquery.min.js',                                           'static/js/vendor/jquery.min.js'],
  ['node_modules/jquery/dist/jquery.min.map',                                          'static/js/vendor/jquery.min.map'],
  ['node_modules/jquery-migrate/dist/jquery-migrate.min.js',                          'static/js/vendor/jquery-migrate.min.js'],
  ['node_modules/bootstrap-sass/assets/javascripts/bootstrap.min.js',                 'static/js/vendor/bootstrap.min.js'],
  ['node_modules/bootstrap-select/dist/js/bootstrap-select.min.js',                   'static/js/vendor/bootstrap-select.min.js'],
  ['node_modules/bootstrap-select/dist/js/bootstrap-select.js.map',                   'static/js/vendor/bootstrap-select.js.map'],
  ['node_modules/eonasdan-bootstrap-datetimepicker/build/js/bootstrap-datetimepicker.min.js', 'static/js/vendor/bootstrap-datetimepicker.min.js'],
  ['node_modules/moment/min/moment.min.js',                                            'static/js/vendor/moment.min.js'],
  ['node_modules/smooth-scroll/dist/smooth-scroll.min.js',                            'static/js/vendor/smooth-scroll.min.js'],
  ['node_modules/tocbot/dist/tocbot.min.js',                                          'static/js/vendor/tocbot.min.js'],
]
for (const [src, dest] of vendorCopies) cpSync(src, dest)

// --- Bootstrap components + moment locale (minify from source) ---
const toMinify = [
  ['node_modules/bootstrap-sass/assets/javascripts/bootstrap/collapse.js', 'static/js/vendor/collapse.min.js'],
  ['node_modules/bootstrap-sass/assets/javascripts/bootstrap/modal.js',    'static/js/vendor/modal.min.js'],
  ['node_modules/bootstrap-sass/assets/javascripts/bootstrap/alert.js',    'static/js/vendor/alert.min.js'],
  ['node_modules/moment/locale/nl.js',                                      'static/js/vendor/locale/nl.min.js'],
]
for (const [src, dest] of toMinify) {
  esbuild.buildSync({ entryPoints: [src], outfile: dest, bundle: false, minify: true, platform: 'browser' })
}

// --- main.min.js (custom code only, no vendor bundling; vendors loaded as globals) ---
const customCode = readFileSync('js/jquery.inlinesvg.js', 'utf8') + '\n' + readFileSync('js/main.js', 'utf8')
const { code } = esbuild.transformSync(customCode, { minify: true, platform: 'browser' })
writeFileSync('static/js/main.min.js', code)

console.log('Pre-build: assets copied, components minified, main.min.js written.')
