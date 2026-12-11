const state = { data: [], filtered: [], language: 'en', page: 1, pageSize: 12, sortKey: 'id', sortDirection: 'asc', reviewMap: {} };
const REVIEW_STORAGE_KEY = 'subtitle-atlas-human-reviews-v1';
const PUBLISHED_HUMAN_CHECKS = new Set((window.PUBLISHED_HUMAN_CHECKS || []).map(String));

const translations = {
  en: {
    eyebrow:'TRANSLATION TECHNOLOGY · 2026R1', title:'Subtitle Strategy Atlas', subtitle:'A searchable sample of English–Simplified Chinese film and television subtitles.', navBrowser:'Browser', navReport:'Report', navCodebook:'Codebook', navAiDeclaration:'AI Use', aiDeclarationEyebrow:'AI USE DECLARATION', aiDeclarationTitle:'How AI contributed to this project', readAiDeclaration:'Read the AI use declaration', filtersEyebrow:'EXPLORE THE SAMPLE', filtersTitle:'Search and filter', searchLabel:'Keyword', searchPlaceholder:'Search either language…', categoryLabel:'Category', allCategories:'All categories', checkedLabel:'Human checked', allStatuses:'All statuses', checkedYes:'Yes', checkedNo:'No', aiAuditLabel:'AI source audit', allAuditStatuses:'All audit statuses', auditYes:'Exact source row', clearFilters:'Clear filters', filterNote:'Every chart and row below responds to the same filters. Click a term or point to narrow the view and share the URL.', sampleEyebrow:'REPRODUCIBLE SAMPLE', questionTitle:'How does conversational meaning travel across subtitles?', questionBody:'This browser follows 500 pairs sampled from OPUS OpenSubtitles v2024. The working labels remain provisional until the pilot and human checks are complete.', sampledPairs:'sampled pairs', provenanceSource:'SOURCE', provenanceSeed:'SEED', provenanceReview:'REVIEW STATUS', provenanceStatus:'AI reviewed · human check pending', auditExact:'source pairs reproduced exactly', auditMismatch:'text mismatches found', auditFlags:'pairs flagged for short target text', viz1Eyebrow:'VIEW 01 · DISTRIBUTION', viz1Title:'Coding status by strategy', viz1Desc:'Which translation strategies are most visible in the current sample?', viz2Eyebrow:'VIEW 02 · DISTRIBUTION', viz2Title:'Length relationship', viz2Desc:'Do longer English segments tend to produce longer Chinese segments?', viz3Eyebrow:'VIEW 03 · LEXICAL', viz3Title:'Clickable English terms', viz3Desc:'Which recurring words create useful entry points into the corpus?', tableEyebrow:'CORPUS TABLE', tableTitle:'Aligned subtitle pairs', results:'results', downloadCsv:'Download CSV', thId:'ID', thSource:'English source', thTarget:'Chinese target', thCategory:'Category', thChecked:'Human checked', thAudit:'AI audit', loading:'Loading corpus…', page:'Page', of:'of', reportEyebrow:'LEARNING REPORT', reportTitle:'From sampled lines to a translation argument', readFullReport:'Read the formal learning report', originHeading:'Origin', originText:'This project asks how informal subtitle dialogue is reshaped when it moves from English into Simplified Chinese. The topic was chosen because subtitles expose translation decisions in short, high-pressure units that viewers encounter repeatedly.', methodHeading:'Method', methodText:'The sample comes from OPUS OpenSubtitles v2024. A fixed seed, recorded candidate pool, explicit filters, and preserved source line IDs make the selection reproducible. The codebook is piloted on 30 pairs before the full sample is coded.', analysisHeading:'Analysis', analysisText:'The provisional labels suggest that compression is common, but a length heuristic can confuse subtitle reduction with language-specific density or alignment noise. Each claim is traceable to the same filtered rows shown in the charts and table.', reflectionHeading:'Reflection', reflectionText:'AI completed the extraction, coding, interface construction, and source-line review. The site keeps human_checked as no so the distinction between agent review and personal verification remains visible.', codebookEyebrow:'CODING MANUAL', codebookTitle:'Provisional categories for the pilot', codebookIntro:'These definitions are a working draft. They must be tested on 20–30 pairs and rewritten or revised before the final analysis.', readFullCodebook:'Read the full coding manual', cb1Title:'Close rendering', cb1Text:'The target keeps the main meaning and broadly mirrors the source wording or structure.', cb2Title:'Idiomatic equivalence', cb2Text:'A different phrase preserves a conversational function, idiom, or natural response.', cb3Title:'Explicitation', cb3Text:'The target makes an implicit relation or cue more explicit, or adds identifiable information.', cb4Title:'Omission or compression', cb4Text:'Source material is left out or noticeably compressed for subtitle timing or readability.', cb5Title:'Register or intensity shift', cb5Text:'The target changes formality, politeness, emotional force, or vulgarity.', cb6Title:'Unclear alignment', cb6Text:'The pair is too incomplete, noisy, or misaligned for a defensible strategy label.', footerNote:'Course project · labels and verification status are provisional until the student review is complete.', previousPage:'Previous page', nextPage:'Next page', chartHelp1:'Counts currently filtered rows by category', chartHelp2:'Compares source and target character counts', chartHelp3:'Click a term to search the corpus', noRows:'No rows match the current filters.', noTerms:'No terms match the current filters.', matches:'matches', axisX:'English length', axisY:'Chinese length', categoryLabels:{'close rendering':'Close rendering','idiomatic or pragmatic equivalence':'Idiomatic or pragmatic equivalence','explicitation or addition':'Explicitation or addition','omission or compression':'Omission or compression','register or intensity shift':'Register or intensity shift','unclear or alignment-limited':'Unclear or alignment-limited','pending student coding':'Pending student coding'}
  },
  zh: {
    eyebrow:'翻譯技術 · 2026R1', title:'字幕翻譯策略圖譜', subtitle:'可搜尋的英中影視字幕翻譯樣本庫。', navBrowser:'語料瀏覽', navReport:'學習報告', navCodebook:'編碼手冊', navAiDeclaration:'AI 使用', aiDeclarationEyebrow:'AI 使用聲明', aiDeclarationTitle:'AI 如何協助本專題', readAiDeclaration:'閱讀 AI 使用聲明', filtersEyebrow:'探索樣本', filtersTitle:'搜尋與篩選', searchLabel:'關鍵詞', searchPlaceholder:'搜尋英文或中文…', categoryLabel:'類別', allCategories:'所有類別', checkedLabel:'人工核驗', allStatuses:'所有狀態', checkedYes:'已核驗', checkedNo:'未核驗', aiAuditLabel:'AI 來源審計', allAuditStatuses:'所有審計狀態', auditYes:'來源行一致', unitLabel:'單位', allUnits:'所有單位', clearFilters:'重設所有篩選', filterNote:'所有圖表和表格會同步回應篩選。點選詞語或資料點可進一步篩選並分享網址。', sampleEyebrow:'可重現樣本', questionTitle:'口語意義如何跨越字幕語言的界線？', questionBody:'本頁展示從 OPUS OpenSubtitles v2024 抽取的 500 組句對。目前標籤仍屬暫定，需經試標和人工核驗。', sampledPairs:'組樣本句對', provenanceSource:'資料來源', provenanceSeed:'抽樣種子', provenanceReview:'核驗狀態', provenanceStatus:'AI 已檢查 · 待人工核驗', auditExact:'組句對與來源完全一致', auditMismatch:'組文字不一致', auditFlags:'組資料被標記為譯文明顯較短', viz1Eyebrow:'檢視 01 · 分佈', viz1Title:'各策略的數量', viz1Desc:'目前篩選的樣本中，各策略分別有多少組？', viz2Eyebrow:'檢視 02 · 長度', viz2Title:'英中字幕長度關係', viz2Desc:'較長的英文片段是否對應較長的中文片段？', viz3Eyebrow:'檢視 03 · 詞彙', viz3Title:'可點選的英文詞語', viz3Desc:'哪些常見詞語可作為搜尋語料的入口？', tableEyebrow:'語料表', tableTitle:'英中對齊字幕句對', results:'筆結果', downloadCsv:'下載 CSV', thId:'編號', thSource:'英文原文', thTarget:'中文譯文', thCategory:'策略類別', thChecked:'人工核驗', thAudit:'AI 來源核對', loading:'正在載入語料…', page:'第', of:'頁，共', reportEyebrow:'學習報告', reportTitle:'從樣本到翻譯分析', readFullReport:'展開正式學習報告', originHeading:'研究起點', originText:'本專題探討影視字幕口語從英文譯為簡體中文時如何重新組織。字幕翻譯受時間及空間限制，適合觀察口語翻譯策略。', methodHeading:'研究方法', methodText:'樣本來自 OPUS OpenSubtitles v2024。固定種子、候選池、篩選條件及來源行號使抽樣可重現。', analysisHeading:'初步分析', analysisText:'暫定標籤顯示省略或壓縮較常見，但長度線索可能混淆字幕縮減、語言密度差異與對齊雜訊。', reflectionHeading:'反思', reflectionText:'AI 協助抽樣、資料整理、編碼及介面建置。來源行核對屬 AI 審計；human_checked 則記錄訪客自行進行的核驗。', codebookEyebrow:'編碼手冊', codebookTitle:'試標用策略類別', codebookIntro:'以下為工作定義，應先以 20–30 組句對試行編碼，再依結果修訂。', readFullCodebook:'展開完整編碼手冊', cb1Title:'接近直譯', cb1Text:'譯文保留主要意義，並大致沿用原文措辭或結構。', cb2Title:'慣用語或語用對等', cb2Text:'譯文採用不同表達，但保留口語功能、慣用語或自然回應。', cb3Title:'顯化或增譯', cb3Text:'譯文將隱含關係或提示表達得更明確，或加入可辨識的資訊。', cb4Title:'省略或壓縮', cb4Text:'原文內容因字幕時長或閱讀限制而被省略或明顯壓縮。', cb5Title:'語域或語氣強度變化', cb5Text:'譯文改變正式程度、禮貌程度、情感力度或粗俗程度。', cb6Title:'對齊不清', cb6Text:'句對不完整、有雜訊或可能錯配，無法可靠判定策略。', footerNote:'課程專題 · 標籤和核驗狀態仍需人工複核。', previousPage:'上一頁', nextPage:'下一頁', chartHelp1:'統計目前篩選結果中各類別的數量', chartHelp2:'比較英文與中文文字的字元數', chartHelp3:'點選詞語即可搜尋語料', noRows:'沒有符合目前篩選條件的句對。', noTerms:'目前篩選結果中沒有可顯示的詞語。', matches:'筆符合結果', axisX:'英文長度', axisY:'中文長度', categoryLabels:{'close rendering':'接近直譯','idiomatic or pragmatic equivalence':'慣用語或語用對等','explicitation or addition':'顯化或增譯','omission or compression':'省略或壓縮','register or intensity shift':'語域或強度變化','unclear or alignment-limited':'對齊不清','pending student coding':'待學生編碼'}
  }
};

