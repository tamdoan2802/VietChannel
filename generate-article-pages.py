#!/usr/bin/env python3
"""VietChannel — sinh trang bai rieng cho moi bai viet + trang chuyen muc
+ sitemap.xml.

Doc: ~/workspace/vietchannel-site/articles.js (nguon su that duy nhat).
Ra:  bai/<id>.html (100 trang tinh, cung noi dung + thiet ke nhu che do xem
     bai cua SPA), chuyen-muc/<topic>/index.html (7 trang chuyen muc),
     article.css (CSS dung chung, trich tu index.html),
     sitemap.xml (trang chu + 100 bai + 7 chuyen muc).
Chay lai moi khi them/sua/xoa bai trong articles.js. KHONG day file nay
len repo — chi chay local roi day cac file sinh ra.
"""
import html as htmlmod
import json
import re
from pathlib import Path

BASE = Path(__file__).resolve().parent
SITE = "https://vietchannel.vn"


def esc(s):
    return htmlmod.escape("" if s is None else str(s), quote=True)


def article_url(href):
    """'#bai-<id>' -> '/bai/<id>.html'; giu nguyen link ngoai."""
    if isinstance(href, str) and href.startswith("#bai-"):
        return "/bai/" + href[5:] + ".html"
    return href or ""


def load_articles():
    s = (BASE / "articles.js").read_text(encoding="utf-8")
    body = s.split("const ARTICLES = ", 1)[1].rstrip()
    assert body.endswith("];")
    return json.loads(body[:-1])


def extract_css():
    """Lay CSS tu index.html: [hidden] + editorial-theme + story-readability
    + site-hero, giu nguyen ca base64 @font-face."""
    s = (BASE / "index.html").read_text(encoding="utf-8")
    parts = ["[hidden]{display:none!important}"]
    for sid in ("editorial-theme", "story-readability", "site-hero"):
        m = re.search(
            r'<style id="%s">(.*?)</style>' % sid, s, re.S
        )
        assert m, "missing style block: " + sid
        parts.append(m.group(1))
    parts.append(TO_TOP_CSS)
    return "\n".join(parts)


def source_link(a):
    srcs = a.get("sources") or []
    if not srcs:
        return ""
    s = srcs[0]
    return (
        '<a class="source-link" href="' + esc(s["url"]) + '">Đọc bài gốc'
        '<span class="sr-only">: ' + esc(a["title"]) + ", " + esc(s["name"]) + "</span></a>"
    )


def photo_credit(caption):
    m = re.search(r"\(Ảnh:\s*([^)]*)\)\s*$", caption or "")
    return m.group(1).strip() if m else ""


def caption_display(caption):
    return re.sub(r"\s*\(Ảnh:[^)]*\)\s*$", "", caption or "").strip()


def reading_minutes(a):
    words = len(" ".join(a.get("body") or []).split())
    return max(1, round(words / 200))


def source_block(a):
    """Dong nguon gop mot khoi duy nhat, dat truoc anh chinh:
    Tom tat tu <nguon> · Anh: <credit> · Doc bai goc."""
    srcs = a.get("sources") or []
    if not srcs:
        return ""
    credit = photo_credit(a.get("caption") or "")
    out = '<p class="story-source-line reading">Tóm tắt từ <strong>' + esc(srcs[0]["name"]) + "</strong>"
    if credit:
        out += " · Ảnh: " + esc(credit)
    out += ' · <a href="' + esc(srcs[0]["url"]) + '">Đọc bài gốc ↗</a></p>'
    return out


def breadcrumb_html(a, arts):
    venue = place_href(a["place"], arts)
    return (
        '<nav class="breadcrumb reading" aria-label="Đường dẫn"><a href="/">Trang chủ</a>'
        '<span aria-hidden="true">›</span><a href="/chuyen-muc/' + esc(a["topic"]) + '/">'
        + esc(a["category"]) + '</a><span aria-hidden="true">›</span><a href="'
        + esc(venue) + '">' + esc(a["place"]) + "</a></nav>"
    )


def tools_html(a):
    return (
        '<div class="story-tools reading"><button class="tool-btn" type="button" data-back>← Quay lại</button>'
        '<span class="story-tools-spacer"></span>'
        '<button class="tool-btn" type="button" data-font="-1" aria-label="Giảm cỡ chữ">A−</button>'
        '<button class="tool-btn" type="button" data-font="1" aria-label="Tăng cỡ chữ">A+</button>'
        '<button class="tool-btn" type="button" data-share="/bai/' + esc(a["id"]) + '.html">'
        '<span data-share-label>Chia sẻ</span></button>'
        '<button class="tool-btn" type="button" data-save="' + esc(a["id"]) + '" aria-pressed="false">'
        '<span data-save-label>Lưu bài</span></button></div>'
    )


def field_note_html(a):
    f = a.get("fieldNote")
    if not f:
        return ""
    out = (
        '<aside class="field-note"><h2>' + esc(f["title"]) + "</h2>"
        '<p class="note-meta">' + esc(f["place"]) + "</p>"
    )
    for p in f.get("body") or []:
        out += "<p>" + esc(p) + "</p>"
    if f.get("creditName"):
        out += (
            '<p class="note-meta">Tóm lược từ bài gốc của <a href="'
            + esc(f.get("creditUrl")) + '">' + esc(f["creditName"])
            + "</a>; không phải ghi chép do VietChannel thực hiện.</p>"
        )
    return out + "</aside>"


def follow_html(a):
    f = a.get("follow")
    if not f:
        return ""
    return (
        '<section class="story-follow"><h2>' + esc(f["title"]) + "</h2>"
        '<time datetime="' + esc(f["date"]) + '">' + esc(f["dateDisplay"]) + "</time>"
        "<p>" + esc(f["text"]) + "</p>"
        '<a class="text-link" href="' + esc(article_url(f.get("linkHref"))) + '">'
        + esc(f["linkText"]) + "</a></section>"
    )



def slugify_place(place):
    import unicodedata

    s = unicodedata.normalize("NFD", place or "")
    s = "".join(c for c in s if unicodedata.category(c) != "Mn")
    s = s.lower().replace("đ", "d")
    s = re.sub(r"[^a-z0-9]+", "-", s)
    return s.strip("-")


def place_counts(arts):
    counts = {}
    for a in arts:
        counts[a["place"]] = counts.get(a["place"], 0) + 1
    return counts


def place_href(place, arts):
    if place_counts(arts).get(place, 0) >= 2:
        return "/dia-danh/" + slugify_place(place) + "/"
    from urllib.parse import quote

    return "/#o-noi-" + quote(place)


CATEGORY_INTROS = {
    "nong-nghiep-moi-truong": "Những đổi thay từ đất, rừng và sinh kế.",
    "khoa-hoc-cong-nghe": "Công nghệ đi vào đời sống và sản xuất.",
    "giao-thong-ha-tang": "Những con đường đang đổi thay vùng đất.",
    "van-hoa-doi-song": "Những điều làm nên bản sắc Việt.",
    "kinh-te-xa-hoi": "Dòng chảy kinh tế và những chuyển động xã hội.",
    "doanh-nghiep-doanh-nhan": "Con người và doanh nghiệp tạo giá trị mới.",
    "goc-nhin": "Góc nhìn và suy ngẫm về đời sống Việt Nam.",
}

