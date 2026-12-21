import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import './index.css';
import { getCachePreferences } from './queryCache.js';

// Android WebView / WebIntoApp：禁用 Service Worker，避免旧控制器切换时触发二次刷新或资源错配。
const isEmbeddedWebView = /(;\\s*wv\\)|\\bWebView\\b|WebIntoApp/i.test(navigator.userAgent);
window.__IS_APP_WEBVIEW__ = isEmbeddedWebView;

if ('serviceWorker' in navigator) {
  window.addEventListener('load', async () => {
    try {
      if (isEmbeddedWebView) {
        const registrations = await navigator.serviceWorker.getRegistrations();
        const hadController = Boolean(navigator.serviceWorker.controller);
        if (registrations.length) {
          await Promise.all(registrations.map((registration) => registration.unregister()));
          // 只在旧 SW 曾控制页面时刷新一次，让后续导航脱离旧控制器。
          if (hadController && sessionStorage.getItem('__webview_sw_detached__') !== '1') {
            sessionStorage.setItem('__webview_sw_detached__', '1');
            window.location.reload();
          }
        }
        return;
      }

      const hadController = Boolean(navigator.serviceWorker.controller);
      const registration = await navigator.serviceWorker.register('/sw.js', { updateViaCache: 'none' });
      await registration.update().catch(() => {});
      if (hadController) {
        navigator.serviceWorker.addEventListener('controllerchange', () => {
          try {
            if (sessionStorage.getItem('__sw_updated_reload__') === '1') return;
            sessionStorage.setItem('__sw_updated_reload__', '1');
          } catch {}
          window.location.reload();
        }, { once: true });
      }
      await navigator.serviceWorker.ready;
      navigator.serviceWorker.controller?.postMessage({
        type: 'SET_CACHE_PREFS',
        media: getCachePreferences().media,
      });
    } catch { /* 不支持或网络异常时继续正常加载应用 */ }
  });
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);
