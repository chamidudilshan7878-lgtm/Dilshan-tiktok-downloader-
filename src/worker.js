// Embeds your SVG icon directly inside a data URI so no external file upload is needed
const ICON_DATA_URI =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 512 512'>" +
      "<rect width='512' height='512' rx='96' fill='#000000'/>" +
      "<rect x='136' y='88' width='240' height='336' rx='64' fill='#0d0c12' stroke='#e5e5e5' stroke-width='10'/>" +
      "<path d='M256 156 V306 M202 256 L256 312 L310 256' stroke='#ff2a5f' stroke-width='28' stroke-linecap='round' stroke-linejoin='round' fill='none' transform='translate(6,6)'/>" +
      "<path d='M256 156 V306 M202 256 L256 312 L310 256' stroke='#00f2ea' stroke-width='28' stroke-linecap='round' stroke-linejoin='round' fill='none' transform='translate(-6,-4)'/>" +
      "<path d='M256 156 V306 M202 256 L256 312 L310 256' stroke='#f2f2f2' stroke-width='28' stroke-linecap='round' stroke-linejoin='round' fill='none'/>" +
      "<rect x='184' y='344' width='144' height='32' rx='16' fill='#ff2a5f' transform='translate(6,6)'/>" +
      "<rect x='184' y='344' width='144' height='32' rx='16' fill='#00f2ea' transform='translate(-6,-4)'/>" +
      "<rect x='184' y='344' width='144' height='32' rx='16' fill='#f2f2f2'/>" +
    "</svg>"
  );

const MANIFEST_JSON = JSON.stringify({
  name: "TikTok DL",
  short_name: "TikTok DL",
  start_url: "/",
  scope: "/",
  display: "standalone",
  orientation: "portrait",
  background_color: "#000000",
  theme_color: "#000000",
  description: "Download TikTok Photos, Videos and MP3",
  icons: [
    {
      src: ICON_DATA_URI,
      sizes: "192x192",
      type: "image/svg+xml",
      purpose: "any maskable"
    },
    {
      src: ICON_DATA_URI,
      sizes: "512x512",
      type: "image/svg+xml",
      purpose: "any maskable"
    }
  ]
});

const SW_JS = [
  'const CACHE_NAME = "tiktok-dl-pwa-v9";',
  'self.addEventListener("install", function(event) { self.skipWaiting(); });',
  'self.addEventListener("activate", function(event) {',
  '  event.waitUntil(',
  '    caches.keys().then(function(keys) {',
  '      return Promise.all(keys.filter(function(k) { return k !== CACHE_NAME; }).map(function(k) { return caches.delete(k); }));',
  '    }).then(function() { return self.clients.claim(); })',
  '  );',
  '});',
  'self.addEventListener("fetch", function(event) {',
  '  if (event.request.method !== "GET") return;',
  '  event.respondWith(fetch(event.request).catch(function() { return caches.match(event.request); }));',
  '});'
].join("\n");