REGION_LABELS = {
    "pho-ven-song": "Phố ven sông",
    "mien-nui": "Qua miền núi",
    "mien-bien": "Ra phía biển",
}

def _related_section(title, items_arts):
    if not items_arts:
        return ""
    items = "".join(
        '<li><a href="/bai/' + esc(x["id"]) + '.html">'
        + esc(x["title"]) + "</a><p>" + esc(x["place"]) + " · " + esc(x["dateDisplay"]) + "</p></li>"
        for x in items_arts
    )
    return '<section class="story-related"><h3>' + title + "</h3><ul>" + items + "</ul></section>"


def related_html(a, arts):
    """Hanh trinh doc tiep: Cung vung dat + Cung chu de, khong trung bai
    giua hai nhom, moi nhom toi da 4. Khong co bai nao thi an ca khu vuc."""
    used = {a["id"]}

    def pick(pred):
        items = [x for x in arts if x["id"] not in used and pred(x)]
        items.sort(key=lambda x: x["date"], reverse=True)
        items = items[:4]
        used.update(x["id"] for x in items)
        return items

    html = _related_section("Cùng vùng đất", pick(lambda x: x.get("place") == a.get("place")))
    html += _related_section("Cùng chủ đề", pick(lambda x: x.get("topic") == a.get("topic")))
    if not html:
        return ""
    return '<div class="story-journey"><h2>Câu chuyện chưa dừng lại ở đây</h2>' + html + "</div>"


def feedback_html(a):
    slug = a["slug"]
    return (
        '<section class="reading story-feedback" id="' + esc(slug) + '-gop-y" aria-labelledby="'
        + esc(slug) + '-feedback-heading">'
        + '<div class="eyebrow"><span></span> TỪ BẠN ĐỌC</div>'
        + '<h2 id="' + esc(slug) + '-feedback-heading">Gửi chuyện từ vùng đất này</h2>'
        + '<form id="' + esc(slug) + '-feedback-form" class="offline-feedback" data-story="'
        + esc(a["id"]) + '" data-place="' + esc(a["place"]) + '">'
        + '<input type="hidden" name="article" value="' + esc(a["id"]) + '">'
        + '<p class="hint">Bạn có câu chuyện về vùng đất này? Có những điều chỉ người từng sống, từng đi qua mới biết. Hãy kể cho VietChannel nghe.</p>'
        + '<div class="feedback-type"><label for="' + esc(slug) + '-contribution-type">Loại đóng góp</label>'
        + '<select id="' + esc(slug) + '-contribution-type" name="contribution-type">'
        + '<option value="Chia sẻ trải nghiệm cá nhân">Chia sẻ trải nghiệm cá nhân</option>'
        + '<option value="Gợi ý đề tài">Gợi ý đề tài</option>'
        + '<option value="Bổ sung thông tin">Bổ sung thông tin</option>'
        + '<option value="Đính chính thông tin">Đính chính thông tin</option>'
        + '<option value="Gửi hình ảnh hoặc tư liệu">Gửi hình ảnh hoặc tư liệu</option>'
        + '</select></div>'
        + '<label for="' + esc(slug) + '-story-message">Trải nghiệm hoặc góp ý của bạn</label>'
        + '<textarea id="' + esc(slug) + '-story-message" name="message" rows="5" required '
        + 'minlength="20" maxlength="2500" aria-describedby="' + esc(slug) + '-story-hint" '
        + 'placeholder="Chuyện xảy ra ở đâu, khi nào? Điều gì khiến bạn nhớ?"></textarea>'
        + '<p id="' + esc(slug) + '-story-hint" class="hint">20–2.500 ký tự.</p>'
        + '<div class="story-fields"><div><label for="' + esc(slug) + '-story-name">Tên hoặc bút danh '
        + "<small>(không bắt buộc)</small></label>"
        + '<input id="' + esc(slug) + '-story-name" name="name" maxlength="80" autocomplete="nickname"></div>'
        + '<div><label for="' + esc(slug) + '-story-email">Email nếu bạn muốn được liên hệ '
        + "<small>(không bắt buộc)</small></label>"
        + '<input id="' + esc(slug) + '-story-email" name="email" type="email" maxlength="160" autocomplete="email"></div></div>'
        + '<label class="feedback-consent"><input type="checkbox" name="consent" required><span>Tôi đồng ý để VietChannel tiếp nhận và xử lý nội dung này cho mục đích biên tập.</span></label>'
        + '<button class="editorial-button" type="submit">Tải góp ý (.txt)</button>'
        + '<p id="' + esc(slug) + '-feedback-status" class="hint" role="status" aria-live="polite"></p>'
        + "</form></section>"
    )


FEEDBACK_SCRIPT = """<script>(()=>{document.addEventListener('submit',e=>{const form=e.target;if(!form.classList.contains('offline-feedback'))return;e.preventDefault();const fields=new FormData(form),message=String(fields.get('message')||'').trim();const output=form.querySelector('[role=status]');if(message.length<20){output.textContent='Bạn hãy kể thêm một chút (ít nhất 20 ký tự).';return;}if(!fields.get('consent')){output.textContent='Bạn hãy xác nhận đồng ý để VietChannel tiếp nhận nội dung này.';return;}const heading=form.closest('[data-view]').querySelector('h1').textContent;const name=String(fields.get('name')||'').trim(),email=String(fields.get('email')||'').trim();const type=String(fields.get('contribution-type')||'').trim();const notes=['Đóng góp cho VietChannel','Loại đóng góp: '+type,'Bài: '+heading,'Mã bài: '+(form.dataset.story||''),'Địa danh: '+(form.dataset.place||''),'Đường dẫn: '+location.href,'Thời gian: '+new Date().toISOString(),name?'Tên: '+name:'',email?'Email: '+email:'','',message].filter(Boolean).join('\\n');const url=URL.createObjectURL(new Blob(['\\ufeff',notes],{type:'text/plain;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='gop-y-vietchannel.txt';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000);output.textContent='Đã tạo tệp góp ý. Hãy gửi lại tệp đó cho người đã chia sẻ bản demo. Website chưa nhận được nội dung.';});})();</script>"""

# Nut "Ve dau trang": hien khi cuon xuong qua 600px, bam de cuon mem ve dau.
# CSS nay duoc them vao article.css (xem extract_css); markup + script vao
# moi trang bai (xem article_page). Ban goc cung co trong index.html
# (khoi <style id="site-hero"> + cuoi <body>) — giu 2 noi dong bo.
TO_TOP_CSS = """.to-top{position:fixed;right:.75rem;bottom:.75rem;z-index:60;width:2.75rem;height:2.75rem;border-radius:50%;border:0;background:rgba(145,50,35,.88);color:#fffcf5;box-shadow:0 4px 14px rgba(0,0,0,.25);cursor:pointer;display:flex;align-items:center;justify-content:center;opacity:0;visibility:hidden;transform:translateY(8px);transition:opacity .2s,visibility .2s,transform .2s}.to-top.show{opacity:1;visibility:visible;transform:none}.to-top:hover{background:var(--deep-red,#742519)}.to-top:focus-visible{outline:2px solid var(--deep-red,#742519);outline-offset:2px}@media(min-width:768px){.to-top{right:1rem;bottom:1rem}}"""
TO_TOP_HTML = """<button class="to-top" id="to-top" type="button" aria-label="Về đầu trang"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>"""
TO_TOP_SCRIPT = """<script>(()=>{const b=document.getElementById('to-top');if(!b)return;const show=()=>{b.classList.toggle('show',window.scrollY>600);};window.addEventListener('scroll',show,{passive:true});show();b.addEventListener('click',()=>{window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});});})();</script>"""

