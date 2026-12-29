import { test, expect } from 'vitest';
import { getSVGElement } from '../src/detect-svg';

test('svg to be detected', () => {
    const svgValue = 'url(\'data:image/svg+xml, <svg xmlns="http://www.w3.org/2000/svg"></svg>\')';
    const svgSegement = {
        svg: '<svg xmlns="http://www.w3.org/2000/svg"></svg>',
        shorthandRules: '',
        svgAlreadyEncoded: false
    };
    expect(getSVGElement(svgValue)).toEqual(svgSegement);
});

test('svg to be detected with shorthand rules', () => {
    const svgValue = 'url(\'data:image/svg+xml, <svg xmlns="http://www.w3.org/2000/svg"></svg>\') no-repeat top center';
    const svgSegement = {
        svg: '<svg xmlns="http://www.w3.org/2000/svg"></svg>',
        shorthandRules: ' no-repeat top center',
        svgAlreadyEncoded: false
    };
    expect(getSVGElement(svgValue)).toEqual(svgSegement);
});

test('svg to be detected with explicit utf8', () => {
    const svgValue = 'url(\'data:image/svg+xml;utf8, <svg xmlns="http://www.w3.org/2000/svg"></svg>\')';
    const svgSegement = {
        svg: '<svg xmlns="http://www.w3.org/2000/svg"></svg>',
        shorthandRules: '',
        svgAlreadyEncoded: false
    };
    expect(getSVGElement(svgValue)).toEqual(svgSegement);
});

test('svg to be detected with explicit charset', () => {
    const svgValue = 'url(\'data:image/svg+xml;charset=utf-8, <svg xmlns="http://www.w3.org/2000/svg" /></svg>\')';
    const svgSegement = {
        svg: '<svg xmlns="http://www.w3.org/2000/svg" /></svg>',
        shorthandRules: '',
        svgAlreadyEncoded: false
    };
    expect(getSVGElement(svgValue)).toEqual(svgSegement);
});

test('svg to be detected with explicit charset and encoding', () => {
    const svgValue = 'url(\'data:image/svg+xml;charset=utf-8, %3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2011.5%2023.7%22%3E%3Cpath%20d%3D%22M2.5%204.8v3.4H0v4.2h2.5v11.4h5.1V12.3H11s.3-2%20.5-4.2H7.6V5.3c0-.4.6-1%201.1-1h2.8V0H7.7C2.4%200%202.5%204.2%202.5%204.8%22%2F%3E%3C%2Fsvg%3E\')';
    const svgSegement = {
        svg: '%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2011.5%2023.7%22%3E%3Cpath%20d%3D%22M2.5%204.8v3.4H0v4.2h2.5v11.4h5.1V12.3H11s.3-2%20.5-4.2H7.6V5.3c0-.4.6-1%201.1-1h2.8V0H7.7C2.4%200%202.5%204.2%202.5%204.8%22%2F%3E%3C%2Fsvg%3E',
        shorthandRules: '',
        svgAlreadyEncoded: true
    };
    expect(getSVGElement(svgValue)).toEqual(svgSegement);
});

test('svg to be detected with explicit charset and encoding without space', () => {
    const svgValue = 'url(\'data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2011.5%2023.7%22%3E%3Cpath%20d%3D%22M2.5%204.8v3.4H0v4.2h2.5v11.4h5.1V12.3H11s.3-2%20.5-4.2H7.6V5.3c0-.4.6-1%201.1-1h2.8V0H7.7C2.4%200%202.5%204.2%202.5%204.8%22%2F%3E%3C%2Fsvg%3E\')';
    const svgSegement = {
        svg: '%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2011.5%2023.7%22%3E%3Cpath%20d%3D%22M2.5%204.8v3.4H0v4.2h2.5v11.4h5.1V12.3H11s.3-2%20.5-4.2H7.6V5.3c0-.4.6-1%201.1-1h2.8V0H7.7C2.4%200%202.5%204.2%202.5%204.8%22%2F%3E%3C%2Fsvg%3E',
        shorthandRules: '',
        svgAlreadyEncoded: true
    };
    expect(getSVGElement(svgValue)).toEqual(svgSegement);
});

test('svg to be null if invalid text preceding opening svg tag', () => {
    const svgValue = 'url(\'data:image/svg+xml,apples <svg xmlns="http://www.w3.org/2000/svg" /></svg>\')';
    expect(getSVGElement(svgValue)).toBeNull();
});

