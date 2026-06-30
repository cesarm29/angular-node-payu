export class PayUException extends Error {
  constructor(
    message: string,
    public readonly code?: string,
    public readonly raw?: any
  ) {
    super(message);
    this.name = 'PayUException';
  }
}