# Nut noi "Chuyen muc" tren nut ve dau trang: bam hien danh sach de nhay toi muc.
CAT_FAB_HTML = """<div class="cat-fab-wrap"><div class="cat-fab-panel" id="cat-fab-panel" hidden><a href="/#news"><svg class="hot-icon" viewBox="0 0 24 24" width="14" height="14" aria-hidden="true" focusable="false"><path d="M13.5.67s.74 2.65.74 4.8c0 2.06-1.35 3.73-3.41 3.73-2.07 0-3.63-1.67-3.63-3.73l.03-.36C5.21 7.51 4 10.62 4 14c0 4.42 3.58 8 8 8s8-3.58 8-8C20 8.61 17.41 3.8 13.5.67zM11.71 19c-1.78 0-3.22-1.4-3.22-3.14 0-1.62 1.05-2.76 2.81-3.12 1.77-.36 3.6-1.21 4.62-2.58.39 1.29.59 2.65.59 4.04 0 2.65-2.15 4.8-4.8 4.8z" fill="currentColor"/></svg>Tin nổi bật</a><a href="/chuyen-muc/nong-nghiep-moi-truong/">Nông nghiệp - Môi trường</a><a href="/chuyen-muc/khoa-hoc-cong-nghe/">Khoa học công nghệ</a><a href="/chuyen-muc/giao-thong-ha-tang/">Giao thông - Hạ tầng</a><a href="/chuyen-muc/van-hoa-doi-song/">Văn hóa - Đời sống</a><a href="/chuyen-muc/kinh-te-xa-hoi/">Kinh tế - Xã hội</a><a href="/chuyen-muc/doanh-nghiep-doanh-nhan/">Doanh nghiệp, Doanh nhân</a><a href="/chuyen-muc/goc-nhin/">Góc nhìn</a><a href="/#media">Media</a></div><button class="cat-fab" type="button" aria-haspopup="true" aria-expanded="false" aria-controls="cat-fab-panel" aria-label="Chuyên mục"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false"><path d="M4 7h16M4 12h16M4 17h16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg></button></div>"""
CAT_FAB_SCRIPT = """<script>(()=>{const w=document.querySelector('.cat-fab-wrap');if(!w)return;const btn=w.querySelector('.cat-fab'),panel=w.querySelector('.cat-fab-panel');function close(){panel.hidden=true;btn.setAttribute('aria-expanded','false');}const show=()=>{w.classList.toggle('show',window.scrollY>600);if(window.scrollY<=600)close();};btn.addEventListener('click',()=>{const open=panel.hidden;panel.hidden=!open;btn.setAttribute('aria-expanded',String(open));});document.addEventListener('click',e=>{if(!panel.hidden&&!w.contains(e.target))close();});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden){close();btn.focus();}});panel.addEventListener('click',e=>{const it=e.target.closest('[data-jump],[data-jump-topic]');if(it){close();if(it.dataset.jumpTopic&&window.vcGoTopic)window.vcGoTopic(it.dataset.jumpTopic);else{const el=document.getElementById(it.dataset.jump);if(el)el.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});}}else if(e.target.closest('a'))close();});window.addEventListener('scroll',show,{passive:true});show();})();</script>"""