const $ = (selector) => document.querySelector(selector);
const esc = (value) => String(value ?? '').replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[char]));
const categoryNames = ['close rendering','idiomatic or pragmatic equivalence','explicitation or addition','omission or compression','register or intensity shift','unclear or alignment-limited','pending student coding'];

function applyTranslations() {
  const dict = translations[state.language];
  dict.languageToggle = state.language === 'zh' ? '切換至英文' : '切換至繁體中文';
  dict.provenanceAria = state.language === 'zh' ? '資料來源資訊' : 'Dataset provenance';
  dict.auditAria = state.language === 'zh' ? '來源核對摘要' : 'Source audit summary';
  document.documentElement.lang = state.language === 'zh' ? 'zh-Hant' : 'en';
  document.querySelectorAll('[data-i18n]').forEach(el => { if (dict[el.dataset.i18n]) el.textContent = dict[el.dataset.i18n]; });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => { if (dict[el.dataset.i18nPlaceholder]) el.placeholder = dict[el.dataset.i18nPlaceholder]; });
  document.querySelectorAll('[data-i18n-title]').forEach(el => { if (dict[el.dataset.i18nTitle]) el.title = dict[el.dataset.i18nTitle]; });
  document.querySelectorAll('[data-i18n-aria-label]').forEach(el => { if (dict[el.dataset.i18nAriaLabel]) el.setAttribute('aria-label', dict[el.dataset.i18nAriaLabel]); });
  document.title = dict.title;
  document.querySelectorAll('#category option[data-category]').forEach(option => { option.textContent = dict.categoryLabels?.[option.dataset.category] || option.dataset.category; });
  document.querySelectorAll('.help-button').forEach((button, index) => { button.title = dict[`chartHelp${index + 1}`]; });
  document.querySelectorAll('.document-details').forEach(details => { details.dataset.language = state.language; });
  document.querySelectorAll('.doc-zh').forEach(el => el.lang = 'zh-Hant');
  document.querySelectorAll('[data-review-label-en]').forEach(el => el.style.display = state.language === 'zh' ? 'none' : 'inline');
  document.querySelectorAll('[data-review-label-zh]').forEach(el => el.style.display = state.language === 'zh' ? 'inline' : 'none');
  document.querySelectorAll('[data-review-note-en]').forEach(el => el.style.display = state.language === 'zh' ? 'none' : 'block');
  document.querySelectorAll('[data-review-note-zh]').forEach(el => el.style.display = state.language === 'zh' ? 'none' : 'block');
  $('#export-reviews').setAttribute('aria-label', state.language === 'zh' ? '匯出我的核驗編號' : 'Export my checked IDs');
  document.querySelectorAll('.document-details').forEach(details => { const summary = details.querySelector('summary [data-i18n]'); if (summary && dict[summary.dataset.i18n]) summary.textContent = dict[summary.dataset.i18n]; });
  $('#language-toggle').textContent = state.language === 'en' ? '中' : 'EN';
  render();
}

