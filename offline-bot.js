/* Graceful offline fallback for the optional AI chat.
   Core bookkeeping remains available offline; this file does not emulate an AI model. */
(function () {
  function show(message) {
    if (typeof window.showChatError === 'function') {
      window.showChatError(message);
      return;
    }
    var box = document.getElementById('chatMessages');
    if (box) {
      var el = document.createElement('div');
      el.className = 'chat-msg error';
      el.textContent = message;
      box.appendChild(el);
      box.scrollTop = box.scrollHeight;
    }
  }
  window.OfflineBot = {
    send: function () {
      show('برای پاسخ هوش مصنوعی، اینترنت و کلید API لازم است. بخش ثبت حساب‌ها و معاملات به‌صورت آفلاین قابل استفاده است.');
    },
    fallback: function () { return false; }
  };
})();
