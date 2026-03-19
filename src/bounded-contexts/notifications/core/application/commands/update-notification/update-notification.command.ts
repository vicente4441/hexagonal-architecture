export class UpdateNotificationCommand {
  constructor(
    readonly id: string,
    readonly userId: string,
    readonly read: boolean,
  ) {}
}
