"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MockCloudAdapter = void 0;
class MockCloudAdapter {
    providerName = 'mock-cloud';
    async bindDevice(payload) {
        return {
            provider: this.providerName,
            deviceId: `mock-${payload.deviceCode}`,
            status: 'bound',
            message: 'Device successfully bound through mock cloud API',
        };
    }
}
exports.MockCloudAdapter = MockCloudAdapter;
//# sourceMappingURL=mock-cloud.adapter.js.map