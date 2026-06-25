"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BaseNotificationAdapter = void 0;
class BaseNotificationAdapter {
    constructor() {
        this.enabled = false;
    }
    get isEnabled() {
        return this.enabled;
    }
    set isEnabled(value) {
        this.enabled = value;
    }
}
exports.BaseNotificationAdapter = BaseNotificationAdapter;
//# sourceMappingURL=base-notification.adapter.js.map