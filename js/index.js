// HTML에서 필요한 요소 찾기
const input = document.querySelector("#place_name");
const button = document.querySelector("#btn_add");
const list = document.querySelector("#place_list");

// 추가 버튼을 클릭하면 실행
button.addEventListener("click", function () {
    // 입력한 이름 가져오기
    const name = input.value.trim();

    // 이름이 비어 있으면 추가하지 않기
    if (name === "") {
        alert("맛집 이름을 입력해 주세요.");
        return;
    }

    // 목록에 넣을 li 태그 만들기
    const item = document.createElement("li");

    // li 안에 맛집 이름 넣기
    item.textContent = name;

    // ul 안에 li 추가하기
    list.appendChild(item);

    // 입력창 비우고 다시 입력할 수 있게 하기
    input.value = "";
    input.focus();

    // 지도를 넣을 HTML 요소 선택
    const mapContainer = document.querySelector("#map");

    // 지도의 시작 위치와 확대 정도
    const mapOption = {
        center: new kakao.maps.LatLng(37.5665, 126.9780),
        level: 3
    };

    // 지도 생성
    const map = new kakao.maps.Map(mapContainer, mapOption);
});