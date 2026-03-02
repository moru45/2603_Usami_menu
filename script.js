const menuData = {
    "cut-1": {
        title: "カット",
        price: "¥6,600",
        note: "シャンプー・ブロー込",
        desc: "髪全体の長さや形を整えるメニューです。シャンプーとブローが含まれます。（前髪のみ、眉毛のみの場合は別途）"
    },
    "cut-2": {
        title: "前髪カット",
        price: "¥1,000",
        note: "シャンプー・ブロー無し",
        desc: "前髪の長さやスタイルを整えます。（シャンプー・ブローは含まれません）"
    },
    "cut-3": {
        title: "眉毛カット",
        price: "¥1,000",
        note: "",
        desc: "お顔の印象に合わせた眉毛の形に整えます。"
    },
    "color-1": {
        title: "カラー単品",
        price: "¥7,000",
        note: "※肩より先まで染める方 +¥1,100",
        desc: "根元から毛先まで全体を希望の色に染めるメニューです。"
    },
    "color-2": {
        title: "カラーカット",
        price: "¥13,000",
        note: "",
        desc: "全体カラーとカットがセットになったお得なメニューです。"
    },
    "color-3": {
        title: "リタッチカラー単品",
        price: "¥4,500",
        note: "",
        desc: "伸びてきた根元の部分のみを染めて、毛先の色と馴染ませるメニューです。"
    },
    "color-4": {
        title: "リタッチカラーカット",
        price: "¥10,500",
        note: "",
        desc: "根元のリタッチカラーとカットのセットメニューです。"
    },
    "color-5": {
        title: "ブリーチ",
        price: "¥9,000",
        note: "※インナーカラーやハイライトなどのデザインカラーは要相談",
        desc: "髪のトーンを明るくし、透明感のある色味にするためのベースを作ります。"
    },
    "perm-1": {
        title: "パーマカット",
        price: "¥14,000",
        note: "※巻き方やデザインに関わらず均一料金",
        desc: "髪に動きを持たせるパーマとお似合いのスタイルに合わせたカットのセットメニューです。"
    },
    "perm-2": {
        title: "部分パーマカット",
        price: "¥10,000",
        note: "※ロッド15本以内",
        desc: "前髪やトップなど、部分的にパーマをかけてボリュームや動きを出すメニューとカットのセットです。"
    },
    "straight-1": {
        title: "縮毛矯正 単品",
        price: "¥12,000",
        note: "",
        desc: "髪のクセやうねりをまっすぐに伸ばし、まとまりやすい髪にするメニューです。"
    },
    "straight-2": {
        title: "縮毛矯正カット",
        price: "¥18,000",
        note: "",
        desc: "縮毛矯正とカットがセットになったメニューです。クセを伸ばしつつ綺麗なシルエットを作ります。"
    },
    "straight-3": {
        title: "部分縮毛矯正 単品",
        price: "¥7,000",
        note: "※耳後ろの生え際より前側のみ",
        desc: "前髪や顔周りなど、気になる部分のみのクセを自然に伸ばします。"
    },
    "straight-4": {
        title: "部分縮毛矯正カット",
        price: "¥10,000",
        note: "※耳後ろの生え際より前側のみ",
        desc: "部分的な縮毛矯正とカットのセットメニューです。"
    },
    "treatment-1": {
        title: "トリートメント各種",
        price: "店舗標準価格",
        note: "",
        desc: "髪のダメージレベルや髪質、お悩みに合わせて最適なトリートメントをご提案します。詳細はスタイリストにご相談ください。"
    }
};

document.addEventListener("DOMContentLoaded", () => {
    const mainView = document.getElementById("main-view");
    const detailView = document.getElementById("detail-view");
    
    // Elements to update
    const detailTitle = document.getElementById("detail-title");
    const detailPrice = document.getElementById("detail-price");
    const detailNoteContainer = document.getElementById("detail-note-container");
    const detailNote = document.getElementById("detail-note");
    const detailDesc = document.getElementById("detail-desc");

    // Handle card clicks
    document.querySelectorAll(".menu-card").forEach(card => {
        card.addEventListener("click", () => {
            const id = card.getAttribute("data-id");
            const data = menuData[id];

            if (data) {
                // Populate detail view
                detailTitle.textContent = data.title;
                detailPrice.textContent = data.price;
                detailDesc.textContent = data.desc;
                
                if (data.note) {
                    detailNote.textContent = data.note;
                    detailNoteContainer.style.display = "block";
                } else {
                    detailNoteContainer.style.display = "none";
                }

                // Switch views
                mainView.classList.remove("active");
                window.scrollTo(0, 0); // Scroll to top for detail view
                detailView.classList.add("active");
            }
        });
    });

    // Handle back button click
    document.getElementById("back-btn").addEventListener("click", () => {
        detailView.classList.remove("active");
        mainView.classList.add("active");
    });
});