THEME_INIT = "<script>try{var t=localStorage.getItem('vc-theme');if(t==='dark'||(!t&&window.matchMedia&&matchMedia('(prefers-color-scheme: dark)').matches))document.documentElement.setAttribute('data-theme','dark');var f=localStorage.getItem('vc-font');if(f)document.documentElement.style.setProperty('--read-size',f+'px');}catch(e){}</script>"
THEME_BTN = '<button class="theme-toggle" type="button" data-theme-toggle aria-label="Chuyển chế độ tối hoặc sáng" aria-pressed="false"><svg class="icon-moon" viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg><svg class="icon-sun" viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg></button>'
TOOLS_JS = '<script>\n(()=>{const $$=s=>[...document.querySelectorAll(s)];\nconst store={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};\nconst lsGet=(k,f)=>{try{const v=JSON.parse(store.get(k)||\'null\');return v==null?f:v;}catch(e){return f;}};\nconst lsSet=(k,v)=>store.set(k,JSON.stringify(v));\nconst syncTheme=()=>{const dark=document.documentElement.getAttribute(\'data-theme\')===\'dark\';$$(\'[data-theme-toggle]\').forEach(b=>b.setAttribute(\'aria-pressed\',String(dark)));};\nsyncTheme();\nconst savedIds=()=>lsGet(\'vc-saved\',[]);\nconst syncSaved=()=>{const ids=savedIds();$$(\'[data-save]\').forEach(b=>{const on=ids.includes(b.dataset.save);b.setAttribute(\'aria-pressed\',String(on));const l=b.querySelector(\'[data-save-label]\');if(l)l.textContent=on?\'Đã lưu\':\'Lưu bài\';});};\nsyncSaved();\nconst syncFollow=()=>{\n const places=lsGet(\'vc-follow-places\',[]),topics=lsGet(\'vc-follow-topics\',[]);\n $$(\'[data-follow-place]\').forEach(b=>{const on=places.includes(b.dataset.followPlace);b.setAttribute(\'aria-pressed\',String(on));b.textContent=on?\'Đang theo dõi địa danh\':\'Theo dõi địa danh\';});\n $$(\'[data-follow-topic]\').forEach(b=>{const on=topics.includes(b.dataset.followTopic);b.setAttribute(\'aria-pressed\',String(on));b.textContent=on?\'Đang theo dõi chuyên mục\':\'Theo dõi chuyên mục\';});\n};\nsyncFollow();\ndocument.addEventListener(\'click\',e=>{\n const t=e.target.closest(\'[data-theme-toggle]\');\n if(t){const dark=document.documentElement.getAttribute(\'data-theme\')===\'dark\';if(dark){document.documentElement.removeAttribute(\'data-theme\');store.set(\'vc-theme\',\'light\');}else{document.documentElement.setAttribute(\'data-theme\',\'dark\');store.set(\'vc-theme\',\'dark\');}syncTheme();return;}\n const f=e.target.closest(\'[data-font]\');\n if(f){const steps=[16,17,18,19,20];let cur=parseInt(store.get(\'vc-font\')||\'17\',10);let i=steps.indexOf(cur);if(i<0)i=1;i=Math.min(steps.length-1,Math.max(0,i+parseInt(f.dataset.font,10)));cur=steps[i];document.documentElement.style.setProperty(\'--read-size\',cur+\'px\');store.set(\'vc-font\',String(cur));return;}\n const sh=e.target.closest(\'[data-share]\');\n if(sh){const url=new URL(sh.dataset.share||location.href,location.origin).href;if(navigator.share){navigator.share({title:document.title,url}).catch(()=>{});}else if(navigator.clipboard){navigator.clipboard.writeText(url).then(()=>{const l=sh.querySelector(\'[data-share-label]\');if(l){const old=l.textContent;l.textContent=\'Đã sao chép link\';setTimeout(()=>l.textContent=old,2000);}}).catch(()=>{});}return;}\n const sv=e.target.closest(\'[data-save]\');\n if(sv){let ids=savedIds();const id=sv.dataset.save;ids=ids.includes(id)?ids.filter(x=>x!==id):ids.concat(id);lsSet(\'vc-saved\',ids);syncSaved();return;}\n const fp=e.target.closest(\'[data-follow-place]\');\n if(fp){let list=lsGet(\'vc-follow-places\',[]);const v=fp.dataset.followPlace;list=list.includes(v)?list.filter(x=>x!==v):list.concat(v);lsSet(\'vc-follow-places\',list);syncFollow();return;}\n const ft=e.target.closest(\'[data-follow-topic]\');\n if(ft){let list=lsGet(\'vc-follow-topics\',[]);const v=ft.dataset.followTopic;list=list.includes(v)?list.filter(x=>x!==v):list.concat(v);lsSet(\'vc-follow-topics\',list);syncFollow();return;}\n const bk=e.target.closest(\'[data-back]\');\n if(bk){e.preventDefault();let same=false;try{same=!!document.referrer&&new URL(document.referrer).origin===location.origin;}catch(err){}if(same&&history.length>1)history.back();else location.href=\'/\';return;}\n const link=e.target.closest(\'a[href^="/bai/"]\');\n if(link){try{sessionStorage.setItem(\'vc-scroll\',JSON.stringify({url:location.pathname+location.search,y:window.scrollY}));}catch(err){}}\n});\ntry{const nav=performance.getEntriesByType&&performance.getEntriesByType(\'navigation\')[0];const saved=JSON.parse(sessionStorage.getItem(\'vc-scroll\')||\'null\');if(saved&&nav&&nav.type===\'back_forward\'&&saved.url===location.pathname+location.search){sessionStorage.removeItem(\'vc-scroll\');requestAnimationFrame(()=>window.scrollTo(0,saved.y));}}catch(e){}\n// reading history + progress\nconst currentArticle=()=>{\n const view=$$(\'[data-view]\').find(v=>!v.closest(\'[hidden]\')&&v.querySelector(\'article h1\'));\n if(!view)return null;\n const slug=view.getAttribute(\'data-view\');\n if(!slug||slug.indexOf(\'bai-\')!==0)return null;\n return {id:slug.slice(4),title:view.querySelector(\'article h1\').textContent.trim(),view};\n};\nconst recordHistory=()=>{\n const cur=currentArticle();if(!cur)return;\n let history=lsGet(\'vc-history\',[]).filter(h=>h.id!==cur.id);\n history.unshift({id:cur.id,title:cur.title,url:\'/bai/\'+cur.id+\'.html\',ts:Date.now()});\n lsSet(\'vc-history\',history.slice(0,30));\n};\nrecordHistory();\nwindow.addEventListener(\'hashchange\',()=>setTimeout(recordHistory,80));\nlet progressTick=false;\nconst progress=()=>{\n const bar=$$(\'.read-progress\').find(b=>!b.closest(\'[hidden]\'));\n const cur=currentArticle();\n if(!bar||!cur)return;\n const art=cur.view.querySelector(\'article\');\n const r=art.getBoundingClientRect();\n const total=Math.max(1,art.offsetHeight-innerHeight);\n const done=Math.min(1,Math.max(0,-r.top/total));\n bar.style.width=(done*100)+\'%\';\n if(!progressTick){progressTick=true;setTimeout(()=>{progressTick=false;const map=lsGet(\'vc-progress\',{});map[cur.id]=Math.round(done*100);lsSet(\'vc-progress\',map);},600);}\n};\nwindow.addEventListener(\'scroll\',progress,{passive:true});window.addEventListener(\'hashchange\',()=>setTimeout(progress,60));progress();\n// search suggestions (homepage only)\nconst searchInput=document.getElementById(\'search\');\nconst suggestBox=document.getElementById(\'search-suggest\');\nif(searchInput&&suggestBox&&typeof ARTICLES!==\'undefined\'){\n const norm=s=>String(s||\'\').normalize(\'NFD\').replace(/[\\u0300-\\u036f]/g,\'\').toLowerCase().replace(/\\u0111/g,\'d\');\n const slugify=s=>norm(s).replace(/[^a-z0-9]+/g,\'-\').replace(/^-+|-+$/g,\'\');\n const placeCounts={};ARTICLES.forEach(a=>{placeCounts[a.place]=(placeCounts[a.place]||0)+1;});\n const categories=[];const seenCat={};\n ARTICLES.forEach(a=>{if(!seenCat[a.topic]){seenCat[a.topic]=true;categories.push({topic:a.topic,label:a.category});}});\n const esc=s=>String(s).replace(/&/g,\'&amp;\').replace(/</g,\'&lt;\').replace(/"/g,\'&quot;\');\n const lev=(a,b)=>{const m=a.length,n=b.length;if(Math.abs(m-n)>2)return 99;const d=Array.from({length:m+1},(_,i)=>[i,...Array(n).fill(0)]);for(let j=0;j<=n;j++)d[0][j]=j;for(let i=1;i<=m;i++)for(let j=1;j<=n;j++)d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]===b[j-1]?0:1));return d[m][n];};\n let activeIndex=-1;\n const closeSuggest=()=>{suggestBox.hidden=true;searchInput.setAttribute(\'aria-expanded\',\'false\');activeIndex=-1;};\n const openSuggest=html=>{suggestBox.innerHTML=html;suggestBox.hidden=false;searchInput.setAttribute(\'aria-expanded\',\'true\');activeIndex=-1;};\n const item=(href,label,note)=>\'<button type="button" class="suggest-item" role="option" data-href="\'+esc(href)+\'"><span>\'+esc(label)+\'</span><small>\'+esc(note)+\'</small></button>\';\n const renderSuggest=()=>{\n  const q=norm(searchInput.value.trim());\n  if(!q){\n   const recent=lsGet(\'vc-recent-searches\',[]);\n   if(!recent.length){closeSuggest();return;}\n   openSuggest(\'<h4>Tìm kiếm gần đây</h4>\'+recent.map(r=>item(\'#journal\',r,\'Từ khóa\')).join(\'\'));\n   return;\n  }\n  const places=Object.keys(placeCounts).filter(p=>norm(p).includes(q)||lev(norm(p),q)<=2)\n   .sort((a,b)=>placeCounts[b]-placeCounts[a]).slice(0,4);\n  const cats=categories.filter(c=>norm(c.label).includes(q)).slice(0,3);\n  const arts=ARTICLES.filter(a=>norm(a.title).includes(q)||norm(a.place).includes(q)||norm(a.excerpt).includes(q))\n   .sort((a,b)=>b.date.localeCompare(a.date)).slice(0,5);\n  let html=\'\';\n  if(places.length)html+=\'<h4>Địa danh</h4>\'+places.map(p=>item(placeCounts[p]>=2?\'/dia-danh/\'+slugify(p)+\'/\':\'#o-noi-\'+encodeURIComponent(p),p,placeCounts[p]+\' bài\')).join(\'\');\n  if(cats.length)html+=\'<h4>Chuyên mục</h4>\'+cats.map(c=>item(\'/chuyen-muc/\'+c.topic+\'/\',c.label,\'Chuyên mục\')).join(\'\');\n  if(arts.length)html+=\'<h4>Bài viết</h4>\'+arts.map(a=>item(\'/bai/\'+a.id+\'.html\',a.title,a.place)).join(\'\');\n  if(!html){closeSuggest();return;}\n  openSuggest(html);\n };\n searchInput.addEventListener(\'input\',renderSuggest);\n searchInput.addEventListener(\'focus\',renderSuggest);\n searchInput.addEventListener(\'keydown\',e=>{\n  const items=$$(\'#search-suggest .suggest-item\');\n  if(e.key===\'Escape\'){closeSuggest();return;}\n  if(!items.length||suggestBox.hidden)return;\n  if(e.key===\'ArrowDown\'||e.key===\'ArrowUp\'){\n   e.preventDefault();\n   activeIndex=e.key===\'ArrowDown\'?Math.min(items.length-1,activeIndex+1):Math.max(0,activeIndex-1);\n   items.forEach((it,i)=>it.classList.toggle(\'active\',i===activeIndex));\n  }else if(e.key===\'Enter\'&&activeIndex>=0){\n   e.preventDefault();items[activeIndex].click();\n  }\n });\n suggestBox.addEventListener(\'click\',e=>{\n  const it=e.target.closest(\'.suggest-item\');if(!it)return;\n  const href=it.dataset.href;\n  closeSuggest();\n  if(href===\'#journal\'){\n   searchInput.value=it.querySelector(\'span\').textContent;\n   searchInput.dispatchEvent(new Event(\'input\',{bubbles:true}));\n   document.getElementById(\'journal\').scrollIntoView({behavior:\'smooth\'});\n  }else if(href.indexOf(\'#o-noi-\')===0){\n   location.hash=href.slice(1);\n  }else{\n   location.href=href;\n  }\n });\n document.addEventListener(\'click\',e=>{\n  if(!suggestBox.hidden&&!e.target.closest(\'#search-form\'))closeSuggest();\n });\n const form=document.getElementById(\'search-form\');\n if(form)form.addEventListener(\'submit\',()=>{\n  const q=searchInput.value.trim();if(!q)return;\n  let recent=lsGet(\'vc-recent-searches\',[]).filter(r=>norm(r)!==norm(q));\n  recent.unshift(q);lsSet(\'vc-recent-searches\',recent.slice(0,6));\n });\n}\n})();\n</script>'


