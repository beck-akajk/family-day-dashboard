/**
 * 체험단 당첨 관리 — 구글 시트 동기화 (Google Apps Script)
 * ---------------------------------------------------------
 * 시트: ITEMS 탭 한 곳에 모든 항목이 쌓입니다.
 * 웹앱: GET ?action=get&callback=cb  → JSONP 로 목록 반환
 *       POST { items: [...] }        → 시트 전체를 그 목록으로 교체
 *
 * 배포: 배포 → 새 배포 → 웹 앱 / 실행: 나 / 액세스: 모든 사용자
 *       → 나오는 /exec 주소를 앱 설정에 붙여넣기
 */

var SHEET_NAME = 'ITEMS';

var HEADERS = [
  'id', 'status', 'title', 'platform', 'category', 'type',
  'condition', 'mission', 'missionType', 'benefit', 'deadline', 'url', 'memo',
  'createdAt', 'updatedAt', 'appliedAt', 'wonAt', 'doneAt'
];

/** 시트를 가져오고, 없으면 머리글까지 만들어 준다 */
function getSheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName(SHEET_NAME);
  if (!sh) {
    sh = ss.insertSheet(SHEET_NAME);
    var head = sh.getRange(1, 1, 1, HEADERS.length);
    head.setValues([HEADERS]);
    head.setFontWeight('bold');
    head.setBackground('#E9F1EC');
    head.setFontColor('#1B5E46');
    sh.setFrozenRows(1);
    sh.setColumnWidth(3, 320);
    sh.setColumnWidth(10, 260);
  }
  return sh;
}

/** 시트 → 항목 배열 */
function readItems_() {
  var sh = getSheet_();
  var lastRow = sh.getLastRow();
  if (lastRow < 2) return [];

  var values = sh.getRange(2, 1, lastRow - 1, HEADERS.length).getValues();
  var out = [];
  for (var i = 0; i < values.length; i++) {
    var row = values[i];
    if (!row[0] && !row[2]) continue;          // 빈 줄은 건너뜀
    var o = {};
    for (var c = 0; c < HEADERS.length; c++) {
      var v = row[c];
      if (v instanceof Date) v = Utilities.formatDate(v, Session.getScriptTimeZone(), 'yyyy-MM-dd');
      o[HEADERS[c]] = (v === null || v === '') ? '' : v;
    }
    o.createdAt = Number(o.createdAt) || 0;
    o.updatedAt = Number(o.updatedAt) || 0;
    o.appliedAt = Number(o.appliedAt) || 0;
    o.wonAt     = Number(o.wonAt)     || 0;
    o.doneAt    = Number(o.doneAt)    || 0;
    out.push(o);
  }
  return out;
}

/** 항목 배열 → 시트 전체 교체 */
function writeItems_(items) {
  var sh = getSheet_();
  var lastRow = sh.getLastRow();
  if (lastRow > 1) {
    sh.getRange(2, 1, lastRow - 1, HEADERS.length).clearContent();
  }
  if (!items.length) return 0;

  var rows = items.map(function (it) {
    it = it || {};
    return HEADERS.map(function (k) {
      var v = it[k];
      return (v === undefined || v === null) ? '' : v;
    });
  });

  sh.getRange(2, 1, rows.length, HEADERS.length).setValues(rows);
  return rows.length;
}

function jsonOut_(obj, callback) {
  var body = JSON.stringify(obj);
  if (callback) {
    return ContentService
      .createTextOutput(callback + '(' + body + ')')
      .setMimeType(ContentService.MimeType.JAVASCRIPT);
  }
  return ContentService
    .createTextOutput(body)
    .setMimeType(ContentService.MimeType.JSON);
}

function doGet(e) {
  var p = (e && e.parameter) || {};
  var callback = p.callback || '';
  try {
    return jsonOut_({
      ok: true,
      items: readItems_(),
      updatedAt: new Date().toISOString()
    }, callback);
  } catch (err) {
    return jsonOut_({ ok: false, error: String(err) }, callback);
  }
}

function doPost(e) {
  try {
    var body = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    var items = Array.isArray(body.items) ? body.items : [];
    var n = writeItems_(items);
    return ContentService
      .createTextOutput(JSON.stringify({ ok: true, count: n }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

/** 편집기에서 직접 실행해 시트를 점검할 때 */
function testRead() {
  var list = readItems_();
  Logger.log('항목 수: ' + list.length);
  if (list.length) Logger.log(JSON.stringify(list[0], null, 2));
}