const HTML_PAGE = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="theme-color" content="#000000" />
  <meta name="mobile-web-app-capable" content="yes" />
  <meta name="apple-mobile-web-app-capable" content="yes" />
  <meta name="apple-mobile-web-app-title" content="TikTok DL" />
  <title>TikTok DL - TikTok Downloader</title>
  <link rel="manifest" href="/manifest.json" />
  <link rel="icon" href="${ICON_DATA_URI}" />
  <link rel="apple-touch-icon" href="${ICON_DATA_URI}" />
  <style>
    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
      font-family: "Segoe UI", Roboto, Arial, sans-serif;
    }

    body {
      min-height: 100vh;
      background: #000000;
      color: #e5e5e5;
      padding: 20px 16px;
    }

    .container {
      max-width: 460px;
      margin: 0 auto;
    }

    .card {
      background: #0b0b0b;
      border: 1px solid #242424;
      border-radius: 16px;
      padding: 22px 18px;
    }

    .card-header {
      display: flex;
      align-items: center;
      justify-content: flex-start;
      margin-bottom: 22px;
      gap: 10px;
    }

    .brand-row {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .mini-icon {
      width: 28px;
      height: 28px;
      border-radius: 7px;
      overflow: hidden;
      border: 1px solid #3a3a3a;
      background: #050505;
      display: grid;
      place-items: center;
    }

    .mini-icon img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .brand-title {
      color: #e5e5e5;
      font-weight: 700;
      font-size: 15px;
    }

    .hero-icon-box {
      display: flex;
      justify-content: center;
      margin-bottom: 18px;
    }

    .hero-icon {
      width: 88px;
      height: 88px;
      border-radius: 18px;
      overflow: hidden;
      border: 1.5px solid #3a3a3a;
      background: #050505;
    }

    .hero-icon img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .main-heading {
      text-align: center;
      font-size: 22px;
      font-weight: 800;
      color: #ededed;
      letter-spacing: 0.5px;
      margin-bottom: 8px;
    }

    .sub-heading {
      text-align: center;
      font-size: 13px;
      color: #9e9e9e;
      line-height: 1.45;
      margin-bottom: 20px;
    }

    .form-box {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    .input-wrap {
      position: relative;
      display: flex;
      align-items: center;
      width: 100%;
    }

    #tiktokUrl {
      width: 100%;
      padding: 13px 40px 13px 14px;
      border-radius: 10px;
      border: 1px solid #2b2b2b;
      background: #040404;
      color: #e5e5e5;
      font-size: 14px;
      outline: none;
    }

    #tiktokUrl:focus {
      border-color: #737373;
    }

    .clear-input-btn {
      position: absolute;
      right: 10px;
      width: 24px;
      height: 24px;
      border-radius: 50%;
      border: 1px solid #383838;
      background: #161616;
      color: #d4d4d4;
      font-size: 14px;
      line-height: 1;
      display: grid;
      place-items: center;
      cursor: pointer;
    }

    .clear-input-btn:hover {
      background: #282828;
      color: #ffffff;
      border-color: #737373;
    }

    .primary-btn {
      width: 100%;
      padding: 13px;
      border: 1px solid #d4d4d4;
      border-radius: 10px;
      background: #e5e5e5;
      color: #0a0a0a;
      font-size: 15px;
      font-weight: 700;
      cursor: pointer;
    }

    .primary-btn:hover {
      background: #cccccc;
    }

    .primary-btn:disabled {
      opacity: 0.65;
      cursor: not-allowed;
    }

    .progress-box {
      margin-top: 16px;
      background: #060606;
      border: 1px solid #222222;
      border-radius: 10px;
      padding: 12px;
    }

    .progress-top {
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 12px;
      color: #d4d4d4;
      margin-bottom: 8px;
      gap: 8px;
    }

    .progress-track {
      width: 100%;
      height: 8px;
      background: #171717;
      border-radius: 999px;
      overflow: hidden;
      border: 1px solid #262626;
    }

    .progress-fill {
      width: 0%;
      height: 100%;
      background: linear-gradient(90deg, #00f2ea 0%, #e5e5e5 55%, #ff2a5f 100%);
      border-radius: 999px;
      transition: width 0.25s ease;
    }

    .status-msg {
      text-align: center;
      margin-top: 14px;
      font-size: 13px;
      color: #bdbdbd;
      line-height: 1.45;
    }

    .result-area {
      margin-top: 20px;
    }

    .preview-cover {
      width: 100%;
      max-height: 360px;
      object-fit: cover;
      border-radius: 12px;
      border: 1px solid #242424;
      margin-bottom: 12px;
    }

    .selection-toolbar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      margin-bottom: 10px;
      background: #070707;
      border: 1px solid #222222;
      border-radius: 10px;
      padding: 9px 10px;
      flex-wrap: wrap;
    }

    .select-info {
      font-size: 12px;
      color: #d4d4d4;
      font-weight: 600;
    }

    .select-actions {
      display: flex;
      gap: 6px;
    }

    .mini-ctrl-btn {
      background: #141414;
      color: #e5e5e5;
      border: 1px solid #343434;
      border-radius: 7px;
      padding: 5px 9px;
      font-size: 11px;
      font-weight: 600;
      cursor: pointer;
    }

    .mini-ctrl-btn:hover {
      background: #222222;
      border-color: #737373;
    }

    .photo-gallery {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 10px;
      margin-bottom: 14px;
    }

    .photo-item {
      position: relative;
      background: #050505;
      border: 1.5px solid #242424;
      border-radius: 12px;
      padding: 7px;
      display: flex;
      flex-direction: column;
      gap: 7px;
      transition: border-color 0.2s ease, background 0.2s ease;
    }

    .photo-item.selected {
      border-color: #e5e5e5;
      background: #0e0e0e;
    }

    .photo-img-wrap {
      position: relative;
      width: 100%;
      height: 165px;
      border-radius: 8px;
      overflow: hidden;
      cursor: pointer;
    }

    .photo-img-wrap img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }

    .photo-checkbox {
      position: absolute;
      top: 8px;
      left: 8px;
      width: 20px;
      height: 20px;
      accent-color: #e5e5e5;
      cursor: pointer;
      z-index: 2;
    }

    .photo-dl-btn {
      width: 100%;
      padding: 8px;
      border: 1px solid #d4d4d4;
      border-radius: 8px;
      background: #e5e5e5;
      color: #0a0a0a;
      font-size: 12px;
      font-weight: 700;
      cursor: pointer;
    }

    .photo-dl-btn:hover {
      background: #cccccc;
    }

    .caption-box {
      background: #070707;
      border: 1px solid #202020;
      border-radius: 10px;
      padding: 11px 12px;
      margin-bottom: 14px;
    }

    .caption {
      font-size: 13px;
      color: #cccccc;
      line-height: 1.5;
      word-break: break-word;
      white-space: pre-line;
    }

    .caption.clamped {
      display: -webkit-box;
      -webkit-line-clamp: 3;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }

    .read-more-btn {
      margin-top: 6px;
      background: none;
      border: none;
      color: #ffffff;
      font-size: 12px;
      font-weight: 700;
      cursor: pointer;
      text-decoration: underline;
      padding: 0;
    }

    .read-more-btn:hover {
      color: #bdbdbd;
    }

    .action-buttons {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }

    .dl-btn {
      width: 100%;
      padding: 12px 14px;
      border: 1px solid #404040;
      border-radius: 10px;
      font-size: 13.5px;
      font-weight: 700;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
    }

    .dl-btn:disabled {
      opacity: 0.65;
      cursor: not-allowed;
    }

    .btn-light {
      background: #e5e5e5;
      color: #0a0a0a;
      border-color: #d4d4d4;
    }

    .btn-light:hover {
      background: #cccccc;
    }

    .btn-dark {
      background: #121212;
      color: #e5e5e5;
    }

    .btn-dark:hover {
      background: #1e1e1e;
      border-color: #737373;
    }

    .footer {
      margin-top: 22px;
      text-align: center;
      font-size: 12px;
      color: #7a7a7a;
    }

    .hidden {
      display: none !important;
    }
  </style>
