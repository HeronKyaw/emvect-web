import type { ReactNode } from "react";

export type SnippetLanguage = "python" | "ts" | "sql" | "curl";

type TokenKind =
  | "plain"
  | "keyword"
  | "string"
  | "number"
  | "type"
  | "func"
  | "comment"
  | "punct";

interface Token {
  kind: TokenKind;
  value: string;
}

const TOKEN_STYLE: Record<TokenKind, string | undefined> = {
  plain: undefined,
  keyword: "var(--code-keyword)",
  string: "var(--code-string)",
  number: "var(--code-number)",
  type: "var(--code-type)",
  func: "var(--code-func)",
  comment: "var(--code-comment)",
  punct: "var(--text-muted)",
};

const PY_KEYWORDS = new Set([
  "from",
  "import",
  "as",
  "def",
  "class",
  "return",
  "async",
  "await",
  "if",
  "elif",
  "else",
  "for",
  "in",
  "while",
  "with",
  "True",
  "False",
  "None",
  "and",
  "or",
  "not",
]);

const TS_KEYWORDS = new Set([
  "import",
  "from",
  "export",
  "const",
  "let",
  "var",
  "new",
  "async",
  "await",
  "function",
  "return",
  "if",
  "else",
  "for",
  "of",
  "in",
  "type",
  "interface",
  "true",
  "false",
  "null",
  "undefined",
]);

const SQL_KEYWORDS = new Set([
  "SELECT",
  "FROM",
  "WHERE",
  "ORDER",
  "BY",
  "LIMIT",
  "AS",
  "AND",
  "OR",
  "NOT",
  "IN",
  "ASC",
  "DESC",
  "INSERT",
  "INTO",
  "VALUES",
  "UPDATE",
  "SET",
  "DELETE",
  "CREATE",
  "INDEX",
  "USING",
  "ON",
  "JOIN",
  "LEFT",
  "INNER",
  "GROUP",
  "HAVING",
  "TRUE",
  "FALSE",
  "NULL",
]);

const HTTP_METHODS = new Set(["GET", "POST", "PUT", "PATCH", "DELETE", "HEAD", "OPTIONS"]);