test('svg to be detected with space after comma', () => {
    const svgValue = 'url(\'data:image/svg+xml, <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 11.5 23.7"><path d="M2.5 4.8v3.4H0v4.2h2.5v11.4h5.1V12.3H11s.3-2 .5-4.2H7.6V5.3c0-.4.6-1 1.1-1h2.8V0H7.7C2.4 0 2.5 4.2 2.5 4.8"/></svg>\')';
    const svgSegement = {
        svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 11.5 23.7"><path d="M2.5 4.8v3.4H0v4.2h2.5v11.4h5.1V12.3H11s.3-2 .5-4.2H7.6V5.3c0-.4.6-1 1.1-1h2.8V0H7.7C2.4 0 2.5 4.2 2.5 4.8"/></svg>',
        shorthandRules: '',
        svgAlreadyEncoded: false
    };
    expect(getSVGElement(svgValue)).toEqual(svgSegement);
});

test('svg to be detected with double quote marks', () => {
    const svgValue = 'url("data:image/svg+xml,<svg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 11.5 23.7\'><path d=\'M2.5 4.8v3.4H0v4.2h2.5v11.4h5.1V12.3H11s.3-2 .5-4.2H7.6V5.3c0-.4.6-1 1.1-1h2.8V0H7.7C2.4 0 2.5 4.2 2.5 4.8\'/></svg>")';
    const svgSegement = {
        svg: '<svg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 11.5 23.7\'><path d=\'M2.5 4.8v3.4H0v4.2h2.5v11.4h5.1V12.3H11s.3-2 .5-4.2H7.6V5.3c0-.4.6-1 1.1-1h2.8V0H7.7C2.4 0 2.5 4.2 2.5 4.8\'/></svg>',
        shorthandRules: '',
        svgAlreadyEncoded: false
    };
    expect(getSVGElement(svgValue)).toEqual(svgSegement);
});

test('svg to be detected with no space after comma', () => {
    const svgValue = 'url(\'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 11.5 23.7"><path d="M2.5 4.8v3.4H0v4.2h2.5v11.4h5.1V12.3H11s.3-2 .5-4.2H7.6V5.3c0-.4.6-1 1.1-1h2.8V0H7.7C2.4 0 2.5 4.2 2.5 4.8"/></svg>\')';
    const svgSegement = {
        svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 11.5 23.7"><path d="M2.5 4.8v3.4H0v4.2h2.5v11.4h5.1V12.3H11s.3-2 .5-4.2H7.6V5.3c0-.4.6-1 1.1-1h2.8V0H7.7C2.4 0 2.5 4.2 2.5 4.8"/></svg>',
        shorthandRules: '',
        svgAlreadyEncoded: false
    };
    expect(getSVGElement(svgValue)).toEqual(svgSegement);
});

test('svg to return encoded version if already encoded', () => {
    const svgValue = 'url(\'data:image/svg+xml, %3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2011.5%2023.7%22%3E%3Cpath%20d%3D%22M2.5%204.8v3.4H0v4.2h2.5v11.4h5.1V12.3H11s.3-2%20.5-4.2H7.6V5.3c0-.4.6-1%201.1-1h2.8V0H7.7C2.4%200%202.5%204.2%202.5%204.8%22%2F%3E%3C%2Fsvg%3E\')';
    const svgSegement = {
        svg: '%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2011.5%2023.7%22%3E%3Cpath%20d%3D%22M2.5%204.8v3.4H0v4.2h2.5v11.4h5.1V12.3H11s.3-2%20.5-4.2H7.6V5.3c0-.4.6-1%201.1-1h2.8V0H7.7C2.4%200%202.5%204.2%202.5%204.8%22%2F%3E%3C%2Fsvg%3E',
        shorthandRules: '',
        svgAlreadyEncoded: true
    };
    expect(getSVGElement(svgValue)).toEqual(svgSegement);
});

test('svg to return optimised encoded version if already encoded', () => {
    const svgValue = 'url(\'data:image/svg+xml, %3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100.8 77.3"%3E%3Cpath d="M37 50.4L13.4 26.9 0 40.3l37 37 63.9-63.9L87.4 0 37 50.4z"/%3E%3C/svg%3E\')';
    const svgSegement = {
        svg: '%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100.8 77.3"%3E%3Cpath d="M37 50.4L13.4 26.9 0 40.3l37 37 63.9-63.9L87.4 0 37 50.4z"/%3E%3C/svg%3E',
        shorthandRules: '',
        svgAlreadyEncoded: true
    };
    expect(getSVGElement(svgValue)).toEqual(svgSegement);
});

