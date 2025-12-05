export interface FormatResult {
  newContent: string;
  newSelectionStart: number;
  newSelectionEnd: number;
}

export function toggleWrapper(
  content: string,
  start: number,
  end: number,
  wrapper: string
): FormatResult {
  const before = content.slice(0, start);
  const selection = content.slice(start, end);
  const after = content.slice(end);

  const wrapperLen = wrapper.length;

  // Check if already wrapped
  const isWrapped = before.endsWith(wrapper) && after.startsWith(wrapper);

  if (isWrapped) {
    // Unwrap
    return {
      newContent:
        before.slice(0, -wrapperLen) + selection + after.slice(wrapperLen),
      newSelectionStart: start - wrapperLen,
      newSelectionEnd: end - wrapperLen,
    };
  } else {
    // Wrap
    return {
      newContent: before + wrapper + selection + wrapper + after,
      newSelectionStart: start + wrapperLen,
      newSelectionEnd: end + wrapperLen,
    };
  }
}

export function toggleHeading(
  content: string,
  start: number,
  end: number,
  level: number
): FormatResult {
  // Find valid line start
  const lineStart = content.lastIndexOf("\n", start - 1) + 1;
  const lineEnd = content.indexOf("\n", end);
  const actualEnd = lineEnd === -1 ? content.length : lineEnd;

  const lineContent = content.slice(lineStart, actualEnd);
  const hashes = "#".repeat(level) + " ";

  let newLineContent = lineContent;
  if (lineContent.startsWith(hashes)) {
    // Remove heading
    newLineContent = lineContent.slice(hashes.length);
  } else if (lineContent.startsWith("#")) {
    // Change heading level - simplistic: remove existing hashes and add new
    newLineContent = hashes + lineContent.replace(/^#+\s*/, "");
  } else {
    // Add heading
    newLineContent = hashes + lineContent;
  }

  const diff = newLineContent.length - lineContent.length;

  return {
    newContent:
      content.slice(0, lineStart) + newLineContent + content.slice(actualEnd),
    newSelectionStart: start + diff, // Move cursor to keep relative pos logic simple? Or just keep it at the end of line
    newSelectionEnd: actualEnd + diff,
  };
}

export function insertLink(
  content: string,
  start: number,
  end: number
): FormatResult {
  const selection = content.slice(start, end);
  const template = `[${selection}](url)`;

  return {
    newContent: content.slice(0, start) + template + content.slice(end),
    newSelectionStart: start + selection.length + 3, // Select 'url' part
    newSelectionEnd: start + selection.length + 6,
  };
}

export function toggleList(
  content: string,
  start: number,
  end: number,
  prefix: string // "- " or "1. "
): FormatResult {
  // Find valid line start
  const lineStart = content.lastIndexOf("\n", start - 1) + 1;
  const lineEnd = content.indexOf("\n", end);
  const actualEnd = lineEnd === -1 ? content.length : lineEnd;

  const lineContent = content.slice(lineStart, actualEnd);

  let newLineContent = lineContent;
  if (lineContent.startsWith(prefix)) {
    // Remove list
    newLineContent = lineContent.slice(prefix.length);
  } else {
    // Add list
    newLineContent = prefix + lineContent;
  }

  const diff = newLineContent.length - lineContent.length;

  return {
    newContent:
      content.slice(0, lineStart) + newLineContent + content.slice(actualEnd),
    newSelectionStart: start + diff,
    newSelectionEnd: actualEnd + diff,
  };
}

export function toggleQuote(
  content: string,
  start: number,
  end: number
): FormatResult {
  return toggleList(content, start, end, "> ");
}

export function stripMarkdown(content: string): string {
  return content
    .replace(/(\*\*|__)(.*?)\1/g, "$2") // Bold
    .replace(/(\*|_)(.*?)\1/g, "$2") // Italic
    .replace(/~~(.*?)~~/g, "$1") // Strikethrough
    .replace(/<u>(.*?)<\/u>/g, "$1") // Underline
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1") // Links
    .replace(/^#+\s+/gm, "") // Headings
    .replace(/^(\-|\*|\d+\.)\s+/gm, "") // Lists
    .replace(/^>\s+/gm, "") // Quotes
    .replace(/`([^`]+)`/g, "$1"); // Inline code
}
