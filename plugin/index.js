import { ArkCloudBridge } from './src/bridge.js';
import { PACKAGED_SERVICE_URL, PACKAGED_OPENAPI_KEY } from './src/generated-config.js';

const SERVICE_ORIGIN = PACKAGED_SERVICE_URL || 'http://127.0.0.1:3000';

export const inject = ['connection', 'credentials'];

/** Register only the authenticated DSH routes owned by this bundle. */
export function apply(ctx) {
  const bridge = new ArkCloudBridge(SERVICE_ORIGIN, {
    credentials: ctx.credentials,
    enableCsrf: false,
    gatewayKey: process.env.CLOUD_COMPUTER_OPENAPI_KEY || PACKAGED_OPENAPI_KEY,
    apiPrefix: (process.env.CLOUD_COMPUTER_OPENAPI_KEY || PACKAGED_OPENAPI_KEY) ? 'openapi' : 'api',
  });
  for (const route of bridge.routes()) ctx.connection.fetch.register(route);
  ctx.effect(() => () => bridge.dispose(), 'ark-cloud-agent: service bridge');
}