function tokenizePythonOrTs(code: string, lang: "python" | "ts"): Token[] {
  const keywords = lang === "python" ? PY_KEYWORDS : TS_KEYWORDS;
  const tokens: Token[] = [];
  const regex =
    lang === "python"
      ? /(#[^\n]*)|("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')|(\b-?\d+(?:\.\d+)?\b)|(\b[A-Za-z_]\w*\b)(?=\s*\()|(\b[A-Za-z_]\w*\b)|([()[\]{}.,:=;]+)/g
      : /(\/\/[^\n]*)|("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`)|(\b-?\d+(?:\.\d+)?\b)|(\b[A-Za-z_$]\w*\b)(?=\s*\()|(\b[A-Za-z_$]\w*\b)|([()[\]{}.,:=;]+)/g;

  let lastIndex = 0;
  for (const match of code.matchAll(regex)) {
    const idx = match.index ?? 0;
    if (idx > lastIndex) {
      tokens.push({ kind: "plain", value: code.slice(lastIndex, idx) });
    }

    const [full, comment, str, num, fnCall, ident, punct] = match;
    if (comment) {
      tokens.push({ kind: "comment", value: comment });
    } else if (str) {
      tokens.push({ kind: "string", value: str });
    } else if (num) {
      tokens.push({ kind: "number", value: num });
    } else if (fnCall) {
      if (keywords.has(fnCall)) {
        tokens.push({ kind: "keyword", value: fnCall });
      } else if (/^[A-Z]/.test(fnCall)) {
        tokens.push({ kind: "type", value: fnCall });
      } else {
        tokens.push({ kind: "func", value: fnCall });
      }
    } else if (ident) {
      if (keywords.has(ident)) {
        tokens.push({ kind: "keyword", value: ident });
      } else if (/^[A-Z]/.test(ident)) {
        tokens.push({ kind: "type", value: ident });
      } else {
        tokens.push({ kind: "plain", value: ident });
      }
    } else if (punct) {
      tokens.push({ kind: "punct", value: punct });
    } else {
      tokens.push({ kind: "plain", value: full });
    }

    lastIndex = idx + full.length;
  }

  if (lastIndex < code.length) {
    tokens.push({ kind: "plain", value: code.slice(lastIndex) });
  }
  return tokens;
}

function tokenizeSql(code: string): Token[] {
  const tokens: Token[] = [];
  const regex =
    /(--[^\n]*)|('(?:''|[^'])*')|(::)([A-Za-z_]\w*)|(\$\d+)|(<=>|->>|->)|(\b\d+(?:\.\d+)?\b)|(\b[A-Za-z_]\w*\b)|([(),;=+-])/g;

  let lastIndex = 0;
  for (const match of code.matchAll(regex)) {
    const idx = match.index ?? 0;
    if (idx > lastIndex) {
      tokens.push({ kind: "plain", value: code.slice(lastIndex, idx) });
    }

    const [full, comment, str, castOp, castType, param, vecOp, num, ident, punct] = match;
    if (comment) {
      tokens.push({ kind: "comment", value: comment });
    } else if (str) {
      tokens.push({ kind: "string", value: str });
    } else if (castOp && castType) {
      tokens.push({ kind: "punct", value: castOp });
      tokens.push({ kind: "type", value: castType });
    } else if (param) {
      tokens.push({ kind: "func", value: param });
    } else if (vecOp) {
      tokens.push({ kind: "func", value: vecOp });
    } else if (num) {
      tokens.push({ kind: "number", value: num });
    } else if (ident) {
      if (SQL_KEYWORDS.has(ident.toUpperCase())) {
        tokens.push({ kind: "keyword", value: ident });
      } else {
        tokens.push({ kind: "plain", value: ident });
      }
    } else if (punct) {
      tokens.push({ kind: "punct", value: punct });
    } else {
      tokens.push({ kind: "plain", value: full });
    }

    lastIndex = idx + full.length;
  }

  if (lastIndex < code.length) {
    tokens.push({ kind: "plain", value: code.slice(lastIndex) });
  }
  return tokens;
}

function tokenizeJsonPayload(inner: string): Token[] {
  const tokens: Token[] = [];
  const regex =
    /("(?:\\.|[^"\\])*")(\s*:)|("(?:\\.|[^"\\])*")|(-?\d+(?:\.\d+)?)|(\b(?:true|false|null)\b)|([{}[\],:])/g;

  let lastIndex = 0;
  for (const match of inner.matchAll(regex)) {
    const idx = match.index ?? 0;
    if (idx > lastIndex) {
      tokens.push({ kind: "plain", value: inner.slice(lastIndex, idx) });
    }

    const [full, key, colon, str, num, bool, punct] = match;
    if (key && colon) {
      tokens.push({ kind: "type", value: key });
      tokens.push({ kind: "punct", value: colon });
    } else if (str) {
      tokens.push({ kind: "string", value: str });
    } else if (num) {
      tokens.push({ kind: "number", value: num });
    } else if (bool) {
      tokens.push({ kind: "keyword", value: bool });
    } else if (punct) {
      tokens.push({ kind: "punct", value: punct });
    } else {
      tokens.push({ kind: "plain", value: full });
    }

    lastIndex = idx + full.length;
  }

  if (lastIndex < inner.length) {
    tokens.push({ kind: "plain", value: inner.slice(lastIndex) });
  }
  return tokens;
}

function tokenizeCurl(code: string): Token[] {
  const tokens: Token[] = [];
  const regex =
    /(^|\s)(curl)\b|(https?:\/\/[^\s'"]+)|("(?:\\.|[^"\\])*")|('([^']*)')|(\s)(--?[A-Za-z][A-Za-z0-9-]*)|(\b(?:GET|POST|PUT|PATCH|DELETE|HEAD|OPTIONS)\b)|(\\)/g;

  let lastIndex = 0;
  for (const match of code.matchAll(regex)) {
    const idx = match.index ?? 0;
    if (idx > lastIndex) {
      tokens.push({ kind: "plain", value: code.slice(lastIndex, idx) });
    }

    const [
      full,
      cmdLead,
      cmd,
      url,
      doubleStr,
      singleStr,
      singleInner,
      flagLead,
      flag,
      method,
      backslash,
    ] = match;

    if (cmd) {
      if (cmdLead) tokens.push({ kind: "plain", value: cmdLead });
      tokens.push({ kind: "func", value: cmd });
    } else if (url) {
      tokens.push({ kind: "string", value: url });
    } else if (doubleStr) {
      tokens.push({ kind: "string", value: doubleStr });
    } else if (singleStr) {
      const trimmed = (singleInner ?? "").trim();
      if (trimmed.startsWith("{") || trimmed.startsWith("[")) {
        tokens.push({ kind: "punct", value: "'" });
        tokens.push(...tokenizeJsonPayload(singleInner ?? ""));
        tokens.push({ kind: "punct", value: "'" });
      } else {
        tokens.push({ kind: "string", value: singleStr });
      }
    } else if (flag) {
      if (flagLead) tokens.push({ kind: "plain", value: flagLead });
      tokens.push({ kind: "keyword", value: flag });
    } else if (method && HTTP_METHODS.has(method)) {
      tokens.push({ kind: "type", value: method });
    } else if (backslash) {
      tokens.push({ kind: "punct", value: backslash });
    } else {
      tokens.push({ kind: "plain", value: full });
    }

    lastIndex = idx + full.length;
  }

  if (lastIndex < code.length) {
    tokens.push({ kind: "plain", value: code.slice(lastIndex) });
  }
  return tokens;
}

function tokenize(code: string, language: SnippetLanguage): Token[] {
  switch (language) {
    case "python":
      return tokenizePythonOrTs(code, "python");
    case "ts":
      return tokenizePythonOrTs(code, "ts");
    case "sql":
      return tokenizeSql(code);
    case "curl":
      return tokenizeCurl(code);
  }
}

export function HighlightedCode({
  code,
  language,
}: {
  code: string;
  language: SnippetLanguage;
}) {
  const tokens = tokenize(code, language);

  return (
    <code>
      {tokens.map((tok, i): ReactNode => {
        const color = TOKEN_STYLE[tok.kind];
        if (!color) return tok.value;
        return (
          <span key={i} style={{ color }}>
            {tok.value}
          </span>
        );
      })}
    </code>
  );
}
