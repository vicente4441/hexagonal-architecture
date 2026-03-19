export class DomainException extends Error {
  constructor(
    message: string,
    readonly statusCode: number,
  ) {
    super(message);
    this.name = this.constructor.name;
  }
}
