(() => {
  const root = document.documentElement;
  const toggle = document.getElementById('language-toggle');
  const nav = document.querySelector('.navbar-toggler');
  const originalTitle = document.title;
  const section = document.querySelector('title').dataset.zh;
  function render() {
    const zh = root.lang === 'zh-CN';
    toggle.textContent = zh ? 'EN' : '中文';
    toggle.lang = zh ? 'en' : 'zh-CN';
    toggle.setAttribute('aria-label', zh ? 'Switch to English' : '切换到中文');
    nav.setAttribute('aria-label', zh ? '展开或收起导航' : 'Toggle navigation');
    document.title = zh && section ? section + ' - 蒋庆远' : originalTitle;
    document.dispatchEvent(new Event('languagechange'));
  }
  toggle.addEventListener('click', () => {
    root.lang = root.lang === 'zh-CN' ? 'en' : 'zh-CN';
    try {
      localStorage.setItem('language', root.lang === 'zh-CN' ? 'zh' : 'en');
    } catch (_) { /* Language switching also works without storage. */ }
    render();
  });
  render();
  toggle.hidden = false;
})();
