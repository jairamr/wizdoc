import { parseOpenCloseTagsWithoutContent } from './TagParser';

describe("parseOpenCloseTagsWithoutContent", () => {
    test("should parse tags without content", () => {
        const content = "<AiReference topic='foo' subtopic='bar' context='baz'></AiReference>";
        const pattern = /<AiReference\b((?:[^"'>]|"[^"]*"|'[^']*')*?)>([\s\r\n]*)<\/AiReference>/g;
        const result = parseOpenCloseTagsWithoutContent(content, pattern);
        expect(result[0].attrs.trim()).toBe("topic='foo' subtopic='bar' context='baz'");
    });
})

describe("parseOpenCloseTagsWithSpacesAsContent", () => {
    test("should parse tags with spaces as content", () => {
        const content = "<AiReference topic='foo' subtopic='bar' context='baz'>  </AiReference>";
        const pattern = /<AiReference\b((?:[^"'>]|"[^"]*"|'[^']*')*?)>([\s\r\n]*)<\/AiReference>/g;
        const result =  parseOpenCloseTagsWithoutContent(content, pattern);
        expect(result[0].attrs.trim()).toBe("topic='foo' subtopic='bar' context='baz'");
    });
})

describe("parseOpenCloseTagsWithTabsAsContent", () => {
    test("should parse tags with tabs as content", () => {
        const content = "<AiReference topic='foo' subtopic='bar' context='baz'>\t\t</AiReference>";
        const pattern = /<AiReference\b((?:[^"'>]|"[^"]*"|'[^']*')*?)>([\s\r\n]*)<\/AiReference>/g;
        const result = parseOpenCloseTagsWithoutContent(content, pattern);
        expect(result[0].attrs.trim()).toBe("topic='foo' subtopic='bar' context='baz'");
    });
})

describe("parseOpenCloseTagsWithNewLinesAsContent", () => {
    test("should parse tags with new lines as content", () => {
        const content = "<AiReference topic='foo' subtopic='bar' context='baz'>\n\n</AiReference>";
        const pattern = /<AiReference\b((?:[^"'>]|"[^"]*"|'[^']*')*?)>([\s\r\n]*)<\/AiReference>/g;
        const result = parseOpenCloseTagsWithoutContent(content, pattern);
        expect(result[0].attrs.trim()).toBe("topic='foo' subtopic='bar' context='baz'");
    });
})

describe("parseOpenCloseTagsWithReturnAndNewLinesAsContent", () => {
    test("should parse tags with return and new lines as content", () => {
        const content = "<AiReference topic='foo' subtopic='bar' context='baz'>\r\n\r\n</AiReference>";
        const pattern = /<AiReference\b((?:[^"'>]|"[^"]*"|'[^']*')*?)>([\s\r\n]*)<\/AiReference>/g;
        const result = parseOpenCloseTagsWithoutContent(content, pattern);
        expect(result[0].attrs.trim()).toBe("topic='foo' subtopic='bar' context='baz'");
    });
})

