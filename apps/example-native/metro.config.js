const { getDefaultConfig } = require("expo/metro-config");
const { withNativeWind } = require("nativewind/metro");

const config = getDefaultConfig(__dirname);

// @rde/ui-native ships its TypeScript source directly (see its README) and
// imports its own files with a trailing ".js" per TS's NodeNext/ESM
// convention - e.g. `export { Button } from "./button.js"` where only
// button.tsx exists on disk. Metro trusts an explicit extension literally
// and won't retry .ts/.tsx on its own, so without this, Metro can't resolve
// ANY @rde/ui-native import ("Unable to resolve './button.js'").
const { resolveRequest: defaultResolveRequest } = config.resolver;
config.resolver.resolveRequest = (context, moduleName, platform) => {
  if (moduleName.startsWith(".") && moduleName.endsWith(".js")) {
    for (const ext of ["ts", "tsx"]) {
      try {
        return (defaultResolveRequest ?? context.resolveRequest)(
          context,
          moduleName.replace(/\.js$/, `.${ext}`),
          platform,
        );
      } catch {
        // try the next extension
      }
    }
  }
  return (defaultResolveRequest ?? context.resolveRequest)(context, moduleName, platform);
};

module.exports = withNativeWind(config, { input: "./global.css" });
