// HTML에서 필요한 요소 찾기
const input = document.querySelector("#place_name");
const searchButton = document.querySelector("#btn_search");
const locationButton = document.querySelector("#btn_location");
const list = document.querySelector("#place_list");

// 1. 지도 생성
const mapContainer = document.querySelector("#map");

const mapOption = {
    center: new kakao.maps.LatLng(37.5665, 126.9780),
    level: 3
};

const map = new kakao.maps.Map(mapContainer, mapOption);

// 가게 검색 기능을 사용할 준비
const places = new kakao.maps.services.Places();

// 검색한 가게의 마커들을 보관
let markers = [];

// 현재 위치 마커를 보관
let myMarker = null;


// 2. 현재 위치 버튼
locationButton.addEventListener("click", function () {
    if (!navigator.geolocation) {
        alert("현재 위치 기능을 지원하지 않는 브라우저입니다.");
        return;
    }

    // 브라우저에 현재 위치 요청
    navigator.geolocation.getCurrentPosition(
        function (position) {
            const lat = position.coords.latitude;  // 위도
            const lng = position.coords.longitude; // 경도

            const myPosition = new kakao.maps.LatLng(lat, lng);

            // 이전에 표시한 현재 위치 마커 제거
            if (myMarker !== null) {
                myMarker.setMap(null);
            }

            // 현재 위치에 마커 표시
            myMarker = new kakao.maps.Marker({
                map: map,
                position: myPosition,
                title: "현재 위치"
            });

            // 현재 위치로 지도 이동
            map.setLevel(3);
            map.panTo(myPosition);
        },

        function (error) {
            if (error.code === 1) {
                alert("브라우저에서 위치 권한을 허용해 주세요.");
            } else {
                alert("현재 위치를 찾지 못했어요. 다시 시도해 주세요.");
            }
        },

        {
            enableHighAccuracy: true,
            timeout: 10000
        }
    );
});


// 3. 가게 검색
function searchPlaces() {
    const keyword = input.value.trim();

    if (keyword === "") {
        alert("검색할 가게 이름을 입력해 주세요.");
        return;
    }

    // 검색하는 동안 중복 검색 방지
    searchButton.disabled = true;

    places.keywordSearch(keyword, function (data, status) {
        searchButton.disabled = false;

        // 이전 검색 목록 비우기
        list.textContent = "";

        // 이전 검색 마커 제거
        markers.forEach(function (marker) {
            marker.setMap(null);
        });

        markers = [];

        if (status === kakao.maps.services.Status.ZERO_RESULT) {
            list.textContent = "검색 결과가 없습니다.";
            return;
        }

        if (status !== kakao.maps.services.Status.OK) {
            list.textContent = "검색 중 오류가 발생했습니다.";
            return;
        }

        // 검색된 가게들이 모두 보일 지도 범위
        const bounds = new kakao.maps.LatLngBounds();

        data.forEach(function (place) {
            // 카카오 검색 결과: y는 위도, x는 경도
            const position = new kakao.maps.LatLng(
                Number(place.y),
                Number(place.x)
            );

            // 가게 위치에 마커 표시
            const marker = new kakao.maps.Marker({
                map: map,
                position: position,
                title: place.place_name
            });

            markers.push(marker);
            bounds.extend(position);

            // 검색 결과를 목록에 표시
            const item = document.createElement("li");
            const placeButton = document.createElement("button");

            placeButton.type = "button";
            placeButton.textContent =
                place.place_name + " - " +
                (place.road_address_name || place.address_name);

            // 목록에서 가게를 누르면 해당 위치로 이동
            placeButton.addEventListener("click", function () {
                map.setLevel(3);
                map.panTo(position);
            });

            item.appendChild(placeButton);
            list.appendChild(item);
        });

        // 검색 결과가 한 화면에 보이도록 조절
        map.setBounds(bounds);
    });
}

// 검색 버튼으로 검색
searchButton.addEventListener("click", searchPlaces);

// Enter 키로도 검색
input.addEventListener("keydown", function (event) {
    if (event.key === "Enter" && !event.isComposing &&
        !searchButton.disabled) {
        searchPlaces();
    }
});