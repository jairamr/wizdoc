import { extractProp } from "./TagPropertyExtracter";

describe("extract single property", () => {
    it("should extract the property", () => {
        const attrs = "topic=\"PostgreSQL\" subtopic=\"general reference\" context=\"software architecture and system design\"";
        const topic = extractProp(attrs, "topic");
        expect(topic).toBe("PostgreSQL");
    })
})

describe("extract multiple properties", () => {
    it("should extract all properties", () => {
        const attrs = "topic=\"PostgreSQL\" subtopic=\"general reference\" context=\"software architecture and system design\"";
        const topic = extractProp(attrs, "topic");
        const subtopic = extractProp(attrs, "subtopic");
        const context = extractProp(attrs, "context");
        expect(topic).toBe("PostgreSQL");
        expect(subtopic).toBe("general reference");
        expect(context).toBe("software architecture and system design");
    })
})