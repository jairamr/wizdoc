import fs from 'node:fs';
import path from 'node:path';
import { fetchReferenceLookup } from '../src/components/ReferenceLookup';

// Helper to extract attribute values from tag string: e.g. topic="PostgreSQL"
// attributes are 'domain', 'topic', 'subtopic', 'context', 'referenceInfo'
function extractProp(attrs: string, propName: string): string {
  const regex = new RegExp(
    `${propName}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|{\`([^\`]*)\`}|{["']([^"']*)["']})`,
    'i'
  );
  const match = attrs.match(regex);
  if (!match) return '';
  return (match[1] ?? match[2] ?? match[3] ?? match[4] ?? '').trim();
}

// helper funtion to escape new line characters from input text
function escapeNewLines(text: string): string {
  return text.replace(/\n/g, '\\n');
}

// make a template literal from the tagContent
function makeTemplateLiteral(tagContent: string): string {
  const escapedContent = escapeNewLines(tagContent);
  return "`{" + escapedContent + "}`";
}

// Find all .md and .mdx files recursively
function findDocFiles(dir: string): string[] {
  const results: string[] = [];
  if (!fs.existsSync(dir)) return results;

  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...findDocFiles(fullPath));
    } else if (entry.isFile() && (entry.name.endsWith('.md') || entry.name.endsWith('.mdx'))) {
      results.push(fullPath);
    }
  }
  return results;
}

interface MatchItem {
  start: number;
  end: number;
  fullTag: string;
  tagText: string;
  attrs: string;
  domain: string,
  topic: string;
  subtopic: string;
  context: string;
  referenceInfo: string;
}

