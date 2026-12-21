import esbuildPluginSvelte, { md5 } from '../esbuildPluginSvelte';

describe('esbuildPluginSvelte helper', () => {
  test('md5 / sha256 hash function in svelte plugin', () => {
    const hashed = md5('test-string');
    expect(hashed).toBeDefined();
    expect(typeof hashed).toBe('string');
    expect(hashed.length).toBe(64);
  });

  test('esbuildPluginSvelte initialization', () => {
    const plugin = esbuildPluginSvelte({
      type: 'ssr',
      svelteConfig: {},
      elderConfig: {
        $$internal: {
          ssrComponents: '',
          distElder: '',
        },
      } as any,
      sveltePackages: ['svelte'],
    });
    expect(plugin).toBeDefined();
    expect(plugin.name).toBe('esbuild-plugin-elderjs');
  });
});
