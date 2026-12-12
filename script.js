
// 강아지 / 고양이 선택
function selectPet(button) {
    document.querySelectorAll(".pet-btn").forEach(btn => {
        btn.classList.remove("active");
    });

    button.classList.add("active");
}

// 배너 슬라이드

// ===== BANNER SLIDER =====

let currentBanner = 0;

const bannerTrack = document.getElementById("bannerTrack");
const bannerDots = document.querySelectorAll(".banner .dot");

function showBanner(index) {
    if (!bannerTrack) return;

    currentBanner = (index + 3) % 3;

    bannerTrack.style.transform =
        `translateX(-${currentBanner * 33.3333}%)`;

    bannerDots.forEach((dot, i) => {
        dot.classList.toggle("active", i === currentBanner);
    });
}

function changeBanner(direction) {
    showBanner(currentBanner + direction);
}

// 자동 슬라이드
if (bannerTrack) {
    setInterval(() => {
        showBanner(currentBanner + 1);
    }, 3000);
}


function changeBanner(direction) {
    currentBanner =
        (currentBanner + direction + bannerData.length)
        % bannerData.length;

    document.querySelector(".banner-content h1").innerHTML =
        bannerData[currentBanner].title;

    document.querySelector(".banner-content span").textContent =
        bannerData[currentBanner].subtitle;

    document.querySelectorAll(".dot").forEach((dot, index) => {
        dot.classList.toggle("active", index === currentBanner);
    });
}

// ===== PRODUCT DETAIL =====

// 수량 변경
function changeQuantity(amount) {
    const quantityElement = document.getElementById("quantity");

    let quantity = parseInt(quantityElement.textContent);
    quantity += amount;

    if (quantity < 1) {
        quantity = 1;
    }

    quantityElement.textContent = quantity;
}

// 상품 이미지 변경
function changeImage(emoji, button) {
    document.querySelector(".main-product-image span").textContent = emoji;

    document.querySelectorAll(".thumbnail").forEach(item => {
        item.classList.remove("active");
    });

    button.classList.add("active");
}

// 탭 변경
function showTab(tab, button) {
    const content = document.getElementById("tabContent");

    document.querySelectorAll(".tab-btn").forEach(item => {
        item.classList.remove("active");
    });

    button.classList.add("active");

    if (tab === "info") {
        content.innerHTML = "<p>상품에 대한 자세한 정보가 들어갑니다.</p>";
    } else if (tab === "description") {
        content.innerHTML = "<p>반려동물을 위한 프리미엄 상품입니다. 건강한 영양과 품질을 확인해 보세요.</p>";
    } else if (tab === "review") {
        content.innerHTML = "<p>아직 등록된 리뷰가 없습니다.</p>";
    }
}

// 장바구니
function addToCart() {
    alert("장바구니에 상품을 담았습니다.");
}

// 바로 구매
function buyNow() {
    alert("로그인 후 구매할 수 있습니다.");
}

function filterProducts(category, button) {
    const products = document.querySelectorAll(".shop-card");
    const links = document.querySelectorAll(".side-link");
    const heading = document.querySelector(".product-heading h2");

    products.forEach(product => {
        const productCategory = product.dataset.category;

        if (category === "all" || productCategory === category) {
            product.style.display = "block";
        } else {
            product.style.display = "none";
        }
    });

    links.forEach(link => {
        link.classList.remove("active");
    });

    button.classList.add("active");

    const names = {
        all: "전체 상품",
        food: "사료",
        snack: "간식",
        toy: "장난감",
        hygiene: "위생용품",
        clothes: "의류/액세서리"
    };

    heading.textContent = names[category];
}


function showTab(tabId, button) {

    document.querySelectorAll(".tab-panel").forEach(panel => {
        panel.classList.remove("active");
    });

    document.querySelectorAll(".tab-btn").forEach(btn => {
        btn.classList.remove("active");
    });

    document.getElementById(tabId).classList.add("active");

    button.classList.add("active");
}
// 상품 검색 기능
function searchProduct() {
    const input = document.getElementById("searchInput");
    const keyword = input.value.trim().toLowerCase();

    if (keyword === "") {
        alert("검색어를 입력해주세요.");
        return;
    }

    const products = document.querySelectorAll(".shop-card");
    let found = 0;

    products.forEach(product => {
        const productName = product.textContent.toLowerCase();

        if (productName.includes(keyword)) {
            product.style.display = "";
            found++;
        } else {
            product.style.display = "none";
        }
    });

    document.querySelector(".product-heading h2").textContent =
        "검색 결과";

    if (found === 0) {
        alert("검색 결과가 없습니다.");
    }
}

// Enter 키 검색
document.addEventListener("DOMContentLoaded", function() {
    const input = document.getElementById("searchInput");

    if (input) {
        input.addEventListener("keypress", function(event) {
            if (event.key === "Enter") {
                searchProduct();
            }
        });
    }
});
