/** A content file that breaks the documented format. Stops the build. */
export class ContentError extends Error {
  override readonly name = "ContentError";

  constructor(
    readonly file: string,
    readonly field: string,
    reason: string,
  ) {
    super(`${file}: campo "${field}": ${reason}`);
  }
}
