import { test, expect } from 'vitest';
import postcss from 'postcss';
import plugin from '../src/index';

async function run(input: string): Promise<string> {
    const result = await postcss([plugin()]).process(input, { from: undefined });
    expect(result.warnings()).toHaveLength(0);
    return result.css;
}

test('plugin is a valid postcss 8 plugin', () => {
    expect(plugin.postcss).toBe(true);
    expect(plugin()).toHaveProperty('postcssPlugin', 'postcss-encode-background-svgs');
});

test('encodes an unencoded background svg', async () => {
    const input = 'a { background-image: url(\'data:image/svg+xml, <svg xmlns="http://www.w3.org/2000/svg"></svg>\'); }';
    const output = 'a { background-image: url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\'%3E%3C/svg%3E"); }';
    expect(await run(input)).toBe(output);
});

test('preserves shorthand rules after the url', async () => {
    const input = 'a { background: url(\'data:image/svg+xml, <svg xmlns="http://www.w3.org/2000/svg"></svg>\') no-repeat center center; }';
    const output = 'a { background: url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\'%3E%3C/svg%3E") no-repeat center center; }';
    expect(await run(input)).toBe(output);
});

test('already encoded svg stays stable (walk converges)', async () => {
    const input = 'a { background-image: url(\'data:image/svg+xml, %3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%2F%3E%3C%2Fsvg%3E\'); }';
    const output = 'a { background-image: url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%2F%3E%3C%2Fsvg%3E"); }';
    const first = await run(input);
    expect(first).toBe(output);
    // Running the plugin over its own output changes nothing
    expect(await run(first)).toBe(first);
});

test('leaves base64 encoded svgs untouched', async () => {
    const input = 'a { background: url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciLz4=); }';
    expect(await run(input)).toBe(input);
});

test('leaves non-svg declarations untouched', async () => {
    const input = 'a { color: red; background: url(image.png); }';
    expect(await run(input)).toBe(input);
});

test('rejects with a css syntax error on malformed svg', async () => {
    const input = 'a { background-image: url(\'data:image/svg+xml, <svg xmlns="http://www.w3.org/2000/svg">\'); }';
    await expect(
        postcss([plugin()]).process(input, { from: undefined }).then((result) => result.css)
    ).rejects.toThrow('Background SVG syntax error');
});

test('preserves fragment identifier for unencoded filter svg and stays idempotent', async () => {
    const input = 'a { filter: url("data:image/svg+xml,<svg xmlns=\'http://www.w3.org/2000/svg\'><filter id=\'a\'></filter></svg>#a"); }';
    const expected = 'a { filter: url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'a\'%3E%3C/filter%3E%3C/svg%3E#a"); }';
    const first = await run(input);
    expect(first).toBe(expected);
    expect(await run(first)).toBe(first);
});

test('preserves fragment identifier for already encoded filter svg', async () => {
    const input = 'a { filter: url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'a\' x=\'0\' y=\'0\' width=\'1\' height=\'1\'%3E%3CfeGaussianBlur stdDeviation=\'4\' result=\'b\'/%3E%3CfeMorphology operator=\'dilate\' radius=\'4\'/%3E %3CfeMerge%3E%3CfeMergeNode/%3E%3CfeMergeNode in=\'b\'/%3E%3C/feMerge%3E%3C/filter%3E%3C/svg%3E#a"); }';
    const first = await run(input);
    expect(first).toBe(input);
    expect(await run(first)).toBe(input);
});

test('rejects non-fragment trailing characters after closing svg tag', async () => {
    const input = 'a { background-image: url(\'data:image/svg+xml, <svg xmlns="http://www.w3.org/2000/svg"></svg>trailing\'); }';
    await expect(
        postcss([plugin()]).process(input, { from: undefined }).then((result) => result.css)
    ).rejects.toThrow('Background SVG syntax error');
});
