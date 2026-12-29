'use strict';

const path = require('path');
const fs = require('fs');
const assert = require('assert');

const DSL = require('@darabonba/parser');

let Generator = require('../lib/generator');

function removeDirectory(directory) {
  if (!fs.existsSync(directory)) {
    return;
  }
  for (const name of fs.readdirSync(directory)) {
    const entry = path.join(directory, name);
    if (fs.lstatSync(entry).isDirectory()) {
      removeDirectory(entry);
    } else {
      fs.unlinkSync(entry);
    }
  }
  fs.rmdirSync(directory);
}

function compareDirectories(expectedDir, outputDir) {
  const expectedFiles = fs.readdirSync(expectedDir);
  const outputFiles = fs.readdirSync(outputDir);
  for (let fileName of expectedFiles) {
    if (!outputFiles.includes(fileName)) {
      assert.ok(false);
    }
    const expectedPath = path.join(outputDir, fileName);
    const actualPath = path.join(expectedDir, fileName);
    const expectedStat = fs.statSync(expectedPath);
    const actualStat = fs.statSync(actualPath);

    // 如果两个文件都是文件夹，则递归进行比较
    if (expectedStat.isDirectory() && actualStat.isDirectory()) {
      compareDirectories(expectedPath, actualPath);
    }
    // 如果是文件，则比较文件内容
    else if (expectedStat.isFile() && actualStat.isFile()) {
      const expectedContent = fs.readFileSync(expectedPath, 'utf8');
      const acutalContent = fs.readFileSync(actualPath, 'utf8');

      assert.deepStrictEqual(expectedContent, acutalContent);
    }
  }
}

function generate(mainFilePath, outputDir, pkgInfo = {}, inputDsl) {
  const php = pkgInfo.php || {
    package: 'Dara.PHP.Tests',
    clientName: 'Client',
    modelDirName: 'Models'
  };
  const generator = new Generator({
    outputDir,
    ...php,
    ...pkgInfo
  });
  const dsl = inputDsl || fs.readFileSync(mainFilePath, 'utf8');
  const ast = DSL.parse(dsl, mainFilePath);
  generator.visit(ast);
  return fs.readFileSync(path.join(outputDir, 'src/Client.php'), 'utf8');
}

function check(mainFilePath, outputDir, expectedPath, pkgInfo = {}) {
  const php =  pkgInfo.php || {
    package: 'Dara.PHP.Tests',
    clientName: 'Client',
    modelDirName: 'Models'
  };
  const generator = new Generator({
    outputDir,
    ...php,
    ...pkgInfo
  });

  const dsl = fs.readFileSync(mainFilePath, 'utf8');
  const ast = DSL.parse(dsl, mainFilePath);
  generator.visit(ast);
  if(!pkgInfo.allCheck) {
    outputDir = path.join(outputDir , 'src');
  }
  compareDirectories(expectedPath, outputDir);
}

