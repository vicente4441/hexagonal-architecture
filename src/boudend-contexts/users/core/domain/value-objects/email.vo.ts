export class UserEmail {
  private readonly value: string;

  private constructor(value: string) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(value)) {
      throw new Error('Invalid email format');
    }
    this.value = value;
  }

  static fromString(email: string): UserEmail {
    return new UserEmail(email);
  }

  toString(): string {
    return this.value;
  }
}
