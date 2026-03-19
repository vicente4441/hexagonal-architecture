import { InvalidFormatException } from 'src/bounded-contexts/shared/domain/exceptions/invalid-format-exception';

export class Comment {
  constructor(private readonly value: string) {
    this.validate(value);
    this.value = value;
  }

  static create(comment: string) {
    return new Comment(comment);
  }

  static fromString(comment: string) {
    return new Comment(comment);
  }

  private validate(comment: string) {
    const commentRegex = /^(?:[\p{L}\p{N}]+(?:[.,!?'"()\-:;]*\s+|$)){1,256}$/u;

    if (!commentRegex.test(comment))
      throw new InvalidFormatException('Comment');
  }

  toString() {
    return this.value;
  }
}
