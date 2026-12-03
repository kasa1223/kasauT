// 1) Apps Script 웹 앱 배포 URL(…/exec)을 아래 SHEET_URL에 붙여넣으세요. (비워두면 결과가 전송되지 않습니다)
//    키링 사이트(index.html)와 식기 사이트(dish.html)가 같은 URL을 함께 사용합니다.
// 2) COMPLETE_URL / COMPLETE_URL_DISH 는 UseBerry '특정 URL 도달' 완료 조건에 입력할 주문 완료 페이지입니다.
// 3) 참여자 ID: 접속 주소 뒤에 ?pid=P01 처럼 붙이면 입력창 없이 자동 기록, 없으면 시작 시 입력창이 뜹니다.
// 4) MIN_ORDER: 키링 사이트 최소 주문 수량(10), MIN_ORDER_DISH: 식기 사이트 최소 주문 수량(5)
window.UT = {
  SHEET_URL: "https://script.google.com/macros/s/AKfycbzVVv4nQ5NJUCsCxj2z0TVmgaluzpFarqr3I7sKQPws0yljJWBRFz33AxxnbheyS0pw/exec",
  COMPLETE_URL: "complete.html",
  COMPLETE_URL_DISH: "dish-complete.html",
  MIN_ORDER: 10,
  MIN_ORDER_DISH: 5
};
