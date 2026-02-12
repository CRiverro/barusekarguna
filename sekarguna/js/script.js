const navbar = document.getElementById("navbar");

window.addEventListener("scroll", () => {
  if (window.scrollY > 60) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});



/* =========================
   SECTION 2 / ABOUT SLIDER
   ========================= */

const aboutImgTrack = document.getElementById("aboutImgTrack");
const aboutTextTrack = document.getElementById("aboutTextTrack");

const aboutPrev = document.getElementById("aboutPrev");
const aboutNext = document.getElementById("aboutNext");

let aboutIndex = 0;
const aboutTotal = 5;

function updateAboutSlider() {
  const offset = aboutIndex * 100;
  aboutImgTrack.style.transform = `translateX(-${offset}%)`;
  aboutTextTrack.style.transform = `translateX(-${offset}%)`;
}

aboutNext.addEventListener("click", () => {
  aboutIndex++;
  if (aboutIndex >= aboutTotal) aboutIndex = 0;
  updateAboutSlider();
});

aboutPrev.addEventListener("click", () => {
  aboutIndex--;
  if (aboutIndex < 0) aboutIndex = aboutTotal - 1;
  updateAboutSlider();
});

updateAboutSlider();


/* =========================
SECTION 3 / VIDEO SLIDER (FULL THUMB + SMOOTH + AUTO YT THUMB)
========================= */

const videoTrack = document.getElementById("videoTrack");
const videoPrev = document.getElementById("videoPrev");
const videoNext = document.getElementById("videoNext");
const videoIndexNow = document.getElementById("videoIndexNow");
const videoIndexTotal = document.getElementById("videoIndexTotal");

/* =========================
DATA
NOTE:
- cukup isi yt link
- thumbnail auto dari yt
========================= */
const videos = [
  {
    yt: "https://www.youtube.com/watch?v=CZMDQyQV3jo", // YT LINK 1 HERE
    kicker: "Tutorials by Sekarguna:",
    title: "Judul Video 1",
    desc: "Deskripsi singkat video 1...",
  },
  {
    yt: "https://www.youtube.com/watch?v=HMlkHi98ZEY", // YT LINK 2 HERE
    kicker: "Tutorials by Sekarguna:",
    title: "Judul Video 2",
    desc: "Deskripsi singkat video 2...",
  },
  {
    yt: "https://www.youtube.com/watch?v=X-qWff9cyNA", // YT LINK 3 HERE
    kicker: "Tutorials by Sekarguna:",
    title: "Judul Video 3",
    desc: "Deskripsi singkat video 3...",
  },
  {
    yt: "https://www.youtube.com/watch?v=RwD_BDTxZ4A", // YT LINK 4 HERE
    kicker: "Tutorials by Sekarguna:",
    title: "Judul Video 4",
    desc: "Deskripsi singkat video 4...",
  },
  {
    yt: "https://www.youtube.com/watch?v=ztQ3wzNilx0", // YT LINK 5 HERE
    kicker: "Tutorials by Sekarguna:",
    title: "Judul Video 5",
    desc: "Deskripsi singkat video 5...",
  },
  {
    yt: "https://www.youtube.com/watch?v=Cs1jpe2HTOs", // YT LINK 6 HERE
    kicker: "Tutorials by Sekarguna:",
    title: "Judul Video 6",
    desc: "Deskripsi singkat video 6...",
  },
  {
    yt: "https://www.youtube.com/watch?v=STfV03yw7gQ", // YT LINK 7 HERE
    kicker: "Tutorials by Sekarguna:",
    title: "Judul Video 7",
    desc: "Deskripsi singkat video 7...",
  },
];

let current = 0;








/* =========================
Our
========================= */
renderAllSlides();
update();

const logos = document.querySelectorAll('.principal-logo');
const bubble = document.getElementById('principalBubble');

let hideTimeout;