def newsarticle_jsonld(a):
    """Schema NewsArticle cho 1 bai: de Google nhan dien la tin tuc.
    Chi dung truong co san trong articles.js; dateModified = datePublished
    vi khong co ngay sua rieng luu trong du lieu."""
    url = SITE + "/bai/" + a["id"] + ".html"
    data = {
        "@context": "https://schema.org",
        "@type": "NewsArticle",
        "headline": a["title"],
        "description": a["excerpt"],
        "image": [SITE + "/" + a["image"]],
        "datePublished": a["date"],
        "dateModified": a["date"],
        "author": {"@type": "Organization", "name": "VietChannel", "url": SITE + "/"},
        "publisher": {
            "@type": "Organization",
            "name": "VietChannel",
            "url": SITE + "/",
            "logo": {"@type": "ImageObject", "url": SITE + "/images/logo.webp"},
        },
        "mainEntityOfPage": {"@type": "WebPage", "@id": url},
        "articleSection": a["category"],
        "inLanguage": "vi",
        "isAccessibleForFree": True,
    }
    raw = json.dumps(data, ensure_ascii=False)
    raw = raw.replace("</", "<\\/")
    return '<script type="application/ld+json">' + raw + "</script>"


def article_page(a, arts):
    slug = a["slug"]
    url = SITE + "/bai/" + a["id"] + ".html"
    img = "../" + a["image"]  # bai/<id>.html -> ../images/...
    body = "".join("<p>" + esc(p) + "</p>" for p in a.get("body") or [])
    venue = "/#o-noi-" + __import__("urllib.parse", fromlist=["quote"]).quote(a["place"])
    return (
        "<!doctype html><html lang=\"vi\"><head><meta charset=\"utf-8\">"
        '<meta name="viewport" content="width=device-width,initial-scale=1">'
        '<meta name="color-scheme" content="light dark">' + THEME_INIT
        + '<meta http-equiv="Content-Security-Policy" content="connect-src \'none\'; form-action \'none\'; object-src \'none\'">'
        "<title>" + esc(a["title"]) + " | VietChannel</title>"
        '<meta name="description" content="' + esc(a["excerpt"]) + '">'
        '<link rel="canonical" href="' + url + '">'
        '<meta property="og:title" content="' + esc(a["title"]) + " | VietChannel" + '">'
        '<meta property="og:description" content="' + esc(a["excerpt"]) + '">'
        '<meta property="og:type" content="article">'
        '<meta property="og:url" content="' + url + '">'
        '<meta property="og:image" content="' + SITE + "/" + esc(a["image"]) + '">'
        '<meta property="article:published_time" content="' + esc(a["date"]) + '">'
        + newsarticle_jsonld(a)
        + '<link rel="icon" href="../images/logo.webp">'
        '<link rel="preconnect" href="https://fonts.googleapis.com">'
        '<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>'
        '<link href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;600&family=Noto+Serif:wght@700&family=Noto+Serif+Display:wght@700&display=swap" rel="stylesheet">'
        '<link rel="stylesheet" href="../article.css">'
        "</head><body>"
        '<div data-view="' + esc(slug) + '"><div class="read-progress" aria-hidden="true"></div>'
        '<a class="skip" href="#' + esc(slug) + '-main">Đến nội dung chính</a>'
        '<header class="masthead story-masthead"><div class="shell story-top">'
        '<a class="brand" href="/" aria-label="VietChannel, trang chủ">'
        '<img src="../images/logo.webp" width="400" height="260" alt="Viet Channel"></a>'
        '<div class="story-top-actions"><a class="text-link" href="/#journal">Tất cả tin</a>' + THEME_BTN + '</div></div></header>'
        '<main id="' + esc(slug) + '-main" class="shell story-shell"><article>'
        + breadcrumb_html(a, arts)
        + '<header class="reading story-heading"><h1>' + esc(a["title"]) + "</h1>"
        '<p class="story-lead">' + esc(a["excerpt"]) + "</p>"
        '<div class="meta"><a class="venue-link" href="' + esc(venue) + '">'
        + esc(a["place"]) + '</a><time datetime="' + esc(a["date"]) + '">'
        + esc(a["dateDisplay"]) + '</time><span class="read-time">' + str(reading_minutes(a)) + ' phút đọc</span></div>'
        + tools_html(a) + source_block(a) + "</header>"
        '<figure class="story-photo"><img src="' + esc(img) + '" alt="" width="720" height="480" fetchpriority="high">'
        + ('<figcaption>' + esc(caption_display(a["caption"])) + "</figcaption>" if a.get("caption") else "")
        + "</figure>"
        '<div class="reading story-copy">' + body
        + field_note_html(a) + follow_html(a) + related_html(a, arts) + "</div>"
        "</article>" + feedback_html(a) + "</main>"
        "<footer><div class=\"shell foot\"><div>"
        '<a class="brand foot-brand" href="/"><span>VietChannel</span></a>'
        "<p>Viết về Việt Nam.</p></div>"
        "<p>Viết là nghề. Việt là nơi mỗi câu chuyện bắt đầu.</p>"
        '<div class="foot-links"><a href="/#dia-danh">Theo địa danh</a></div>'
        "</div></footer></div>"
        + FEEDBACK_SCRIPT + TO_TOP_HTML + TO_TOP_SCRIPT + TOOLS_JS + "</body></html>\n"
    )