</head>
<body>
  <main class="container">
    <div class="card">
      <div class="card-header">
        <div class="brand-row">
          <div class="mini-icon">
            <img src="${ICON_DATA_URI}" alt="TikTok DL" />
          </div>
          <span class="brand-title">TikTok DL</span>
        </div>
      </div>

      <div class="hero-icon-box">
        <div class="hero-icon">
          <img src="${ICON_DATA_URI}" alt="TikTok Downloader" />
        </div>
      </div>

      <h1 class="main-heading">TIKTOK DOWNLOADER</h1>
      <p class="sub-heading">
        Download TikTok Photos, Videos in 1080p, 720p &amp; MP3 Without Watermark
      </p>

      <form id="dlForm" class="form-box" action="javascript:void(0);" onsubmit="return false;">
        <div class="input-wrap">
          <input
            id="tiktokUrl"
            type="text"
            placeholder="Paste TikTok Link Here..."
            autocomplete="off"
          />
          <button
            id="clearUrlBtn"
            class="clear-input-btn hidden"
            type="button"
            aria-label="Clear link"
            title="Clear link"
          >&times;</button>
        </div>
        <button id="submitBtn" class="primary-btn" type="button">Download Now</button>
      </form>

      <div id="progressBox" class="progress-box hidden">
        <div class="progress-top">
          <span id="progressLabel">Searching TikTok media...</span>
          <span id="progressPercent">0%</span>
        </div>
        <div class="progress-track">
          <div id="progressFill" class="progress-fill"></div>
        </div>
      </div>

      <div id="statusMsg" class="status-msg hidden"></div>

      <div id="resultArea" class="result-area hidden">
        <div id="selectionToolbar" class="selection-toolbar hidden">
          <span id="selectInfo" class="select-info">0 selected</span>
          <div class="select-actions">
            <button id="selectAllBtn" class="mini-ctrl-btn" type="button">Select All</button>
            <button id="clearSelectBtn" class="mini-ctrl-btn" type="button">Unselect All</button>
          </div>
        </div>

        <div id="photoGallery" class="photo-gallery hidden"></div>
        <img id="previewCover" class="preview-cover hidden" alt="Preview" />

        <div id="captionBox" class="caption-box hidden">
          <p id="mediaCaption" class="caption"></p>
          <button id="readMoreBtn" class="read-more-btn hidden" type="button">Read more</button>
        </div>

        <div id="actionButtons" class="action-buttons"></div>
      </div>

      <footer class="footer">© Powered by Divya</footer>
    </div>
  </main>

  <script>
    (function () {
      var form = document.getElementById("dlForm");
      var urlInput = document.getElementById("tiktokUrl");
      var clearUrlBtn = document.getElementById("clearUrlBtn");
      var submitBtn = document.getElementById("submitBtn");

      var progressBox = document.getElementById("progressBox");
      var progressLabel = document.getElementById("progressLabel");
      var progressPercent = document.getElementById("progressPercent");
      var progressFill = document.getElementById("progressFill");

      var statusMsg = document.getElementById("statusMsg");
      var resultArea = document.getElementById("resultArea");

      var selectionToolbar = document.getElementById("selectionToolbar");
      var selectInfo = document.getElementById("selectInfo");
      var selectAllBtn = document.getElementById("selectAllBtn");
      var clearSelectBtn = document.getElementById("clearSelectBtn");

      var photoGallery = document.getElementById("photoGallery");
      var previewCover = document.getElementById("previewCover");
      var captionBox = document.getElementById("captionBox");
      var mediaCaption = document.getElementById("mediaCaption");
      var readMoreBtn = document.getElementById("readMoreBtn");
      var actionButtons = document.getElementById("actionButtons");

      var progressTimer = null;
      var currentPhotoUrls = [];
      var selectedPhotoIndexes = {};

      if ("serviceWorker" in navigator) {
        window.addEventListener("load", function () {
          navigator.serviceWorker.register("/sw.js?v=9").catch(function () {});
        });
      }

      function getSelectedCount() {
        var c = 0;
        for (var k in selectedPhotoIndexes) {
          if (selectedPhotoIndexes[k]) c++;
        }
        return c;
      }

      function getSortedSelectedIndexes() {
        var arr = [];
        for (var k in selectedPhotoIndexes) {
          if (selectedPhotoIndexes[k]) arr.push(Number(k));
        }
        arr.sort(function (a, b) { return a - b; });
        return arr;
      }

      function updateClearBtnVisibility() {
        if (urlInput.value.trim().length > 0) {
          clearUrlBtn.classList.remove("hidden");
        } else {
          clearUrlBtn.classList.add("hidden");
        }
      }

      urlInput.addEventListener("input", updateClearBtnVisibility);

      clearUrlBtn.addEventListener("click", function () {
        urlInput.value = "";
        updateClearBtnVisibility();
        urlInput.focus();
      });

      function setProgress(percent, label) {
        var safePercent = Math.max(0, Math.min(100, Math.round(percent)));
        progressBox.classList.remove("hidden");
        progressFill.style.width = safePercent + "%";
        progressPercent.textContent = safePercent + "%";
        if (label) progressLabel.textContent = label;
      }

      function startProgressSimulation() {
        stopProgressSimulation(false);
        var current = 12;
        var stages = [
          { pct: 25, text: "Expanding TikTok link..." },
          { pct: 52, text: "Finding video & photo sources..." },
          { pct: 78, text: "Extracting HD & audio streams..." },
          { pct: 90, text: "Preparing download options..." }
        ];
        var stageIndex = 0;

        setProgress(current, stages[0].text);

        progressTimer = setInterval(function () {
          if (current < 92) {
            current += Math.floor(Math.random() * 7) + 4;
            if (current > 92) current = 92;

            if (stageIndex < stages.length && current >= stages[stageIndex].pct) {
              setProgress(current, stages[stageIndex].text);
              stageIndex++;
            } else {
              setProgress(current);
            }
          }
        }, 320);
      }

      function stopProgressSimulation(complete) {
        if (progressTimer) {
          clearInterval(progressTimer);
          progressTimer = null;
        }
        if (complete) {
          setProgress(100, "Media ready!");
          setTimeout(function () {
            progressBox.classList.add("hidden");
            progressFill.style.width = "0%";
          }, 450);
        } else {
          progressBox.classList.add("hidden");
          progressFill.style.width = "0%";
        }
      }

      function triggerDownload(fileUrl, filename, btnEl) {
        if (!fileUrl) return Promise.resolve();
        var originalText = btnEl ? btnEl.textContent : "";

        if (btnEl) {
          btnEl.disabled = true;
          btnEl.textContent = "Downloading " + filename + "...";
        }
        setProgress(35, "Downloading " + filename + "...");

        var dlUrl =
          "/api/download?fileUrl=" +
          encodeURIComponent(fileUrl) +
          "&filename=" +
          encodeURIComponent(filename);

        return fetch(dlUrl)
          .then(function (res) {
            if (!res.ok) throw new Error("Server download failed");
            setProgress(75, "Saving file to device...");
            return res.blob();
          })
          .then(function (blob) {
            var blobUrl = URL.createObjectURL(blob);
            var a = document.createElement("a");
            a.href = blobUrl;
            a.download = filename;
            document.body.appendChild(a);
            a.click();
            a.remove();

            setTimeout(function () {
              URL.revokeObjectURL(blobUrl);
            }, 2500);

            stopProgressSimulation(true);
            statusMsg.classList.remove("hidden");
            statusMsg.textContent = "Downloaded: " + filename;
          })
          .catch(function () {
            stopProgressSimulation(false);
            var a = document.createElement("a");
            a.href = dlUrl;
            a.download = filename;
            a.target = "_blank";
            document.body.appendChild(a);
            a.click();
            a.remove();
          })
          .finally(function () {
            if (btnEl) {
              btnEl.disabled = false;
              btnEl.textContent = originalText;
            }
          });
      }

      function addActionButton(label, styleClass, onClick, id) {
        var btn = document.createElement("button");
        if (id) btn.id = id;
        btn.type = "button";
        btn.className = "dl-btn " + styleClass;
        btn.textContent = label;
        btn.addEventListener("click", function () {
          onClick(btn);
        });
        actionButtons.appendChild(btn);
        return btn;
      }

      function updateSelectionUI() {
        var total = currentPhotoUrls.length;
        var count = getSelectedCount();
        selectInfo.textContent = count + " / " + total + " selected";

        var selectedBtn = document.getElementById("downloadSelectedBtn");
        if (selectedBtn) {
          selectedBtn.textContent = "Download Selected Photos (" + count + ")";
        }
      }

      function syncCheckboxesWithSelection() {
        var items = photoGallery.querySelectorAll(".photo-item");
        items.forEach(function (item, idx) {
          var cb = item.querySelector(".photo-checkbox");
          var isSelected = !!selectedPhotoIndexes[idx];
          if (cb) cb.checked = isSelected;
          if (isSelected) item.classList.add("selected");
          else item.classList.remove("selected");
        });
        updateSelectionUI();
      }

      selectAllBtn.addEventListener("click", function () {
        selectedPhotoIndexes = {};
        for (var i = 0; i < currentPhotoUrls.length; i++) {
          selectedPhotoIndexes[i] = true;
        }
        syncCheckboxesWithSelection();
      });

      clearSelectBtn.addEventListener("click", function () {
        selectedPhotoIndexes = {};
        syncCheckboxesWithSelection();
      });

      function setupCaption(text) {
        var cleanText = (text || "TikTok Media").trim();
        captionBox.classList.remove("hidden");
        mediaCaption.textContent = cleanText;
        mediaCaption.classList.remove("clamped");
        readMoreBtn.classList.add("hidden");

        var isLong = cleanText.length > 130 || cleanText.split("\n").length > 3;
        if (isLong) {
          mediaCaption.classList.add("clamped");
          readMoreBtn.textContent = "Read more";
          readMoreBtn.classList.remove("hidden");
          readMoreBtn.onclick = function () {
            var isClamped = mediaCaption.classList.contains("clamped");
            if (isClamped) {
              mediaCaption.classList.remove("clamped");
              readMoreBtn.textContent = "Show less";
            } else {
              mediaCaption.classList.add("clamped");
              readMoreBtn.textContent = "Read more";
            }
          };
        }
      }

      function downloadListSequentially(indexes, prefix) {
        var chain = Promise.resolve();
        indexes.forEach(function (idx) {
          chain = chain.then(function () {
            var imgUrl = currentPhotoUrls[idx];
            if (!imgUrl) return Promise.resolve();
            return triggerDownload(imgUrl, prefix + "-" + (idx + 1) + ".jpg", null).then(function () {
              return new Promise(function (resolve) { setTimeout(resolve, 350); });
            });
          });
        });
        return chain;
      }

      function renderResult(data) {
        statusMsg.classList.add("hidden");
        resultArea.classList.remove("hidden");
        setupCaption(data.title || "TikTok Media");

        currentPhotoUrls = [];
        selectedPhotoIndexes = {};

        if (data.type === "photo" && Array.isArray(data.images) && data.images.length > 0) {
          currentPhotoUrls = data.images;
          for (var i = 0; i < currentPhotoUrls.length; i++) {
            selectedPhotoIndexes[i] = true;
          }

          selectionToolbar.classList.remove("hidden");
          photoGallery.classList.remove("hidden");

          data.images.forEach(function (imgUrl, index) {
            var item = document.createElement("div");
            item.className = "photo-item selected";

            var imgWrap = document.createElement("div");
            imgWrap.className = "photo-img-wrap";

            var checkbox = document.createElement("input");
            checkbox.type = "checkbox";
            checkbox.className = "photo-checkbox";
            checkbox.checked = true;
            checkbox.title = "Select photo " + (index + 1);

            var img = document.createElement("img");
            img.src = imgUrl;
            img.alt = "TikTok Photo " + (index + 1);

            var toggleItem = function (e) {
              if (e && e.target !== checkbox) {
                checkbox.checked = !checkbox.checked;
              }
              selectedPhotoIndexes[index] = checkbox.checked;
              if (checkbox.checked) item.classList.add("selected");
              else item.classList.remove("selected");
              updateSelectionUI();
            };

            checkbox.addEventListener("change", toggleItem);
            imgWrap.addEventListener("click", toggleItem);

            var dlBtn = document.createElement("button");
            dlBtn.type = "button";
            dlBtn.className = "photo-dl-btn";
            dlBtn.textContent = "Download Photo " + (index + 1);
            dlBtn.addEventListener("click", function (e) {
              e.stopPropagation();
              triggerDownload(imgUrl, "tiktok-photo-" + (index + 1) + ".jpg", dlBtn);
            });

            imgWrap.appendChild(checkbox);
            imgWrap.appendChild(img);
            item.appendChild(imgWrap);
            item.appendChild(dlBtn);
            photoGallery.appendChild(item);
          });

          updateSelectionUI();

          addActionButton(
            "Download Selected Photos (" + getSelectedCount() + ")",
            "btn-light",
            function (btn) {
              var chosen = getSortedSelectedIndexes();
              if (chosen.length === 0) {
                statusMsg.classList.remove("hidden");
                statusMsg.textContent = "Please select at least one photo to download.";
                return;
              }
              btn.disabled = true;
              downloadListSequentially(chosen, "tiktok-selected-photo").finally(function () {
                btn.disabled = false;
              });
            },
            "downloadSelectedBtn"
          );

          addActionButton(
            "Download All Photos (" + data.images.length + ")",
            "btn-dark",
            function (btn) {
              btn.disabled = true;
              var allIndexes = data.images.map(function (_, idx) { return idx; });
              downloadListSequentially(allIndexes, "tiktok-photo").finally(function () {
                btn.disabled = false;
              });
            }
          );
        } else if (data.cover) {
          previewCover.src = data.cover;
          previewCover.classList.remove("hidden");
        }

        if (data.downloads && data.downloads.hdVideo) {
          addActionButton("Download 1080p Full HD (No Watermark)", "btn-light", function (btn) {
            triggerDownload(data.downloads.hdVideo, "tiktok-1080p-no-watermark.mp4", btn);
          });
        }

        if (data.downloads && data.downloads.sdVideo) {
          addActionButton("Download 720p HD (No Watermark)", "btn-dark", function (btn) {
            triggerDownload(data.downloads.sdVideo, "tiktok-720p-no-watermark.mp4", btn);
          });
        }

        if (data.downloads && data.downloads.watermarkVideo) {
          addActionButton("Download Watermark Video", "btn-dark", function (btn) {
            triggerDownload(data.downloads.watermarkVideo, "tiktok-watermark.mp4", btn);
          });
        }

        if (data.downloads && data.downloads.audio) {
          addActionButton("Download Audio (MP3)", "btn-dark", function (btn) {
            triggerDownload(data.downloads.audio, "tiktok-audio.mp3", btn);
          });
        }
      }

      function mapTikWMData(d) {
        var images = Array.isArray(d.images) ? d.images.filter(Boolean) : [];
        var isPhotoPost = images.length > 0;
        return {
          success: true,
          type: isPhotoPost ? "photo" : "video",
          title: d.title || "TikTok Media",
          cover: d.cover || (isPhotoPost ? images[0] : ""),
          images: images,
          downloads: {
            hdVideo: d.hdplay || d.play || null,
            sdVideo: d.play || null,
            watermarkVideo: d.wmplay || null,
            audio: d.music || null
          }
        };
      }

      function handleFetchStart() {
        var rawVal = urlInput.value || "";
        var url = rawVal.trim();

        if (!url) {
          statusMsg.textContent = "Please paste a TikTok link first.";
          statusMsg.classList.remove("hidden");
          return;
        }

        submitBtn.disabled = true;
        submitBtn.textContent = "Searching...";

        resultArea.classList.add("hidden");
        selectionToolbar.classList.add("hidden");
        captionBox.classList.add("hidden");
        photoGallery.innerHTML = "";
        actionButtons.innerHTML = "";
        photoGallery.classList.add("hidden");
        previewCover.classList.add("hidden");
        statusMsg.classList.add("hidden");

        startProgressSimulation();

        fetch("/api/fetch", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ url: url })
        })
          .then(function (res) {
            return res.text().then(function (rawText) {
              var parsed = null;
              try {
                parsed = JSON.parse(rawText);
              } catch (_) {
                parsed = null;
              }
              return { ok: res.ok, data: parsed };
            });
          })
          .then(function (payload) {
            if (payload.ok && payload.data && payload.data.success) {
              stopProgressSimulation(true);
              renderResult(payload.data);
              return null;
            }

            return fetch("https://www.tikwm.com/api/?url=" + encodeURIComponent(url) + "&hd=1")
              .then(function (r) { return r.json(); })
              .then(function (directJson) {
                if (directJson && directJson.code === 0 && directJson.data) {
                  stopProgressSimulation(true);
                  renderResult(mapTikWMData(directJson.data));
                  return null;
                }
                throw new Error(
                  (payload.data && payload.data.error) ||
                    "Unable to fetch media from this link."
                );
              });
          })
          .catch(function (err) {
            stopProgressSimulation(false);
            statusMsg.textContent = (err && err.message) || "Something went wrong.";
            statusMsg.classList.remove("hidden");
          })
          .finally(function () {
            submitBtn.disabled = false;
            submitBtn.textContent = "Download Now";
          });
      }

      submitBtn.addEventListener("click", function (e) {
        e.preventDefault();
        e.stopPropagation();
        handleFetchStart();
      });

      form.addEventListener("submit", function (e) {
        e.preventDefault();
        e.stopPropagation();
        handleFetchStart();
        return false;
      });

      urlInput.addEventListener("keydown", function (e) {
        if (e.key === "Enter") {
          e.preventDefault();
          e.stopPropagation();
          handleFetchStart();
        }
      });

      updateClearBtnVisibility();
    })();
  </script>
