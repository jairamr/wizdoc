export function parseSelfClosingTags(content: string, pattern: RegExp) {
  const matches = [...content.matchAll(pattern)];
  const tagProps: any[] = [];
  matches.forEach((match) => {
    tagProps.push(match[1]);
  });
  return tagProps;
}

export function parseOpenCloseTagsWithoutContent(content: string, pattern: RegExp) {
  const matches = [...content.matchAll(pattern)];
  const tagProps: any[] = [];
  matches.forEach((match) => {
    tagProps.push({attrs: match[1]});
  });
  return tagProps;
}

export function parseOpenCloseTagsWithContent(content: string, pattern: RegExp) {
  const matches = [...content.matchAll(pattern)];
  const tagProps: any[] = [];
  matches.forEach((match) => {
    tagProps.push({attrs: match[1], content: match[2]});
  });
  return tagProps;
} 