/** SQLite messages a beginner is likely to meet, in words they can act on. */
const TRANSLATIONS: readonly [RegExp, (...parts: string[]) => string][] = [
  [/^no such table: (.+)/, (table) => `A tabela \`${table}\` não existe.`],
  [/^no such column: (.+)/, (column) => `A coluna \`${column}\` não existe.`],
  [/^no such function: (.+)/, (name) => `A função \`${name}\` não existe.`],
  [
    /^ambiguous column name: (.+)/,
    (column) => `A coluna \`${column}\` existe em mais de uma tabela. Diga qual.`,
  ],
  [/^near "(.+)": syntax error/, (near) => `Erro de sintaxe perto de \`${near}\`.`],
  [
    /^(incomplete input|unrecognized token)/,
    () => "Comando incompleto: confira parênteses e aspas.",
  ],
  [/^table (.+) already exists/, (table) => `A tabela \`${table}\` já existe.`],
  [
    /^table (.+) has no column named (.+)/,
    (table, column) => `A tabela \`${table}\` não tem a coluna \`${column}\`.`,
  ],
  [
    /values for \d+ columns|columns but \d+ values/,
    () => "A quantidade de valores é diferente da quantidade de colunas.",
  ],
  [
    /^UNIQUE constraint failed: (.+)/,
    (column) => `Valor repetido em \`${column}\`, que não aceita repetição.`,
  ],
  [
    /^NOT NULL constraint failed: (.+)/,
    (column) => `A coluna \`${column}\` precisa de um valor.`,
  ],
  [
    /^FOREIGN KEY constraint failed/,
    () => "A chave estrangeira aponta para uma linha que não existe.",
  ],
  [
    /^CHECK constraint failed: (.+)/,
    (rule) => `O valor não respeita a regra \`${rule}\` da tabela.`,
  ],
  [
    /^misuse of aggregate/,
    () => "Função de agregação no lugar errado. Para filtrar grupos, use HAVING.",
  ],
];

export function describeSqlError(message: string): string {
  for (const [pattern, translate] of TRANSLATIONS) {
    const match = pattern.exec(message);
    if (match) return translate(...match.slice(1));
  }
  return `Erro do SQLite: ${message.slice(0, 300)}`;
}
