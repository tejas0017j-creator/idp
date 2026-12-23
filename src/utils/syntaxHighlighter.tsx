import React from 'react';

export interface CodeToken {
  type: 'keyword' | 'string' | 'number' | 'comment' | 'type' | 'function' | 'operator' | 'punctuation' | 'identifier' | 'whitespace';
  value: string;
}

const KEYWORDS = new Set([
  'export', 'import', 'from', 'default', 'function', 'return', 'const', 'let', 'var',
  'if', 'else', 'for', 'while', 'switch', 'case', 'break', 'continue', 'try', 'catch',
  'finally', 'throw', 'new', 'typeof', 'instanceof', 'as', 'in', 'of', 'class',
  'interface', 'type', 'extends', 'implements', 'async', 'await', 'enum', 'public',
  'private', 'protected', 'readonly', 'static'
]);

const BUILTIN_TYPES = new Set([
  'number', 'string', 'boolean', 'any', 'void', 'null', 'undefined', 'never', 'unknown',
  'Record', 'Array', 'Map', 'Set', 'Promise', 'Partial', 'Pick', 'Omit', 'Required'
]);

const BUILTIN_GLOBALS = new Set([
  'Math', 'JSON', 'console', 'window', 'document', 'parseFloat', 'parseInt', 'isNaN',
  'setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'
]);

export function tokenizeCode(code: string): CodeToken[] {
  const tokens: CodeToken[] = [];
  let i = 0;
  const len = code.length;

  while (i < len) {
    const char = code[i];

    // 1. Whitespace & newlines
    if (/\s/.test(char)) {
      let ws = '';
      while (i < len && /\s/.test(code[i])) {
        ws += code[i];
        i++;
      }
      tokens.push({ type: 'whitespace', value: ws });
      continue;
    }

    // 2. Single-line comment //
    if (char === '/' && code[i + 1] === '/') {
      let comment = '';
      while (i < len && code[i] !== '\n') {
        comment += code[i];
        i++;
      }
      tokens.push({ type: 'comment', value: comment });
      continue;
    }

    // 3. Multi-line comment /* ... */
    if (char === '/' && code[i + 1] === '*') {
      let comment = '/*';
      i += 2;
      while (i < len && !(code[i] === '*' && code[i + 1] === '/')) {
        comment += code[i];
        i++;
      }
      if (i < len) {
        comment += '*/';
        i += 2;
      }
      tokens.push({ type: 'comment', value: comment });
      continue;
    }

    // 4. Strings (double, single, backtick)
    if (char === '"' || char === "'" || char === '`') {
      const quote = char;
      let str = quote;
      i++;
      let escaped = false;
      while (i < len) {
        const c = code[i];
        str += c;
        i++;
        if (c === '\\') {
          escaped = !escaped;
        } else if (c === quote && !escaped) {
          break;
        } else {
          escaped = false;
        }
      }
      tokens.push({ type: 'string', value: str });
      continue;
    }

    // 5. Numbers (including floats, hex)
    if (/\d/.test(char) || (char === '.' && /\d/.test(code[i + 1] || ''))) {
      let num = '';
      if (char === '0' && (code[i + 1] === 'x' || code[i + 1] === 'X')) {
        num += code[i] + code[i + 1];
        i += 2;
        while (i < len && /[0-9a-fA-F]/.test(code[i])) {
          num += code[i];
          i++;
        }
      } else {
        while (i < len && /[\d.]/.test(code[i])) {
          num += code[i];
          i++;
        }
      }
      tokens.push({ type: 'number', value: num });
      continue;
    }

    // 6. Identifiers, keywords, types
    if (/[a-zA-Z_$]/.test(char)) {
      let ident = '';
      while (i < len && /[a-zA-Z0-9_$]/.test(code[i])) {
        ident += code[i];
        i++;
      }

      // Check following char for function call
      let isFunc = false;
      let peek = i;
      while (peek < len && /\s/.test(code[peek])) peek++;
      if (code[peek] === '(') {
        isFunc = true;
      }

      if (KEYWORDS.has(ident)) {
        tokens.push({ type: 'keyword', value: ident });
      } else if (BUILTIN_TYPES.has(ident)) {
        tokens.push({ type: 'type', value: ident });
      } else if (BUILTIN_GLOBALS.has(ident) || isFunc) {
        tokens.push({ type: 'function', value: ident });
      } else {
        tokens.push({ type: 'identifier', value: ident });
      }
      continue;
    }

    // 7. Operators
    if (/[-+*/%=<>!&|^~?:]/.test(char)) {
      let op = char;
      i++;
      while (i < len && /[-+*/%=<>!&|^~?:]/.test(code[i])) {
        op += code[i];
        i++;
      }
      tokens.push({ type: 'operator', value: op });
      continue;
    }

    // 8. Punctuation
    if (/[{}()[\].,;]/.test(char)) {
      tokens.push({ type: 'punctuation', value: char });
      i++;
      continue;
    }

    // Default fallback
    tokens.push({ type: 'punctuation', value: char });
    i++;
  }

  return tokens;
}

export function getTokenClassName(token: CodeToken, isDark: boolean): string {
  switch (token.type) {
    case 'comment':
      return isDark ? 'text-[#859398] italic' : 'text-[#6b7c80] italic';
    case 'string':
      return isDark ? 'text-[#cef79e] font-semibold' : 'text-[#2a7e19] font-semibold';
    case 'keyword':
      return isDark ? 'text-[#7ee787] font-bold' : 'text-[#0969da] font-bold';
    case 'type':
      return isDark ? 'text-[#79c0ff]' : 'text-[#0550ae]';
    case 'function':
      return isDark ? 'text-[#e5c07b] font-medium' : 'text-[#8250df] font-medium';
    case 'number':
      return isDark ? 'text-[#ff9e64]' : 'text-[#cf222e]';
    case 'operator':
      return isDark ? 'text-[#ff7b72]' : 'text-[#cf222e]';
    case 'punctuation':
      return isDark ? 'text-[#c9cbbe]' : 'text-[#24292f]';
    case 'identifier':
    default:
      return isDark ? 'text-[#f7f7f5]' : 'text-[#24292f]';
  }
}

interface HighlightedCodeLine {
  lineNumber: number;
  tokens: CodeToken[];
}

export function tokenizeByLines(code: string): HighlightedCodeLine[] {
  const allTokens = tokenizeCode(code);
  const lines: HighlightedCodeLine[] = [];
  let currentTokens: CodeToken[] = [];
  let currentLine = 1;

  for (const token of allTokens) {
    if (token.value.includes('\n')) {
      const parts = token.value.split('\n');
      for (let p = 0; p < parts.length; p++) {
        if (parts[p].length > 0) {
          currentTokens.push({ type: token.type, value: parts[p] });
        }
        if (p < parts.length - 1) {
          lines.push({ lineNumber: currentLine++, tokens: currentTokens });
          currentTokens = [];
        }
      }
    } else {
      currentTokens.push(token);
    }
  }

  if (currentTokens.length > 0 || lines.length === 0) {
    lines.push({ lineNumber: currentLine, tokens: currentTokens });
  }

  return lines;
}
