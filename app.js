/* ============================================================
   SPOTIFY CLONE — App Logic
   Mock data, dynamic rendering, playback controls, search
   ============================================================ */

(function () {
  'use strict';

  // ============================================================
  // 1. MOCK DATA
  // ============================================================

  const playlists = [
    { id: 1, name: 'Neon Horizons',        desc: 'Synthwave vibes for late nights',           img: 'assets/album_1.png', type: 'playlist' },
    { id: 2, name: 'Golden Hour',           desc: 'Warm sunset melodies',                      img: 'assets/album_2.png', type: 'playlist' },
    { id: 3, name: 'Deep Blue',             desc: 'Oceanic ambient soundscapes',               img: 'assets/album_3.png', type: 'playlist' },
    { id: 4, name: 'Cyber Circuit',         desc: 'Electronic beats & bass drops',             img: 'assets/album_4.png', type: 'playlist' },
    { id: 5, name: 'Crimson Smoke',         desc: 'Dark moody instrumentals',                  img: 'assets/album_5.png', type: 'playlist' },
    { id: 6, name: 'Daydream',              desc: 'Soft and dreamy lo-fi',                     img: 'assets/album_6.png', type: 'playlist' },
    { id: 7, name: 'Constellation',         desc: 'Cosmic ambient journeys',                   img: 'assets/album_7.png', type: 'playlist' },
    { id: 8, name: 'Monochrome',            desc: 'Minimal techno & deep house',               img: 'assets/album_8.png', type: 'playlist' },
  ];

  const artists = [
    { id: 101, name: 'Luna Wave',           desc: 'Artist',       img: 'assets/album_6.png', type: 'artist' },
    { id: 102, name: 'Midnight Circuit',    desc: 'Artist',       img: 'assets/album_4.png', type: 'artist' },
    { id: 103, name: 'Ember & Ash',         desc: 'Artist',       img: 'assets/album_5.png', type: 'artist' },
    { id: 104, name: 'Tidal Sound',         desc: 'Artist',       img: 'assets/album_3.png', type: 'artist' },
    { id: 105, name: 'Aurora Synth',        desc: 'Artist',       img: 'assets/album_1.png', type: 'artist' },
    { id: 106, name: 'Velvet Noir',         desc: 'Artist',       img: 'assets/album_8.png', type: 'artist' },
  ];

  const albums = [
    { id: 201, name: 'Afterglow',           desc: 'Luna Wave · 2024',         img: 'assets/album_2.png', type: 'album' },
    { id: 202, name: 'Binary Stars',        desc: 'Midnight Circuit · 2024',  img: 'assets/album_7.png', type: 'album' },
    { id: 203, name: 'Phosphene',           desc: 'Ember & Ash · 2025',       img: 'assets/album_5.png', type: 'album' },
    { id: 204, name: 'Oceanic',             desc: 'Tidal Sound · 2025',       img: 'assets/album_3.png', type: 'album' },
    { id: 205, name: 'Neon Cathedral',      desc: 'Aurora Synth · 2024',      img: 'assets/album_1.png', type: 'album' },
    { id: 206, name: 'Shadow Work',         desc: 'Velvet Noir · 2025',       img: 'assets/album_8.png', type: 'album' },
  ];

  const tracks = [
    { id: 301, title: 'Electric Dreams',        artist: 'Aurora Synth',       album: 'Neon Cathedral',  duration: '3:45', img: 'assets/album_1.png' },
    { id: 302, title: 'Sunset Boulevard',       artist: 'Luna Wave',          album: 'Afterglow',       duration: '4:12', img: 'assets/album_2.png' },
    { id: 303, title: 'Deep Current',           artist: 'Tidal Sound',        album: 'Oceanic',         duration: '3:28', img: 'assets/album_3.png' },
    { id: 304, title: 'Mainframe',              artist: 'Midnight Circuit',   album: 'Binary Stars',    duration: '5:01', img: 'assets/album_4.png' },
    { id: 305, title: 'Burning Low',            artist: 'Ember & Ash',        album: 'Phosphene',       duration: '3:55', img: 'assets/album_5.png' },
    { id: 306, title: 'Cloud Nine',             artist: 'Luna Wave',          album: 'Daydream',        duration: '4:33', img: 'assets/album_6.png' },
    { id: 307, title: 'Stellar Drift',          artist: 'Aurora Synth',       album: 'Neon Cathedral',  duration: '6:17', img: 'assets/album_7.png' },
    { id: 308, title: 'Void Walker',            artist: 'Velvet Noir',        album: 'Shadow Work',     duration: '4:08', img: 'assets/album_8.png' },
    { id: 309, title: 'Amber Light',            artist: 'Luna Wave',          album: 'Afterglow',       duration: '3:19', img: 'assets/album_2.png' },
    { id: 310, title: 'Submerge',               artist: 'Tidal Sound',        album: 'Oceanic',         duration: '5:44', img: 'assets/album_3.png' },
    { id: 311, title: 'Pulse Override',          artist: 'Midnight Circuit',   album: 'Binary Stars',    duration: '3:37', img: 'assets/album_4.png' },
    { id: 312, title: 'Phoenix Rise',            artist: 'Ember & Ash',       album: 'Phosphene',       duration: '4:22', img: 'assets/album_5.png' },
  ];

  // ============================================================
  // 2. STATE
  // ============================================================

  const state = {
    currentTrackIndex: 0,
    isPlaying: false,
    progress: 0,        // 0–100 percentage
    volume: 70,          // 0–100
    isShuffle: false,
    repeatMode: 0,       // 0 = off, 1 = all, 2 = one
    isLiked: false,
    progressInterval: null,
  };

  // ============================================================
  // 3. DOM REFERENCES
  // ============================================================

  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => document.querySelectorAll(sel);

  const dom = {
    sidebar:        $('#sidebar'),
    sidebarOverlay: $('#sidebar-overlay'),
    hamburger:      $('#btn-hamburger'),
    searchInput:    $('#search-input'),
    greetingText:   $('#greeting-text'),
    quickPlayGrid:  $('#quick-play-grid'),
    cardsMadeForYou: $('#cards-made-for-you'),
    cardsPopularArtists: $('#cards-popular-artists'),
    cardsNewReleases: $('#cards-new-releases'),
    trackList:      $('#track-list'),
    sidebarPlaylists: $('#sidebar-playlists'),

    // Now playing
    npArt:          $('#np-art'),
    npTitle:        $('#np-title'),
    npArtist:       $('#np-artist'),
    npLike:         $('#np-like'),
    npTimeCurrent:  $('#np-time-current'),
    npTimeTotal:    $('#np-time-total'),
    progressBar:    $('#progress-bar'),
    progressFill:   $('#progress-fill'),
    progressThumb:  $('#progress-thumb'),
    volumeBar:      $('#volume-bar'),
    volumeFill:     $('#volume-fill'),
    volumeThumb:    $('#volume-thumb'),
    btnPlayPause:   $('#btn-play-pause'),
    playPauseIcon:  $('#play-pause-icon'),
    btnShuffle:     $('#btn-shuffle'),
    btnPrev:        $('#btn-prev'),
    btnNext:        $('#btn-next'),
    btnRepeat:      $('#btn-repeat'),
    btnVolumeIcon:  $('#btn-volume-icon'),
    volumeIcon:     $('#volume-icon'),
  };

  // ============================================================
  // 4. SVG ICON HELPERS
  // ============================================================

  const icons = {
    play: '<path d="M8 5v14l11-7z" fill="currentColor"/>',
    pause: '<path d="M6 4h4v16H6zM14 4h4v16h-4z" fill="currentColor"/>',
    volumeHigh: '<path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z" fill="currentColor"/>',
    volumeLow: '<path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02z" fill="currentColor"/>',
    volumeMute: '<path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51A8.796 8.796 0 0021 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06a8.99 8.99 0 003.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z" fill="currentColor"/>',
    playSmall: '<path d="M8 5v14l11-7z" fill="currentColor"/>',
  };

  // ============================================================
  // 5. GREETING (time-based)
  // ============================================================

  function setGreeting() {
    const hour = new Date().getHours();
    let greeting;
    if (hour < 12) greeting = 'Good morning';
    else if (hour < 18) greeting = 'Good afternoon';
    else greeting = 'Good evening';
    dom.greetingText.textContent = greeting;
  }

  // ============================================================
  // 6. RENDER FUNCTIONS
  // ============================================================

  /** Create a play-button SVG */
  function playBtnSVG() {
    return `<svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>`;
  }

  /** Quick-play grid items */
  function renderQuickPlay() {
    const items = playlists.slice(0, 6);
    dom.quickPlayGrid.innerHTML = items.map(p => `
      <div class="quick-play__item" data-playlist-id="${p.id}">
        <img class="quick-play__img" src="${p.img}" alt="${p.name}" loading="lazy">
        <span class="quick-play__name">${p.name}</span>
        <button class="quick-play__play-btn" aria-label="Play ${p.name}">${playBtnSVG()}</button>
      </div>
    `).join('');
  }

  /** Generic card renderer */
  function renderCards(container, items, isArtist) {
    container.innerHTML = items.map(item => `
      <div class="card" data-id="${item.id}" data-type="${item.type}">
        <div class="card__img-wrapper${isArtist ? ' card__img-wrapper--circle' : ''}">
          <img class="card__img" src="${item.img}" alt="${item.name}" loading="lazy">
          <button class="card__play-btn" aria-label="Play ${item.name}">${playBtnSVG()}</button>
        </div>
        <div class="card__title">${item.name}</div>
        <div class="card__subtitle">${item.desc}</div>
      </div>
    `).join('');
  }

  /** Track list rows */
  function renderTrackList() {
    const rows = tracks.map((t, i) => `
      <div class="track-list__row${i === state.currentTrackIndex ? ' playing' : ''}" data-track-index="${i}">
        <div class="track-list__num-cell">
          <span class="track-list__num">${i + 1}</span>
          <span class="track-list__play-icon">${playBtnSVG()}</span>
        </div>
        <div class="track-list__title-cell">
          <img class="track-list__thumb" src="${t.img}" alt="${t.title}" loading="lazy">
          <div class="track-list__title-info">
            <div class="track-list__title-text">${t.title}</div>
            <div class="track-list__artist-text">${t.artist}</div>
          </div>
        </div>
        <div class="track-list__album">${t.album}</div>
        <div class="track-list__duration">${t.duration}</div>
      </div>
    `).join('');

    // Keep the header, replace rows
    const header = dom.trackList.querySelector('.track-list__header');
    dom.trackList.innerHTML = '';
    dom.trackList.appendChild(header);
    dom.trackList.insertAdjacentHTML('beforeend', rows);
  }

  /** Sidebar playlist list */
  function renderSidebarPlaylists() {
    dom.sidebarPlaylists.innerHTML = playlists.map(p => `
      <div class="sidebar__playlist-item" data-playlist-id="${p.id}">
        <img class="sidebar__playlist-img" src="${p.img}" alt="${p.name}" loading="lazy">
        <div class="sidebar__playlist-info">
          <div class="sidebar__playlist-name">${p.name}</div>
          <div class="sidebar__playlist-meta">Playlist · 24 songs</div>
        </div>
      </div>
    `).join('');
  }

  // ============================================================
  // 7. NOW-PLAYING UPDATE
  // ============================================================

  function updateNowPlaying() {
    const track = tracks[state.currentTrackIndex];
    if (!track) return;

    dom.npArt.src = track.img;
    dom.npArt.alt = track.title;
    dom.npTitle.textContent = track.title;
    dom.npArtist.textContent = track.artist;
    dom.npTimeTotal.textContent = track.duration;

    // Update track list active row
    $$('.track-list__row').forEach((row, i) => {
      row.classList.toggle('playing', i === state.currentTrackIndex);
    });

    // Reset progress
    state.progress = 0;
    updateProgressUI();
  }

  function updateProgressUI() {
    dom.progressFill.style.width = state.progress + '%';
    dom.progressThumb.style.left = state.progress + '%';

    // Calculate time display
    const track = tracks[state.currentTrackIndex];
    if (!track) return;
    const [mins, secs] = track.duration.split(':').map(Number);
    const totalSec = mins * 60 + secs;
    const currentSec = Math.floor((state.progress / 100) * totalSec);
    const curMin = Math.floor(currentSec / 60);
    const curSec = currentSec % 60;
    dom.npTimeCurrent.textContent = `${curMin}:${curSec.toString().padStart(2, '0')}`;
  }

  function updateVolumeUI() {
    dom.volumeFill.style.width = state.volume + '%';
    dom.volumeThumb.style.left = state.volume + '%';

    // Update icon
    let iconSVG;
    if (state.volume === 0) iconSVG = icons.volumeMute;
    else if (state.volume < 50) iconSVG = icons.volumeLow;
    else iconSVG = icons.volumeHigh;
    dom.volumeIcon.innerHTML = iconSVG;
  }

  function updatePlayPauseIcon() {
    dom.playPauseIcon.innerHTML = state.isPlaying ? icons.pause : icons.play;
  }

  // ============================================================
  // 8. PLAYBACK SIMULATION
  // ============================================================

  function startProgressSimulation() {
    if (state.progressInterval) clearInterval(state.progressInterval);
    const track = tracks[state.currentTrackIndex];
    if (!track) return;
    const [mins, secs] = track.duration.split(':').map(Number);
    const totalSec = mins * 60 + secs;
    const incrementPerSec = 100 / totalSec;

    state.progressInterval = setInterval(() => {
      state.progress += incrementPerSec;
      if (state.progress >= 100) {
        state.progress = 100;
        clearInterval(state.progressInterval);
        // Auto-next
        nextTrack();
      }
      updateProgressUI();
    }, 1000);
  }

  function stopProgressSimulation() {
    if (state.progressInterval) {
      clearInterval(state.progressInterval);
      state.progressInterval = null;
    }
  }

  function togglePlayPause() {
    state.isPlaying = !state.isPlaying;
    updatePlayPauseIcon();
    if (state.isPlaying) {
      startProgressSimulation();
    } else {
      stopProgressSimulation();
    }
  }

  function playTrack(index) {
    if (index < 0 || index >= tracks.length) return;
    stopProgressSimulation();
    state.currentTrackIndex = index;
    state.isPlaying = true;
    state.progress = 0;
    updateNowPlaying();
    updatePlayPauseIcon();
    startProgressSimulation();
  }

  function nextTrack() {
    let next;
    if (state.repeatMode === 2) {
      next = state.currentTrackIndex; // repeat one
    } else if (state.isShuffle) {
      next = Math.floor(Math.random() * tracks.length);
    } else {
      next = (state.currentTrackIndex + 1) % tracks.length;
    }
    playTrack(next);
  }

  function prevTrack() {
    // If past 3 seconds, restart; otherwise go previous
    if (state.progress > 5) {
      state.progress = 0;
      updateProgressUI();
      if (state.isPlaying) {
        stopProgressSimulation();
        startProgressSimulation();
      }
    } else {
      let prev;
      if (state.isShuffle) {
        prev = Math.floor(Math.random() * tracks.length);
      } else {
        prev = (state.currentTrackIndex - 1 + tracks.length) % tracks.length;
      }
      playTrack(prev);
    }
  }

  // ============================================================
  // 9. SLIDER INTERACTIONS (Progress & Volume)
  // ============================================================

  function setupSlider(barEl, fillEl, thumbEl, onUpdate) {
    let isDragging = false;

    function updateFromEvent(e) {
      const rect = barEl.getBoundingClientRect();
      let pct = ((e.clientX - rect.left) / rect.width) * 100;
      pct = Math.max(0, Math.min(100, pct));
      onUpdate(pct);
    }

    barEl.addEventListener('mousedown', (e) => {
      isDragging = true;
      updateFromEvent(e);
      document.addEventListener('mousemove', onMove);
      document.addEventListener('mouseup', onUp);
    });

    function onMove(e) {
      if (isDragging) updateFromEvent(e);
    }

    function onUp() {
      isDragging = false;
      document.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseup', onUp);
    }
  }

  // ============================================================
  // 10. SEARCH FILTER
  // ============================================================

  function setupSearch() {
    dom.searchInput.addEventListener('input', (e) => {
      const query = e.target.value.toLowerCase().trim();
      if (!query) {
        // Show all sections
        $$('.section').forEach(s => s.style.display = '');
        $$('.quick-play').forEach(s => s.style.display = '');
        $$('.greeting').forEach(s => s.style.display = '');
        renderCards(dom.cardsMadeForYou, playlists, false);
        renderCards(dom.cardsPopularArtists, artists, true);
        renderCards(dom.cardsNewReleases, albums, false);
        renderTrackList();
        return;
      }

      // Filter each section
      const filteredPlaylists = playlists.filter(p => p.name.toLowerCase().includes(query) || p.desc.toLowerCase().includes(query));
      const filteredArtists = artists.filter(a => a.name.toLowerCase().includes(query));
      const filteredAlbums = albums.filter(a => a.name.toLowerCase().includes(query) || a.desc.toLowerCase().includes(query));

      renderCards(dom.cardsMadeForYou, filteredPlaylists, false);
      renderCards(dom.cardsPopularArtists, filteredArtists, true);
      renderCards(dom.cardsNewReleases, filteredAlbums, false);

      // Hide empty sections
      $('#section-made-for-you').style.display = filteredPlaylists.length ? '' : 'none';
      $('#section-popular-artists').style.display = filteredArtists.length ? '' : 'none';
      $('#section-new-releases').style.display = filteredAlbums.length ? '' : 'none';

      // Filter tracks
      const filteredTracks = tracks.filter(t =>
        t.title.toLowerCase().includes(query) ||
        t.artist.toLowerCase().includes(query) ||
        t.album.toLowerCase().includes(query)
      );
      // Re-render track rows (simplified — replace in track list)
      const header = dom.trackList.querySelector('.track-list__header');
      dom.trackList.innerHTML = '';
      dom.trackList.appendChild(header);
      dom.trackList.insertAdjacentHTML('beforeend', filteredTracks.map((t, i) => `
        <div class="track-list__row" data-track-index="${tracks.indexOf(t)}">
          <div class="track-list__num-cell">
            <span class="track-list__num">${i + 1}</span>
            <span class="track-list__play-icon">${playBtnSVG()}</span>
          </div>
          <div class="track-list__title-cell">
            <img class="track-list__thumb" src="${t.img}" alt="${t.title}" loading="lazy">
            <div class="track-list__title-info">
              <div class="track-list__title-text">${t.title}</div>
              <div class="track-list__artist-text">${t.artist}</div>
            </div>
          </div>
          <div class="track-list__album">${t.album}</div>
          <div class="track-list__duration">${t.duration}</div>
        </div>
      `).join(''));

      $('#section-trending').style.display = filteredTracks.length ? '' : 'none';
    });
  }

  // ============================================================
  // 11. SIDEBAR MOBILE TOGGLE
  // ============================================================

  function setupSidebar() {
    dom.hamburger.addEventListener('click', () => {
      dom.sidebar.classList.toggle('open');
    });

    dom.sidebarOverlay.addEventListener('click', () => {
      dom.sidebar.classList.remove('open');
    });
  }

  // ============================================================
  // 12. FILTER PILLS
  // ============================================================

  function setupFilterPills() {
    $$('.filter-pill').forEach(pill => {
      pill.addEventListener('click', () => {
        $$('.filter-pill').forEach(p => p.classList.remove('active'));
        pill.classList.add('active');
        // Filter logic (visual only for sidebar)
      });
    });
  }

  // ============================================================
  // 13. NAV ITEMS
  // ============================================================

  function setupNavItems() {
    $$('.sidebar__nav-item').forEach(item => {
      item.addEventListener('click', () => {
        $$('.sidebar__nav-item').forEach(i => i.classList.remove('active'));
        item.classList.add('active');
        // Close mobile sidebar
        dom.sidebar.classList.remove('open');
      });
    });
  }

  // ============================================================
  // 14. EVENT LISTENERS
  // ============================================================

  function setupEventListeners() {
    // Play/Pause
    dom.btnPlayPause.addEventListener('click', togglePlayPause);

    // Next / Prev
    dom.btnNext.addEventListener('click', nextTrack);
    dom.btnPrev.addEventListener('click', prevTrack);

    // Shuffle
    dom.btnShuffle.addEventListener('click', () => {
      state.isShuffle = !state.isShuffle;
      dom.btnShuffle.classList.toggle('active', state.isShuffle);
    });

    // Repeat
    dom.btnRepeat.addEventListener('click', () => {
      state.repeatMode = (state.repeatMode + 1) % 3;
      dom.btnRepeat.classList.toggle('active', state.repeatMode > 0);
      // Visual hint for repeat-one
      if (state.repeatMode === 2) {
        dom.btnRepeat.style.position = 'relative';
      } else {
        dom.btnRepeat.style.position = '';
      }
    });

    // Like
    dom.npLike.addEventListener('click', () => {
      state.isLiked = !state.isLiked;
      dom.npLike.classList.toggle('active', state.isLiked);
    });

    // Volume icon (mute toggle)
    dom.btnVolumeIcon.addEventListener('click', () => {
      if (state.volume > 0) {
        state._prevVolume = state.volume;
        state.volume = 0;
      } else {
        state.volume = state._prevVolume || 70;
      }
      updateVolumeUI();
    });

    // Progress bar slider
    setupSlider(dom.progressBar, dom.progressFill, dom.progressThumb, (pct) => {
      state.progress = pct;
      updateProgressUI();
      // Restart simulation from new position
      if (state.isPlaying) {
        stopProgressSimulation();
        startProgressSimulation();
      }
    });

    // Volume bar slider
    setupSlider(dom.volumeBar, dom.volumeFill, dom.volumeThumb, (pct) => {
      state.volume = pct;
      updateVolumeUI();
    });

    // Track list row clicks
    dom.trackList.addEventListener('click', (e) => {
      const row = e.target.closest('.track-list__row');
      if (row) {
        const index = parseInt(row.dataset.trackIndex, 10);
        playTrack(index);
      }
    });

    // Quick-play clicks
    dom.quickPlayGrid.addEventListener('click', (e) => {
      const item = e.target.closest('.quick-play__item');
      if (item) {
        const playlistId = parseInt(item.dataset.playlistId, 10);
        // Play the first track that matches (simulated)
        const playlist = playlists.find(p => p.id === playlistId);
        if (playlist) {
          const matchIndex = tracks.findIndex(t => t.img === playlist.img);
          playTrack(matchIndex >= 0 ? matchIndex : 0);
        }
      }
    });

    // Card clicks
    [dom.cardsMadeForYou, dom.cardsPopularArtists, dom.cardsNewReleases].forEach(container => {
      container.addEventListener('click', (e) => {
        const card = e.target.closest('.card');
        if (card) {
          const type = card.dataset.type;
          const id = parseInt(card.dataset.id, 10);
          // Find a matching track
          let dataSet;
          if (type === 'playlist') dataSet = playlists;
          else if (type === 'artist') dataSet = artists;
          else dataSet = albums;
          const item = dataSet.find(d => d.id === id);
          if (item) {
            const matchIndex = tracks.findIndex(t => t.img === item.img);
            playTrack(matchIndex >= 0 ? matchIndex : 0);
          }
        }
      });
    });

    // Sidebar playlist clicks
    dom.sidebarPlaylists.addEventListener('click', (e) => {
      const item = e.target.closest('.sidebar__playlist-item');
      if (item) {
        $$('.sidebar__playlist-item').forEach(i => i.classList.remove('active'));
        item.classList.add('active');
        const playlistId = parseInt(item.dataset.playlistId, 10);
        const playlist = playlists.find(p => p.id === playlistId);
        if (playlist) {
          const matchIndex = tracks.findIndex(t => t.img === playlist.img);
          playTrack(matchIndex >= 0 ? matchIndex : 0);
        }
        // Close mobile sidebar
        dom.sidebar.classList.remove('open');
      }
    });

    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
      // Don't capture when typing in search
      if (e.target.tagName === 'INPUT') return;

      switch (e.code) {
        case 'Space':
          e.preventDefault();
          togglePlayPause();
          break;
        case 'ArrowRight':
          e.preventDefault();
          state.progress = Math.min(100, state.progress + 5);
          updateProgressUI();
          break;
        case 'ArrowLeft':
          e.preventDefault();
          state.progress = Math.max(0, state.progress - 5);
          updateProgressUI();
          break;
        case 'ArrowUp':
          e.preventDefault();
          state.volume = Math.min(100, state.volume + 5);
          updateVolumeUI();
          break;
        case 'ArrowDown':
          e.preventDefault();
          state.volume = Math.max(0, state.volume - 5);
          updateVolumeUI();
          break;
        case 'KeyN':
          nextTrack();
          break;
        case 'KeyP':
          prevTrack();
          break;
        case 'KeyM':
          dom.btnVolumeIcon.click();
          break;
      }
    });
  }

  // ============================================================
  // 15. TOPBAR SCROLL EFFECT
  // ============================================================

  function setupScrollEffect() {
    const mainEl = $('#main-content');
    const topbar = $('#topbar');

    mainEl.addEventListener('scroll', () => {
      if (mainEl.scrollTop > 100) {
        topbar.style.background = 'rgba(18, 18, 18, 0.95)';
      } else {
        topbar.style.background = 'rgba(24, 24, 24, 0.85)';
      }
    });
  }

  // ============================================================
  // 16. INITIALIZE
  // ============================================================

  function init() {
    setGreeting();
    renderQuickPlay();
    renderCards(dom.cardsMadeForYou, playlists, false);
    renderCards(dom.cardsPopularArtists, artists, true);
    renderCards(dom.cardsNewReleases, albums, false);
    renderTrackList();
    renderSidebarPlaylists();
    updateNowPlaying();
    updateVolumeUI();
    updatePlayPauseIcon();
    setupEventListeners();
    setupSearch();
    setupSidebar();
    setupFilterPills();
    setupNavItems();
    setupScrollEffect();
  }

  // Run on DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
