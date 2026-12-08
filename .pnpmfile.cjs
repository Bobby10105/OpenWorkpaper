module.exports = {
  hooks: {
    readPackage(pkg) {
      const deps = pkg.dependencies || {};
      const devDeps = pkg.devDependencies || {};

      function enforce(map, name, newVer) {
        if (map[name]) {
          map[name] = newVer;
        }
      }

      for (const map of [deps, devDeps]) {
        enforce(map, 'js-yaml', '4.3.3');
        enforce(map, 'hono', '4.13.24');
        enforce(map, 'fast-uri', '3.1.9');
        enforce(map, 'sharp', '0.35.6');
        enforce(map, 'valibot', '1.4.2');
        enforce(map, 'postcss', '8.5.23');
        enforce(map, 'cross-spawn', '7.1.2');
        enforce(map, 'deepmerge-ts', '8.0.2');
        enforce(map, 'dompurify', '3.5.1');
        enforce(map, 'effect', '3.22.6');
        enforce(map, 'mysql2', '3.26.1');
        enforce(map, 'nanoid', '3.3.20');
        enforce(map, 'prosemirror-view', '1.44.2');
        enforce(map, 'qs', '6.17.1');
        enforce(map, 'source-map-js', '1.3.0');
        enforce(map, 'vite', '8.4.2');
        enforce(map, 'zod', '4.6.7');

        if (map['brace-expansion']) {
          if (map['brace-expansion'].startsWith('1.') || map['brace-expansion'].startsWith('^1.')) {
            map['brace-expansion'] = '1.1.22';
          } else {
            map['brace-expansion'] = '5.1.4';
          }
        }

        if (map['minimatch']) {
          if (map['minimatch'].startsWith('10.') || map['minimatch'].startsWith('^10.')) {
            map['minimatch'] = '11.0.11';
          }
        }

        if (map['undici']) {
          if (map['undici'].startsWith('6.') || map['undici'].startsWith('^6.')) {
            map['undici'] = '6.29.2';
          } else {
            map['undici'] = '7.30.5';
          }
        }

        if (map['@hono/node-server']) {
          if (map['@hono/node-server'].startsWith('1.') || map['@hono/node-server'].startsWith('^1.')) {
            map['@hono/node-server'] = '1.19.13';
          } else {
            map['@hono/node-server'] = '2.1.11';
          }
        }
      }

      return pkg;
    }
  }
};
