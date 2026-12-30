/* ==========================================================================
   SMP TELKOM MAKASSAR — CLIENT-SIDE DOCUMENT VIEWER (ZERO DEPENDENCY)
   Offline preview for PPTX, DOCX, XLSX, CSV, MD, HTML, ZIP, PDF, & more.
   Uses native browser APIs: DecompressionStream, DOMParser, Blob URLs.
   ========================================================================== */

(function () {
  const esc = (s) => String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const escAttr = (s) => esc(s).replace(/"/g, '&quot;').replace(/'/g, '&#39;');

  function formatBytes(bytes) {
    const n = Number(bytes) || 0;
    if (!n) return '';
    if (n < 1024) return `${n} B`;
    if (n < 1024 * 1024) return `${(n / 1024).toFixed(1)} KB`;
    return `${(n / (1024 * 1024)).toFixed(2)} MB`;
  }

  function extOf(name) {
    const p = String(name || '').split('?')[0].split('.');
    return p.length > 1 ? p.pop().toLowerCase() : '';
  }

  function mimeFromName(name) {
    const map = {
      png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', gif: 'image/gif',
      webp: 'image/webp', svg: 'image/svg+xml', bmp: 'image/bmp',
      mp4: 'video/mp4', webm: 'video/webm', mp3: 'audio/mpeg', wav: 'audio/wav',
      pdf: 'application/pdf'
    };
    return map[extOf(name)] || 'application/octet-stream';
  }

  function normalizePath(basePath, target) {
    if (!target) return '';
    if (target.startsWith('/')) return target.slice(1);
    const parts = basePath ? basePath.split('/').filter(Boolean) : [];
    const rel = target.split('/');
    for (const seg of rel) {
      if (!seg || seg === '.') continue;
      if (seg === '..') parts.pop();
      else parts.push(seg);
    }
    return parts.join('/');
  }

  function parseXml(str) {
    return new DOMParser().parseFromString(str, 'application/xml');
  }

  function localName(node) {
    return node ? (node.localName || (node.nodeName || '').split(':').pop()) : '';
  }

  function childByLocal(parent, name) {
    if (!parent || !parent.childNodes) return null;
    for (let i = 0; i < parent.childNodes.length; i++) {
      const n = parent.childNodes[i];
      if (n.nodeType === 1 && localName(n) === name) return n;
    }
    return null;
  }

  function childrenByLocal(parent, name) {
    const out = [];
    if (!parent || !parent.childNodes) return out;
    for (let i = 0; i < parent.childNodes.length; i++) {
      const n = parent.childNodes[i];
      if (n.nodeType === 1 && localName(n) === name) out.push(n);
    }
    return out;
  }

  function descendantsByLocal(root, name) {
    const out = [];
    if (!root) return out;
    const stack = [root];
    while (stack.length) {
      const cur = stack.pop();
      if (cur.nodeType === 1 && cur !== root && localName(cur) === name) out.push(cur);
      if (cur.childNodes) {
        for (let i = cur.childNodes.length - 1; i >= 0; i--) stack.push(cur.childNodes[i]);
      }
    }
    return out;
  }

  function attrLocal(el, name) {
    if (!el || !el.attributes) return '';
    for (let i = 0; i < el.attributes.length; i++) {
      const a = el.attributes[i];
      if (a.name === name || a.localName === name) return a.value;
    }
    return '';
  }

  /* ========================================================================
     Pure-JS ZIP Parser (Central Directory + DecompressionStream)
     ======================================================================== */
  async function unzip(arrayBuffer) {
    const bytes = new Uint8Array(arrayBuffer);
    const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    const decoder = new TextDecoder('utf-8');

    // Locate End of Central Directory (EOCD) signature 0x06054b50
    let eocdOffset = -1;
    const minOff = Math.max(0, bytes.length - 65557);
    for (let i = bytes.length - 22; i >= minOff; i--) {
      if (view.getUint32(i, true) === 0x06054b50) {
        eocdOffset = i;
        break;
      }
    }
    if (eocdOffset === -1) throw new Error('File bukan arsip ZIP/Office yang valid.');

    const totalEntries = view.getUint16(eocdOffset + 10, true);
    let cdOffset = view.getUint32(eocdOffset + 16, true);
    const map = new Map();

    for (let i = 0; i < totalEntries; i++) {
      if (cdOffset + 46 > bytes.length || view.getUint32(cdOffset, true) !== 0x02014b50) break;
      const method = view.getUint16(cdOffset + 10, true);
      const compSize = view.getUint32(cdOffset + 20, true);
      const uncompSize = view.getUint32(cdOffset + 24, true);
      const nameLen = view.getUint16(cdOffset + 28, true);
      const extraLen = view.getUint16(cdOffset + 30, true);
      const commentLen = view.getUint16(cdOffset + 32, true);
      const localHeaderOffset = view.getUint32(cdOffset + 42, true);
      const name = decoder.decode(bytes.subarray(cdOffset + 46, cdOffset + 46 + nameLen));
      cdOffset += 46 + nameLen + extraLen + commentLen;

      if (name.endsWith('/')) continue;

      const entry = {
        name,
        method,
        compressedSize: compSize,
        size: uncompSize,
        async getBytes() {
          if (localHeaderOffset + 30 > bytes.length) throw new Error(`Offset tidak valid: ${name}`);
          const lNameLen = view.getUint16(localHeaderOffset + 26, true);
          const lExtraLen = view.getUint16(localHeaderOffset + 28, true);
          const dataStart = localHeaderOffset + 30 + lNameLen + lExtraLen;
          const compressed = bytes.subarray(dataStart, dataStart + compSize);
          if (method === 0) return compressed.slice();
          if (method === 8) {
            if (typeof DecompressionStream === 'undefined') {
              throw new Error('Browser tidak mendukung dekompresi bawaan (gunakan Chrome/Edge/Firefox terbaru).');
            }
            const ds = new DecompressionStream('deflate-raw');
            const stream = new Blob([compressed]).stream().pipeThrough(ds);
            const buf = await new Response(stream).arrayBuffer();
            return new Uint8Array(buf);
          }
          throw new Error(`Metode kompresi ZIP tidak didukung (${method}).`);
        },
        async getText() {
          const u8 = await this.getBytes();
          return new TextDecoder('utf-8').decode(u8);
        },
        async getBlob(mime) {
          const u8 = await this.getBytes();
          return new Blob([u8], { type: mime || mimeFromName(name) });
        }
      };
      map.set(name, entry);
      map.set(name.toLowerCase(), entry);
    }

    return {
      entries: Array.from(new Set(map.values())),
      get(path) {
        if (!path) return null;
        return map.get(path) || map.get(path.toLowerCase()) || null;
      }
    };
  }

  async function readRels(zip, relsPath, baseDir) {
    const rels = {};
    const entry = zip.get(relsPath);
    if (!entry) return rels;
    const xml = parseXml(await entry.getText());
    const nodes = descendantsByLocal(xml.documentElement, 'Relationship');
    nodes.forEach((n) => {
      const id = n.getAttribute('Id') || '';
      const target = n.getAttribute('Target') || '';
      const mode = n.getAttribute('TargetMode') || '';
      if (id && target) {
        rels[id] = mode === 'External' ? target : normalizePath(baseDir, target);
      }
    });
    return rels;
  }

  /* ========================================================================
     1. PPTX Slide Deck Viewer
     ======================================================================== */
  async function renderPptx(buffer, container, regUrl) {
    const zip = await unzip(buffer);
    const presEntry = zip.get('ppt/presentation.xml');
    if (!presEntry) throw new Error('Struktur PPTX tidak ditemukan.');

    const presXml = parseXml(await presEntry.getText());
    const presRels = await readRels(zip, 'ppt/_rels/presentation.xml.rels', 'ppt');

    // Slide dimensions (EMU)
    const sldSz = childByLocal(presXml.documentElement, 'sldSz');
    const slideW = Number(sldSz && sldSz.getAttribute('cx')) || 9144000;
    const slideH = Number(sldSz && sldSz.getAttribute('cy')) || 6858000;
    const ratioPct = ((slideH / slideW) * 100).toFixed(2);

    // Determine slide order
    const slidePaths = [];
    const sldIdLst = childByLocal(presXml.documentElement, 'sldIdLst');
    if (sldIdLst) {
      childrenByLocal(sldIdLst, 'sldId').forEach((n) => {
        const rid = attrLocal(n, 'id');
        const p = presRels[rid];
        if (p && zip.get(p)) slidePaths.push(p);
      });
    }
    if (!slidePaths.length) {
      zip.entries
        .filter((e) => /^ppt\/slides\/slide\d+\.xml$/i.test(e.name))
        .sort((a, b) => Number(a.name.match(/\d+/)[0]) - Number(b.name.match(/\d+/)[0]))
        .forEach((e) => slidePaths.push(e.name));
    }

    if (!slidePaths.length) {
      container.innerHTML = '<div class="fp-center"><div class="file-preview-fallback"><h4>Presentasi Kosong</h4><p>Tidak ada slide yang ditemukan di dalam file PPTX ini.</p></div></div>';
      return;
    }

    // Parse all slides into HTML snippets
    const slides = [];
    const mediaCache = new Map();
    async function getMediaUrl(path) {
      if (!path) return '';
      if (mediaCache.has(path)) return mediaCache.get(path);
      const ent = zip.get(path);
      if (!ent) return '';
      const blob = await ent.getBlob(mimeFromName(path));
      const u = URL.createObjectURL(blob);
      if (regUrl) regUrl(u);
      mediaCache.set(path, u);
      return u;
    }

    for (let i = 0; i < slidePaths.length; i++) {
      const sPath = slidePaths[i];
      const sFile = sPath.split('/').pop();
      const sDir = sPath.substring(0, sPath.lastIndexOf('/'));
      const rels = await readRels(zip, `${sDir}/_rels/${sFile}.rels`, sDir);
      const xml = parseXml(await zip.get(sPath).getText());
      const cSld = childByLocal(xml.documentElement, 'cSld');
      const spTree = cSld ? childByLocal(cSld, 'spTree') : null;

      // Optional solid background color
      let bgStyle = '#ffffff';
      if (cSld) {
        const bg = childByLocal(cSld, 'bg');
        const solid = bg ? descendantsByLocal(bg, 'solidFill')[0] : null;
        const srgb = solid ? childByLocal(solid, 'srgbClr') : null;
        if (srgb && srgb.getAttribute('val')) bgStyle = `#${srgb.getAttribute('val')}`;
      }

      const elementsHtml = [];
      let textPreview = '';

      if (spTree) {
        for (let k = 0; k < spTree.childNodes.length; k++) {
          const node = spTree.childNodes[k];
          if (node.nodeType !== 1) continue;
          const tag = localName(node);

          // Extract box coordinates if present
          const spPr = childByLocal(node, 'spPr');
          const xfrm = spPr ? childByLocal(spPr, 'xfrm') : (childByLocal(node, 'xfrm'));
          const off = xfrm ? childByLocal(xfrm, 'off') : null;
          const ext = xfrm ? childByLocal(xfrm, 'ext') : null;
          const hasPos = off && ext && Number(ext.getAttribute('cx')) > 0 && Number(ext.getAttribute('cy')) > 0;
          const posStyle = hasPos
            ? `position:absolute;left:${((Number(off.getAttribute('x')) / slideW) * 100).toFixed(2)}%;top:${((Number(off.getAttribute('y')) / slideH) * 100).toFixed(2)}%;width:${((Number(ext.getAttribute('cx')) / slideW) * 100).toFixed(2)}%;height:${((Number(ext.getAttribute('cy')) / slideH) * 100).toFixed(2)}%;`
            : '';

          if (tag === 'pic') {
            const blip = descendantsByLocal(node, 'blip')[0];
            const rid = blip ? attrLocal(blip, 'embed') : '';
            const mUrl = rid ? await getMediaUrl(rels[rid]) : '';
            if (mUrl) {
              elementsHtml.push(`<div class="dv-slide-pic" style="${posStyle}"><img src="${mUrl}" alt=""></div>`);
            }
          } else if (tag === 'graphicFrame') {
            const tbl = descendantsByLocal(node, 'tbl')[0];
            if (tbl) {
              const rows = childrenByLocal(tbl, 'tr').map((tr) => {
                const cells = childrenByLocal(tr, 'tc').map((tc) => {
                  const t = descendantsByLocal(tc, 't').map((x) => x.textContent).join(' ');
                  return `<td>${esc(t)}</td>`;
                }).join('');
                return `<tr>${cells}</tr>`;
              }).join('');
              elementsHtml.push(`<div class="dv-slide-tbl-wrap" style="${posStyle}"><table class="dv-slide-tbl">${rows}</table></div>`);
            }
          } else if (tag === 'sp' || tag === 'grpSp') {
            // Shape background fill (if explicit solidFill)
            let shapeBg = '';
            if (spPr) {
              const sFill = childByLocal(spPr, 'solidFill');
              const srgb = sFill ? childByLocal(sFill, 'srgbClr') : null;
              if (srgb && srgb.getAttribute('val')) shapeBg = `background:#${srgb.getAttribute('val')};`;
            }

            const txBody = childByLocal(node, 'txBody');
            if (txBody) {
              const bodyPr = childByLocal(txBody, 'bodyPr');
              const anchor = bodyPr ? bodyPr.getAttribute('anchor') : '';
              const vAlignCss = hasPos
                ? (anchor === 'b' ? 'display:flex;flex-direction:column;justify-content:flex-end;'
                  : anchor === 't' ? ''
                  : 'display:flex;flex-direction:column;justify-content:center;')
                : '';
              const paras = childrenByLocal(txBody, 'p');
              const pHtml = paras.map((p) => {
                const pPr = childByLocal(p, 'pPr');
                const algn = pPr ? pPr.getAttribute('algn') : '';
                const alignCss = algn === 'ctr' ? 'center' : algn === 'r' ? 'right' : algn === 'just' ? 'justify' : 'left';
                const hasBullet = pPr && childByLocal(pPr, 'buChar');
                const runs = childrenByLocal(p, 'r').map((r) => {
                  const rPr = childByLocal(r, 'rPr');
                  const tNode = childByLocal(r, 't');
                  const txt = tNode ? tNode.textContent : '';
                  if (!txt) return '';
                  let st = '';
                  if (rPr) {
                    if (rPr.getAttribute('b') === '1') st += 'font-weight:700;';
                    if (rPr.getAttribute('i') === '1') st += 'font-style:italic;';
                    if (rPr.getAttribute('u') && rPr.getAttribute('u') !== 'none') st += 'text-decoration:underline;';
                    const sz = Number(rPr.getAttribute('sz'));
                    if (sz > 0) {
                      const px = Math.max(10, Math.min(44, (sz / 100) * 0.92));
                      st += `font-size:clamp(9px, ${(px / 9.2).toFixed(2)}vw, ${px.toFixed(1)}px);`;
                    }
                    const sFill = childByLocal(rPr, 'solidFill');
                    const clr = sFill ? childByLocal(sFill, 'srgbClr') : null;
                    if (clr && clr.getAttribute('val')) st += `color:#${clr.getAttribute('val')};`;
                  }
                  return st ? `<span style="${st}">${esc(txt)}</span>` : esc(txt);
                }).join('');
                if (!runs) return '';
                return `<div class="dv-slide-p" style="text-align:${alignCss};">${hasBullet ? '<span class="dv-bul">•</span> ' : ''}${runs}</div>`;
              }).filter(Boolean).join('');

              if (pHtml) {
                if (!textPreview) textPreview = descendantsByLocal(txBody, 't').map((x) => x.textContent).join(' ').slice(0, 60);
                elementsHtml.push(`<div class="dv-slide-shape" style="${posStyle}${shapeBg}${vAlignCss}">${pHtml}</div>`);
              } else if (shapeBg && hasPos) {
                elementsHtml.push(`<div class="dv-slide-shape-deco" style="${posStyle}${shapeBg}"></div>`);
              }
            } else if (shapeBg && hasPos) {
              elementsHtml.push(`<div class="dv-slide-shape-deco" style="${posStyle}${shapeBg}"></div>`);
            }
          }
        }
      }

      slides.push({
        index: i + 1,
        bg: bgStyle,
        label: textPreview || `Slide ${i + 1}`,
        html: elementsHtml.join('') || '<div class="dv-slide-empty">Slide ini tidak memiliki teks/gambar yang dapat dirender.</div>'
      });
    }

    let current = 0;
    container.innerHTML = `
      <div class="dv-deck">
        <div class="dv-toolbar">
          <div class="dv-tool-group">
            <button type="button" class="btn btn-sm" id="dvPrev">← Sebelumnya</button>
            <select id="dvJump" class="d-pill-select" aria-label="Pilih slide">
              ${slides.map((s, idx) => `<option value="${idx}">Slide ${s.index} / ${slides.length}</option>`).join('')}
            </select>
            <button type="button" class="btn btn-sm btn-primary" id="dvNext">Berikutnya →</button>
          </div>
          <div class="dv-tool-group">
            <span class="dv-hint">Gunakan tombol panah ← → di keyboard</span>
            <button type="button" class="btn btn-sm" id="dvFs">Layar Penuh</button>
          </div>
        </div>
        <div class="dv-stage" id="dvStage">
          <div class="dv-slide-aspect" style="padding-top:${ratioPct}%;">
            <div class="dv-slide-canvas" id="dvCanvas"></div>
          </div>
        </div>
        <div class="dv-thumbs" id="dvThumbs">
          ${slides.map((s, idx) => `<button type="button" class="dv-thumb-pill" data-sidx="${idx}" title="${escAttr(s.label)}">${s.index}</button>`).join('')}
        </div>
      </div>
    `;

    const canvas = container.querySelector('#dvCanvas');
    const prevBtn = container.querySelector('#dvPrev');
    const nextBtn = container.querySelector('#dvNext');
    const jumpSel = container.querySelector('#dvJump');
    const thumbs = container.querySelectorAll('.dv-thumb-pill');
    const stage = container.querySelector('#dvStage');

    function show(idx) {
      current = Math.max(0, Math.min(slides.length - 1, idx));
      const s = slides[current];
      canvas.style.background = s.bg;
      canvas.innerHTML = s.html;
      jumpSel.value = String(current);
      prevBtn.disabled = current === 0;
      nextBtn.disabled = current === slides.length - 1;
      thumbs.forEach((b, bi) => b.classList.toggle('active', bi === current));
    }

    prevBtn.addEventListener('click', () => show(current - 1));
    nextBtn.addEventListener('click', () => show(current + 1));
    jumpSel.addEventListener('change', (e) => show(Number(e.target.value)));
    thumbs.forEach((b) => b.addEventListener('click', () => show(Number(b.dataset.sidx))));
    container.querySelector('#dvFs').addEventListener('click', () => {
      if (stage.requestFullscreen) stage.requestFullscreen().catch(() => {});
    });

    const keyHandler = (e) => {
      if (!document.body.contains(container)) {
        document.removeEventListener('keydown', keyHandler);
        return;
      }
      if (e.key === 'ArrowRight' || e.key === 'PageDown') show(current + 1);
      if (e.key === 'ArrowLeft' || e.key === 'PageUp') show(current - 1);
    };
    document.addEventListener('keydown', keyHandler);
    show(0);
  }

  /* ========================================================================
     2. DOCX Document Reader
     ======================================================================== */
  async function renderDocx(buffer, container, regUrl) {
    const zip = await unzip(buffer);
    const docEntry = zip.get('word/document.xml');
    if (!docEntry) throw new Error('Struktur DOCX tidak ditemukan.');
    const xml = parseXml(await docEntry.getText());
    const rels = await readRels(zip, 'word/_rels/document.xml.rels', 'word');
    const body = childByLocal(xml.documentElement, 'body');
    if (!body) throw new Error('Isi dokumen DOCX kosong.');

    const mediaCache = new Map();
    async function getImgUrl(rid) {
      const path = rels[rid];
      if (!path) return '';
      if (mediaCache.has(path)) return mediaCache.get(path);
      const ent = zip.get(path);
      if (!ent) return '';
      const blob = await ent.getBlob(mimeFromName(path));
      const u = URL.createObjectURL(blob);
      if (regUrl) regUrl(u);
      mediaCache.set(path, u);
      return u;
    }

    async function renderParagraph(p) {
      const pPr = childByLocal(p, 'pPr');
      const pStyle = pPr ? (childByLocal(pPr, 'pStyle') && attrLocal(childByLocal(pPr, 'pStyle'), 'val')) || '' : '';
      const isList = Boolean(pPr && childByLocal(pPr, 'numPr'));
      const jcEl = pPr ? childByLocal(pPr, 'jc') : null;
      const jc = jcEl ? attrLocal(jcEl, 'val') : '';
      const alignCss = jc === 'center' ? 'center' : jc === 'right' ? 'right' : jc === 'both' ? 'justify' : '';

      const parts = [];
      for (let i = 0; i < p.childNodes.length; i++) {
        const ch = p.childNodes[i];
        if (ch.nodeType !== 1) continue;
        const tn = localName(ch);
        if (tn === 'r') {
          const rPr = childByLocal(ch, 'rPr');
          const b = rPr && childByLocal(rPr, 'b');
          const it = rPr && childByLocal(rPr, 'i');
          const u = rPr && childByLocal(rPr, 'u');
          const strike = rPr && childByLocal(rPr, 'strike');
          const clrEl = rPr && childByLocal(rPr, 'color');
          const clr = clrEl ? attrLocal(clrEl, 'val') : '';

          let inner = '';
          for (let j = 0; j < ch.childNodes.length; j++) {
            const sub = ch.childNodes[j];
            if (sub.nodeType !== 1) continue;
            const sn = localName(sub);
            if (sn === 't') inner += esc(sub.textContent);
            else if (sn === 'tab') inner += '&emsp;';
            else if (sn === 'br') inner += '<br>';
            else if (sn === 'drawing' || sn === 'pict') {
              const blip = descendantsByLocal(sub, 'blip')[0];
              const rid = blip ? attrLocal(blip, 'embed') : '';
              if (rid) {
                const url = await getImgUrl(rid);
                if (url) inner += `<img class="dv-doc-img" src="${url}" alt="">`;
              }
            }
          }
          if (!inner) continue;
          let style = '';
          if (clr && clr !== 'auto' && /^[0-9a-f]{6}$/i.test(clr)) style += `color:#${clr};`;
          if (b && attrLocal(b, 'val') !== '0') style += 'font-weight:700;';
          if (it && attrLocal(it, 'val') !== '0') style += 'font-style:italic;';
          if (u && attrLocal(u, 'val') !== 'none') style += 'text-decoration:underline;';
          if (strike && attrLocal(strike, 'val') !== '0') style += 'text-decoration:line-through;';
          parts.push(style ? `<span style="${style}">${inner}</span>` : inner);
        } else if (tn === 'hyperlink') {
          const rid = attrLocal(ch, 'id');
          const href = rid ? rels[rid] : '#';
          const txt = descendantsByLocal(ch, 't').map((x) => x.textContent).join('');
          parts.push(`<a href="${escAttr(href)}" target="_blank" rel="noopener noreferrer" class="dv-doc-link">${esc(txt)}</a>`);
        }
      }

      const content = parts.join('');
      if (!content.trim() && !content.includes('<img')) return '<div class="dv-doc-spacer"></div>';
      const st = alignCss ? ` style="text-align:${alignCss};"` : '';
      if (/^Heading1$/i.test(pStyle) || /^Title$/i.test(pStyle)) return `<h1${st}>${content}</h1>`;
      if (/^Heading2$/i.test(pStyle)) return `<h2${st}>${content}</h2>`;
      if (/^Heading3$/i.test(pStyle)) return `<h3${st}>${content}</h3>`;
      if (/^Heading[4-6]$/i.test(pStyle) || /^Subtitle$/i.test(pStyle)) return `<h4${st}>${content}</h4>`;
      if (isList) return `<div class="dv-doc-li"${st}><span>•</span><div>${content}</div></div>`;
      return `<p${st}>${content}</p>`;
    }

    const blocks = [];
    for (let i = 0; i < body.childNodes.length; i++) {
      const node = body.childNodes[i];
      if (node.nodeType !== 1) continue;
      const tag = localName(node);
      if (tag === 'p') {
        blocks.push(await renderParagraph(node));
      } else if (tag === 'tbl') {
        const rowsHtml = [];
        for (const tr of childrenByLocal(node, 'tr')) {
          const cellsHtml = [];
          for (const tc of childrenByLocal(tr, 'tc')) {
            const pArr = [];
            for (const cp of childrenByLocal(tc, 'p')) pArr.push(await renderParagraph(cp));
            cellsHtml.push(`<td>${pArr.join('')}</td>`);
          }
          rowsHtml.push(`<tr>${cellsHtml.join('')}</tr>`);
        }
        blocks.push(`<div class="dv-doc-tbl-wrap"><table class="dv-doc-tbl">${rowsHtml.join('')}</table></div>`);
      }
    }

    container.innerHTML = `
      <div class="dv-doc-scroll">
        <article class="dv-doc-page">${blocks.join('') || '<p>Dokumen tidak berisi teks.</p>'}</article>
      </div>
    `;
  }

  /* ========================================================================
     3. XLSX Spreadsheet Viewer
     ======================================================================== */
  function colToIndex(ref) {
    const letters = String(ref || '').replace(/[0-9$]/g, '').toUpperCase();
    let idx = 0;
    for (let i = 0; i < letters.length; i++) idx = idx * 26 + (letters.charCodeAt(i) - 64);
    return Math.max(0, idx - 1);
  }
  function indexToCol(idx) {
    let s = '';
    let n = idx + 1;
    while (n > 0) {
      const r = (n - 1) % 26;
      s = String.fromCharCode(65 + r) + s;
      n = Math.floor((n - 1) / 26);
    }
    return s;
  }

  async function renderXlsx(buffer, container) {
    const zip = await unzip(buffer);
    const wbEntry = zip.get('xl/workbook.xml');
    if (!wbEntry) throw new Error('Struktur XLSX tidak ditemukan.');
    const wbXml = parseXml(await wbEntry.getText());
    const wbRels = await readRels(zip, 'xl/_rels/workbook.xml.rels', 'xl');

    // Shared strings
    const shared = [];
    const ssEntry = zip.get('xl/sharedStrings.xml');
    if (ssEntry) {
      const ssXml = parseXml(await ssEntry.getText());
      childrenByLocal(ssXml.documentElement, 'si').forEach((si) => {
        shared.push(descendantsByLocal(si, 't').map((x) => x.textContent).join(''));
      });
    }

    const sheetNodes = descendantsByLocal(wbXml.documentElement, 'sheet');
    const sheets = sheetNodes.map((n, idx) => {
      const rid = attrLocal(n, 'id');
      return {
        name: n.getAttribute('name') || `Sheet ${idx + 1}`,
        path: wbRels[rid] || `xl/worksheets/sheet${idx + 1}.xml`
      };
    }).filter((s) => zip.get(s.path));

    if (!sheets.length) throw new Error('Tidak ada sheet yang ditemukan di file XLSX.');

    container.innerHTML = `
      <div class="dv-sheet-wrap">
        <div class="dv-sheet-tabs" id="dvSheetTabs">
          ${sheets.map((s, idx) => `<button type="button" class="dv-sheet-tab ${idx === 0 ? 'active' : ''}" data-sh="${idx}">${esc(s.name)}</button>`).join('')}
        </div>
        <div class="dv-sheet-scroll" id="dvSheetScroll"></div>
      </div>
    `;

    const scroll = container.querySelector('#dvSheetScroll');
    const tabs = container.querySelectorAll('.dv-sheet-tab');

    async function showSheet(idx) {
      tabs.forEach((t, ti) => t.classList.toggle('active', ti === idx));
      const xml = parseXml(await zip.get(sheets[idx].path).getText());
      const rows = descendantsByLocal(xml.documentElement, 'row');
      if (!rows.length) { scroll.innerHTML = '<div class="todo-empty" style="padding:28px;">Sheet ini kosong.</div>'; return; }

      let maxCol = 0;
      const grid = [];
      const limitRows = Math.min(rows.length, 300);
      for (let r = 0; r < limitRows; r++) {
        const rowNode = rows[r];
        const rNum = Number(rowNode.getAttribute('r')) || (r + 1);
        const cells = {};
        childrenByLocal(rowNode, 'c').forEach((c) => {
          const ref = c.getAttribute('r') || '';
          const ci = ref ? colToIndex(ref) : Object.keys(cells).length;
          if (ci > maxCol) maxCol = ci;
          const t = c.getAttribute('t') || '';
          let val = '';
          if (t === 's') {
            const v = childByLocal(c, 'v');
            val = v ? (shared[Number(v.textContent)] ?? '') : '';
          } else if (t === 'inlineStr') {
            val = descendantsByLocal(c, 't').map((x) => x.textContent).join('');
          } else {
            const v = childByLocal(c, 'v');
            val = v ? v.textContent : '';
          }
          cells[ci] = val;
        });
        grid.push({ rNum, cells });
      }
      maxCol = Math.min(maxCol, 40);
      let head = '<tr><th class="dv-rn"></th>';
      for (let c = 0; c <= maxCol; c++) head += `<th>${indexToCol(c)}</th>`;
      head += '</tr>';
      const bodyRows = grid.map((row) => {
        let tds = `<td class="dv-rn">${row.rNum}</td>`;
        for (let c = 0; c <= maxCol; c++) tds += `<td>${esc(row.cells[c] ?? '')}</td>`;
        return `<tr>${tds}</tr>`;
      }).join('');
      const note = rows.length > limitRows ? `<div class="dv-sheet-note">Menampilkan ${limitRows} baris pertama dari ${rows.length} baris.</div>` : '';
      scroll.innerHTML = `<table class="dv-xlsx-tbl"><thead>${head}</thead><tbody>${bodyRows}</tbody></table>${note}`;
    }

    tabs.forEach((t) => t.addEventListener('click', () => showSheet(Number(t.dataset.sh))));
    await showSheet(0);
  }

  /* ========================================================================
     4. CSV Table Viewer
     ======================================================================== */
  function parseCsv(text) {
    const firstLine = (text.split(/\r?\n/)[0] || '');
    const delim = (firstLine.split(';').length > firstLine.split(',').length) ? ';' : ',';
    const rows = [];
    let row = [];
    let field = '';
    let inQuotes = false;
    for (let i = 0; i < text.length; i++) {
      const ch = text[i];
      if (inQuotes) {
        if (ch === '"' && text[i + 1] === '"') { field += '"'; i++; }
        else if (ch === '"') inQuotes = false;
        else field += ch;
      } else {
        if (ch === '"') inQuotes = true;
        else if (ch === delim) { row.push(field); field = ''; }
        else if (ch === '\r') { /* ignore */ }
        else if (ch === '\n') { row.push(field); rows.push(row); row = []; field = ''; }
        else field += ch;
      }
    }
    if (field.length || row.length) { row.push(field); rows.push(row); }
    return rows.filter((r) => r.some((x) => String(x).trim() !== ''));
  }

  function renderCsv(text, container) {
    const rows = parseCsv(text);
    const maxCols = rows.reduce((m, r) => Math.max(m, r.length), 0);
    const limit = Math.min(rows.length, 300);
    const header = rows[0] || [];
    const tableHtml = `
      <div class="dv-sheet-scroll">
        <table class="dv-xlsx-tbl">
          <thead><tr><th class="dv-rn">#</th>${Array.from({ length: maxCols }, (_, i) => `<th>${esc(header[i] || indexToCol(i))}</th>`).join('')}</tr></thead>
          <tbody>
            ${rows.slice(1, limit).map((r, ri) => `<tr><td class="dv-rn">${ri + 1}</td>${Array.from({ length: maxCols }, (_, c) => `<td>${esc(r[c] ?? '')}</td>`).join('')}</tr>`).join('')}
          </tbody>
        </table>
      </div>
    `;
    container.innerHTML = `
      <div class="dv-sheet-wrap">
        <div class="dv-toolbar">
          <div class="dv-tool-group">
            <button type="button" class="btn btn-sm btn-primary" id="dvCsvTbl">Tampilan Tabel</button>
            <button type="button" class="btn btn-sm" id="dvCsvRaw">Teks Mentah</button>
          </div>
          <span class="dv-hint">${Math.max(0, rows.length - 1)} baris data</span>
        </div>
        <div id="dvCsvHost" style="flex:1; display:flex; flex-direction:column; overflow:auto;">${tableHtml}</div>
      </div>
    `;
    const host = container.querySelector('#dvCsvHost');
    const bTbl = container.querySelector('#dvCsvTbl');
    const bRaw = container.querySelector('#dvCsvRaw');
    bTbl.addEventListener('click', () => {
      bTbl.classList.add('btn-primary'); bRaw.classList.remove('btn-primary');
      host.innerHTML = tableHtml;
    });
    bRaw.addEventListener('click', () => {
      bRaw.classList.add('btn-primary'); bTbl.classList.remove('btn-primary');
      host.innerHTML = `<pre class="file-preview-text"><code>${esc(text)}</code></pre>`;
    });
  }

  /* ========================================================================
     5. Simple Markdown Renderer
     ======================================================================== */
  function mdToHtml(md) {
    let out = esc(md);
    out = out.replace(/```([\s\S]*?)```/g, (_, code) => `<pre class="dv-md-code"><code>${code.trim()}</code></pre>`);
    out = out.replace(/^### (.+)$/gm, '<h3>$1</h3>');
    out = out.replace(/^## (.+)$/gm, '<h2>$1</h2>');
    out = out.replace(/^# (.+)$/gm, '<h1>$1</h1>');
    out = out.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
    out = out.replace(/\*(.+?)\*/g, '<em>$1</em>');
    out = out.replace(/`([^`]+)`/g, '<code>$1</code>');
    out = out.replace(/^\s*[-*] (.+)$/gm, '<div class="dv-doc-li"><span>•</span><div>$1</div></div>');
    out = out.replace(/\n{2,}/g, '</p><p>');
    out = out.replace(/\n/g, '<br>');
    return `<p>${out}</p>`;
  }

  function renderMarkdown(text, container) {
    container.innerHTML = `
      <div class="dv-sheet-wrap">
        <div class="dv-toolbar">
          <div class="dv-tool-group">
            <button type="button" class="btn btn-sm btn-primary" id="dvMdRich">Tampilan Baca</button>
            <button type="button" class="btn btn-sm" id="dvMdRaw">Teks Mentah</button>
          </div>
        </div>
        <div id="dvMdHost" class="dv-doc-scroll"><article class="dv-doc-page">${mdToHtml(text)}</article></div>
      </div>
    `;
    const host = container.querySelector('#dvMdHost');
    const bRich = container.querySelector('#dvMdRich');
    const bRaw = container.querySelector('#dvMdRaw');
    bRich.addEventListener('click', () => {
      bRich.classList.add('btn-primary'); bRaw.classList.remove('btn-primary');
      host.className = 'dv-doc-scroll';
      host.innerHTML = `<article class="dv-doc-page">${mdToHtml(text)}</article>`;
    });
    bRaw.addEventListener('click', () => {
      bRaw.classList.add('btn-primary'); bRich.classList.remove('btn-primary');
      host.className = '';
      host.style.flex = '1';
      host.innerHTML = `<pre class="file-preview-text"><code>${esc(text)}</code></pre>`;
    });
  }

  /* ========================================================================
     6. ZIP Archive Listing Viewer
     ======================================================================== */
  async function renderZipList(buffer, container) {
    const zip = await unzip(buffer);
    const items = zip.entries;
    container.innerHTML = `
      <div class="dv-doc-scroll">
        <div class="dv-doc-page">
          <h2 style="margin-top:0;">Isi Arsip ZIP (${items.length} file)</h2>
          <div class="dv-zip-list">
            ${items.map((e) => `
              <div class="dv-zip-row">
                <span class="file-type-chip ft-doc" style="min-width:44px; font-size:10px; padding:4px 6px;">${esc((extOf(e.name) || 'FILE').toUpperCase().slice(0, 5))}</span>
                <span class="dv-zip-name">${esc(e.name)}</span>
                <span class="dv-zip-size">${esc(formatBytes(e.size))}</span>
              </div>
            `).join('') || '<div class="todo-empty">Arsip ZIP kosong.</div>'}
          </div>
        </div>
      </div>
    `;
  }

  window.DocViewer = {
    renderPptx,
    renderDocx,
    renderXlsx,
    renderCsv,
    renderMarkdown,
    renderZipList,
    extOf,
    formatBytes
  };
})();
