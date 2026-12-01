import { parseSelfClosingTags } from "./TagParser";

describe("parseSelfClosingTags", () => {
    test("should parse self closing tags", () => {
        const content = "<AiReference topic='foo' subtopic='bar' context='baz' />";
        const pattern = /<AiReference\b((?:[^"'>]|"[^"]*"|'[^']*')*?)\/>/g;
        const result = parseSelfClosingTags(content, pattern);
        expect(result[0].trim()).toBe("topic='foo' subtopic='bar' context='baz'");
    });
})

describe("parseSelfClosingTagsWithEmptyContent", () => {
    test("should parse tags with empty content", () => {
        const content = "<AiReference topic='foo' subtopic='bar' context='baz' content='' />";
        const pattern = /<AiReference\b((?:[^"'>]|"[^"]*"|'[^']*')*?)\/>/g;
        const result = parseSelfClosingTags(content, pattern);
        expect(result[0].trim()).toBe("topic='foo' subtopic='bar' context='baz' content=''");
    });
})

describe("parseSelfClosingTagsWithContent", () => {
    test("should parse tags with content", () => {
        const content = "<AiReference topic='foo' subtopic='bar' context='baz' content='some thing' />";
        const pattern = /<AiReference\b((?:[^"'>]|"[^"]*"|'[^']*')*?)\/>/g;
        const result = parseSelfClosingTags(content, pattern);
        expect(result[0].trim()).toBe("topic='foo' subtopic='bar' context='baz' content='some thing'");
    });
})

describe("parseSelfClosingTagsWithMultilineAttributes", () => {
    test.failing("should fail to parse tags with multi-line attribute values", () => {
        const content = "<AiReference topic='foo' subtopic='bar' context='baz' data='line 1 \n line 2 \n line 3' />";
        const pattern = /<AiReference\b((?:[^"'>]|"[^"]*"|'[^']*')*?)\/>/g;
        const result = parseSelfClosingTags(content, pattern);
        expect(result[0]).toBe("topic='foo' subtopic='bar' context='baz' data='line 1 \n line 2 \n line 3'");
    });
})

describe("parseSelfClosingTagsWithMultilineAttributes", () => {
    test("should parse tags with multi-line attribute values when properly escaped", () => {
        const content = "<AiReference topic='foo' subtopic='bar' context='baz' data=`{'line 1 \n line 2 \n line 3'}` />";
        const pattern = /<AiReference\b((?:[^"'>]|"[^"]*"|'[^']*'|`[^`]*`)*?)\/>/g;
        const result = parseSelfClosingTags(content, pattern);
        expect(result[0].trim()).toBe("topic='foo' subtopic='bar' context='baz' data=`{'line 1 \n line 2 \n line 3'}`");
    });
})