logos.forEach(logo => {
  logo.addEventListener('click', e => {
    e.stopPropagation();

    bubble.style.display = 'block';
    document.getElementById('bubbleTitle').innerText = logo.dataset.title;
    document.getElementById('bubbleTagline').innerText = logo.dataset.tagline;
    document.getElementById('bubbleLink').href = logo.dataset.link;

    const rect = logo.getBoundingClientRect();
    const isTop = logo.closest('.row-top');

    bubble.style.top = isTop
      ? rect.top - bubble.offsetHeight - 10 + window.scrollY + 'px'
      : rect.bottom + 10 + window.scrollY + 'px';

    bubble.style.left =
      rect.left + rect.width / 2 - bubble.offsetWidth / 2 + 'px';
  });

  logo.addEventListener('mouseleave', scheduleHide);
  logo.addEventListener('mouseenter', cancelHide);
});

bubble.addEventListener('mouseenter', cancelHide);
bubble.addEventListener('mouseleave', hideBubble);

function scheduleHide() {
  hideTimeout = setTimeout(hideBubble, 200);
}

function cancelHide() {
  clearTimeout(hideTimeout);
}

function hideBubble() {
  bubble.style.display = 'none';
}

/* =========================
OUR PRINCIPAL PRODUCT SLIDER
========================= */
const ppData = [
  {
    title: "Corplus",
    caption: "Deskripsi produk pertama.",
    image: "https://corpuls.world/wAssets/img/produkte/corpuls-cpr/weblication/wThumbnails/corpuls-produkt-corpulscpr-ohne-schatten-e7214531-564810d5@1838w2x.webp?1571749265",
    video: "https://www.youtube.com/embed/AmSVbNb6slA"
  },
  {
    title: "Bonbone",
    caption: "Deskripsi produk kedua.",
    image: "https://bonbone.com.vn/wp-content/uploads/2021/08/dai-co-dinh-lung-tu-Nhat-ban.png",
    video: "https://www.youtube.com/embed/dVnadIJCqSk"
  },
  {
    title: "Dr Ortho",
    caption: "",
    image: "",
    video: ""
  }
];

let ppIndex = 0;

const ppTitle = document.getElementById("ppTitle");
const ppCaption = document.getElementById("ppCaption");
const ppImage = document.getElementById("ppImage");
const ppVideo = document.getElementById("ppVideo");

const ppPrev = document.getElementById("ppPrev");
const ppNext = document.getElementById("ppNext");

function renderPP() {
  const data = ppData[ppIndex];

  ppTitle.innerText = data.title;
  ppCaption.innerText = data.caption || "";
  ppImage.src = data.image || "";
  ppVideo.src = data.video || "";
}

ppNext.onclick = () => {
  ppIndex = (ppIndex + 1) % ppData.length;
  renderPP();
};

ppPrev.onclick = () => {
  ppIndex = (ppIndex - 1 + ppData.length) % ppData.length;
  renderPP();
};

renderPP();




/* =========================
MAGAZINE POPUP
========================= */
const magCards = document.querySelectorAll(".mag-card");
const popup = document.getElementById("magPopup");
const popupImg = document.getElementById("magPopupImg");
const popupTitle = document.getElementById("magPopupTitle");
const popupLink = document.getElementById("magPopupLink");
const popupClose = document.getElementById("magPopupClose");
const popupOverlay = document.querySelector(".mag-popup-overlay");

