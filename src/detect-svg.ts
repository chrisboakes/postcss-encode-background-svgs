export interface SVGMatch {
    svg: string;
    shorthandRules: string;
    svgAlreadyEncoded: boolean;
    fragment?: string;
}

/**
 * Use Regex to find the <svg /></svg> segment of the URL
 * @param svgURL - string of background-image value
 */
export function getSVGElement(svgURL: string): SVGMatch | null {
    // Regex for an un-encoded SVG
    const svgRegex = /url\((['"])data:image\/svg\+xml(?:,|;utf8,|;charset=utf-8,)\s?(<svg.*<\/svg>)(#[^'"]*)?\1\)(.*)/;
    // Regex for an encoded SVG
    const svgRegexEncoded = /url\((['"])data:image\/svg\+xml(?:,|;utf8,|;charset=utf-8,)\s?(%3Csvg.*(?:%3C\/svg%3E|%3C%2Fsvg%3E))(#[^'"]*)?\1\)(.*)/;
    // Execute our regex on the value passed in to this method
    const match = svgRegex.exec(svgURL);
    const matchEncoded = svgRegexEncoded.exec(svgURL);
    // If our Regex matches
    if (match !== null && match.length > 2) {
        return {
            svg: match[2],
            shorthandRules: match[4],
            svgAlreadyEncoded: false,
            ...(match[3] ? { fragment: match[3] } : {})
        };
    } else if (matchEncoded !== null && matchEncoded.length > 2) {
        return {
            svg: matchEncoded[2],
            shorthandRules: matchEncoded[4],
            svgAlreadyEncoded: true,
            ...(matchEncoded[3] ? { fragment: matchEncoded[3] } : {})
        };
    } else {
        return null;
    }
}
