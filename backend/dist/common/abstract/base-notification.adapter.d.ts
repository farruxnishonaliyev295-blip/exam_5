export declare abstract class BaseNotificationAdapter<TPayload> {
    protected enabled: boolean;
    get isEnabled(): boolean;
    set isEnabled(value: boolean);
    abstract send(payload: TPayload): Promise<void>;
}
