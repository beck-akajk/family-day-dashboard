# 그림자 사냥꾼 · 세로 한 손 방치형 키우기 (프로토타입)

플레이 URL: https://beck-akajk.github.io/family-day-dashboard/idle-hunter/

## 구성

| 경로 | 설명 |
| --- | --- |
| `index.html` | 배포용 단일 파일 (CSS + JS 인라인). 이 파일만 배포합니다. |
| `src/index.tpl.html` | HTML 골격 (`/*__CSS__*/`, `/*__JS__*/` 자리에 주입) |
| `src/style.css` | 전체 스타일 (세로 9:16 레이아웃, 다크 네온 테마) |
| `src/01_core.js` | 설정값(CFG)·유틸·Web Audio·데이터·상태·스탯·저장/로드 |
| `src/02_world.js` | 전투 캔버스(스폰·자동공격·탭 강타·보스·이펙트·렌더링) |
| `src/03_ui.js` | HUD/탭 UI·업그레이드·스킬·동료·소환·던전·환생·광고·오프라인·부트 |
| `build.py` | `src/*` → `index.html` 빌드 |
| `phone.html` | 로컬 확인용 390×844 iframe 프레임 (배포하지 않음) |
| `screens/` | 검증 스크린샷 3장 (390×844) |

## 빌드 / 배포

```bash
python3 build.py                       # index.html 생성
cp index.html <family-day-dashboard 클론>/idle-hunter/index.html
cd <클론> && git add idle-hunter && git commit -m "..." && git push origin main
```

## 밸런스 손보는 곳

모든 수치는 `src/01_core.js`의 `CFG`에 모여 있습니다.

- 몬스터 체력 `baseMobHp`(15) × `mobHpMul`(1.24)^(스테이지-1)
- 골드 `baseGold`(3) × `goldMul`(1.21)^(스테이지-1)
- 공격력 `baseAtk`(12) × `atkMul`(1.135)^(레벨-1), 비용 `atkCost`(14) × `atkCostMul`(1.17)^(레벨-1)
- 보스 체력 = 일반 몹 × `bossHpMul`(9), 제한시간 `bossTime`(28초)
- 스테이지당 처치 수 `killsPerStage`(7)

시뮬레이션 기준 진행: STAGE 10 약 66초, 20 약 3.7분, 30 약 9분, 40 약 16분.

## 광고 연동 지점 (AdMob 전환 시)

`src/03_ui.js`의 `showAd(title, sub, cb)`가 2초 목업 광고입니다. 실제 SDK로 바꿀 때는 이 함수 안에서
보상형 광고를 호출하고 `cb()`를 성공 콜백에서 부르면 됩니다. 호출부는 4곳:

- `adBoost()` — 3분 2배속·공격 2배
- `adFever()` — 30초 골드 3배
- `adFree5()` — 장비 5회 무료 소환 (3분 쿨타임)
- `adOffline()` — 오프라인 보상 2배

## 저장

`localStorage['idle-hunter-save-v2']`에 5초마다 자동 저장. 오프라인 보상은 `lastSeen` 타임스탬프 기반
(90초 이상 자리 비움, 최대 4시간). 던전 탭 맨 아래 `게임 초기화`로 진행을 지울 수 있습니다.
