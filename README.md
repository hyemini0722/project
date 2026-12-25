# 사진으로 뜨개 도안

사진 속 옷이나 소품을 보고, 고른 사이즈에 맞는 대바늘 도안을 계산하는 웹페이지.

- `index.html`, `app.js`: 화면, 도안 그림, 뜨는 순서 영상, 사진 분석
- `pattern.js`: 콧수·단수·실 소요량 계산
- `pattern.test.js`: `node pattern.test.js`로 모든 품목·사이즈·실 조합 점검

사진 분석은 claude.ai 아티팩트로 열었을 때만 동작한다. 다른 곳에 올리려면 Claude API를 부르는 서버가 필요하다.
