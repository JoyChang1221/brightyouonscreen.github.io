
/* =====================================================
   《只能隔著螢幕看著如此閃耀的你》
   網站互動與資料設定
===================================================== */


/* =====================================================
   01. 場域區域資料
===================================================== */

const venueZones = [

    {
        name: "入口與引導",
        description: "作為體驗起點，提供作品資訊與觀看方向，引導觀者進入展覽情境。"
    },

    {
        name: "觀看區域",
        description: "透過螢幕與影像建立觀看關係，使觀者意識到自身與影像之間的距離。"
    },

    {
        name: "互動區域",
        description: "設置感測與互動設備，讓觀者的行為成為作品影像變化的觸發條件。"
    },

    {
        name: "離場與回望",
        description: "作為體驗結尾，讓觀者從作品情境抽離，重新思考觀看與被觀看的關係。"
    }

];


/* =====================================================
   02. 六個體驗空間
===================================================== */

const rooms = [

    {
        title: "第一室｜進入觀看",
        description: "觀者進入作品場域，開始意識到觀看行為與自身位置。",
        image: "assets/images/room-01.jpg"
    },

    {
        title: "第二室｜隔著螢幕",
        description: "螢幕成為觀看媒介，也形成觀者與影像之間的距離。",
        image: "assets/images/room-02.jpg"
    },

    {
        title: "第三室｜被放大的形象",
        description: "影像中的形象被放大與聚焦，形成觀看者的想像與投射。",
        image: "assets/images/room-03.jpg"
    },

    {
        title: "第四室｜靠近與回應",
        description: "觀者的靠近或行動改變影像狀態，形成即時互動。",
        image: "assets/images/room-04.jpg"
    },

    {
        title: "第五室｜觀看的另一端",
        description: "觀者開始察覺自身也可能成為被觀看的對象。",
        image: "assets/images/room-05.jpg"
    },

    {
        title: "第六室｜離開螢幕",
        description: "體驗逐漸收束，觀者帶著觀看過程中的感受離開。",
        image: "assets/images/room-06.jpg"
    }

];


/* =====================================================
   03. 體驗流程
===================================================== */

const journey = [

    {
        title: "進入｜建立觀看位置",
        description: "觀者進入展場，從外部逐步進入作品所設定的觀看情境。",
        image: "assets/images/journey-01.jpg"
    },

    {
        title: "觀看｜注意影像",
        description: "影像吸引觀者停留，觀看行為成為體驗的起點。",
        image: "assets/images/journey-02.jpg"
    },

    {
        title: "靠近｜產生互動",
        description: "觀者移動或靠近裝置，觸發作品的即時回應。",
        image: "assets/images/journey-03.jpg"
    },

    {
        title: "投射｜形成想像",
        description: "觀者將自身感受投射至影像，重新理解螢幕中的形象。",
        image: "assets/images/journey-04.jpg"
    },

    {
        title: "察覺｜觀看與被觀看",
        description: "觀者意識到觀看關係並非單向，也可能成為影像的一部分。",
        image: "assets/images/journey-05.jpg"
    },

    {
        title: "離開｜回到自身",
        description: "觀者離開作品，將觀看經驗帶回日常生活。",
        image: "assets/images/journey-06.jpg"
    }

];


/* =====================================================
   04. 技術與設備
===================================================== */

const equipment = [

    {
        title: "顯示設備",
        description: "呈現影像內容與互動回饋。",
        image: "assets/images/equipment-01.jpg"
    },

    {
        title: "播放與運算主機",
        description: "負責多媒體播放、即時運算與系統控制。",
        image: "assets/images/equipment-02.jpg"
    },

    {
        title: "感測器",
        description: "擷取觀者位置、距離或行為資訊。",
        image: "assets/images/equipment-03.jpg"
    },

    {
        title: "互動控制器",
        description: "接收感測資料並控制互動流程。",
        image: "assets/images/equipment-04.jpg"
    },

    {
        title: "影像與互動程式",
        description: "整合影像播放、互動邏輯與即時視覺內容。",
        image: "assets/images/equipment-05.jpg"
    },

    {
        title: "展場燈光與線材",
        description: "支援展場氛圍、設備供電與訊號傳輸。",
        image: "assets/images/equipment-06.jpg"
    }

];


/* =====================================================
   05. 預算配置
   =====================================================

   預算總額：NT$ 700,000

   六大分類：

   空間工程與場佈             190,000
   影音及運算設備             205,000
   互動設備與技術開發         165,000
   電力及基礎工程              45,000
   展台及安裝                  65,000
   預備金                      30,000

   每個分類的細項加總會自動產生分類小計。
   所有分類加總會自動產生總預算。
*/


