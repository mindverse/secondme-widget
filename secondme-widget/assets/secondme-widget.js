(function () {
  'use strict';

  var AVATAR_URL = '';
  var isOpen = false;
  var loaded = false;

  // Read config from script tag or manual init
  function getConfig() {
    var scripts = document.querySelectorAll('script[data-avatar-url]');
    for (var i = 0; i < scripts.length; i++) {
      return { avatarUrl: scripts[i].getAttribute('data-avatar-url') };
    }
    return null;
  }

  function createWidget(avatarUrl) {
    AVATAR_URL = avatarUrl;

    // Inject styles
    var style = document.createElement('style');
    style.textContent = [
      '.sm-widget-bubble{position:fixed;bottom:24px;right:24px;width:56px;height:56px;border-radius:50%;background:linear-gradient(135deg,#7c3aed,#6d28d9);border:none;cursor:pointer;box-shadow:0 4px 14px rgba(109,40,217,.4);display:flex;align-items:center;justify-content:center;z-index:2147483646;transition:transform .2s,box-shadow .2s}',
      '.sm-widget-bubble:hover{transform:scale(1.08);box-shadow:0 6px 20px rgba(109,40,217,.5)}',
      '.sm-widget-bubble svg{width:26px;height:26px;fill:#fff}',
      '.sm-widget-bubble .sm-icon-close{display:none}',
      '.sm-widget-bubble.sm-open .sm-icon-chat{display:none}',
      '.sm-widget-bubble.sm-open .sm-icon-close{display:block}',
      '.sm-widget-panel{position:fixed;bottom:96px;right:24px;width:380px;height:620px;border-radius:16px;overflow:hidden;box-shadow:0 12px 40px rgba(0,0,0,.2);z-index:2147483645;opacity:0;transform:translateY(20px) scale(.95);pointer-events:none;transition:opacity .25s ease,transform .25s ease}',
      '.sm-widget-panel.sm-open{opacity:1;transform:translateY(0) scale(1);pointer-events:auto}',
      '.sm-widget-panel iframe{width:100%;height:100%;border:none}',
      '@media(max-width:480px){.sm-widget-panel{bottom:0;right:0;width:100%;height:100%;border-radius:0}.sm-widget-bubble{bottom:16px;right:16px}}'
    ].join('\n');
    document.head.appendChild(style);

    // Create panel
    var panel = document.createElement('div');
    panel.className = 'sm-widget-panel';
    panel.id = 'smWidgetPanel';
    panel.innerHTML = '<iframe id="smWidgetIframe" allow="microphone;autoplay;clipboard-write"></iframe>';
    document.body.appendChild(panel);

    // Create bubble
    var bubble = document.createElement('button');
    bubble.className = 'sm-widget-bubble';
    bubble.id = 'smWidgetBubble';
    bubble.innerHTML =
      '<svg class="sm-icon-chat" viewBox="0 0 24 24"><path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H5.2L4 17.2V4h16v12z"/></svg>' +
      '<svg class="sm-icon-close" viewBox="0 0 24 24"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/></svg>';
    bubble.addEventListener('click', toggle);
    document.body.appendChild(bubble);
  }

  function toggle() {
    isOpen = !isOpen;
    document.getElementById('smWidgetPanel').classList.toggle('sm-open', isOpen);
    document.getElementById('smWidgetBubble').classList.toggle('sm-open', isOpen);
    if (isOpen && !loaded) {
      document.getElementById('smWidgetIframe').src = AVATAR_URL;
      loaded = true;
    }
  }

  // Public API
  window.initSecondMeWidget = function (config) {
    if (!config || !config.avatarUrl) {
      console.error('[SecondMe Widget] avatarUrl is required');
      return;
    }
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', function () { createWidget(config.avatarUrl); });
    } else {
      createWidget(config.avatarUrl);
    }
  };

  // Auto-init from script tag
  var cfg = getConfig();
  if (cfg) {
    window.initSecondMeWidget(cfg);
  }
})();