describe('new Generator', function() {
  it('must pass in outputDir', function () {
    assert.throws(function () {
      new Generator({});
    }, function(err) {
      assert.deepStrictEqual(err.message, '`option.outputDir` should not empty');
      return true;
    });
  });

  it('empty module should ok', function () {
    const outputDir = path.join(__dirname, 'output/empty');
    const mainFilePath = path.join(__dirname, 'fixtures/empty/main.dara');
    check(mainFilePath, outputDir, path.join(__dirname, 'expected/empty'));
  });

  it('one model should ok', function () {
    const outputDir = path.join(__dirname, 'output/model');
    const mainFilePath = path.join(__dirname, 'fixtures/model/main.dara');
    const pkgContent = fs.readFileSync(path.join(__dirname, 'fixtures/model/Darafile'), 'utf8');
    const pkg = JSON.parse(pkgContent);
    check(mainFilePath, outputDir, path.join(__dirname, 'expected/model'), {
      pkgDir: path.join(__dirname, 'fixtures/model'),
      ...pkg
    });
  });

  it('one api should ok', function () {
    const outputDir = path.join(__dirname, 'output/api');
    const mainFilePath = path.join(__dirname, 'fixtures/api/main.dara');
    check(mainFilePath, outputDir, path.join(__dirname, 'expected/api'));
  });

  it('one function should ok', function () {
    const outputDir = path.join(__dirname, 'output/function');
    const mainFilePath = path.join(__dirname, 'fixtures/function/main.dara');
    check(mainFilePath, outputDir, path.join(__dirname, 'expected/function'));
  });

  it('const should ok', function () {
    const outputDir = path.join(__dirname, 'output/const');
    const mainFilePath = path.join(__dirname, 'fixtures/const/main.dara');
    check(mainFilePath, outputDir, path.join(__dirname, 'expected/const'));
  });

  it('statements should ok', function () {
    const outputDir = path.join(__dirname, 'output/statements');
    const mainFilePath = path.join(__dirname, 'fixtures/statements/main.dara');
    check(mainFilePath, outputDir, path.join(__dirname, 'expected/statements'));
  });

  it('import should ok', function () {
    const outputDir = path.join(__dirname, 'output/import');
    const mainFilePath = path.join(__dirname, 'fixtures/import/main.dara');
    const pkgContent = fs.readFileSync(path.join(__dirname, 'fixtures/import/Darafile'), 'utf8');
    const pkg = JSON.parse(pkgContent);
    check(mainFilePath, outputDir, path.join(__dirname, 'expected/import'), {
      pkgDir: path.join(__dirname, 'fixtures/import'),
      ...pkg
    });
  });

  it('websocket inner module static call should ok', function () {
    const outputDir = path.join(__dirname, 'output/websocket');
    const mainFilePath = path.join(__dirname, 'fixtures/websocket/main.dara');
    const pkgContent = fs.readFileSync(path.join(__dirname, 'fixtures/websocket/Darafile'), 'utf8');
    const pkg = JSON.parse(pkgContent);
    check(mainFilePath, outputDir, path.join(__dirname, 'expected/websocket'), {
      pkgDir: path.join(__dirname, 'fixtures/websocket'),
      ...pkg
    });
  });

  it('complex should ok', function () {
    const outputDir = path.join(__dirname, 'output/complex');
    const mainFilePath = path.join(__dirname, 'fixtures/complex/main.dara');
    const pkgContent = fs.readFileSync(path.join(__dirname, 'fixtures/complex/Darafile'), 'utf8');
    const pkg = JSON.parse(pkgContent);
    check(mainFilePath, outputDir, path.join(__dirname, 'expected/complex'), {
      pkgDir: path.join(__dirname, 'fixtures/complex'),
      ...pkg
    });
  });

  it('add annotation should ok', function () {
    const outputDir = path.join(__dirname, 'output/annotation');
    const mainFilePath = path.join(__dirname, 'fixtures/annotation/main.dara');
    check(mainFilePath, outputDir, path.join(__dirname, 'expected/annotation'), {editable: true});
  });

  it('add comments should ok', function () {
    const outputDir = path.join(__dirname, 'output/comment');
    const mainFilePath = path.join(__dirname, 'fixtures/comment/main.dara');
    const pkgContent = fs.readFileSync(path.join(__dirname, 'fixtures/comment/Darafile'), 'utf8');
    const pkg = JSON.parse(pkgContent);
    check(mainFilePath, outputDir, path.join(__dirname, 'expected/comment'), {
      pkgDir: path.join(__dirname, 'fixtures/comment'),
      ...pkg,
      editable: 'true'
    });
  });

  it('add builtin should ok', function () {
    const outputDir = path.join(__dirname, 'output/builtin');
    const mainFilePath = path.join(__dirname, 'fixtures/builtin/main.dara');
    check(mainFilePath, outputDir, path.join(__dirname, 'expected/builtin'), {editable: 1});
  });

  it('multi dara should ok', function () {
    const outputDir = path.join(__dirname, 'output/multi');
    const mainFilePath = path.join(__dirname, 'fixtures/multi/sdk.dara');
    const pkgContent = fs.readFileSync(path.join(__dirname, 'fixtures/multi/Darafile'), 'utf8');
    const pkg = JSON.parse(pkgContent);
    const expectedOverwritePath = path.join(__dirname, 'expected/multi/Overwrite.php');
    const expectedOverwrite = fs.readFileSync(expectedOverwritePath, 'utf8');
    const srcPath = path.join(outputDir, 'src');
    if(!fs.existsSync(srcPath)) {
      fs.mkdirSync(srcPath, {recursive: true});
    }
    fs.writeFileSync(path.join(srcPath, 'Overwrite.php'), expectedOverwrite);
    check(mainFilePath, outputDir, path.join(__dirname, 'expected/multi'), {
      pkgDir: path.join(__dirname, 'fixtures/multi'),
      ...pkg,
      editable: 'true'
    });
  });

  it('alias should ok', function () {
    const outputDir = path.join(__dirname, 'output/alias');
    const mainFilePath = path.join(__dirname, 'fixtures/alias/main.dara');
    const pkgContent = fs.readFileSync(path.join(__dirname, 'fixtures/alias/Darafile'), 'utf8');
    const pkg = JSON.parse(pkgContent);
    check(mainFilePath, outputDir, path.join(__dirname, 'expected/alias'), {
      pkgDir: path.join(__dirname, 'fixtures/alias'),
      ...pkg,
      editable: 'true'
    });
  });

  it('exec should ok', function () {
    const outputDir = path.join(__dirname, 'output/exec');
    const mainFilePath = path.join(__dirname, 'fixtures/exec/main.dara');
    const pkgContent = fs.readFileSync(path.join(__dirname, 'fixtures/exec/Darafile'), 'utf8');
    const pkg = JSON.parse(pkgContent);
    check(mainFilePath, outputDir, path.join(__dirname, 'expected/exec'), {
      pkgDir: path.join(__dirname, 'fixtures/exec'),
      ...pkg,
      exec: true,
      editable: 'true'
    });
  });

  it('map should ok', function () {
    const outputDir = path.join(__dirname, 'output/map');
    const mainFilePath = path.join(__dirname, 'fixtures/map/main.dara');
    const pkgContent = fs.readFileSync(path.join(__dirname, 'fixtures/map/Darafile'), 'utf8');
    const pkg = JSON.parse(pkgContent);
    check(mainFilePath, outputDir, path.join(__dirname, 'expected/map'), {
      pkgDir: path.join(__dirname, 'fixtures/map'),
      ...pkg,
      editable: 'true'
    });
  });

  it('number should ok', function () {
    const outputDir = path.join(__dirname, 'output/number');
    const mainFilePath = path.join(__dirname, 'fixtures/number/main.dara');
    const pkgContent = fs.readFileSync(path.join(__dirname, 'fixtures/number/Darafile'), 'utf8');
    const pkg = JSON.parse(pkgContent);
    check(mainFilePath, outputDir, path.join(__dirname, 'expected/number'), {
      pkgDir: path.join(__dirname, 'fixtures/number'),
      ...pkg,
      editable: 'true'
    });
  });

  it('super should ok', function () {
    const outputDir = path.join(__dirname, 'output/super');
    const mainFilePath = path.join(__dirname, 'fixtures/super/main.dara');
    const pkgContent = fs.readFileSync(path.join(__dirname, 'fixtures/super/Darafile'), 'utf8');
    const pkg = JSON.parse(pkgContent);
    check(mainFilePath, outputDir, path.join(__dirname, 'expected/super'), {
      pkgDir: path.join(__dirname, 'fixtures/super'),
      ...pkg,
      editable: 'true'
    });
  });


  it('package should ok', function () {
    const outputDir = path.join(__dirname, 'output/package');
    const mainFilePath = path.join(__dirname, 'fixtures/package/main.dara');
    const pkgContent = fs.readFileSync(path.join(__dirname, 'fixtures/package/Darafile'), 'utf8');
    const pkg = JSON.parse(pkgContent);
    check(mainFilePath, outputDir, path.join(__dirname, 'expected/package'), {
      pkgDir: path.join(__dirname, 'fixtures/package'),
      ...pkg,
      editable: 'true',
      allCheck: true,
    });
  });


  it('typedef should ok', function () {
    const outputDir = path.join(__dirname, 'output/typedef');
    const mainFilePath = path.join(__dirname, 'fixtures/typedef/main.dara');
    const pkgContent = fs.readFileSync(path.join(__dirname, 'fixtures/typedef/Darafile'), 'utf8');
    const pkg = JSON.parse(pkgContent);
    check(mainFilePath, outputDir, path.join(__dirname, 'expected/typedef'), {
      pkgDir: path.join(__dirname, 'fixtures/typedef'),
      ...pkg,
      editable: false,
      allCheck: true,
    });
  });

  it('OpenAPI product should use Composer runtime metadata and actual endpoint configuration', function () {
    const outputDir = path.join(__dirname, 'output/phase2');
    const pkgDir = path.join(__dirname, 'fixtures/phase2');
    const mainFilePath = path.join(pkgDir, 'main.dara');
    const pkg = JSON.parse(fs.readFileSync(path.join(pkgDir, 'Darafile'), 'utf8'));
    removeDirectory(outputDir);
    check(mainFilePath, outputDir, path.join(__dirname, 'expected/phase2'), {
      pkgDir,
      ...pkg
    });
    const generated = fs.readFileSync(path.join(outputDir, 'src/Client.php'), 'utf8');
    assert.ok(generated.indexOf('parent::__construct($config);') < generated.indexOf('$_endpointSource = isset($this->_endpoint) ? $this->_endpoint : null;'));
    assert.ok(generated.indexOf('$_endpointSource = isset($this->_endpoint) ? $this->_endpoint : null;') < generated.indexOf('$this->_attributeMap->key[\'productVersion\']'));
    assert.ok(generated.includes('if (isset($this->_attributeMap))'));
    assert.ok(generated.includes('$this->_attributeMap->key[\'productVersion\'] = "u"'));
    assert.ok(generated.includes('\\Composer\\InstalledVersions::isInstalled("alibabacloud/example")'));
    assert.ok(generated.includes('\\Composer\\InstalledVersions::getPrettyVersion("alibabacloud/example")'));
    assert.ok(generated.includes('$this->_attributeMap->key[\'endpointSource\'] = \'p\''));
    assert.ok(generated.includes('$this->_attributeMap->key[\'endpointSource\'] = \'l\''));
    assert.ok(generated.includes('$this->_attributeMap->key[\'endpointSource\'] = \'u\''));
  });

  it('OpenAPI product should preserve Composer version priority and reject ranged releases', function () {
    const pkgDir = path.join(__dirname, 'fixtures/phase2');
    const mainFilePath = path.join(pkgDir, 'main.dara');
    const pkg = JSON.parse(fs.readFileSync(path.join(pkgDir, 'Darafile'), 'utf8'));
    const existingDir = path.join(__dirname, 'output/phase2-existing-version');
    removeDirectory(existingDir);
    fs.mkdirSync(existingDir, { recursive: true });
    fs.writeFileSync(path.join(existingDir, 'composer.json'), JSON.stringify({ name: 'alibabacloud/existing', version: '9.9.9' }));
    const existing = generate(mainFilePath, existingDir, { pkgDir, ...pkg });
    assert.ok(existing.includes('$this->_attributeMap->key[\'productVersion\'] = "u"'));
    assert.ok(existing.includes('\\Composer\\InstalledVersions::getPrettyVersion("alibabacloud/existing")'));
    const composer = JSON.parse(fs.readFileSync(path.join(existingDir, 'composer.json'), 'utf8'));
    assert.strictEqual(composer.name, 'alibabacloud/existing');
    assert.strictEqual(composer.version, '9.9.9');

    const cases = [
      ['alibabacloud/example:~2.3.4', 'u'],
      ['alibabacloud/example:^2.3.4', 'u'],
      ['alibabacloud/example:v3.4.5', 'u'],
      ['^4.5.6', 'u'],
      ['alibabacloud/example:^~5.6.7', 'u'],
      ['alibabacloud/example:1.0.0 || 2.0.0', 'u'],
      ['alibabacloud/example:not-a-version', 'u'],
      [null, 'u'],
    ];
    cases.forEach(([release, expected], index) => {
      const caseOutputDir = path.join(__dirname, `output/phase2-release-${index}`);
      removeDirectory(caseOutputDir);
      const generated = generate(mainFilePath, caseOutputDir, {
        pkgDir,
        ...pkg,
        releases: release === null ? {} : { php: release }
      });
      assert.ok(generated.includes(`$this->_attributeMap->key['productVersion'] = ${JSON.stringify(expected)}`), release);
    });
  });

  it('OpenAPI product should compare the final endpoint with the parent snapshot', function () {
    const pkgDir = path.join(__dirname, 'fixtures/phase2');
    const mainFilePath = path.join(pkgDir, 'main.dara');
    const pkg = JSON.parse(fs.readFileSync(path.join(pkgDir, 'Darafile'), 'utf8'));
    const original = fs.readFileSync(mainFilePath, 'utf8');
    const dsl = original.replace(/init\(config: OpenApi\.Config\) \{[\s\S]*?\n\}/,
      'init(config: OpenApi.Config) {\n  super(config);\n  @endpoint = getEndpoint(\'ecs\', @regionId, @endpointRule, @network, @suffix, @endpointMap, @endpoint);\n}')
      .replace('extends OpenApi;', 'extends OpenApi;\n\ntype @endpoint = string\ntype @regionId = string\ntype @endpointRule = string\ntype @network = string\ntype @suffix = string\ntype @endpointMap = map[string]string') +
      '\nfunction getEndpoint(productId: string, regionId: string, endpointRule: string, network: string, suffix: string, endpointMap: map[string]string, endpoint: string): string {\n  return endpoint;\n}\n';
    const generated = generate(mainFilePath, path.join(__dirname, 'output/phase2-product-shape'), { pkgDir, ...pkg }, dsl);
    assert.strictEqual(generated, fs.readFileSync(path.join(__dirname, 'expected/phase2-product-shape/Client.php'), 'utf8'));
    assert.ok(generated.includes('$_endpointSource = isset($this->_endpoint) ? $this->_endpoint : null;'));
    assert.ok(generated.includes('$this->_endpoint !== $_endpointSource'));
    assert.ok(generated.includes('$this->_attributeMap->key[\'endpointSource\'] = \'p\';'));
  });

  it('OpenAPI product should support empty, multi-parameter, non-Config and escaped constructors', function () {
    const pkgDir = path.join(__dirname, 'fixtures/phase2');
    const mainFilePath = path.join(pkgDir, 'main.dara');
    const pkg = JSON.parse(fs.readFileSync(path.join(pkgDir, 'Darafile'), 'utf8'));
    const original = fs.readFileSync(mainFilePath, 'utf8');
    const replaceInit = init => original.replace(/init\(config: OpenApi\.Config\) \{[\s\S]*?\n\}/, init);
    const generateInit = (name, init) => {
      const caseOutputDir = path.join(__dirname, `output/phase2-${name}`);
      removeDirectory(caseOutputDir);
      return generate(mainFilePath, caseOutputDir, { pkgDir, ...pkg }, replaceInit(init));
    };

    const zero = generateInit('zero', 'init() {\n  super(new OpenApi.Config{});\n}');
    assert.ok(zero.includes('public function __construct()'));
    assert.ok(zero.includes('$this->_attributeMap->key[\'endpointSource\'] = \'u\''));

    const multi = generateInit('multi', 'init(label: string, config: OpenApi.Config) {\n  super(config);\n}');
    assert.ok(multi.includes('$_endpointSource = isset($this->_endpoint) ? $this->_endpoint : null;'));
    assert.ok(multi.includes('elseif ($this->_endpoint !== $_endpointSource)'));
    assert.ok(!multi.includes('$label->endpoint'));

    const nonConfig = generateInit('non-config', 'init(label: string) {\n  super(new OpenApi.Config{});\n}');
    assert.ok(!nonConfig.includes('$label->endpoint'));
    assert.ok(nonConfig.includes('$this->_attributeMap->key[\'endpointSource\'] = \'u\''));

    const escaped = generateInit('escaped', 'init(function: OpenApi.Config) {\n  super(function);\n}');
    assert.ok(escaped.includes('$_endpointSource = isset($this->_endpoint) ? $this->_endpoint : null;'));
    assert.ok(escaped.includes('elseif ($this->_endpoint !== $_endpointSource)'));

    const alias = generateInit('alias', 'init(config: OpenApi.Config) {\n  var cfg = config;\n  super(cfg);\n}');
    const aliasSnapshot = '$_endpointSource = isset($this->_endpoint) ? $this->_endpoint : null;';
    assert.ok(alias.includes(aliasSnapshot));
    assert.ok(alias.indexOf('parent::__construct($cfg);') < alias.indexOf(aliasSnapshot));
    assert.ok(alias.includes('elseif ($this->_endpoint !== $_endpointSource)'));
    assert.ok(alias.includes('$this->_attributeMap->key[\'endpointSource\'] = \'p\';'));

    const copied = generateInit('copied-alias', 'type @endpoint = string\n\ninit(config: OpenApi.Config) {\n  var cfg = config;\n  super(cfg);\n  @endpoint = config.endpoint;\n}');
    assert.ok(copied.includes(aliasSnapshot));
    assert.ok(copied.includes('$this->_attributeMap->key[\'endpointSource\'] = \'p\';'));

    const mutated = generateInit('mutated', 'init(config: OpenApi.Config) {\n  super(config);\n  config.endpoint = "";\n}');
    const snapshot = '$_endpointSource = isset($this->_endpoint) ? $this->_endpoint : null;';
    assert.ok(mutated.indexOf(snapshot) >= 0);
    assert.ok(mutated.indexOf('parent::__construct($config);') < mutated.indexOf(snapshot));
    assert.ok(mutated.indexOf(snapshot) < mutated.indexOf('$config->endpoint = \'\';'));
    assert.ok(mutated.includes('elseif ($this->_endpoint !== $_endpointSource)'));
    assert.ok(!mutated.includes('if ($config->endpoint)'));

    const local = generateInit('local', 'type @endpoint = string\n\ninit(config: OpenApi.Config) {\n  super(config);\n  @endpoint = "https://local.example";\n}');
    assert.ok(local.includes('$_endpointSource = isset($this->_endpoint) ? $this->_endpoint : null;'));
    assert.ok(local.includes('elseif ($this->_endpoint !== $_endpointSource)'));

    const generator = Object.create(Generator.prototype);
    generator.parentModule = { lexeme: 'OpenApi' };
    generator.moduleClass = new Map([['OpenApi', { namespace: 'Darabonba\\OpenApi', className: 'OpenApiClient' }]]);
    generator.config = { package: 'Dara.PHP.Tests', packageInfo: {}, releases: { php: 'alibabacloud/example:1.2.3' } };
    generator.requires = {};
    generator.typedef = {};
    generator.composer = {};
    generator.initComposer();
    let generatedFallback = '';
    generator.emit = text => { generatedFallback += text; };
    generator.visitUserAgentMetadata({
      params: { params: [] },
      initBody: { stmts: [{ type: 'super', args: [] }] }
    }, 0);
    generator.visitUserAgentMetadata({ params: { params: [] }, initBody: { stmts: [] } }, 0);
    assert.ok(generatedFallback.includes('$this->_attributeMap->key[\'productVersion\'] = "u"'));
    assert.ok(generatedFallback.includes('$this->_attributeMap->key[\'endpointSource\'] = \'u\''));
  });

  it('OpenAPI product should reject a rebound Config parameter or alias as user input', function () {
    const pkgDir = path.join(__dirname, 'fixtures/phase2');
    const mainFilePath = path.join(pkgDir, 'main.dara');
    const pkg = JSON.parse(fs.readFileSync(path.join(pkgDir, 'Darafile'), 'utf8'));
    const original = fs.readFileSync(mainFilePath, 'utf8');
    const generateInit = (name, init) => {
      const caseOutputDir = path.join(__dirname, `output/phase2-${name}`);
      removeDirectory(caseOutputDir);
      const dsl = original.replace(/init\(config: OpenApi\.Config\) \{[\s\S]*?\n\}/, init);
      return generate(mainFilePath, caseOutputDir, { pkgDir, ...pkg }, dsl);
    };
    const endpointSourceP = '$this->_attributeMap->key[\'endpointSource\'] = \'p\';';
    const endpointSourceU = '$this->_attributeMap->key[\'endpointSource\'] = \'u\';';

    const rebound = generateInit('rebound-config', 'init(config: OpenApi.Config) {\n  config = new OpenApi.Config{};\n  super(config);\n}');
    assert.ok(rebound.includes(endpointSourceU));
    assert.ok(!rebound.includes(endpointSourceP));

    const reboundAlias = generateInit('rebound-alias', 'init(config: OpenApi.Config) {\n  var cfg = config;\n  cfg = new OpenApi.Config{};\n  super(cfg);\n}');
    assert.ok(reboundAlias.includes(endpointSourceU));
    assert.ok(!reboundAlias.includes(endpointSourceP));
  });
});