magCards.forEach((card, index) => {
  card.addEventListener("click", () => {
    const bg = getComputedStyle(card).getPropertyValue("--bg");
    const imgUrl = bg.replace("url(", "").replace(")", "").replace(/"/g, "");

    popupImg.src = imgUrl;
    popupTitle.innerText = card.querySelector(".mag-card-title").innerText;

    /* NOTE:
       ganti link sesuai artikel
       contoh: article.html?id=1
    */
    popupLink.href = `article.html?id=${index + 1}`;

    popup.classList.add("active");
  });
});

function closePopup() {
  popup.classList.remove("active");
}

popupClose.addEventListener("click", closePopup);
popupOverlay.addEventListener("click", closePopup);
















/* =========================
HELPERS
========================= */
function getYouTubeId(url) {
  if (!url) return "";
  // support youtu.be & youtube.com
  const short = url.match(/youtu\.be\/([a-zA-Z0-9_-]+)/);
  if (short) return short[1];

  const normal = url.match(/[?&]v=([a-zA-Z0-9_-]+)/);
  if (normal) return normal[1];

  const embed = url.match(/youtube\.com\/embed\/([a-zA-Z0-9_-]+)/);
  if (embed) return embed[1];

  return "";
}

function getYouTubeThumb(url) {
  const id = getYouTubeId(url);
  if (!id) return "";
  return `https://img.youtube.com/vi/${id}/hqdefault.jpg`;
}

/* =========================
RENDER
========================= */
function renderAllSlides() {
  videoTrack.innerHTML = "";

  videos.forEach((v, idx) => {
    const slide = document.createElement("div");
    slide.className = "video3-slide";
    slide.dataset.index = idx;

    const img = document.createElement("img");
    img.src = getYouTubeThumb(v.yt) || "";
    img.alt = v.title || "Video";

    const dim = document.createElement("div");
    dim.className = "video3-dim";

    const play = document.createElement("div");
    play.className = "video3-play";

    slide.appendChild(img);
    slide.appendChild(dim);
    slide.appendChild(play);

    slide.addEventListener("click", () => {
      const idxClick = Number(slide.dataset.index);

      // kalau klik bukan center -> jadikan center dulu (geser)
      if (idxClick !== current) {
        current = idxClick;
        update();
        return;
      }

      // kalau klik center -> buka youtube
      const link = v.yt || "#";
      window.open(link, "_blank");
    });

    videoTrack.appendChild(slide);
  });
}
////////

function update() {
  const slides = [...document.querySelectorAll(".video3-slide")];

  slides.forEach((s) => {
    s.classList.remove("is-center", "is-side");
  });

  // kasih class center/side
  slides.forEach((s, idx) => {
    if (idx === current) s.classList.add("is-center");
    else s.classList.add("is-side");
  });

  // counter
  videoIndexTotal.textContent = videos.length;
  videoIndexNow.textContent = current + 1;

  // hitung geser supaya current ada di tengah viewport
  const stage = document.querySelector(".video3-stage");
  const stageCenter = stage.offsetWidth / 2;

  const currentSlide = slides[current];
  const slideCenter =
    currentSlide.offsetLeft + currentSlide.offsetWidth / 2;

  const translateX = stageCenter - slideCenter;

  videoTrack.style.transform = `translateX(${translateX}px)`;

  // meta bawah: ambil dari current
  renderMeta();
}

function renderMeta() {
  // hapus meta lama
  const oldMeta = document.querySelector(".video3-meta");
  if (oldMeta) oldMeta.remove();

  const v = videos[current];

  const meta = document.createElement("div");
  meta.className = "video3-meta";

  meta.innerHTML = `
    <p class="video3-kicker">${v.kicker || ""}</p>
    <h3 class="video3-headline">${v.title || ""}</h3>
    <p class="video3-desc">${v.desc || ""}</p>
  `;

  // taro setelah stage
  const stage = document.querySelector(".video3-stage");
  stage.insertAdjacentElement("afterend", meta);
}



/* =========================
CONTROLS
========================= */
function next() {
  current = (current + 1) % videos.length;
  update();
}

function prev() {
  current = (current - 1 + videos.length) % videos.length;
  update();
}

videoNext.addEventListener("click", next);
videoPrev.addEventListener("click", prev);

// update saat resize biar posisi center tetap benar
window.addEventListener("resize", () => {
  update();
});

















//////////////////////////////////////



