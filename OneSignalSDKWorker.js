/**
 * OneSignal Web Push — Service Worker (SDK v16)
 *
 * Production domain: https://anymos.site/
 * File phải phục vụ tại:  https://anymos.site/OneSignalSDKWorker.js
 * Scope:                  /
 *
 * Cấu hình bắt buộc trong OneSignal Dashboard:
 *   Settings → Platforms → Web Push
 *     - Site URL:                 https://anymos.site
 *     - Default notification icon: /logo.png
 *     - Service Worker path:       /OneSignalSDKWorker.js
 *     - Service Worker scope:      /
 *
 * SDK v16 chỉ cần 1 worker duy nhất (bản v15 cũ cần thêm
 * OneSignalSDKUpdaterWorker.js — v16 KHÔNG cần).
 */
importScripts('https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.sw.js');
