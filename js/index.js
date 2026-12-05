// 1. 내 맛집 목록
const savedInput = document.querySelector("#saved_name");
const addButton = document.querySelector("#btn_add");
const savedList = document.querySelector("#saved_list");
// 저장된 이름 불러오기
const names = JSON.parse(localStorage.getItem("myPlaces")) || [];
// 이름과 삭제 버튼 표시
function showName(name) {
    const item = document.createElement("li");
    item.textContent = name + " ";
    // 삭제 버튼 만들기
    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.textContent = "삭제";
    deleteButton.onclick = function () {
        // 클릭한 항목이 몇 번째인지 찾기
        const index = Array.from(savedList.children).indexOf(item);
        names.splice(index, 1); // 배열에서 삭제
        item.remove();         // 화면에서 삭제
        // 삭제한 상태로 저장
        localStorage.setItem("myPlaces", JSON.stringify(names));
    };
    item.appendChild(deleteButton);
    savedList.appendChild(item);
}
// 페이지를 열면 저장된 목록 표시
savedList.textContent = "";
names.forEach(showName);
// 추가 버튼 클릭
addButton.onclick = function () {
    const name = savedInput.value.trim();
    if (name === "") {
        alert("가게 이름을 입력해 주세요.");
        return;
    }
    names.push(name);
    showName(name);
    // 추가한 상태로 저장
    localStorage.setItem("myPlaces", JSON.stringify(names));
    savedInput.value = "";
    savedInput.focus();
};
// 2. 지도 만들기
const map = new kakao.maps.Map(document.querySelector("#map"), {
    center: new kakao.maps.LatLng(37.5665, 126.9780),
    level: 3
});
const places = new kakao.maps.services.Places();
let searchMarker = null;
let myMarker = null;
// 3. 가게 검색
const searchInput = document.querySelector("#place_name");
const searchButton = document.querySelector("#btn_search");
const searchList = document.querySelector("#place_list");
searchButton.onclick = function () {
    const keyword = searchInput.value.trim();
    if (keyword === "") {
        alert("검색할 가게 이름을 입력해 주세요.");
        return;
    }
    places.keywordSearch(keyword, function (data, status) {
        searchList.textContent = "";
        // 이전 검색 마커 지우기
        if (searchMarker !== null) {
            searchMarker.setMap(null);
        }
        if (status !== kakao.maps.services.Status.OK) {
            alert("검색 결과가 없거나 검색에 실패했어요.");
            return;
        }
        // 첫 번째 검색 결과
        const place = data[0];
        const position = new kakao.maps.LatLng(
            Number(place.y),
            Number(place.x)
        );
        // 검색한 가게로 지도 이동
        map.setLevel(3);
        map.setCenter(position);
        // 가게 위치에 마커 표시
        searchMarker = new kakao.maps.Marker({
            map: map,
            position: position
        });
        // 검색 결과에 이름과 주소 표시
        const item = document.createElement("li");
        item.textContent = place.place_name + " - " +
            (place.road_address_name || place.address_name);

        searchList.appendChild(item);
    });
};

// 4. 현재 위치로 이동
document.querySelector("#btn_location").onclick = function () {
    if (!navigator.geolocation) {
        alert("현재 위치 기능을 지원하지 않는 브라우저예요.");
        return;
    }
    navigator.geolocation.getCurrentPosition(
        function (result) {
            const position = new kakao.maps.LatLng(
                result.coords.latitude,
                result.coords.longitude
            );
            // 이전 현재 위치 마커 지우기
            if (myMarker !== null) {
                myMarker.setMap(null);
            }
            // 현재 위치에 마커 표시
            myMarker = new kakao.maps.Marker({
                map: map,
                position: position,
                title: "현재 위치"
            });
            map.setLevel(3);
            map.setCenter(position);
        },
        function () {
            alert("위치를 찾지 못했어요. 위치 권한을 확인해 주세요.");
        },
        { timeout: 10000 }
    );
};