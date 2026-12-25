// FanQie 0.3. Only modify named lists. No network, storage or logging.
function clean(body, mode) {
  if (!body || body.length > 3000000 || !/^\s*[{[]/.test(body)) return body;
  // Preserve exact numeric tokens, including 64-bit book IDs.
  const prefix = "__FQ_NUM_";
  if (body.includes(prefix) || /\\u005[fF]/.test(body)) return body;
  const numbers = [];
  const safe = body.replace(/"(?:[^"\\]|\\.)*"|-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?/g, v =>
    v[0] === '"' ? v : '"' + prefix + (numbers.push(v)-1) + '"');
  const root = JSON.parse(safe);
  const yes = v => v === true || v === "1" || v === "true" ||
    (typeof v === "string" && v.startsWith(prefix) && numbers[v.slice(prefix.length)] === "1");
  let changed = false;
  function walk(obj, depth) {
    if (!obj || typeof obj !== "object" || depth > 7) return;
    for (const k of Object.keys(obj)) {
      let a = obj[k];
      if (!a || typeof a !== "object") continue;
      if (Array.isArray(a)) {
        const nav = /^(?:bottom_?tabs?|bottom_?tab_?list|bottom_?nav(?:igation)?_?list|tab_?bar_?(?:items|list)|main_?tabs?|tab_?list|tabs)$/i.test(k);
        const feed = /^(?:data|list|items|cards|(?:feed|recommend|book|item|card|banner)_?list|feeds|banners)$/i.test(k);
        if (nav || feed) {
          const label = x => x && (x.title || x.name || x.tab_name || x.tabName || x.text);
          const bottom = mode === "tabs" && nav && a.some(x => /^(书架|书城|首页|我的)$/.test(label(x)));
          const result = a.filter(x => {
            if (!x || typeof x !== "object") return true;
            if (bottom) return !/^(短剧|看短剧|免费短剧|短剧剧场|福利|赚钱)$/.test(label(x));
            if (mode !== "feed" || !feed) return true;
            const flagged = ["is_ad","isAd","isAdvert","is_advert","is_advertisement","isAdvertisement","is_commercial","isCommercial","is_promotion","isPromotion"].some(f => yes(x[f])) ||
              ["ad_info","adInfo","ad_data","adData","ad_extra","adExtra","commercial_info","commercialInfo","promotion_info","promotionInfo"].some(f => x[f] && typeof x[f] === "object" && Object.keys(x[f]).length > 0);
            return !flagged &&
              !/^(ad|adv|advert|advertisement|ad_card|adcard|ad_cell|commercial|promotion|promoted|sponsor|sponsored|native_ad)$/i.test(x.card_type || x.cell_type || x.item_type || x.content_type || x.type || "");
          });
          if (result.length < a.length && (!nav || result.length >= 2) && !(feed && result.length === 0 && a.length >= 3)) {
            obj[k] = a = result;
            changed = true;
          }
        }
        for (const item of a) walk(item, depth+1);
      } else walk(a, depth+1);
    }
  }
  walk(root,0);
  return changed ? JSON.stringify(root).replace(/"__FQ_NUM_(\d+)"/g, (_,i) => numbers[i]) : body;
}
let output = {};
try {
  const body = clean($response.body, "feed");
  if (body !== $response.body) output = {body};
} catch (_) {}
$done(output);
