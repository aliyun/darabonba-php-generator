'use strict';

const assert = require('assert');
const fs = require('fs');
const path = require('path');
const DSL = require('@darabonba/parser');
const Generator = require('../lib/generator');

describe('POP ECS DescribeRegions', function () {
  it('keeps the caller endpoint when Config comes from the OpenApiUtil export', function () {
    const pkgDir = path.join(__dirname, 'fixtures/pop-ecs');
    const pkg = JSON.parse(fs.readFileSync(path.join(pkgDir, 'Teafile'), 'utf8'));
    const main = path.join(pkgDir, pkg.main);
    const ast = DSL.parse(fs.readFileSync(main, 'utf8'), main);
    const outputDir = path.join(__dirname, 'output/pop-ecs');
    const generator = new Generator({ pkgDir, outputDir, ...pkg, ...pkg.php });
    generator.visit(ast);

    const file = 'src/Ecs.php';
    const actual = fs.readFileSync(path.join(outputDir, file), 'utf8');
    const expected = fs.readFileSync(path.join(__dirname, 'expected/pop-ecs', file), 'utf8');
    assert.strictEqual(actual.replace(/[ \t]+$/gm, '').trimEnd(), expected.trimEnd(), file);
  });
});
