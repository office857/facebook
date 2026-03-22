/**
 * SEO Analyzer Engine — Yoast-style analysis
 * Analyzes page/post SEO and returns score + checks
 */
export function analyzeSEO(seo, content = '') {
  const checks = [];
  const kw = (seo.keyword || '').trim();
  const title = (seo.title || '').trim();
  const desc = (seo.desc || '').trim();

  // Title checks
  if (!title) {
    checks.push({ type: 'error', msg: 'חסר כותרת SEO (Title Tag)' });
  } else if (title.length < 30) {
    checks.push({ type: 'warning', msg: `כותרת SEO קצרה מדי (${title.length} תווים, מומלץ 50-60)` });
  } else if (title.length > 60) {
    checks.push({ type: 'warning', msg: `כותרת SEO ארוכה מדי (${title.length} תווים, מומלץ 50-60)` });
  } else {
    checks.push({ type: 'success', msg: `אורך כותרת SEO תקין (${title.length} תווים)` });
  }

  // Description checks
  if (!desc) {
    checks.push({ type: 'error', msg: 'חסר תיאור מטא (Meta Description)' });
  } else if (desc.length < 120) {
    checks.push({ type: 'warning', msg: `תיאור מטא קצר מדי (${desc.length} תווים, מומלץ 150-160)` });
  } else if (desc.length > 160) {
    checks.push({ type: 'warning', msg: `תיאור מטא ארוך מדי (${desc.length} תווים, מומלץ 150-160)` });
  } else {
    checks.push({ type: 'success', msg: `אורך תיאור מטא תקין (${desc.length} תווים)` });
  }

  // Focus Keyword checks
  if (!kw) {
    checks.push({ type: 'error', msg: 'לא הוגדרה מילת מפתח ממוקדת (Focus Keyword)' });
  } else {
    if (title.includes(kw)) {
      checks.push({ type: 'success', msg: 'מילת המפתח מופיעה בכותרת SEO' });
    } else {
      checks.push({ type: 'error', msg: 'מילת המפתח לא מופיעה בכותרת SEO' });
    }

    if (desc.includes(kw)) {
      checks.push({ type: 'success', msg: 'מילת המפתח מופיעה בתיאור המטא' });
    } else {
      checks.push({ type: 'warning', msg: 'מילת המפתח לא מופיעה בתיאור המטא' });
    }

    if (content && content.includes(kw)) {
      checks.push({ type: 'success', msg: 'מילת המפתח מופיעה בתוכן הדף' });
    } else if (content) {
      checks.push({ type: 'warning', msg: 'מילת המפתח לא מופיעה בתוכן הדף' });
    }
  }

  // OG Image
  if (seo.ogImage) {
    checks.push({ type: 'success', msg: 'תמונת OG מוגדרת לשיתוף ברשתות' });
  } else {
    checks.push({ type: 'warning', msg: 'חסרה תמונת OG לשיתוף ברשתות חברתיות' });
  }

  // Auto checks
  checks.push({ type: 'success', msg: 'כתובת Canonical מוגדרת אוטומטית' });
  checks.push({ type: 'success', msg: 'סכמת Organization מוטמעת בגלובלי' });

  const score = Math.round(
    (checks.filter((c) => c.type === 'success').length / checks.length) * 100
  );

  return { checks, score };
}
