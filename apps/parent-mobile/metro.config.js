const { getDefaultConfig } = require('expo/metro-config');
const path = require('path');

const projectRoot = __dirname;
const monorepoRoot = path.resolve(projectRoot, '../..');

const config = getDefaultConfig(projectRoot);

// 1. Watch all files within the monorepo
config.watchFolders = [monorepoRoot];

// 2. Let Metro know where to resolve packages and in what order
config.resolver.nodeModulesPaths = [
  path.resolve(projectRoot, 'node_modules'),
  path.resolve(monorepoRoot, 'node_modules'),
];

// 3. Support NodeNext .js -> .ts/.tsx relative imports from workspace packages
const defaultResolveRequest = config.resolver.resolveRequest;
config.resolver.resolveRequest = (context, moduleName, platform) => {
  const resolve = defaultResolveRequest ?? context.resolveRequest;
  try {
    return resolve(context, moduleName, platform);
  } catch (err) {
    if (moduleName.startsWith('.') && moduleName.endsWith('.js')) {
      const tsCandidate = moduleName.slice(0, -3) + '.ts';
      try {
        return resolve(context, tsCandidate, platform);
      } catch {
        const tsxCandidate = moduleName.slice(0, -3) + '.tsx';
        return resolve(context, tsxCandidate, platform);
      }
    }
    throw err;
  }
};

module.exports = config;

