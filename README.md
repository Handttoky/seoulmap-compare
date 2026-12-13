# 서울 시계열 지도 비교

1963년, 1969년, 1975년에 제작된 서울 지도를 현재 Google 지도 위에 겹쳐 볼 수 있는 웹 프로젝트입니다. 과거 지도에서 기준점을 대조하고, 이미지 비율로 표시 범위를 계산해 오버레이 위치를 맞추는 작업을 진행했습니다.

## 키 없이 현재 지도와 비교하기

Node.js 22.9 이상에서 `npm install`과 `npm start`를 실행합니다. [로컬 첫 화면](http://localhost:3000/)에서 **키 없이 지도 비교하기**를 선택하면 연도와 불투명도를 바꿔 같은 위치의 옛 지도와 현재 지도를 비교할 수 있습니다. 비교 화면은 Leaflet과 OpenStreetMap을 사용하며 인터넷 연결이 필요합니다.

![현재 서울 지도와 1963년 지도를 불투명도 55%로 겹친 비교 화면](images/comparison-preview.png)

옛 지도는 기존 프로젝트의 표시 범위에 맞춰 근사 정렬했습니다. 원본만 보려면 `public/archive.html`을 브라우저로 열면 됩니다.

## Google Maps 기반 서비스 실행

Node.js 22.9 이상에서 프로젝트 루트에 `.env.example`을 `.env`로 복사하고, `GOOGLE_MAPS_BROWSER_KEY`에 Maps JavaScript API용 브라우저 키를 설정합니다. 브라우저 키는 실행할 주소로 웹사이트 제한을 걸고, 프로젝트에서 필요한 Google Maps API만 허용합니다.

```text
npm install
npm start
```

`http://localhost:3000`을 열고 연도를 선택한 뒤 투명도를 조절합니다. 지도 검색은 Geocoding과 기존 Places 자동완성 기능을 사용합니다. 새 Google Cloud 프로젝트에서는 사용할 수 있는 Places 기능을 [Google Maps 문서](https://developers.google.com/maps/documentation/javascript/reference/places-widget#Autocomplete)에서 확인할 수 있습니다. 키가 비어 있거나 지도 연결이 실패하면 키 없이 비교할 수 있는 화면으로 이동하는 링크가 표시됩니다.

## 회원·즐겨찾기 기능 실행

MySQL에 데이터베이스를 만들고 `schema.sql`을 적용한 뒤 `.env`의 `DB_HOST`, `DB_USER`, `DB_PASS`, `DB_NAME`, `SESSION_SECRET`을 설정합니다. 데이터베이스 연결은 회원·즐겨찾기 기능에서 사용합니다. 원본 지도 화면은 HTML 파일만 열면 볼 수 있습니다.

Express와 MySQL로 회원·즐겨찾기 기능을 구성했습니다. 해당 API 코드에는 AI 코딩 도구를 사용했습니다. 즐겨찾기에서 지원하는 동작은 장소 저장·조회·삭제와 저장한 위치로 이동입니다.

## 지도 자료

서울특별시 도시계획국 시설계획과의 1963년 서울시 도시계획가로망도, 1969년 서울특별시 기본계획 가로망도, 1975년 도시고속철도 시설결정요청 첨부 지도를 사용했습니다.
