export class CreateProductCommand {
  constructor(
    readonly userId: string,
    readonly name: string,
    readonly categoryId: string,
    readonly price: string,
    readonly listingType: string,
  ) {}
}