const budgetCategories = [

    /* ---------------------------------
       1. 空間工程與場佈
       分類總額：190,000
    ---------------------------------- */

    {
        name: "空間工程與場佈",

        items: [

            {
                name: "展場隔間及木作工程",
                note: "六個體驗空間的隔間、牆面與基礎木作施作。",
                price: 160000
            },

            {
                name: "燈光及遮光工程",
                note: "展場基礎照明、局部照明及環境遮光配置。",
                price: 30000
            }

        ]
    },


    /* ---------------------------------
       2. 影音及運算設備
       分類總額：205,000
    ---------------------------------- */

    {
        name: "影音及運算設備",

        items: [

            {
                name: "六台電視顯示設備",
                note: "各體驗空間影像顯示使用。",
                price: 120000
            },

            {
                name: "播放主機及中央電腦",
                note: "多媒體播放、內容管理與中央運算。",
                price: 85000
            }

        ]
    },


    /* ---------------------------------
       3. 互動設備與技術開發
       分類總額：165,000
    ---------------------------------- */

    {
        name: "互動設備與技術開發",

        items: [

            {
                name: "感測器及互動控制器",
                note: "觀者偵測、訊號接收與互動控制。",
                price: 75000
            },

            {
                name: "互動程式與影像整合開發",
                note: "互動邏輯、即時影像及系統整合。",
                price: 90000
            }

        ]
    },


    /* ---------------------------------
       4. 電力及基礎工程
       分類總額：45,000
    ---------------------------------- */

    {
        name: "電力及基礎工程",

        items: [

            {
                name: "電力配置與迴路工程",
                note: "展場設備供電、迴路與配電配置。",
                price: 30000
            },

            {
                name: "網路及訊號佈線",
                note: "網路、訊號線路與基本線槽整理。",
                price: 15000
            }

        ]
    },


    /* ---------------------------------
       5. 展台及安裝
       分類總額：65,000
    ---------------------------------- */

    {
        name: "展台及安裝",

        items: [

            {
                name: "展台、支架及線材",
                note: "設備固定、展示支撐與必要線材。",
                price: 35000
            },

            {
                name: "設備安裝與系統測試",
                note: "現場安裝、校正、測試及整體調整。",
                price: 30000
            }

        ]
    },


    /* ---------------------------------
       6. 預備金
       分類總額：30,000
    ---------------------------------- */

    {
        name: "預備金",

        items: [

            {
                name: "不可預期支出預備金",
                note: "因現場條件、耗材或設備調整所需之預備費用。",
                price: 30000
            }

        ]
    }

];


/* =====================================================
   06. 共用金額格式
===================================================== */

function formatMoney(amount) {

    return "NT$ " + Number(amount || 0).toLocaleString("zh-TW");

}


/* =====================================================
   07. 場域按鈕
===================================================== */

function renderVenueZones() {

    const buttonsContainer = document.getElementById("zoneButtons");

    const detailContainer = document.getElementById("zoneDetail");

    if (!buttonsContainer || !detailContainer) return;


    // 產生場域按鈕

    buttonsContainer.innerHTML = venueZones.map((zone, index) => {

        return `
            <button
                class="zone-button ${index === 0 ? "active" : ""}"
                type="button"
                data-zone-index="${index}"
            >
                ${String(index + 1).padStart(2, "0")} / ${zone.name}
            </button>
        `;

    }).join("");


    // 點擊場域按鈕

    buttonsContainer.addEventListener("click", function(event) {

        const button = event.target.closest("[data-zone-index]");

        if (!button) return;

        const index = Number(button.dataset.zoneIndex);

        buttonsContainer
            .querySelectorAll(".zone-button")
            .forEach(item => item.classList.remove("active"));

        button.classList.add("active");

        detailContainer.innerHTML = `
            <p>${venueZones[index].description}</p>
        `;

    });


    detailContainer.innerHTML = `
        <p>${venueZones[0].description}</p>
    `;

}


/* =====================================================
   08. 圖片產生器
===================================================== */

function createImage(path, alt) {

    return `
        <img
            src="${path}"
            alt="${alt}"
            loading="lazy"
            onerror="this.style.display='none'"
        >
    `;

}


/* =====================================================
   09. 六個空間
===================================================== */

function renderRooms() {

    const container = document.getElementById("roomList");

    if (!container) return;


    container.innerHTML = rooms.map((room, index) => {

        return `
            <article class="room-entry">

                <span class="room-number">
                    ${String(index + 1).padStart(2, "0")} / 06
                </span>

                <div>

                    <h3>${room.title}</h3>

                    <p>${room.description}</p>

                </div>

                ${createImage(room.image, room.title)}

            </article>
        `;

    }).join("");

}


