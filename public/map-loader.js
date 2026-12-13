const mapStatus = document.getElementById('mapStatus');
const mapStatusText = document.getElementById('mapStatusText');
const mapElement = document.getElementById('map');
const controls = ['search-container', 'buttons', 'opacitySlider', 'loginPanel', 'favoritesPanel']
  .map(id => document.getElementById(id));
let authorizationFailed = false;

for (const control of controls) control.hidden = true;

function showComparisonLinks(message) {
  mapElement.hidden = true;
  mapStatus.hidden = false;
  mapStatusText.textContent = message;
  for (const control of controls) control.hidden = true;
}

window.gm_authFailure = () => {
  authorizationFailed = true;
  showComparisonLinks('Google 지도 인증에 실패했습니다. 아래 비교 화면에서 계속 볼 수 있습니다.');
};

window.initializeSeoulMap = () => {
  if (authorizationFailed) return;
  try {
    mapElement.hidden = false;
    initMap();
    mapStatus.hidden = true;
    // 로그인 후에는 기존 코드가 즐겨찾기 패널의 display 상태를 관리합니다.
    for (const control of controls) control.hidden = false;
  } catch {
    showComparisonLinks('Google 지도를 초기화하지 못했습니다. 아래 비교 화면을 이용하세요.');
  }
};

async function loadGoogleMaps() {
  if (location.protocol === 'file:') {
    showComparisonLinks('서버 없이 연대별 원본 지도를 볼 수 있습니다.');
    return;
  }
  try {
    const response = await fetch('/api/map-config');
    if (!response.ok) throw new Error('Map configuration is unavailable.');
    const { mapsKey } = await response.json();
    if (!mapsKey) {
      showComparisonLinks('Google 지도 키를 설정하지 않아도 아래 비교 화면에서 현재 지도와 겹쳐 볼 수 있습니다.');
      return;
    }
    const url = new URL('https://maps.googleapis.com/maps/api/js');
    url.searchParams.set('key', mapsKey);
    url.searchParams.set('libraries', 'places');
    url.searchParams.set('callback', 'initializeSeoulMap');
    url.searchParams.set('loading', 'async');
    const script = document.createElement('script');
    script.src = url.href;
    script.async = true;
    script.addEventListener('error', () => {
      showComparisonLinks('Google 지도 연결에 실패했습니다. 아래 비교 화면을 이용하세요.');
    }, { once: true });
    document.head.append(script);
  } catch {
    showComparisonLinks('지도 설정을 읽지 못했습니다. 아래 비교 화면을 이용하세요.');
  }
}

loadGoogleMaps();