function filteredData() {
  const query = $('#search').value.trim().toLowerCase();
  const category = $('#category').value;
  const checked = $('#checked').value;
  const audit = $('#ai-audit').value;
  const unit = $('#unit').value;
  return state.data.filter(row => (!query || `${row.source_text} ${row.target_text}`.toLowerCase().includes(query)) && (!category || row.category === category) && (!checked || ((PUBLISHED_HUMAN_CHECKS.has(String(row.id)) || Boolean(state.reviewMap[row.id] ?? (row.human_checked === 'yes'))) ? 'yes' : 'no') === checked) && (!audit || row.ai_source_checked === audit) && (!unit || row.unit === unit));
}

function updateUrl() {
  const params = new URLSearchParams();
  ['search','category','checked','ai-audit','unit'].forEach(id => { const value = $(`#${id}`).value; if (value) params.set(id, value); });
  history.replaceState({}, '', `${location.pathname}${params.toString() ? `?${params}` : ''}${location.hash || '#browser'}`);
}

function sortRows(rows) {
  return [...rows].sort((a, b) => {
    const left = state.sortKey === 'id' ? Number(a[state.sortKey]) : String(a[state.sortKey] ?? '').toLowerCase();
    const right = state.sortKey === 'id' ? Number(b[state.sortKey]) : String(b[state.sortKey] ?? '').toLowerCase();
    if (left < right) return state.sortDirection === 'asc' ? -1 : 1;
    if (left > right) return state.sortDirection === 'asc' ? 1 : -1;
    return 0;
  });
}

