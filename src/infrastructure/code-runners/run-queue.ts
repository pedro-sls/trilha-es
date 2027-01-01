/** Runs jobs one at a time and lets the ones already requested be cancelled. */
export class RunQueue {
  private tail: Promise<unknown> = Promise.resolve();
  /** Grows on `cancel`, to tell apart the jobs requested before it. */
  private generation = 0;

  /** Jobs must not reject, or the ones behind them would never run. */
  add<T>(job: (isCancelled: () => boolean) => T | Promise<T>): Promise<T> {
    const generation = this.generation;
    const result = this.tail.then(() => job(() => generation !== this.generation));
    this.tail = result;
    return result;
  }

  cancel(): void {
    this.generation += 1;
  }
}