TOPIC_ORDER = [
    "nong-nghiep-moi-truong",
    "khoa-hoc-cong-nghe",
    "giao-thong-ha-tang",
    "van-hoa-doi-song",
    "kinh-te-xa-hoi",
    "doanh-nghiep-doanh-nhan",
    "goc-nhin",
]


TOPIC_FALLBACK = {
    "nong-nghiep-moi-truong": "Nông nghiệp - Môi trường",
    "khoa-hoc-cong-nghe": "Khoa học công nghệ",
    "giao-thong-ha-tang": "Giao thông - Hạ tầng",
    "van-hoa-doi-song": "Văn hóa - Đời sống",
    "kinh-te-xa-hoi": "Kinh tế - Xã hội",
    "doanh-nghiep-doanh-nhan": "Doanh nghiệp, Doanh nhân",
    "goc-nhin": "Góc nhìn",
}


def topic_label(arts, topic):
    for a in arts:
        if a.get("topic") == topic:
            return a["category"]
    return TOPIC_FALLBACK.get(topic, topic)


MOBILE_MENU_SCRIPT = """<script>(()=>{const t=document.getElementById('menu-toggle'),m=document.getElementById('mobile-menu');if(t&&m){const close=()=>{m.hidden=true;t.setAttribute('aria-expanded','false');t.setAttribute('aria-label','Mở chuyên mục');};const open=()=>{m.hidden=false;t.setAttribute('aria-expanded','true');t.setAttribute('aria-label','Đóng chuyên mục');};t.addEventListener('click',()=>{m.hidden?open():close();});m.addEventListener('click',e=>{if(e.target.closest('a'))close();});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!m.hidden){close();t.focus();}});document.addEventListener('click',e=>{if(!m.hidden&&!m.contains(e.target)&&e.target!==t&&!t.contains(e.target))close();});}const o=document.getElementById('open-search');if(o){o.addEventListener('click',()=>{try{sessionStorage.setItem('vc-focus-search','1');}catch(e){}location.href='/#journal';});}})();</script>"""

SEARCH_BUTTON_HTML = ('<button type="button" id="open-search" aria-label="Mở tìm bài viết">'
    '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" '
    'stroke="currentColor" stroke-width="1.8" aria-hidden="true">'
    '<circle cx="10.5" cy="10.5" r="6.5"/>'
    '<path d="m16 16 4.5 4.5"/></svg><span>Tìm bài</span></button>')


def mobile_menu_html(arts, active_topic=None):
    """Menu mobile: 7 chuyen muc + Ve VietChannel; muc dang xem co
    aria-current="page" (CSS danh dau dam + vach do)."""
    items = []
    for t in TOPIC_ORDER:
        cur = ' aria-current="page"' if t == active_topic else ""
        items.append(
            '<a href="/chuyen-muc/' + t + '/"' + cur + ">"
            + esc(topic_label(arts, t)) + "</a>"
        )
    items.append('<a href="/#ve-vietchannel">Về VietChannel</a>')
    return (
        '<nav id="mobile-menu" class="mobile-menu" aria-label="Danh mục" hidden>'
        + "".join(items) + "</nav>"
    )


def mobile_shortcuts_html():
    return (
        '<nav class="mobile-shortcuts" aria-label="Lối tắt">'
        '<a href="/#news">'
        '<svg class="hot-icon" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false">'
        '<path d="M13.5.67s.74 2.65.74 4.8c0 2.06-1.35 3.73-3.41 3.73-2.07 0-3.63-1.67-3.63-3.73l.03-.36C5.21 7.51 4 10.62 4 14c0 4.42 3.58 8 8 8s8-3.58 8-8C20 8.61 17.41 3.8 13.5.67zM11.71 19c-1.78 0-3.22-1.4-3.22-3.14 0-1.62 1.05-2.76 2.81-3.12 1.77-.36 3.6-1.21 4.62-2.58.39 1.29.59 2.65.59 4.04 0 2.65-2.15 4.8-4.8 4.8z" fill="currentColor"/></svg>'
        'Tin nổi bật</a><a href="/#media">Media</a>'
        '<button type="button" id="menu-toggle" aria-expanded="false" '
        'aria-controls="mobile-menu" aria-label="Mở chuyên mục">'
        '<svg class="menu-icon" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false">'
        '<path d="M4 7h16M4 12h16M4 17h16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>'
        'Chuyên mục</button></nav>'
    )


def nav_html(arts, active_topic=None):
    """Thanh dieu huong giong trang chu, link tuyet doi; muc dang xem
    duoc danh dau aria-current="page"."""
    items = ['<a class="nav-home nav-hot" href="/#news">'
             '<svg class="hot-icon" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false">'
             '<path d="M13.5.67s.74 2.65.74 4.8c0 2.06-1.35 3.73-3.41 3.73-2.07 0-3.63-1.67-3.63-3.73l.03-.36C5.21 7.51 4 10.62 4 14c0 4.42 3.58 8 8 8s8-3.58 8-8C20 8.61 17.41 3.8 13.5.67zM11.71 19c-1.78 0-3.22-1.4-3.22-3.14 0-1.62 1.05-2.76 2.81-3.12 1.77-.36 3.6-1.21 4.62-2.58.39 1.29.59 2.65.59 4.04 0 2.65-2.15 4.8-4.8 4.8z" fill="currentColor"/></svg>'
             'Tin nổi bật</a>']
    for t in TOPIC_ORDER:
        cur = ' aria-current="page"' if t == active_topic else ""
        items.append(
            '<a href="/chuyen-muc/' + t + '/"' + cur + ">"
            + esc(topic_label(arts, t)) + "</a>"
        )
    items.append('<a href="/#media">Media</a>')
    return (
        '<div class="nav-shell"><nav class="shell nav" aria-label="Điều hướng chính">'
        + "".join(items) + "</nav></div>"
    )


def card_html(a):
    """The bai gon (giong cardHTML trong render.js); CSS an excerpt/caption/
    source nen the hien chi con anh nho + tieu de + dia danh · ngay."""
    from urllib.parse import quote

    venue = "/#o-noi-" + quote(a["place"])
    s = (a.get("sources") or [None])[0]
    src = ""
    if s:
        src = (
            '<div class="card-source"><span>' + esc(s["name"]) + "</span>"
            '<a class="source-link" href="' + esc(s["url"]) + '">Đọc bài gốc'
            '<span class="sr-only">: ' + esc(a["title"]) + ", " + esc(s["name"])
            + "</span></a></div>"
        )
    return (
        '<article class="article-card" id="' + esc(a["id"]) + '" data-topic="'
        + esc(a["topic"]) + '" data-region="' + esc(a["region"]) + '">'
        '<figure><img src="../../' + esc(a["image"]) + '" alt="" width="720" height="480" loading="lazy"></figure>'
        '<div class="card-content">'
        + ('<p class="card-caption">' + esc(a["caption"]) + "</p>" if a.get("caption") else "")
        + '<div class="kicker">' + esc(a["category"]) + "</div>"
        '<h3><a href="/bai/' + esc(a["id"]) + '.html">' + esc(a["title"]) + "</a></h3>"
        '<div class="meta"><a class="venue-link" href="' + esc(venue) + '">'
        + esc(a["place"]) + '</a><time datetime="' + esc(a["date"]) + '">'
        + esc(a["dateDisplay"]) + "</time></div>"
        '<p class="article-summary">' + esc(a["excerpt"]) + "</p>"
        + src + "</div></article>"
    )