function renderBars(rows) {
  const counts = new Map(); rows.forEach(row => counts.set(row.category, (counts.get(row.category) || 0) + 1));
  const entries = [...counts.entries()].sort((a,b) => b[1]-a[1]); const max = Math.max(1, ...entries.map(entry => entry[1]));
  const dict = translations[state.language];
  $('#category-chart').innerHTML = entries.length ? entries.map(([label,count]) => `<div class="bar-row"><button class="bar-label" data-term="${esc(label)}">${esc(dict.categoryLabels?.[label] || label)}</button><div class="bar-track"><div class="bar-fill" style="width:${(count/max)*100}%"></div></div><span class="bar-value">${count}</span></div>`).join('') : `<p class="empty">${dict.noRows}</p>`;
  $('#category-chart').querySelectorAll('[data-term]').forEach(button => button.addEventListener('click', () => { $('#category').value = button.dataset.term; render(); updateUrl(); }));
}

function renderScatter(rows) {
  const maxX = Math.max(10, ...rows.map(row => row.source_text.length)); const maxY = Math.max(10, ...rows.map(row => row.target_text.length));
  const dots = rows.slice(0, 500).map(row => `<button class="scatter-dot" title="${esc(row.source_text)} → ${esc(row.target_text)}" style="left:${row.source_text.length/maxX*100}%;bottom:${row.target_text.length/maxY*100}%" data-id="${row.id}" aria-label="${esc(row.source_text)}"></button>`).join('');
  const dict = translations[state.language];
  $('#length-chart').innerHTML = `<div class="scatter-wrap"><span class="axis-label axis-y">${dict.axisY}</span>${dots}<span class="axis-label axis-x">${dict.axisX} →</span></div>`;
  $('#length-chart').querySelectorAll('[data-id]').forEach(dot => dot.addEventListener('click', () => {
    const row = state.data.find(item => item.id === dot.dataset.id);
    if (row) { $('#search').value = row.source_text.split(/\s+/)[0]; state.page = 1; render(); updateUrl(); }
  }));
}

