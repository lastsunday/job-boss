import reactOxc from '@vitejs/plugin-react-oxc';
import { copyFileSync } from "fs";
import { resolve } from "path";
import wasm from "vite-plugin-wasm";
import { defineConfig } from 'wxt';

// See https://wxt.dev/api/config.html
export default defineConfig({
  modules: ['@wxt-dev/unocss', '@wxt-dev/module-react'],
  unocss: {},
  manifest: {
    name: "job-boss",
    action: {
      default_title: "Click to open admin page"
    },
    content_security_policy: { "extension_pages": "script-src 'self' 'wasm-unsafe-eval'" },
    "web_accessible_resources": [
      {
        "resources": [
          "CHANGELOG.md",
          "package.json",
          "LICENSE"
        ],
        "matches": [
        ]
      }
    ],
    permissions: [
      "webRequest",
      "offscreen",
      "unlimitedStorage",
      "declarativeNetRequestWithHostAccess",
      "declarativeNetRequestFeedback",
      "debugger",
      "cookies",
      "storage"
    ],
    "host_permissions": [
      "http://*/",
      "https://*/"
    ],
    key: "MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAoL0Q1GkjgqbpE2tpE71jkgFT/vgh4u3sjCFTlXQ8buyau7m2RI9K6HDhYQfACVjWXVC3T6oittkCtzQEFvzxUpXad9EwMNajCztlAskze8I8ttdwKqS90OmSRbQMSXeYwBqNVi9XfKuuOu3/aAVFWlMjcjpKE5TThJfjXi4PtG9DnDLrQ5iSXsYtw4Ni8je9VgSVpSVtt+t8v1V/VHUJurxCLMnhqRjNClJkkSU02gGhgdVlOi0XKjcTX8cFgylGXbIQda1Esn4kqNB7hNhevA8csEffJixE2uWDa5vMgUNCrdP7qgwnfJueRnpkzo1MlcmCG8/vQDsiarTZVf+kPwIDAQAB"
  },
  hooks: {
    'build:done'(wxt, output) {
      const srcDir = wxt.config.srcDir;
      const outDir = wxt.config.outDir;
      const changelogName = "CHANGELOG.md";
      const packageName = "package.json";
      const licenseName = "LICENSE";
      copyFileSync(resolve(srcDir, changelogName), resolve(outDir, changelogName));
      copyFileSync(resolve(srcDir, packageName), resolve(outDir, packageName));
      copyFileSync(resolve(srcDir, licenseName), resolve(outDir, licenseName));
      if (wxt.config.mode == 'production') {
        copyFileSync(resolve(srcDir, "node_modules", "@electric-sql", "pglite", "dist", "postgres.wasm"), resolve(outDir, "assets", "postgres.wasm"));
        copyFileSync(resolve(srcDir, "node_modules", "@electric-sql", "pglite", "dist", "postgres.data"), resolve(outDir, "assets", "postgres.data"))
        copyFileSync(resolve(srcDir, "node_modules", "libarchive.js", "dist", "worker-bundle.js"), resolve(outDir, "worker-bundle.js"));
        copyFileSync(resolve(srcDir, "node_modules", "libarchive.js", "dist", "libarchive.wasm"), resolve(outDir, "libarchive.wasm"));
      }
    },
  },
  vite: () => {
    return {
      define: {
        __APP_VERSION__: JSON.stringify(process.env.npm_package_version),
      },
      build: {
        cssMinify: "lightningcss"
      },
      css: {
        lightningcss: {
        }
      },
      plugins: () => {
        [reactOxc(), wasm()]
      },
      worker: {
        plugins: () => [wasm()],
        format: 'es',
      },
      optimizeDeps: {
        exclude: ['@electric-sql/pglite', 'libarchive.js']
      }
    }
  }
});
