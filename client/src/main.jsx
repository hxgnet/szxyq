import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import './index.css';
import './minimal-ui.css';

// 启动流程保持最简单：不注册、不更新、不等待 Service Worker，也不自动刷新页面。
// 清理旧版本曾注册的 Service Worker；注销失败不影响 React 应用启动。
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.getRegistrations()
    .then((registrations) => Promise.all(registrations.map((item) => item.unregister())))
    .catch(() => {});
}


const rootElement = document.getElementById('root');

async function startApp() {
  try {
    if (window.__APP_UPDATE_CHECK__) {
      const shouldStart = await window.__APP_UPDATE_CHECK__;
      if (shouldStart === false) return;
    }
  } catch { /* 网络或缓存 API 不可用时仍允许页面启动 */ }

  if (!rootElement) return;
  ReactDOM.createRoot(rootElement).render(
    <React.StrictMode>
      <BrowserRouter useTransitions={false}>
        <App />
      </BrowserRouter>
    </React.StrictMode>
  );
}

startApp();
