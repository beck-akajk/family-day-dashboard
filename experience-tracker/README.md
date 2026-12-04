# 체험단 당첨 관리

전자기기·게임기 체험단, 무리뷰 래플, 경품 이벤트를 **신청 후보 → 신청 → 당첨·진행중 → 완료**로 굴리는 개인용 대시보드.

- 앱: https://beck-akajk.github.io/family-day-dashboard/experience-tracker/
- 구글 시트(창고): https://docs.google.com/spreadsheets/d/1a0n_ytzPD4VLB8ck7-zOIO9Wpj4dhEJbakAysjeB9M4/edit

## 지금 기준 (2026-12-04)

준규님 확정 기준 **"내가 따로 들어가서 해야 되는 건은 빼고, 피클이 할 수 있는 것만"** 으로 정리했다. 목록은 **신청 완료 14건**(`av-01`, `ev-01`~`ev-13`)만 남았고 후보는 0건이다.

- 남기는 것: 로그인·결제·본인인증 없이 폼 제출만으로 응모되는 경품·설문·투표 중, 실제 제출을 마친 건
- 빼는 것: 로그인 필수(네이버·퀘이사존·레뷰·체리뷰·데일리뷰·리뷰노트), 결제·구매 후 페이백, PASS·SMS 본인인증, 앱 전용(카카오페이), 블로그·유튜브·릴스 업로드 필수
- 뺀 후보 10건(`qz-01`·`qz-02`·`qz-03`·`qz-05`·`kp-01`·`rv-01`·`cr-01`·`dl-01`·`rn-01`·`as-01`)은 `candidates.json`·시트에서 지웠고, 이미 앱을 쓰던 기기의 `localStorage`에서도 한 번 지운다(`index.html`의 `PRUNE_OUT`, `et.curated.20261204.v4`).
- 후보 카드의 버튼은 헷갈리지 않도록 `신청하기` → **`신청함 처리`** 로 바꿨다(피클이 이미 대신 신청했다는 뜻).

## 구성

| 파일 | 역할 |
| --- | --- |
| `index.html` | 앱 전체(화면·상태 로직·동기화). localStorage `et.items.v1`에 저장 |
| `candidates.json` | 발굴된 후보 목록. 앱이 열릴 때 읽어 **중복 없이** 합친다 |
| `Code.gs` | 구글 시트 동기화용 Apps Script. 시트 확장 프로그램 → Apps Script에 붙여넣고 웹앱으로 배포 |

## 후보 합치기

`candidates.json`은 아래 형태의 배열이면 된다(`work/experience_candidates.json`과 같은 필드).

```json
[
  {
    "title": "닌텐도 스위치2 체험단",
    "platform": "다나와 DPG",
    "category": "게임기·콘솔",
    "type": "체험단(후기)",
    "condition": "구매 없이 신청 · 블로그 필요 없음",
    "mission": "간단 후기 3줄",
    "deadline": "2026-12-15",
    "url": "https://..."
  }
]
```

- `category`: `게임기·콘솔` / `전자기기·IT` / `생활·식품` / `기타`
- `type`: `체험단(후기)` / `무리뷰 래플·추첨` / `커뮤니티 이벤트`
- `deadline`: `YYYY-MM-DD`, 상시면 `상시`
- 파일을 갱신하고 새로고침하면 새 항목만 추가된다. 한 번 합쳐진 항목은 `localStorage et.merged.v1`에 기록되어 다시 추가되지 않는다(앱에서 지운 후보도 되살아나지 않음).

## 구글 시트 동기화

1. 시트의 **확장 프로그램 → Apps Script**에 `Code.gs` 전체를 붙여넣고 저장.
2. **배포 → 새 배포 → 웹 앱**, 실행 `나`, 액세스 **모든 사용자**.
3. 나온 `/exec` 주소를 앱 오른쪽 위 동기화 버튼 → 주소 칸에 붙여넣고 [저장 & 동기화].

`GET ?action=get&callback=cb` → JSONP로 목록, `POST {items:[...]}` → 시트 `ITEMS` 탭 전체 교체.

> 2026-12-04 17시 기준 정비 뒤 목록은 **신청 완료 14건**이다(후보 0건). 앱에서 상태를 바꿔 시트로 올리면 이 목록 전체가 다시 쓰이므로, 시트에 직접 행을 더하지 말고 앱이나 `candidates.json`으로 넣는 편이 안전하다.