function renderTerms(rows) {
  const stop = new Set('the a an and or but to of in on for with is are am i you he she it we they this that was were be have has do did will would can could not no yes my your our their what how why where when from as at by me him her them just so if'.split(' '));
  const counts = new Map(); rows.forEach(row => row.source_text.toLowerCase().match(/[a-z]+(?:['’][a-z]+)*/g)?.forEach(word => { if (word.replace(/['’]/g, '').length >= 3 && !stop.has(word)) counts.set(word, (counts.get(word)||0)+1); }));
  const terms = [...counts.entries()].sort((a,b)=>b[1]-a[1]).slice(0,30); const max = Math.max(1,...terms.map(x=>x[1]));
  const dict = translations[state.language];
  $('#term-cloud').innerHTML = terms.length ? terms.map(([word,count]) => `<button type="button" data-word="${esc(word)}" style="font-size:${12+(count/max)*18}px" title="${count} ${dict.matches}">${esc(word)}</button>`).join('') : `<p class="empty">${dict.noTerms}</p>`;
  $('#term-cloud').querySelectorAll('[data-word]').forEach(button => button.addEventListener('click',()=>{ $('#search').value = button.dataset.word; render(); updateUrl(); }));
}

function renderTable(rows) {
  const sorted = sortRows(rows);
  const totalPages = Math.max(1, Math.ceil(sorted.length / state.pageSize));
  state.page = Math.min(state.page, totalPages);
  const start = (state.page - 1) * state.pageSize;
  const visible = sorted.slice(start, start + state.pageSize);
  const dict = translations[state.language];
  $('#corpus-body').innerHTML = visible.map(row => {
    const published = PUBLISHED_HUMAN_CHECKS.has(String(row.id));
    const checked = published || Boolean(state.reviewMap[row.id] ?? (row.human_checked === 'yes'));
    const localChecked = Boolean(state.reviewMap[row.id] ?? (row.human_checked === 'yes'));
    const reviewLabel = published ? (state.language === 'zh' ? '✓ 已公開核驗' : '✓ Published check') : checked ? '✓ ' + (state.language === 'zh' ? '本機已核驗' : 'Locally checked') : (state.language === 'zh' ? '標記核驗' : 'Mark checked');
    const title = published ? (state.language === 'zh' ? '此核驗編號已公開，無法在瀏覽器中取消' : 'This published check can only be changed in the published ID list') : localChecked ? (state.language === 'zh' ? '取消本機人工核驗' : 'Undo local human check') : (state.language === 'zh' ? '標記為本機已人工核驗' : 'Mark as locally human checked');
    const category = dict.categoryLabels?.[row.category] || row.category;
    const auditStatus = state.language === 'zh' ? ((row.ai_source_checked || 'no') === 'yes' ? '來源一致' : '未核對') : (row.ai_source_checked || 'no');
    return `<tr><td>${esc(row.id)}</td><td>${esc(row.source_text)}</td><td>${esc(row.target_text)}</td><td>${esc(category)}</td><td><button type="button" class="review-toggle ${checked ? 'is-checked' : ''}" data-review-id="${esc(row.id)}" data-published="${published}" aria-pressed="${checked}" title="${title}">${reviewLabel}</button></td><td><span class="status status-yes">${esc(auditStatus)}</span></td></tr>`;
  }).join('') || `<tr><td colspan="6" class="empty">${translations[state.language].noRows}</td></tr>`;
  $('#corpus-body').querySelectorAll('[data-review-id]').forEach(button => button.addEventListener('click', () => {
    if (button.dataset.published === 'true') return;
    const id = button.dataset.reviewId;
    state.reviewMap[id] = button.getAttribute('aria-pressed') !== 'true';
    try { localStorage.setItem(REVIEW_STORAGE_KEY, JSON.stringify(state.reviewMap)); } catch (error) { console.warn('Review state could not be saved locally.', error); }
    render();
  }));
  $('#page-status').textContent = `${dict.page} ${state.page} ${dict.of} ${totalPages}`;
  $('#previous-page').disabled = state.page <= 1;
  $('#next-page').disabled = state.page >= totalPages;
}

