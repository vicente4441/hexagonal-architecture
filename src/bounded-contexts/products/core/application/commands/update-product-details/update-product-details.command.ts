export class UpdateProductDetailsCommand {
  constructor(
    readonly id: string,
    readonly userId: string,
    readonly name: string,
    readonly categoryId: string,
    readonly price: string,
  ) {}
}
