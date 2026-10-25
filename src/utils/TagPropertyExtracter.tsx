// Helper to extract attribute values from tag string: e.g. topic="PostgreSQL"
export function extractProp(attrs: string, propName: string): string {
  const regex = new RegExp(
    `${propName}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|{\`([^\`]*)\`}|{["']([^"']*)["']})`,
    'i'
  );
  const match = attrs.match(regex);
  if (!match) return '';
  return (match[1] ?? match[2] ?? match[3] ?? match[4] ?? '').trim();
}