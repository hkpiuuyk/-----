// HTML에서 필요한 요소 찾기
const input = document.querySelector("#place_name");
const button = document.querySelector("#btn_add");
const list = document.querySelector("#place_list");

// 페이지가 열리면 지도 생성
const mapContainer = document.querySelector("#map");

const mapOption = {
    center: new kakao.maps.LatLng(37.5665, 126.9780),
    level: 3
};

const map = new kakao.maps.Map(mapContainer, mapOption);

// 추가 버튼을 클릭하면 실행
button.addEventListener("click", function () {
    const name = input.value.trim();

    if (name === "") {
        alert("맛집 이름을 입력해 주세요.");
        return;
    }

    const item = document.createElement("li");
    item.textContent = name;
    list.appendChild(item);

    input.value = "";
    input.focus();
});