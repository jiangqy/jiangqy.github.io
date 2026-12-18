(() => {
  const filters = document.getElementById('pub-filters');
  const search = filters.querySelector('input');
  const papers = document.querySelectorAll('.publication-entry[data-type]');
  const selected = { type: '', topic: '' };

  function update() {
    const terms = search.value.trim().toLowerCase().split(/\s+/);
    let count = 0;
    for (const paper of papers) {
      const { type, topic, search: text } = paper.dataset;
      paper.hidden = (selected.type && selected.type !== type) ||
        (selected.topic && !topic.split(/\s+/).includes(selected.topic)) ||
        !terms.every(term => text.toLowerCase().includes(term));
      if (!paper.hidden) count++;
    }
    filters.querySelector('[role="status"]').textContent =
      count ? '' : 'No matching publications.';
  }

  for (const group of filters.querySelectorAll('[data-key]')) {
    const buttons = group.querySelectorAll('button');
    for (const button of buttons) {
      button.addEventListener('click', () => {
        selected[group.dataset.key] = button.value;
        for (const option of buttons) {
          option.setAttribute('aria-pressed', String(option === button));
        }
        update();
      });
    }
  }
  search.addEventListener('input', update);
  filters.hidden = false;
  update();
})();
