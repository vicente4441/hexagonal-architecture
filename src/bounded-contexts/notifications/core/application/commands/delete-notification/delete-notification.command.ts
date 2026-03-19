export class DeleteNotificationCommand {
  constructor(
    readonly id: string,
    readonly userId: string,
  ) {}
}
