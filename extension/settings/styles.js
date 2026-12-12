// 只修饰本扩展生成的行。分组与快捷入口沿用原来的金色字，底纹由本体主题提供。
export const menuStyles = `
.zshy-info, .zshy-section, .zshy-label {
    box-sizing:border-box; font-size:15px; line-height:1.55; text-align:left;
    text-shadow:0 0 2px #000, 0 1px 2px rgba(0,0,0,.8);
}
.zshy-info {
    display:block; padding:5px 9px; border-radius:9px; white-space:normal;
    color:rgba(255,255,255,0.92); background:rgba(0,0,0,0.38);
    border:1px solid rgba(255,255,255,0.18); box-shadow:0 2px 10px rgba(0,0,0,0.45);
}
.zshy-info nav {
    display:flex; align-items:center; justify-content:space-between; gap:3px 6px; flex-wrap:wrap;
}
.zshy-info header {
    display:flex; flex-direction:column; align-items:center; text-align:center;
    padding:2px 0 5px; margin-bottom:3px; border-bottom:1px solid rgba(255,255,255,0.18);
}
.zshy-info header span { font-family:xinwei; font-size:26px; line-height:1.3; letter-spacing:2px; color:#000; }
.zshy-info small { color:rgba(255,255,255,0.82); font-size:13px; }
.zshy-info details { display:block; min-width:0; font-size:14px; }
.zshy-info summary::marker { font-size:11px; }
.zshy-info details[open] { flex-basis:100%; }
.zshy-info summary { cursor:pointer; line-height:26px; }
.zshy-info a { color:#8fd3ff; text-decoration:underline; }
.zshy-info details > section {
    max-height:min(36vh,260px); overflow:auto; padding:6px 6px 6px 0;
    line-height:1.75; user-select:text; touch-action:pan-y; overflow-wrap:anywhere;
}
.zshy-info ol { padding-left:1.8em; margin:0; }
.zshy-info li, .zshy-info p { margin:0 0 6px; }
.zshy-info summary, .zshy-info li::marker, .zshy-info b, .zshy-section, .zshy-label.quick {
    color:#e8d5a3; font-weight:bold;
}
.zshy-section {
    display:flex; align-items:center; gap:8px; padding:3px 0;
    font-size:17px; letter-spacing:1px; cursor:pointer;
}
.zshy-section::before, .zshy-section::after {
    content:''; flex:1; border-top:1px solid currentColor; opacity:0.65;
}
.zshy-section span::before { content:'★ '; font-size:13px; }
.zshy-section span::after { content:' ▸'; font-size:15px; }
.zshy-section[aria-expanded=true] span::after { content:' ▾'; }
.zshy-section:hover::before, .zshy-section:hover::after { opacity:1; }
/* 署名已放进信息栏。只在本扩展菜单隐藏重复行。 */
div:has(> .config .zshy-info) { text-align:left !important; }
div:has(> .config .zshy-info) > .config:has(.zshy-author) { display:none !important; }
.config:has(.zshy-section), .config:has(.zshy-info) { height:auto !important; margin-top:7px !important; }
.config:has(.zshy-label) {
    margin-top:6px !important; min-height:26px; height:auto !important; box-sizing:border-box;
}
.config:has(.zshy-label[hidden]), .config:has(.zshy-label.unavailable) { display:none !important; }
.zshy-label { color:rgba(255,255,255,0.88); display:inline-block; padding-left:10px; line-height:25px; white-space:normal; }
.config.toggle > .zshy-label { max-width:calc(100% - 67px); }
.config.switcher > .zshy-label { max-width:49%; }
.config.switcher:has(> .zshy-label) > div {
    max-width:48%; white-space:nowrap; text-overflow:ellipsis; overflow:hidden; font-size:14px;
}
.config:has(.zshy-label.quick) {
    display:inline-block; width:calc(50% - 13px) !important; vertical-align:top;
}
.zshy-label.quick {
    display:block; padding:4px; text-align:center; font-size:16px; letter-spacing:1px; cursor:pointer;
}
.zshy-label.note { font-size:13px; opacity:.9; }
.zshy-label.caution { color:#ff9b9b; font-size:14px; padding:2px 10px; cursor:pointer; }
.zshy-info summary:hover, .zshy-label.quick:hover, .zshy-label.caution:hover { text-decoration:underline; }
`;