async function processDocFile(filePath: string): Promise<boolean> {
  const docContent = fs.readFileSync(filePath, 'utf-8');

  // Match 1: Self-closing <AiReference ... />
  // Supports multiline attributes and quoted values that might contain '>'
  const selfClosingRegex = /<AiReference\b((?:[^"'>]|"[^"]*"|'[^']*')*?)\/>/g;

  // Match 2: Empty open/close tag <AiReference ...>\s*</AiReference>
  const emptyTagRegex = /<AiReference\b((?:[^"'>]|"[^"]*"|'[^']*')*?)>([\s\r\n]*)<\/AiReference>/g;

  // Match 3: Non-empty open/close tag <AiReference ...>content</AiReference>
  const nonEmptyTagRegex = /<AiReference\b((?:[^"'>]|"[^"]*"|'[^']*')*?)>(.+)<\/AiReference>/g;
 
  const matches: MatchItem[] = [];

  // the input documetn can contain any combination oc <AiReference ... />, <AiReference ...>...</AiReference> tags.
  // all thee parrterns must be matched...
  for (const match of docContent.matchAll(selfClosingRegex)) {
    if (match.index === undefined) continue;
    const fullTag = match[0];
    const attrs = match[1];
    const tagText = '';
    const domain = extractProp(attrs, "domain");
    const topic = extractProp(attrs, 'topic');
    const subtopic = extractProp(attrs, 'subtopic');
    const context = extractProp(attrs, 'context');
    const referenceInfo = extractProp(attrs, 'referenceInfo');
    matches.push({
      start: match.index,
      end: match.index + fullTag.length,
      fullTag,
      tagText,
      attrs,
      domain,
      topic,
      subtopic,
      context,
      referenceInfo
    });
  }

  for (const match of docContent.matchAll(emptyTagRegex)) {
    if (match.index === undefined) continue;
    const fullTag = match[0];
    const attrs = match[1];
    const tagText = '';
    const domain = extractProp(attrs, 'domain');
    const topic = extractProp(attrs, 'topic');
    const subtopic = extractProp(attrs, 'subtopic');
    const context = extractProp(attrs, 'context');
    const referenceInfo = extractProp(attrs, 'referenceInfo');
    matches.push({
      start: match.index,
      end: match.index + fullTag.length,
      fullTag,
      tagText,     
      attrs,
      domain,
      topic,
      subtopic,
      context,
      referenceInfo,
    });
  }

  for(const match of docContent.matchAll(nonEmptyTagRegex)) {
    if (match.index === undefined) continue;
    const fullTag = match[0];
    const attrs = match[1];
    const tagText = match[2];
    const domain = extractProp(attrs, 'domain');
    const topic = extractProp(attrs, 'topic');
    const subtopic = extractProp(attrs, 'subtopic');
    const context = extractProp(attrs, 'context');
    const referenceInfo = extractProp(attrs, 'referenceInfo');
    matches.push({
      start: match.index,
      end: match.index + fullTag.length,
      fullTag,
      tagText,
      attrs,
      domain,
      topic,
      subtopic,
      context,
      referenceInfo,
    });
  }

  if (matches.length === 0) {
    console.log("No matches found");
    return false;
  }

  const relPath = path.relative(process.cwd(), filePath);
  console.log(`\n📄 Found ${matches.length} <AiReference /> tag(s) to process in: ${relPath}`);

  // Sort matches descending by starting index so slice replacements do not alter preceding offsets
  matches.sort((a, b) => b.start - a.start);

  let updatedContent = docContent;
  let successCount = 0;
  let api_key = process.env.OPENROUTER_API_KEY;
  if (!api_key) {
    console.error("OPENROUTER_API_KEY is not set in the environment variables.");
    return false;
  }
  for (const m of matches) {
    if (m.referenceInfo.trim() !== '') {
      console.log(`  ⏭️ Skipping "${m.topic}, ${m.subtopic} in context of: ${m.referenceInfo} is already populated.`);
      continue;
    }
    console.log(`  🤖 Calling ReferenceLookup for Topic: "${m.topic}", Subtopic: "${m.subtopic}", Context: "${m.context}"...`);
    try {
      const referenceText = await fetchReferenceLookup({
        domain: m.domain,
        topic: m.topic,
        subtopic: m.subtopic,
        context: m.context,
      });

      // reference text can be multi-line and with markdown formatting.
      // It needs to be wrapped in a template literal for MDX/Markdown parsing.
      // But if there are quotes in the reference text, it will break the template literal.
      // So we need to escape the quotes.
      // Actually, we can just use the template literal to wrap the reference text.
      // Construct replacement with newlines around content for MDX/Markdown parsing
      const cleanAttrs = m.attrs.trimEnd();      
      let replacement = '';
      if(m.tagText !== '') {
        replacement = `<AiReference${cleanAttrs} referenceInfo={${makeTemplateLiteral(referenceText)}} tagText={${makeTemplateLiteral(m.tagText)}}/>`;
      } else {
        replacement = `<AiReference${cleanAttrs} referenceInfo={${makeTemplateLiteral(referenceText)}}/>`;     
      }
      updatedContent =
        updatedContent.slice(0, m.start) + replacement + updatedContent.slice(m.end);
      successCount++;
      console.log(`  ✅ Successfully populated <AiReference> for "${m.topic}".`);
    } catch (err) {
      console.error(`  ❌ Failed to generate reference for "${m.topic}":`, err);
    }
  }

  if (successCount > 0 && updatedContent !== docContent) {
    fs.writeFileSync(filePath, updatedContent, 'utf-8');
    console.log(`  💾 Updated and saved: ${relPath}`);
    return true;
  }

  return false;
}

async function main() {
  console.log('🚀 Starting AI Reference Processor for Docusaurus docs...');

  const cliArgs = process.argv.slice(2);
  console.log("Process Args: ", process.argv);

  let filesToProcess: string[] = [];

  if (cliArgs.length > 0) {
    filesToProcess = cliArgs
      .map((f) => {
        if (path.isAbsolute(f)) return f;
        if (fs.existsSync(path.resolve(process.cwd(), f))) {
          return path.resolve(process.cwd(), f);
        }
        if (fs.existsSync(path.resolve(process.cwd(), 'wizdoc', f))) {
          return path.resolve(process.cwd(), 'wizdoc', f);
        }
        return path.resolve(process.cwd(), f);
      })
      .filter((f) => fs.existsSync(f) && (f.endsWith('.md') || f.endsWith('.mdx')));
    console.log(`Targeting ${filesToProcess.length} file(s) specified via arguments.`);
  } else {
    const candidateDocsDir = path.resolve(process.cwd(), 'docs');
    const candidateWizdocDocsDir = path.resolve(process.cwd(), 'wizdoc/docs');
    const docsDir = fs.existsSync(candidateDocsDir)
      ? candidateDocsDir
      : candidateWizdocDocsDir;
    filesToProcess = findDocFiles(docsDir);
    console.log(`Discovered ${filesToProcess.length} document(s) in ${path.relative(process.cwd(), docsDir)} directory.`);
  }

  let totalUpdated = 0;
  for (const file of filesToProcess) {
    const wasUpdated = await processDocFile(file);
    if (wasUpdated) totalUpdated++;
  }

  console.log(`\n🎉 Completed AI Reference processing! Modified ${totalUpdated} file(s).`);
}

main().catch((err) => {
  console.error('Fatal error during AI reference processing:', err);
  process.exit(1);
});
