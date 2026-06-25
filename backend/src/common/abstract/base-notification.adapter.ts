export abstract class BaseNotificationAdapter<TPayload> {
  protected enabled = false;

  get isEnabled(): boolean {
    return this.enabled;
  }

  set isEnabled(value: boolean) {
    this.enabled = value;
  }

  abstract send(payload: TPayload): Promise<void>;
}