def category_places_html(topic, arts):
    counts = {}
    for a in arts:
        if a.get("topic") == topic:
            counts[a["place"]] = counts.get(a["place"], 0) + 1
    if not counts:
        return ""
    top = sorted(counts.items(), key=lambda kv: -kv[1])[:6]
    return (
        '<div class="related-places"><strong>Địa danh trong chuyên mục:</strong>'
        + "".join(
            '<a class="chip-link" href="' + esc(place_href(place, arts)) + '">'
            + esc(place) + '<span class="venue-count">' + str(n) + ' bài</span></a>'
            for place, n in top
        )
        + "</div>"
    )


def place_page(place, arts):
    """Trang dia danh rieng: /dia-danh/<slug>/ cho dia danh co tu 2 bai.
    Gioi thieu chi dung du lieu that trong articles.js, khong bia thong tin."""
    items = [a for a in arts if a.get("place") == place]
    items.sort(key=lambda x: x["date"], reverse=True)
    slug = slugify_place(place)
    url = SITE + "/dia-danh/" + slug + "/"
    regions = []
    for a in items:
        label = REGION_LABELS.get(a.get("region"), a.get("regionLabel") or "")
        if label and label not in regions:
            regions.append(label)
    topics = []
    for a in items:
        if a["category"] not in topics:
            topics.append(a["category"])
    intro = (
        "%d câu chuyện đã đăng từ %s" % (len(items), place)
        + (" thuộc nhóm " + ", ".join(regions) if regions else "")
        + ". Chủ đề thường gặp: " + ", ".join(topics[:4]) + "."
    )
    counts = place_counts(arts)
    related = []
    my_regions = {a.get("region") for a in items}
    for other, n in sorted(counts.items(), key=lambda kv: -kv[1]):
        if other == place or n < 2:
            continue
        other_regions = {a.get("region") for a in arts if a.get("place") == other}
        if my_regions & other_regions:
            related.append(other)
        if len(related) >= 6:
            break
    related_html = ""
    if related:
        related_html = (
            '<div class="related-places"><strong>Địa danh liên quan:</strong>'
            + "".join(
                '<a class="chip-link" href="/dia-danh/' + slugify_place(r) + '/">'
                + esc(r) + '<span class="venue-count">' + str(counts[r]) + ' bài</span></a>'
                for r in related
            )
            + "</div>"
        )
    listing = '<div class="topic-cards category-cards">' + "".join(card_html(a) for a in items) + "</div>"
    return (
        "<!doctype html><html lang=\"vi\"><head><meta charset=\"utf-8\">"
        '<meta name="viewport" content="width=device-width,initial-scale=1">'
        '<meta name="color-scheme" content="light dark">' + THEME_INIT
        + '<meta http-equiv="Content-Security-Policy" content="connect-src \'none\'; form-action \'none\'; object-src \'none\'">'
        "<title>" + esc(place) + " | VietChannel</title>"
        '<meta name="description" content="' + esc(intro) + '">'
        '<link rel="canonical" href="' + url + '">'
        '<meta property="og:title" content="' + esc(place) + ' | VietChannel">'
        '<meta property="og:description" content="' + esc(intro) + '">'
        '<meta property="og:type" content="website">'
        '<meta property="og:url" content="' + url + '">'
        '<link rel="icon" href="../../images/logo.webp">'
        '<link rel="preconnect" href="https://fonts.googleapis.com">'
        '<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>'
        '<link href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;600&family=Noto+Serif:wght@700&family=Noto+Serif+Display:wght@700&display=swap" rel="stylesheet">'
        '<link rel="stylesheet" href="../../article.css">'
        "</head><body>"
        '<div><a class="skip" href="#main">Đến nội dung chính</a>'
        '<header class="masthead"><div class="shell story-top">'
        '<a class="brand" href="/" aria-label="VietChannel, trang chủ">'
        '<img src="../../images/logo.webp" width="400" height="260" alt="Viet Channel"></a>'
        '<div class="story-top-actions"><a class="text-link story-top-journal" href="/#journal">Tất cả tin</a>'
        + THEME_BTN + SEARCH_BUTTON_HTML + '</div></div>'
        + "</header>" + '<div class="mobile-bar">' + mobile_shortcuts_html() + mobile_menu_html(arts) + "</div>"
        + nav_html(arts)
        + '<main id="main" class="shell"><nav class="breadcrumb" aria-label="Đường dẫn"><a href="/">Trang chủ</a><span aria-hidden="true">›</span><a href="/#dia-danh">Địa danh</a><span aria-hidden="true">›</span><span aria-current="page">' + esc(place) + '</span></nav><section class="archive">'
        '<div class="section-line"><h1 class="category-title">' + esc(place) + "</h1>"
        "<span>" + str(len(items)) + " bài viết</span></div>"
        '<p class="place-intro">' + esc(intro) + "</p>"
        '<p><button class="tool-btn" type="button" data-follow-place="' + esc(place) + '" aria-pressed="false">Theo dõi địa danh</button></p>'
        + related_html
        + listing
        + "</section></main>"
        "<footer><div class=\"shell foot\"><div>"
        '<a class="brand foot-brand" href="/"><span>VietChannel</span></a>'
        "<p>Viết về Việt Nam. Mỗi vùng đất, một câu chuyện.</p></div>"
        "<p>Viết là nghề. Việt là nơi mỗi câu chuyện bắt đầu.</p>"
        '<div class="foot-links"><a href="/#dia-danh">Theo địa danh</a></div>'
        "</div></footer></div>"
        + TO_TOP_HTML + TO_TOP_SCRIPT + TOOLS_JS + MOBILE_MENU_SCRIPT + "</body></html>\n"
    )


