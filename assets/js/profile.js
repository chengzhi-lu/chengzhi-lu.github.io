const filters = document.querySelector('.filters');
const papers = document.querySelectorAll('.paper');
if (filters) filters.hidden = false;
filters?.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button) return;
  const kind = button.dataset.filter;
  for (const item of filters.querySelectorAll('button')) {
    item.setAttribute('aria-pressed', String(item === button));
  }
  for (const paper of papers) {
    paper.hidden = kind !== 'all' && paper.dataset.kind !== kind;
  }
});

// The profile remains usable when the optional Scholar feed is unavailable.
if (document.querySelector('#citations')) fetch('https://cdn.jsdelivr.net/gh/chengzhi-lu/chengzhi-lu.github.io@google-scholar-stats/gs_data_shieldsio.json')
  .then(response => response.json())
  .then(data => {
    if (/^[\d,]+$/.test(data.message)) {
      document.querySelector('#citations').textContent = '(' + data.message + ' citations)';
    }
  })
  .catch(() => {});
