// VietChannel — render bài viết từ articles.js.
// Chạy TRƯỚC các script tìm kiếm/lọc và điều hướng ở cuối trang,
// để các script đó thấy đủ bài đã render trong DOM.
// Thêm bài mới: chỉ sửa articles.js, không sửa file này.
(function () {
  'use strict';

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
  function venueHref(place) { return '#o-noi-' + encodeURIComponent(place); }
  function articleUrl(href) { return href && href.indexOf('#bai-') === 0 ? '/bai/' + href.slice(5) + '.html' : href; }

  function sourceLink(a) {
    var s = a.sources && a.sources[0];
    if (!s) return '';
    return '<a class="source-link" href="' + esc(s.url) + '">Đọc bài gốc<span class="sr-only">: ' + esc(a.title) + ', ' + esc(s.name) + '</span></a>';
  }
  function photoCredit(caption) {
    var m = /\(Ảnh:\s*([^)]*)\)\s*$/.exec(caption || '');
    return m ? m[1].trim() : '';
  }
  function captionDisplay(caption) {
    return String(caption || '').replace(/\s*\(Ảnh:[^)]*\)\s*$/, '').trim();
  }
  function readingMinutes(a) {
    var words = (a.body || []).join(' ').split(/\s+/).filter(Boolean).length;
    return Math.max(1, Math.round(words / 200));
  }
  function sourceBlock(a) {
    var s = a.sources && a.sources[0];
    if (!s) return '';
    var credit = photoCredit(a.caption);
    return '<p class="story-source-line reading">Tóm tắt từ <strong>' + esc(s.name) + '</strong>'
      + (credit ? ' · Ảnh: ' + esc(credit) : '')
      + ' · <a href="' + esc(s.url) + '">Đọc bài gốc ↗</a></p>';
  }
  function breadcrumbHTML(a) {
    return '<nav class="breadcrumb reading" aria-label="Đường dẫn"><a href="/">Trang chủ</a><span aria-hidden="true">›</span>'
      + '<a href="/chuyen-muc/' + esc(a.topic) + '/">' + esc(a.category) + '</a><span aria-hidden="true">›</span>'
      + '<a href="' + venueHref(a.place) + '">' + esc(a.place) + '</a></nav>';
  }
  function toolsHTML(a) {
    return '<div class="story-tools reading"><button class="tool-btn" type="button" data-back>← Quay lại</button><span class="story-tools-spacer"></span>'
      + '<button class="tool-btn" type="button" data-font="-1" aria-label="Giảm cỡ chữ">A−</button>'
      + '<button class="tool-btn" type="button" data-font="1" aria-label="Tăng cỡ chữ">A+</button>'
      + '<button class="tool-btn" type="button" data-share="/bai/' + esc(a.id) + '.html"><span data-share-label>Chia sẻ</span></button>'
      + '<button class="tool-btn" type="button" data-save="' + esc(a.id) + '" aria-pressed="false"><span data-save-label>Lưu bài</span></button></div>';
  }
  function samePlaceHTML(a) {
    var list = ARTICLES.filter(function (x) { return x.place === a.place && x.id !== a.id; })
      .sort(function (x, y) { return y.date.localeCompare(x.date); })
      .slice(0, 4);
    if (!list.length) return '';
    var items = list.map(function (x) {
      return '<li><a href="/bai/' + esc(x.id) + '.html">' + esc(x.title) + '</a><p>' + esc(x.place) + ' · ' + esc(x.dateDisplay) + '</p></li>';
    }).join('');
    return '<section class="story-related"><h2>Bài liên quan cùng địa danh</h2><ul>' + items + '</ul></section>';
  }
  function cardSource(a) {
    var s = a.sources && a.sources[0];
    if (!s) return '';
    return '<div class="card-source"><span>' + esc(s.name) + '</span>' + sourceLink(a) + '</div>';
  }

  function cardHTML(a) {
    return '<article class="article-card" id="' + esc(a.id) + '" data-topic="' + esc(a.topic) + '" data-region="' + esc(a.region) + '">'
      + '<figure><img src="' + esc(a.image) + '" alt="" width="720" height="480" loading="lazy"></figure>'
      + '<div class="card-content">' + (a.caption ? '<p class="card-caption">' + esc(a.caption) + '</p>' : '') + '<div class="kicker">' + esc(a.category) + '</div>'
      + '<h3><a href="/bai/' + esc(a.id) + '.html">' + esc(a.title) + '</a></h3>'
      + '<div class="meta"><a class="venue-link" href="' + venueHref(a.place) + '">' + esc(a.place) + '</a><time datetime="' + esc(a.date) + '">' + esc(a.dateDisplay) + '</time></div>'
      + '<p class="article-summary">' + esc(a.excerpt) + '</p>'
      + cardSource(a) + '</div></article>';
  }

  function groupHTML(topic) {
    var list = ARTICLES.filter(function (a) { return a.topic === topic; });
    if (!list.length) return '';
    return '<section class="topic-group" data-topic="' + esc(topic) + '"><h3 class="topic-heading">' + esc(list[0].category) + '</h3><div class="topic-cards">'
      + list.map(cardHTML).join('') + '</div>'
      + '<div class="load-more topic-more" hidden><button class="editorial-button" type="button" data-topic-more="' + esc(topic) + '">Xem thêm</button></div></section>';
  }

  var TOPIC_ORDER = ['nong-nghiep-moi-truong', 'khoa-hoc-cong-nghe', 'giao-thong-ha-tang', 'van-hoa-doi-song', 'kinh-te-xa-hoi', 'doanh-nghiep-doanh-nhan', 'goc-nhin'];

  function featureHTML(a) {
    var s = a.sources && a.sources[0];
    return '<article class="feature"><figure class="feature-photo"><img src="' + esc(a.image) + '" alt="" width="720" height="480" fetchpriority="high"><figcaption>' + esc(a.caption || a.place) + '</figcaption></figure>'
      + '<div class="feature-copy"><div class="eyebrow"><span></span> ' + esc(a.category) + '</div>'
      + '<h2><a href="/bai/' + esc(a.id) + '.html">' + esc(a.title) + '</a></h2><p>' + esc(a.excerpt) + '</p>'
      + '<a class="text-link" href="/bai/' + esc(a.id) + '.html">Đọc tóm tắt</a></div></article>';
  }

  function latestHTML(list) {
    return list.map(function (a) {
      return '<li><a href="/bai/' + esc(a.id) + '.html">' + esc(a.title) + '</a><div class="latest-meta"><span>' + esc(a.place) + '</span><time datetime="' + esc(a.date) + '">' + esc(a.dateDisplay) + '</time></div></li>';
    }).join('');
  }

  function fieldNoteHTML(a) {
    var f = a.fieldNote;
    if (!f) return '';
    var html = '<aside class="field-note"><h2>' + esc(f.title) + '</h2><p class="note-meta">' + esc(f.place) + '</p>';
    (f.body || []).forEach(function (p) { html += '<p>' + esc(p) + '</p>'; });
    if (f.creditName) {
      html += '<p class="note-meta">Tóm lược từ bài gốc của <a href="' + esc(f.creditUrl) + '">' + esc(f.creditName) + '</a>; không phải ghi chép do VietChannel thực hiện.</p>';
    }
    return html + '</aside>';
  }

  function followHTML(a) {
    var f = a.follow;
    if (!f) return '';
    return '<section class="story-follow"><h2>' + esc(f.title) + '</h2><time datetime="' + esc(f.date) + '">' + esc(f.dateDisplay) + '</time><p>' + esc(f.text) + '</p><a class="text-link" href="' + esc(articleUrl(f.linkHref)) + '">' + esc(f.linkText) + '</a></section>';
  }

  function sameCategoryHTML(a) {
    var list = ARTICLES.filter(function (x) { return x.topic === a.topic && x.id !== a.id; })
      .sort(function (x, y) { return y.date.localeCompare(x.date); })
      .slice(0, 4);
    if (!list.length) return '';
    var items = list.map(function (x) {
      return '<li><a href="/bai/' + esc(x.id) + '.html">' + esc(x.title) + '</a><p>' + esc(x.place) + ' · ' + esc(x.dateDisplay) + '</p></li>';
    }).join('');
    return '<section class="story-related"><h2>Bài viết cùng chuyên mục</h2><ul>' + items + '</ul></section>';
  }

  function feedbackHTML(a) {
    var slug = a.slug;
    return '<section class="reading story-feedback" id="' + esc(slug) + '-gop-y" aria-labelledby="' + esc(slug) + '-feedback-heading">'
      + '<div class="eyebrow"><span></span> TỪ BẠN ĐỌC</div><h2 id="' + esc(slug) + '-feedback-heading">Gửi chuyện từ vùng đất này</h2>'
      + '<form id="' + esc(slug) + '-feedback-form" class="offline-feedback" data-story="' + esc(a.id) + '">'
      + '<input type="hidden" name="article" value="' + esc(a.id) + '">'
      + '<label for="' + esc(slug) + '-story-message">Trải nghiệm hoặc góp ý của bạn</label>'
      + '<textarea id="' + esc(slug) + '-story-message" name="message" rows="5" required minlength="20" maxlength="2500" aria-describedby="' + esc(slug) + '-story-hint" placeholder="Chuyện xảy ra ở đâu, khi nào? Điều gì khiến bạn nhớ?"></textarea>'
      + '<p id="' + esc(slug) + '-story-hint" class="hint">20–2.500 ký tự.</p>'
      + '<div class="story-fields"><div><label for="' + esc(slug) + '-story-name">Tên hoặc bút danh <small>(không bắt buộc)</small></label><input id="' + esc(slug) + '-story-name" name="name" maxlength="80" autocomplete="nickname"></div>'
      + '<div><label for="' + esc(slug) + '-story-email">Email nếu bạn muốn được liên hệ <small>(không bắt buộc)</small></label><input id="' + esc(slug) + '-story-email" name="email" type="email" maxlength="160" autocomplete="email"></div></div>'
      + '<button class="editorial-button" type="submit">Tải góp ý (.txt)</button><p id="' + esc(slug) + '-feedback-status" class="hint" role="status" aria-live="polite"></p>'
      + '</form></section>';
  }

  function viewHTML(a) {
    var body = (a.body || []).map(function (p) {
      return '<p>' + esc(p) + '</p>';
    }).join('');
    return '<div data-view="' + esc(a.slug) + '" hidden><div class="read-progress" aria-hidden="true"></div><a class="skip" href="#' + esc(a.slug) + '-main">Đến nội dung chính</a>'
      + '<header class="masthead story-masthead"><div class="shell story-top"><a class="brand" href="#top" aria-label="VietChannel, trang chủ"><img src="images/logo.webp" width="400" height="260" alt="Viet Channel"></a><div class="story-top-actions"><a class="text-link" href="#journal">Tất cả tin</a><button class="theme-toggle" type="button" data-theme-toggle aria-label="Chuyển chế độ tối hoặc sáng" aria-pressed="false"><svg class="icon-moon" viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg><svg class="icon-sun" viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg></button></div></div></header>'
      + '<main id="' + esc(a.slug) + '-main" class="shell story-shell"><article>'
      + breadcrumbHTML(a)
      + '<header class="reading story-heading"><h1>' + esc(a.title) + '</h1>'
      + '<p class="story-lead">' + esc(a.excerpt) + '</p>'
      + '<div class="meta"><a class="venue-link" href="' + venueHref(a.place) + '">' + esc(a.place) + '</a><time datetime="' + esc(a.date) + '">' + esc(a.dateDisplay) + '</time><span class="read-time">' + readingMinutes(a) + ' phút đọc</span></div>'
      + toolsHTML(a) + sourceBlock(a) + '</header>'
      + '<figure class="story-photo"><img src="' + esc(a.image) + '" alt="" width="720" height="480" fetchpriority="high">' + (a.caption ? '<figcaption>' + esc(captionDisplay(a.caption)) + '</figcaption>' : '') + '</figure>'
      + '<div class="reading story-copy">' + body + fieldNoteHTML(a) + followHTML(a) + samePlaceHTML(a) + sameCategoryHTML(a) + '</div>'
      + '</article>' + feedbackHTML(a) + '</main>'
      + '<footer><div class="shell foot"><div><a class="brand foot-brand" href="#top"><span>VietChannel</span></a><p>Viết về Việt Nam.</p></div><p>Viết là nghề. Việt là nơi mỗi câu chuyện bắt đầu.</p><div class="foot-links"><a href="#dia-danh">Theo địa danh</a></div></div></footer>'
      + '</div>';
  }

  function renderAll() {
    var byDate = ARTICLES.slice().sort(function (x, y) { return y.date.localeCompare(x.date); });
    var featured = ARTICLES.find(function (a) { return a.featured; }) || byDate[0];

    var grid = document.getElementById('archive-grid');
    if (grid) grid.innerHTML = TOPIC_ORDER.map(groupHTML).join('');

    var slot = document.getElementById('feature-slot');
    if (slot) slot.outerHTML = featureHTML(featured);

    var latest = document.getElementById('latest-slot');
    if (latest) latest.innerHTML = latestHTML(byDate.slice(0, 4));

    var wrap = document.createElement('div');
    wrap.innerHTML = ARTICLES.map(viewHTML).join('');
    while (wrap.firstChild) document.body.appendChild(wrap.firstChild);
  }

  // Sửa tiêu đề trang cho cả bài mới thêm sau này (bản đồ tiêu đề gốc
  // trong file chỉ có 7 bài ban đầu; hàm này chạy sau điều hướng gốc).
  function fixTitle() {
    var hash = location.hash.slice(1);
    var a = null;
    for (var i = 0; i < ARTICLES.length; i++) {
      if (ARTICLES[i].slug === hash || hash.indexOf(ARTICLES[i].slug + '-') === 0) { a = ARTICLES[i]; break; }
    }
    if (a) document.title = a.title + ' | VietChannel';
  }
  window.addEventListener('hashchange', function () { setTimeout(fixTitle, 0); });

  renderAll();
  setTimeout(fixTitle, 0);
})();