def category_page(topic, arts):
    """Trang chuyen muc rieng: /chuyen-muc/<topic>/ — H1 la ten chuyen muc,
    danh sach day du cac bai thuoc muc (moi nhat truoc), nav danh dau muc."""
    label = topic_label(arts, topic)
    url = SITE + "/chuyen-muc/" + topic + "/"
    items = [a for a in arts if a.get("topic") == topic]
    items.sort(key=lambda x: x["date"], reverse=True)
    items.sort(key=lambda x: x.get("featuredOrder", 999))
    if items:
        listing = (
            '<div class="topic-cards category-cards">' + "".join(card_html(a) for a in items) + "</div>"
        )
        count = "%d bài viết" % len(items)
    else:
        listing = (
            '<div class="empty"><h3>Chuyên mục này chưa có bài viết.</h3>'
            "<p>Bài viết mới sẽ được cập nhật tại đây.</p></div>"
        )
        count = "0 bài viết"
    return (
        "<!doctype html><html lang=\"vi\"><head><meta charset=\"utf-8\">"
        '<meta name="viewport" content="width=device-width,initial-scale=1">'
        '<meta name="color-scheme" content="light dark">' + THEME_INIT
        + '<meta http-equiv="Content-Security-Policy" content="connect-src \'none\'; form-action \'none\'; object-src \'none\'">'
        "<title>" + esc(label) + " | VietChannel</title>"
        '<meta name="description" content="Các bài viết thuộc chuyên mục '
        + esc(label) + ' trên VietChannel.">'
        '<link rel="canonical" href="' + url + '">'
        '<meta property="og:title" content="' + esc(label) + " | VietChannel" + '">'
        '<meta property="og:description" content="Các bài viết thuộc chuyên mục '
        + esc(label) + ' trên VietChannel.">'
        '<meta property="og:type" content="website">'
        '<meta property="og:url" content="' + url + '">'
        '<link rel="icon" href="../../images/logo.webp">'
        '<link rel="preconnect" href="https://fonts.googleapis.com">'
        '<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>'
        '<link href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;600&family=Noto+Serif:wght@700&family=Noto+Serif+Display:wght@700&display=swap" rel="stylesheet">'
        '<link rel="stylesheet" href="../../article.css">'
        "</head><body>"
        '<div><a class="skip" href="#main">Đến nội dung chính</a>'
        '<header class="masthead"><div class="shell story-top">'
        '<a class="brand" href="/" aria-label="VietChannel, trang chủ">'
        '<img src="../../images/logo.webp" width="400" height="260" alt="Viet Channel"></a>'
        '<div class="story-top-actions"><a class="text-link story-top-journal" href="/#journal">Tất cả tin</a>'
        + THEME_BTN + SEARCH_BUTTON_HTML + '</div></div>'
        + "</header>" + '<div class="mobile-bar">' + mobile_shortcuts_html() + mobile_menu_html(arts, topic) + "</div>"
        + nav_html(arts, topic)
        + '<main id="main" class="shell"><nav class="breadcrumb" aria-label="Đường dẫn"><a href="/">Trang chủ</a><span aria-hidden="true">›</span><span aria-current="page">' + esc(label) + '</span></nav><section class="archive">'
        '<div class="section-line"><h1 class="category-title">' + esc(label) + "</h1>"
        "<span>" + count + "</span></div>"
        + ('<p class="category-intro">' + esc(CATEGORY_INTROS[topic]) + "</p>" if topic in CATEGORY_INTROS else "")
        + '<p><button class="tool-btn" type="button" data-follow-topic="' + esc(topic) + '" aria-pressed="false">Theo dõi chuyên mục</button></p>'
        + category_places_html(topic, arts)
        + listing
        + "</section></main>"
        "<footer><div class=\"shell foot\"><div>"
        '<a class="brand foot-brand" href="/"><span>VietChannel</span></a>'
        "<p>Viết về Việt Nam.</p></div>"
        "<p>Viết là nghề. Việt là nơi mỗi câu chuyện bắt đầu.</p>"
        '<div class="foot-links"><a href="/#dia-danh">Theo địa danh</a></div>'
        "</div></footer></div>"
        + TO_TOP_HTML + TO_TOP_SCRIPT + TOOLS_JS + MOBILE_MENU_SCRIPT + "</body></html>\n"
    )


def sitemap(arts):
    lines = [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
        "  <url>",
        "    <loc>" + SITE + "/</loc>",
        "    <lastmod>2026-12-02</lastmod>",
        "    <changefreq>daily</changefreq>",
        "    <priority>1.0</priority>",
        "  </url>",
    ]
    for t in TOPIC_ORDER:
        items = [a for a in arts if a.get("topic") == t]
        lastmod = max((a["date"] for a in items), default="2026-12-02")
        lines += [
            "  <url>",
            "    <loc>" + SITE + "/chuyen-muc/" + t + "/</loc>",
            "    <lastmod>" + lastmod + "</lastmod>",
            "    <changefreq>weekly</changefreq>",
            "    <priority>0.7</priority>",
            "  </url>",
        ]
    counts = place_counts(arts)
    for place in sorted(counts, key=lambda p: -counts[p]):
        if counts[place] < 2:
            continue
        items = [a for a in arts if a.get("place") == place]
        lastmod = max(a["date"] for a in items)
        lines += [
            "  <url>",
            "    <loc>" + SITE + "/dia-danh/" + slugify_place(place) + "/</loc>",
            "    <lastmod>" + lastmod + "</lastmod>",
            "    <changefreq>weekly</changefreq>",
            "    <priority>0.7</priority>",
            "  </url>",
        ]
    for a in sorted(arts, key=lambda x: x["date"], reverse=True):
        lines += [
            "  <url>",
            "    <loc>" + SITE + "/bai/" + a["id"] + ".html</loc>",
            "    <lastmod>" + a["date"] + "</lastmod>",
            "    <changefreq>monthly</changefreq>",
            "    <priority>0.8</priority>",
            "  </url>",
        ]
    lines.append("</urlset>")
    return "\n".join(lines) + "\n"


def main():
    arts = load_articles()
    print("articles:", len(arts))

    css = extract_css()
    (BASE / "article.css").write_text(css, encoding="utf-8")
    print("article.css bytes:", len(css))

    outdir = BASE / "bai"
    outdir.mkdir(exist_ok=True)
    # Xoa trang cu cua bai da bi xoa khoi articles.js (neu co)
    keep = {"%s.html" % a["id"] for a in arts}
    for old in outdir.glob("*.html"):
        if old.name not in keep:
            old.unlink()
            print("removed stale:", old.name)
    for a in arts:
        (outdir / ("%s.html" % a["id"])).write_text(
            article_page(a, arts), encoding="utf-8"
        )
    print("bai/*.html files:", len(list(outdir.glob("*.html"))))

    catdir = BASE / "chuyen-muc"
    catdir.mkdir(exist_ok=True)
    # Xoa trang chuyen muc cu khong con trong TOPIC_ORDER (neu co)
    for old in catdir.glob("*/index.html"):
        if old.parent.name not in TOPIC_ORDER:
            old.unlink()
            print("removed stale category:", old.parent.name)
    for t in TOPIC_ORDER:
        d = catdir / t
        d.mkdir(exist_ok=True)
        (d / "index.html").write_text(category_page(t, arts), encoding="utf-8")
    print("chuyen-muc/*/index.html files:", len(list(catdir.glob("*/index.html"))))

    placedir = BASE / "dia-danh"
    placedir.mkdir(exist_ok=True)
    counts = place_counts(arts)
    keep_places = {slugify_place(p) for p, n in counts.items() if n >= 2}
    for old in placedir.glob("*/index.html"):
        if old.parent.name not in keep_places:
            old.unlink()
            print("removed stale place:", old.parent.name)
    for place, n in counts.items():
        if n < 2:
            continue
        d = placedir / slugify_place(place)
        d.mkdir(exist_ok=True)
        (d / "index.html").write_text(place_page(place, arts), encoding="utf-8")
    print("dia-danh/*/index.html files:", len(list(placedir.glob("*/index.html"))))

    (BASE / "sitemap.xml").write_text(sitemap(arts), encoding="utf-8")
    print("sitemap.xml urls:", len(arts) + 1 + len(TOPIC_ORDER))


if __name__ == "__main__":
    main()
