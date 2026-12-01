# BECK In the day — 톡메모 스타일 일정·메모

준규님 업무용 일정·메모 앱. 톡메모의 UX(주/월 달력, 기간 메모, 즐겨찾기 상단 정렬, 체크 취소선,
말하듯 입력하는 하단 입력창)를 그대로 살리고, BECK 브리핑·용지 발주/입고 일정·단가표 바로가기를
한 화면에 붙였습니다.

- 주소: https://beck-akajk.github.io/family-day-dashboard/talk-memo/
- 허브 시트: `BECK 데일리 - 톡메모 일정·브리핑`
  `1FJfvfk62u3yW-3_kTUa305jd0k5Yscw7QG1j-XbR74I`

## 쓰는 법

| 하고 싶은 것 | 방법 |
| --- | --- |
| 일정 추가 | 맨 아래 입력창에 말하듯 입력 → `내일 9시 회의`, `12/3~12/5 두릭스 납기 확인`, `금요일마다 롤스티커 출력 !중요` |
| 기간 메모 | 종료일을 넣으면 그 기간 내 어느 날짜를 눌러도 계속 보입니다 (배지 `12.03 ~ 12.05`) |
| 중요 표시 | 카드 상세에서 ★ 또는 입력할 때 `!중요` — 즐겨찾기는 항상 맨 위 |
| 완료 | 오른쪽 체크박스 → 취소선. `완료목록` 알약을 켜면 완료분까지 보입니다 |
| 순서 | 카드 상세의 `↑ 위로` / `↓ 아래로` (데스크톱은 드래그) |
| 용지 일정 | 날짜에 걸린 `📦 12/02 입고예정 · 대한통상 B2 모조 260` 칩 + `단가표` 버튼 |
| 브리핑 | 하단 `브리핑·용지` 탭 — 오늘의 브리핑 전문, 다가오는 입고 타임라인, 단가표·자재현황표 링크 |
| 알림 | 항목에 알림 시간을 넣으면 그 시간에 앱 안 배너 + (허용 시) 브라우저 알림 |

데이터는 기기에 저장(localStorage)되므로 설정 없이 바로 동작합니다.

## 시트와 자동 동기화 (선택)

1. https://script.google.com 에서 새 프로젝트 → `Code.gs` 전체를 `downloads/TalkMemo_Code.gs.txt` 내용으로 교체
2. `배포 → 새 배포 → 웹 앱` / 실행 `나` / 액세스 `본인만` → `/exec` 주소 복사
3. 앱 오른쪽 위 `☰ → 설정`에 붙여넣고 `저장` → `연결 테스트`
4. 연결이 안 되면 `배포 관리 → 수정 → 새 버전`으로 다시 배포하거나, 액세스를 `모든 사용자`로 바꿔 배포

읽기는 JSONP, 쓰기는 `text/plain` POST 로 보내므로 별도 서버가 필요 없습니다.
시트가 기준이고, 20초 안에 만든 로컬 항목은 응답에 없으면 다시 올립니다.

## 시트 탭

- `TASKS` — id, type, title, note, category, start_date, end_date, repeat, starred, done, remind_time, sort_order, source, created_at, updated_at
- `BRIEFING` — date, time, title, summary, items_json, updated_at
- `PAPER_EVENTS` — date, event_type(입고예정|발주|단가확인), vendor, title, status, updated_at
- `LINKS` — label, category, url
