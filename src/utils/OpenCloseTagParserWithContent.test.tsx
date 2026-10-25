import { parseOpenCloseTagsWithContent } from './TagParser';

describe("parseOpenCloseTagsWithContent", () => {
    test("should parse tags with content", () => {
        const content = "<AiReference topic='foo' subtopic='bar' context='baz'>hello</AiReference>";
        const pattern = /<AiReference\b((?:[^"'>]|"[^"]*"|'[^']*')*?)>(.+)<\/AiReference>/g;
        const result = parseOpenCloseTagsWithContent(content, pattern);
        expect(result[0].attrs.trim()).toBe("topic='foo' subtopic='bar' context='baz'");
        expect(result[0].content.trim()).toBe("hello");
    });
})
