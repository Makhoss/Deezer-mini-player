// Deezer Mini Player — simple JSONP-based calls to Deezer API
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const results = document.getElementById('results');
const msg = document.getElementById('msg');

let currentAudio = null;
let currentPlayingId = null;

function clearResults(){
  results.innerHTML = '';
  msg.textContent = '';
}

function showMessage(text){
  msg.textContent = text;
}

function jsonpFetch(url){
  return new Promise((resolve, reject) => {
    const callbackName = 'dz_cb_' + Math.random().toString(36).slice(2);
    window[callbackName] = function(data){
      resolve(data);
      // cleanup
      delete window[callbackName];
      script.remove();
    };
    const script = document.createElement('script');
    script.src = url + (url.includes('?') ? '&' : '?') + 'output=jsonp&callback=' + callbackName;
    script.onerror = () => {
      reject(new Error('JSONP load error'));
      delete window[callbackName];
      script.remove();
    };
    document.body.appendChild(script);
  });
}

function renderTrack(track){
  const card = document.createElement('article');
  card.className = 'card';
  const img = document.createElement('img');
  img.className = 'art';
  img.src = track.album.cover_medium || track.album.cover;
  img.alt = track.title;

  const meta = document.createElement('div');
  meta.className = 'meta';

  const title = document.createElement('h3');
  title.className = 'title';
  title.textContent = track.title;

  const sub = document.createElement('p');
  sub.className = 'sub';
  sub.textContent = track.artist.name + ' — ' + track.album.title;

  const controls = document.createElement('div');
  controls.className = 'controls';

  const play = document.createElement('button');
  play.className = 'play-btn';
  play.textContent = 'Play';
  play.addEventListener('click', () => {
    if(!track.preview){
      alert('Aucun extrait disponible.');
      return;
    }
    // stop current audio if different
    if(currentPlayingId && currentPlayingId !== track.id){
      if(currentAudio){
        currentAudio.pause();
        currentAudio.currentTime = 0;
      }
      // update other buttons (naive approach: re-render or find)
      Array.from(document.getElementsByClassName('play-btn')).forEach(b => {
        if(b !== play) b.textContent = 'Play';
      });
    }
    if(currentAudio && currentPlayingId === track.id && !currentAudio.paused){
      currentAudio.pause();
      play.textContent = 'Play';
    } else {
      if(!currentAudio || currentPlayingId !== track.id){
        if(currentAudio){
          currentAudio.pause();
        }
        currentAudio = new Audio(track.preview);
        currentPlayingId = track.id;
        currentAudio.addEventListener('ended', () => { play.textContent = 'Play'; });
      }
      currentAudio.play();
      play.textContent = 'Stop';
    }
  });

  const duration = document.createElement('div');
  duration.className = 'small';
  duration.textContent = 'Preview 30s';

  controls.appendChild(play);
  controls.appendChild(duration);

  meta.appendChild(title);
  meta.appendChild(sub);
  meta.appendChild(controls);

  card.appendChild(img);
  card.appendChild(meta);

  return card;
}

async function doSearch(q){
  clearResults();
  if(!q || q.trim().length < 1){
    showMessage('Entrez un terme de recherche.');
    return;
  }
  showMessage('Recherche en cours...');
  try{
    // Use Deezer search API. Example: https://api.deezer.com/search?q=eminem
    const encoded = encodeURIComponent(q);
    const url = 'https://api.deezer.com/search?q=' + encoded;
    const data = await jsonpFetch(url);
    if(!data || !data.data || data.data.length === 0){
      showMessage('Aucun résultat trouvé.');
      return;
    }
    showMessage('');
    data.data.forEach(track => {
      const card = renderTrack(track);
      results.appendChild(card);
    });
  } catch (err){
    console.error(err);
    showMessage('Erreur lors de la recherche. (Vérifiez votre connexion ou utilisez un proxy si nécessaire.)');
  }
}

searchBtn.addEventListener('click', () => doSearch(searchInput.value));
searchInput.addEventListener('keydown', (e) => {
  if(e.key === 'Enter') doSearch(searchInput.value);
});
