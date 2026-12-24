// A window with a list of videos to watch and tick off. Used by cpp_revision.js and java_revision.js.
// `name` is the start of the element ids in index.html, for example "cpp" for #cppRevisionModal.

function createVideoCourse(name, parts, storageKey) {
  const element = id => document.getElementById(name + id);
  const allVideos = parts.flatMap(part => part.videos);
  let watched = new Set();

  function loadWatched() {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) || '[]');
      watched = new Set(saved.filter(id => allVideos.some(v => v.id === id)));
    } catch (e) {
      watched = new Set();
    }
  }

  function saveWatched() {
    try { localStorage.setItem(storageKey, JSON.stringify([...watched])); } catch (e) {}
    announceSave();
  }

  const totalMinutes = videos => videos.reduce((sum, v) => sum + v.minutes, 0);

  function formatTime(minutes) {
    const h = Math.floor(minutes / 60);
    const m = minutes % 60;
    return h === 0 ? `${m} min` : m === 0 ? `${h}h` : `${h}h ${m}m`;
  }

  function updateProgress() {
    const done = allVideos.filter(v => watched.has(v.id));
    const percentage = Math.round((totalMinutes(done) / totalMinutes(allVideos)) * 100);
    element('ProgressText').textContent =
      `${done.length} / ${allVideos.length} videos watched, ${formatTime(totalMinutes(allVideos) - totalMinutes(done))} left`;
    element('ProgressFill').style.width = `${percentage}%`;
  }

  function createVideoRow(video) {
    const row = document.createElement('div');
    row.className = `hud-row ${watched.has(video.id) ? 'completed' : ''}`;
    row.innerHTML = `
      <input type="checkbox" class="custom-checkbox" id="${name}-${video.id}" aria-label="Watched" ${watched.has(video.id) ? 'checked' : ''}>
      <div class="hud-row-info">
        <label class="hud-row-title" for="${name}-${video.id}">${video.title}</label>
        <span class="hud-row-text">${video.focus.replace(/</g, '&lt;')}</span>
        <span class="hud-row-meta">${video.channel} <i class="fa-solid fa-angle-right"></i> <strong>${formatTime(video.minutes)}</strong></span>
      </div>
      <span class="cyber-pill ${video.must ? 'pill-cyan' : 'pill-purple'}">${video.must ? 'Must watch' : 'Optional'}</span>
      <a href="https://www.youtube.com/watch?v=${video.id}" target="_blank" rel="noopener" class="link-btn link-yt" title="Watch on YouTube">
        <i class="fa-brands fa-youtube"></i> Watch
      </a>
    `;

    row.querySelector('.custom-checkbox').addEventListener('change', e => {
      if (e.target.checked) watched.add(video.id);
      else watched.delete(video.id);
      row.classList.toggle('completed', e.target.checked);
      saveWatched();
      updateProgress();
    });

    return row;
  }

  function renderVideos() {
    const container = element('RevisionContainer');
    container.innerHTML = '';

    parts.forEach((part, i) => {
      const section = document.createElement('div');
      section.className = 'explanation-section';
      section.innerHTML = `<h3><i class="fa-solid ${part.icon}"></i> ${i + 1}. ${part.title} <span class="cpp-part-time">${formatTime(totalMinutes(part.videos))}</span></h3>`;
      part.videos.forEach(video => section.appendChild(createVideoRow(video)));
      container.appendChild(section);
    });

    element('TotalTime').textContent = formatTime(totalMinutes(allVideos));
    element('MustTime').textContent = formatTime(totalMinutes(allVideos.filter(v => v.must)));
    updateProgress();
  }

  document.addEventListener('DOMContentLoaded', () => {
    const modal = element('RevisionModal');
    if (!modal) return;

    loadWatched();
    renderVideos();

    element('Open').addEventListener('click', () => modal.classList.remove('hidden'));
    element('Close').addEventListener('click', () => modal.classList.add('hidden'));
    modal.addEventListener('click', e => {
      if (e.target === modal) modal.classList.add('hidden');
    });
  });

  // Used by backup and restore in today.js
  return {
    getWatched: () => [...watched],
    setWatched: ids => {
      watched = new Set(ids.filter(id => allVideos.some(v => v.id === id)));
      saveWatched();
      renderVideos();
    }
  };
}