test('svg to return optimised encoded version if already encoded with double quotes', () => {
    const svgValue = 'url("data:image/svg+xml;charset=utf-8,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 100.8 77.3\'%3E%3Cpath d=\'M37 50.4L13.4 26.9 0 40.3l37 37 63.9-63.9L87.4 0 37 50.4z\'/%3E%3C/svg%3E")';
    const svgSegement = {
        svg: '%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 100.8 77.3\'%3E%3Cpath d=\'M37 50.4L13.4 26.9 0 40.3l37 37 63.9-63.9L87.4 0 37 50.4z\'/%3E%3C/svg%3E',
        shorthandRules: '',
        svgAlreadyEncoded: true
    };
    expect(getSVGElement(svgValue)).toEqual(svgSegement);
});

test('svg be null with incorrect data', () => {
    const svgValue = 'url(\'data:image/svg+jpg, <svg xmlns="http://www.w3.org/2000/svg"></svg>\')';
    expect(getSVGElement(svgValue)).toBeNull();
});

test('svg be null without closing svg tag', () => {
    const svgValue = 'url(\'data:image/svg+jpg, <svg xmlns="http://www.w3.org/2000/svg">\')';
    expect(getSVGElement(svgValue)).toBeNull();
});

test('svg be null if no data definition', () => {
    const svgValue = 'url(\'<svg xmlns="http://www.w3.org/2000/svg"></svg>\')';
    expect(getSVGElement(svgValue)).toBeNull();
});

test('svg to be detected with fragment identifier after closing tag', () => {
    const svgValue = 'url("data:image/svg+xml,<svg xmlns=\'http://www.w3.org/2000/svg\'><filter id=\'a\'></filter></svg>#a")';
    expect(getSVGElement(svgValue)).toEqual({
        svg: '<svg xmlns=\'http://www.w3.org/2000/svg\'><filter id=\'a\'></filter></svg>',
        shorthandRules: '',
        svgAlreadyEncoded: false,
        fragment: '#a'
    });
});

test('svg to be detected with already encoded svg and fragment identifier', () => {
    const svgValue = 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'a\' x=\'0\' y=\'0\' width=\'1\' height=\'1\'%3E%3CfeGaussianBlur stdDeviation=\'4\' result=\'b\'/%3E%3CfeMorphology operator=\'dilate\' radius=\'4\'/%3E %3CfeMerge%3E%3CfeMergeNode/%3E%3CfeMergeNode in=\'b\'/%3E%3C/feMerge%3E%3C/filter%3E%3C/svg%3E#a")';
    expect(getSVGElement(svgValue)).toEqual({
        svg: '%3Csvg xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'a\' x=\'0\' y=\'0\' width=\'1\' height=\'1\'%3E%3CfeGaussianBlur stdDeviation=\'4\' result=\'b\'/%3E%3CfeMorphology operator=\'dilate\' radius=\'4\'/%3E %3CfeMerge%3E%3CfeMergeNode/%3E%3CfeMergeNode in=\'b\'/%3E%3C/feMerge%3E%3C/filter%3E%3C/svg%3E',
        shorthandRules: '',
        svgAlreadyEncoded: true,
        fragment: '#a'
    });
});

test('svg to be detected with fragment containing parentheses and shorthand rules', () => {
    const svgValue = 'url(\'data:image/svg+xml, <svg xmlns="http://www.w3.org/2000/svg"></svg>#svgView(viewBox(0,0,10,10))\') no-repeat center';
    expect(getSVGElement(svgValue)).toEqual({
        svg: '<svg xmlns="http://www.w3.org/2000/svg"></svg>',
        shorthandRules: ' no-repeat center',
        svgAlreadyEncoded: false,
        fragment: '#svgView(viewBox(0,0,10,10))'
    });
});

test('svg to be null on mismatched outer quotes', () => {
    const svgValue = 'url(\'data:image/svg+xml, <svg xmlns="http://www.w3.org/2000/svg"></svg>")';
    expect(getSVGElement(svgValue)).toBeNull();
});

test('svg to be null with non-fragment trailing characters after closing tag', () => {
    const svgValue = 'url(\'data:image/svg+xml, <svg xmlns="http://www.w3.org/2000/svg"></svg>invalid\')';
    expect(getSVGElement(svgValue)).toBeNull();
});
