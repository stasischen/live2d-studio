# Live 2D 스튜디오

제작 도구와 예제가 포함된 Skill입니다. 이미지를 읽고 코드를 실행할 수 있는 에이전트에게 사용 권한이 있는 캐릭터 그림과 아래 지시문을 보내세요.

> https://stasischen.github.io/live2d-studio/AGENTS.md 를 읽고 선택한 캐릭터의 파츠를 나누고 가려진 부분을 채워 움직이게 해 주세요. 루니는 예시입니다. 원본을 보존하고 직접 재생한 다음 오프라인 웹페이지와 레이어가 있는 PSD를 전달해 주세요.

**[활용 예시｜Lingourmet 홈페이지](https://lingourmet.web.app/)** — 루니의 한국어 인사에 답해 보세요.

**[AI로 만들기](AGENTS.md)** · [제작 도구](maker/README.md) · [Demo](https://stasischen.github.io/live2d-studio/maker/demo.html) · [PSD2Live](https://github.com/tsunehimatoi/psd2live)

[中文](README.md)　｜　[English](README.en.md)　｜　[日本語](README.ja.md)　｜　**한국어**

[전신 캐릭터 움직여 보기](https://stasischen.github.io/live2d-studio/?lang=ko)　｜　[제스처 한 프레임씩 비교](https://stasischen.github.io/live2d-studio/hands.html)　｜　[그림으로 보는 제작 과정](https://github.com/stasischen/live2d-studio/tree/main/docs)　｜　[Skill 설치](https://github.com/stasischen/live2d-studio/tree/main/skills/rig-2d-character)

[▶ 31초로 보는 스튜디오: 코스튬 귀, 파츠 분리 PSD, 제스처, 표정, 4개 언어 화면](https://stasischen.github.io/live2d-studio/media/lunni-promo.mp4)　세로 영상 · 음성과 음악 포함

중국어·한국어 자막이 있는 [18초 한국어 음성 데모](https://stasischen.github.io/live2d-studio/media/lunni-korean.mp4)도 있어요.

원화를 파츠로 나누고, 가려진 부분을 채우고, 리깅해서 브라우저에서 루니를 직접 움직이기까지. 바로 체험해 보거나, 그림 가이드를 따라 나만의 캐릭터를 만들 수 있어요. 스튜디오 화면은 중국어, 영어, 일본어, 한국어로 바꿀 수 있어요. 제스처 비교 페이지와 가이드는 중국어로 되어 있어요.

[![반신 원화에서 파츠를 다시 겹쳐 전신으로 시험 조립](docs/images/layers/origin.webp)](docs/cutting.md)

## 루니를 함께 한 번 만들어 보기

1. [인터랙티브 파츠 분리 도해](https://stasischen.github.io/live2d-studio/docs/layers.html)　부위를 클릭하고 슬라이더를 끌어 레이어를 하나씩 살펴보세요.
2. [파츠 분리 실습](docs/cutting.md)　가슴 리본부터 시작해 마스크 그리기, 밑바탕 채우기, 제자리에 다시 겹치기를 배워요.
3. [리깅과 다듬기](docs/rigging.md)　팔꿈치와 무릎 회전축, 입 모양 수정 전후, 신발 6단계 테스트를 비교해요.

[![리본의 실제 절단선과 아래 천을 채운 모습](docs/images/layers/patch.webp)](docs/cutting.md)

![양손 하트를 하는 루니와 컨트롤 패널](docs/images/studio.ko.webp)

## 이 세 가지를 먼저 해 보세요

1. **좌우 스텝**을 눌러 치마, 무릎, 발끝의 움직임을 보세요. **초기화**를 누르면 선 자세로 돌아와요.
2. **제스처** 탭에서 **손가락 하트**를 고르고 **손 클로즈업**을 눌러 검지가 엄지 위로 교차하는 모습을 보세요. 이어서 **양손 하트**로 가슴 앞에서 손이 닿는 위치도 확인해 보세요.
3. 제스처 비교 페이지에서 指愛心(손가락 하트)를 고르세요. 75%와 100%까지 끌어 보고 왼손·오른손을 바꿔 보세요. A와 B는 각 제스처의 수정 전후이고, 손가락 하트의 A는 바로 이전 수정본이에요.

## 내 컴퓨터에서 실행하기

저장소 전체를 내려받은 뒤 루트 폴더에서 `python3 -m http.server 8000 --bind 127.0.0.1`을 실행하고 `http://127.0.0.1:8000/`를 여세요. WebGL을 지원하는 데스크톱 Chrome을 사용하세요. HTML 파일 하나가 약 12MB라서 처음에는 캐릭터가 나타날 때까지 조금 기다려야 해요.

브라우저용으로 묶은 데모 버전이에요. 캐릭터 데이터, 텍스처, 데모 음성은 페이지 안에 들어 있어요. 제작 도구는 별도로 제공해요. Cubism 모델은 포함되어 있지 않아요. 제스처 비교는 넓은 데스크톱 화면에 맞춰져 있어요.

## 파츠 분리 PSD

[psd/lunni.psd](psd/lunni.psd)는 루니의 전신 파츠예요. 1480 × 3300, 69개 레이어. 머리카락, 얼굴 파츠, 팔과 손의 여러 포즈, 다리와 신발, 그리고 데모에는 쓰지 않은 치마 색상과 의상도 들어 있어요. [파츠 분리 실습](docs/cutting.md)과 함께 보면 레이어마다 어떻게 자르고 어디를 채웠는지 확인할 수 있어요.

## 이용 범위

플레이어는 [PSD2Live](https://github.com/tsunehimatoi/psd2live)를 바탕으로 수정했으며 [MIT 고지](NOTICE.txt)를 유지하고 있어요. 루니 캐릭터 이미지, 파츠 분리 PSD, 음성, 데모 스크린샷은 감상과 학습용이며 소재로 쓰는 것은 허락하지 않아요. 나만의 캐릭터를 만들 때는 사용 권한이 있는 원화와 음성을 써 주세요.
