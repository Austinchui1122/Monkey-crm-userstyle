// ==UserScript==
// @name         Pest Killer CRM 柔和深色
// @namespace    pestkiller-crm
// @version      2.0
// @description  由 GitHub 自動同步 CRM 深色 CSS（配合 Night Eye 深色模式使用，唔掂預約色條）
// @match        https://pestskillerhk.app/*
// @run-at       document-start
// @grant        GM_xmlhttpRequest
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_registerMenuCommand
// @connect      raw.githubusercontent.com
// @updateURL    https://raw.githubusercontent.com/Austinchui1122/monkey-crm-userstyle/main/pk-crm-dark.user.js
// @downloadURL  https://raw.githubusercontent.com/Austinchui1122/monkey-crm-userstyle/main/pk-crm-dark.user.js
// ==/UserScript==

(function () {
  'use strict';

  const CSS_URL = 'https://raw.githubusercontent.com/Austinchui1122/monkey-crm-userstyle/main/pk-soft-dark.css';
  const MARK = '/* pk-soft-dark';          // 只接受以呢個標記開頭嘅回應，避免套用錯誤頁
  const CHECK_EVERY_MS = 10 * 60 * 1000;   // 最多每 10 分鐘問 GitHub 一次

  // 1) 即刻套用上次儲低嘅 CSS（唔使等網絡，GitHub 連唔到都照樣有深色）
  const style = document.createElement('style');
  style.id = 'pk-soft-dark';
  style.textContent = GM_getValue('css', '');

  // 每次都放去最尾，等冇 !important 嘅規則排喺網站自己嘅 CSS 之後
  const place = () => (document.head || document.documentElement).appendChild(style);
  place();
  document.addEventListener('DOMContentLoaded', place);
  window.addEventListener('load', place);

  const versionOf = (css) => (css.match(/pk-soft-dark (v[\d.]+)/) || [])[1] || '未知版本';

  // 2) 背景檢查 GitHub 有冇新版
  function check(manual) {
    const fresh = Date.now() - GM_getValue('checkedAt', 0) < CHECK_EVERY_MS;
    if (!manual && fresh && style.textContent) return;

    GM_xmlhttpRequest({
      method: 'GET',
      url: CSS_URL + '?t=' + Date.now(),
      timeout: 10000,
      onload: (res) => {
        const css = res.responseText || '';
        if (res.status !== 200 || !css.startsWith(MARK)) {
          if (manual) alert('更新失敗（HTTP ' + res.status + '），繼續用緊本機版本 ' + versionOf(style.textContent));
          return;
        }
        GM_setValue('checkedAt', Date.now());
        const changed = css !== GM_getValue('css', '');
        if (changed) {
          GM_setValue('css', css);
          style.textContent = css;
        }
        if (manual) alert(changed ? 'CSS 已更新至 ' + versionOf(css) : '已經係最新：' + versionOf(css));
      },
      onerror: () => { if (manual) alert('連唔到 GitHub，繼續用緊本機版本 ' + versionOf(style.textContent)); },
      ontimeout: () => { if (manual) alert('GitHub 冇回應，繼續用緊本機版本 ' + versionOf(style.textContent)); },
    });
  }

  check(false);
  GM_registerMenuCommand('立即更新 CSS', () => check(true));
})();