/* =====================================================
   10. 體驗流程
===================================================== */

function renderJourney() {

    const container = document.getElementById("journeyList");

    if (!container) return;


    container.innerHTML = journey.map((stage, index) => {

        return `
            <article class="journey-item">

                <span class="room-number">
                    ${String(index + 1).padStart(2, "0")}
                </span>

                <div>

                    <h3>${stage.title}</h3>

                    <p>${stage.description}</p>

                </div>

                ${createImage(stage.image, stage.title)}

            </article>
        `;

    }).join("");

}


/* =====================================================
   11. 技術與設備
===================================================== */

function renderEquipment() {

    const container = document.getElementById("equipmentGrid");

    if (!container) return;


    container.innerHTML = equipment.map(item => {

        return `
            <article class="equipment-card">

                ${createImage(item.image, item.title)}

                <h3>${item.title}</h3>

                <p>${item.description}</p>

            </article>
        `;

    }).join("");

}


/* =====================================================
   12. 預算列表
===================================================== */

function renderBudget() {

    const list = document.getElementById("budgetList");

    const totalElement = document.getElementById("budgetTotal");


    if (!list) {

        console.error("找不到 budgetList，請檢查 index.html");

        return;

    }


    let grandTotal = 0;


    // 產生六大預算分類

    list.innerHTML = budgetCategories.map(category => {


        // 計算該分類金額

        const categoryTotal = category.items.reduce((sum, item) => {

            return sum + Number(item.price || 0);

        }, 0);


        grandTotal += categoryTotal;


        // 產生分類底下的每一筆預算

        const itemsHTML = category.items.map(item => {

            return `
                <div class="budget-line">

                    <div class="budget-item-info">

                        <span>${item.name}</span>

                        ${item.note ? `<p>${item.note}</p>` : ""}

                    </div>

                    <strong>
                        ${formatMoney(item.price)}
                    </strong>

                </div>
            `;

        }).join("");


        // 回傳分類完整內容

        return `
            <article class="budget-category">

                <div class="budget-category-header">

                    <h3>${category.name}</h3>

                    <strong>
                        ${formatMoney(categoryTotal)}
                    </strong>

                </div>

                <div class="budget-category-items">

                    ${itemsHTML}

                </div>

            </article>
        `;

    }).join("");


    // 更新總預算

    if (totalElement) {

        totalElement.textContent = formatMoney(grandTotal);

    }


    // 檢查總額

    if (grandTotal !== 700000) {

        console.warn(
            "目前預算總額為 " + formatMoney(grandTotal) +
            "，請檢查預算細項。"
        );

    }

}


/* =====================================================
   13. 預算按鈕
   展開 / 收合
===================================================== */

function setupBudgetToggle() {

    const button = document.getElementById("budgetToggle");

    const list = document.getElementById("budgetList");

    const text = document.getElementById("budgetToggleText");

    const icon = document.getElementById("budgetToggleIcon");


    // 確認 HTML 元素存在

    if (!button || !list) {

        console.error("找不到預算按鈕或列表，請檢查 HTML ID");

        return;

    }


    // 避免重複綁定事件

    if (button.dataset.bound === "true") return;

    button.dataset.bound = "true";


    // 預設收合

    list.hidden = true;

    button.setAttribute("aria-expanded", "false");


    // 點擊按鈕

    button.addEventListener("click", function() {


        // 判斷是否準備展開

        const willOpen = list.hidden;


        // 切換顯示狀態

        list.hidden = !willOpen;


        // 更新按鈕狀態

        button.setAttribute(
            "aria-expanded",
            String(willOpen)
        );


        // 更新按鈕文字

        if (text) {

            text.textContent = willOpen
                ? "收合金額分配細項"
                : "選取項目查看金額分配細項";

        }


        // 更新加號與減號

        if (icon) {

            icon.textContent = willOpen ? "－" : "＋";

        }

    });

}


/* =====================================================
   14. 網頁初始化
   所有功能統一從這裡啟動
===================================================== */

function initializeWebsite() {

    renderVenueZones();

    renderRooms();

    renderJourney();

    renderEquipment();

    renderBudget();

    setupBudgetToggle();

}


// 確保 HTML 載入完成後執行

if (document.readyState === "loading") {

    document.addEventListener(
        "DOMContentLoaded",
        initializeWebsite
    );

} else {

    initializeWebsite();

}