function render() {
  $('#published-check-count').textContent = PUBLISHED_HUMAN_CHECKS.size;
  state.filtered = filteredData(); $('#result-count').textContent = state.filtered.length; $('#total-count').textContent = state.data.length; renderBars(state.filtered); renderScatter(state.filtered); renderTerms(state.filtered); renderTable(state.filtered);
}

function downloadReviewIds() { const ids = state.data.filter(row => Boolean(state.reviewMap[row.id] ?? (row.human_checked === 'yes')) && !PUBLISHED_HUMAN_CHECKS.has(String(row.id))).map(row => String(row.id)); const link = document.createElement('a'); link.href = URL.createObjectURL(new Blob([JSON.stringify(ids,null,2)],{type:'application/json'})); link.download='my-human-checked-ids.json'; link.click(); URL.revokeObjectURL(link.href); }

function downloadCsv() { const columns = ['id','source_text','target_text','source','category','human_checked','ai_reviewed','ai_source_checked','ai_alignment_flags','unit','key_term','notes','source_line_id','retrieved_date']; const csv = [columns.join(','), ...state.filtered.map(row => columns.map(key => { const value = key === 'human_checked' ? (state.reviewMap[row.id] ?? (row.human_checked === 'yes' ? 'yes' : 'no')) : row[key]; return `"${String(value ?? '').replaceAll('"','""')}"`; }).join(','))].join('\n'); const link = document.createElement('a'); link.href = URL.createObjectURL(new Blob([`\ufeff${csv}`], {type:'text/csv;charset=utf-8'})); link.download = 'subtitle-strategy-reviewed.csv'; link.click(); URL.revokeObjectURL(link.href); }

async function init() {
  state.data = window.CORPUS_DATA || [];
  try { state.reviewMap = JSON.parse(localStorage.getItem(REVIEW_STORAGE_KEY) || '{}'); } catch { state.reviewMap = {}; }
  const categories = [...new Set(state.data.map(row=>row.category))].sort(); categories.forEach(value => $('#category').insertAdjacentHTML('beforeend', `<option value="${esc(value)}" data-category="${esc(value)}">${esc(translations[state.language].categoryLabels?.[value] || value)}</option>`));
  const units = [...new Set(state.data.map(row=>row.unit))].sort(); units.forEach(value => $('#unit').insertAdjacentHTML('beforeend', `<option value="${esc(value)}">${esc(value)}</option>`));
  const params = new URLSearchParams(location.search); ['search','category','checked','ai-audit','unit'].forEach(id => { if (params.has(id)) $(`#${id}`).value = params.get(id); });
  ['search','category','checked','ai-audit','unit'].forEach(id => $(`#${id}`).addEventListener(id === 'search' ? 'input' : 'change', () => { state.page = 1; render(); updateUrl(); }));
  document.querySelectorAll('.sort-button').forEach(button => button.addEventListener('click', () => { const key = button.dataset.sort; state.sortDirection = state.sortKey === key && state.sortDirection === 'asc' ? 'desc' : 'asc'; state.sortKey = key; render(); }));
  $('#previous-page').addEventListener('click', () => { state.page -= 1; render(); });
  $('#next-page').addEventListener('click', () => { state.page += 1; render(); });
  $('#clear-filters').addEventListener('click',()=>{ ['search','category','checked','ai-audit','unit'].forEach(id=>{ $(`#${id}`).value=''; }); state.page = 1; history.replaceState({}, '', `${location.pathname}${location.hash || '#browser'}`); render(); }); $('#download-csv').addEventListener('click',downloadCsv); $('#export-reviews').addEventListener('click',downloadReviewIds); $('#language-toggle').addEventListener('click',()=>{ state.language = state.language === 'en' ? 'zh' : 'en'; applyTranslations(); }); applyTranslations();
}

init().catch(error => { console.error(error); $('#corpus-body').innerHTML = '<tr><td colspan="5" class="empty">Corpus data could not be loaded.</td></tr>'; });