</body>
</html>`;

async function resolveShortUrl(rawUrl) {
  try {
    const res = await fetch(rawUrl, {
      method: "GET",
      redirect: "follow",
      headers: {
        "User-Agent":
          "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1"
      }
    });
    return res.url || rawUrl;
  } catch (_) {
    return rawUrl;
  }
}

function normalizeTikWM(d) {
  if (!d) return null;
  const images = Array.isArray(d.images) ? d.images.filter(Boolean) : [];
  const isPhotoPost = images.length > 0;
  const hdVideo = d.hdplay || d.play || null;
  const sdVideo = d.play || null;
  const watermarkVideo = d.wmplay || null;
  const audio = d.music || null;

  if (!isPhotoPost && !hdVideo && !sdVideo && !watermarkVideo && !audio) {
    return null;
  }

  return {
    success: true,
    type: isPhotoPost ? "photo" : "video",
    title: d.title || "TikTok Media",
    cover: d.cover || (isPhotoPost ? images[0] : ""),
    images,
    downloads: {
      hdVideo,
      sdVideo,
      watermarkVideo,
      audio
    }
  };
}

async function fetchTikTokInfo(tiktokUrl) {
  const expandedUrl = await resolveShortUrl(tiktokUrl);
  const candidates = expandedUrl !== tiktokUrl ? [expandedUrl, tiktokUrl] : [tiktokUrl];

  for (const targetUrl of candidates) {
    for (const host of ["https://www.tikwm.com", "https://tikwm.com"]) {
      try {
        const res = await fetch(
          `${host}/api/?url=${encodeURIComponent(targetUrl)}&hd=1`,
          {
            headers: {
              "User-Agent": "Mozilla/5.0",
              "Accept": "application/json, text/plain, */*"
            }
          }
        );
        const text = await res.text();
        if (!text) continue;
        const json = JSON.parse(text);
        if (json && json.code === 0 && json.data) {
          const normalized = normalizeTikWM(json.data);
          if (normalized) return normalized;
        }
      } catch (_) {}
    }
  }
  return null;
}

export default {
  async fetch(request) {
    const url = new URL(request.url);

    if (url.pathname === "/manifest.json") {
      return new Response(MANIFEST_JSON, {
        headers: { "Content-Type": "application/manifest+json; charset=utf-8" }
      });
    }

    if (url.pathname === "/sw.js") {
      return new Response(SW_JS, {
        headers: {
          "Content-Type": "application/javascript; charset=utf-8",
          "Cache-Control": "no-store"
        }
      });
    }

    if (url.pathname === "/api/fetch" && request.method === "POST") {
      try {
        const bodyText = await request.text();
        let body = {};
        try {
          body = JSON.parse(bodyText || "{}");
        } catch (_) {
          return Response.json({ error: "Invalid request body." }, { status: 400 });
        }

        const tiktokUrl = (body.url || "").trim();
        if (!tiktokUrl || !tiktokUrl.includes("tiktok.com")) {
          return Response.json(
            { error: "Please enter a valid TikTok URL." },
            { status: 400 }
          );
        }

        const result = await fetchTikTokInfo(tiktokUrl);
        if (!result) {
          return Response.json(
            { error: "Unable to fetch media from this link. Please try another link." },
            { status: 404 }
          );
        }

        return Response.json(result);
      } catch (err) {
        return Response.json(
          { error: "Server error occurred. Please try again." },
          { status: 500 }
        );
      }
    }

    if (url.pathname === "/api/download" && request.method === "GET") {
      const fileUrl = url.searchParams.get("fileUrl");
      const filename = (url.searchParams.get("filename") || "tiktok-download").replace(
        /[^a-zA-Z0-9._-]/g,
        "_"
      );

      if (!fileUrl) {
        return new Response("Missing fileUrl", { status: 400 });
      }

      try {
        const fileRes = await fetch(decodeURIComponent(fileUrl), {
          headers: { "User-Agent": "Mozilla/5.0" }
        });
        const headers = new Headers();
        const ct = fileRes.headers.get("content-type");
        if (ct) headers.set("Content-Type", ct);
        headers.set("Content-Disposition", `attachment; filename="${filename}"`);

        return new Response(fileRes.body, {
          status: fileRes.status,
          headers
        });
      } catch (err) {
        return new Response("Download failed", { status: 500 });
      }
    }

    return new Response(HTML_PAGE, {
      headers: {
        "Content-Type": "text/html; charset=utf-8",
        "Cache-Control": "no-store"
      }
    });
  }
};
