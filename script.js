/* ==========================================================================
   WRITING PORTFOLIO ENGINE (JS)
   Rafiu Moynul - Freshman Composition
   Same DNA + orbit engine as the original portfolio, now driven by content.js
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

    // ----------------------------------------------------------------------
    // 1. Data (from content.js) + helpers
    // ----------------------------------------------------------------------
    const pieces = PORTFOLIO.pieces;
    const N = pieces.length;
    const pad = (n) => String(n).padStart(2, '0');

    // A draft entry is a plain paragraph (string) or an object:
    //   { heading, sub }  section heading (sub = optional goal statement)
    //   { label, text }   labelled paragraph
    //   { score }         a 1-5 score badge
    //   { note }          a small note (e.g. "Next step: ...")
    const entryText = (e) => (typeof e === 'string' ? e : (e.text || e.note || ''));

    const countWords = (entries) =>
        entries.map(entryText).join(' ').split(/\s+/).filter(Boolean).length;

    const readyDrafts = (p) => p.drafts.filter(d => !d.pending);

    // Word count of the latest ready draft of a piece
    function pieceWords(p) {
        const ready = readyDrafts(p);
        if (!ready.length) return 0;
        return countWords(ready[ready.length - 1].paragraphs);
    }

    let activeProjectIdx = 0;
    let syncToken = 0;

    // ----------------------------------------------------------------------
    // 2. Build cards, dots and the header stats from the data
    // ----------------------------------------------------------------------
    const orbitStage = document.getElementById('orbitStage');
    const scrollNav = document.getElementById('scrollNav');

    pieces.forEach((p, i) => {
        const card = document.createElement('article');
        card.className = 'project-card glare-card' + (i === 0 ? ' active' : '');
        card.dataset.index = i;
        card.tabIndex = 0;
        card.setAttribute('role', 'button');
        card.setAttribute('aria-label', `${p.short}: show details`);
        card.innerHTML = `
            <div class="glare-overlay"></div>
            <div class="card-glow-border"></div>
            <div class="card-content">
                <div class="card-header">
                    <span class="proj-num">${pad(i + 1)}</span>
                    <span class="proj-badge"><i class="${p.badge.icon}"></i> ${p.badge.text}</span>
                </div>
                <div class="card-visual">${p.svg}</div>
                <h3 class="card-title">${p.title}</h3>
                <p class="card-tagline">${p.tagline}</p>
                <div class="card-footer">
                    <span class="card-action">VIEW DETAILS <i class="fa-solid fa-arrow-right-long"></i></span>
                </div>
            </div>`;
        orbitStage.appendChild(card);

        const dot = document.createElement('div');
        dot.className = 'nav-dot' + (i === 0 ? ' active' : '');
        dot.dataset.index = i;
        dot.innerHTML = `<span class="dot-tooltip">${pad(i + 1)} ${p.short}</span>`;
        scrollNav.appendChild(dot);
    });

    const projectCards = document.querySelectorAll('.project-card');
    const navDots = document.querySelectorAll('.nav-dot');

    document.getElementById('statPieces').innerText = N;
    document.getElementById('statWords').innerText =
        pieces.reduce((sum, p) => sum + pieceWords(p), 0).toLocaleString('en-US');
    document.getElementById('statEmbeds').innerText = pieces.filter(p => p.embed).length;

    // ----------------------------------------------------------------------
    // 3. Custom Cursor
    // ----------------------------------------------------------------------
    const cursorDot = document.getElementById('customCursor');
    const cursorGlow = document.getElementById('customCursorGlow');

    let cursorX = 0, cursorY = 0;
    let glowX = 0, glowY = 0;

    document.addEventListener('mousemove', (e) => {
        cursorX = e.clientX;
        cursorY = e.clientY;
        cursorDot.style.left = `${cursorX}px`;
        cursorDot.style.top = `${cursorY}px`;
    });

    function animateCursor() {
        glowX += (cursorX - glowX) * 0.15;
        glowY += (cursorY - glowY) * 0.15;
        cursorGlow.style.left = `${glowX}px`;
        cursorGlow.style.top = `${glowY}px`;
        requestAnimationFrame(animateCursor);
    }
    animateCursor();

    // Delegated hover state so dynamically built buttons work too
    const CLICKABLE = 'a, button, .project-card, .nav-dot, .tab-btn, .reader-tab, input, textarea';
    document.addEventListener('mouseover', (e) => {
        document.body.classList.toggle('hovering-clickable', !!e.target.closest(CLICKABLE));
    });
    document.addEventListener('mouseleave', () => {
        document.body.classList.remove('hovering-clickable');
    });

    // ----------------------------------------------------------------------
    // 4. Loader
    // ----------------------------------------------------------------------
    const loaderOverlay = document.getElementById('loaderOverlay');
    const loaderBar = document.getElementById('loaderBar');
    const loaderPercentage = document.getElementById('loaderPercentage');

    let loadProgress = 0;

    function updateLoader() {
        loadProgress += Math.floor(Math.random() * 12) + 3;

        if (loadProgress >= 100) {
            loadProgress = 100;
            loaderBar.style.width = '100%';
            loaderPercentage.innerText = '100%';

            setTimeout(() => {
                loaderOverlay.classList.add('fade-out');
                document.body.classList.remove('loading');
                initScrollDependentTransforms();
            }, 600);
        } else {
            loaderBar.style.width = `${loadProgress}%`;
            loaderPercentage.innerText = `${loadProgress}%`;
            setTimeout(updateLoader, Math.random() * 80 + 30);
        }
    }
    updateLoader();

    // ----------------------------------------------------------------------
    // 5. Interactive canvas 3D DNA Helix Engine (unchanged)
    // ----------------------------------------------------------------------
    const dnaCanvas = document.getElementById('dnaCanvas');
    const dnaCtx = dnaCanvas.getContext('2d');

    let canvasW = 0;
    let canvasH = 0;

    function resizeDnaCanvas() {
        const rect = dnaCanvas.parentElement.getBoundingClientRect();
        canvasW = rect.width;
        canvasH = rect.height;

        const dpr = window.devicePixelRatio || 1;
        dnaCanvas.width = canvasW * dpr;
        dnaCanvas.height = canvasH * dpr;
        dnaCtx.scale(dpr, dpr);
    }
    resizeDnaCanvas();
    window.addEventListener('resize', () => {
        resizeDnaCanvas();
        resizeOrbitStage();
    });

    class DnaParticle {
        constructor() {
            this.reset();
            this.y = Math.random() * canvasH;
        }

        reset() {
            this.orbitRadius = Math.random() * 70 + 40;
            this.phase = Math.random() * Math.PI * 2;
            this.speed = Math.random() * 0.005 + 0.002;
            this.y = -20;
            this.ySpeed = Math.random() * 0.4 + 0.2;
            this.size = Math.random() * 1.5 + 0.5;
            this.opacity = Math.random() * 0.5 + 0.25;
            this.color = Math.random() > 0.5 ? 'cyan' : 'magenta';
        }

        update(scrollAngle) {
            this.y += this.ySpeed;
            this.phase += this.speed;

            const angle = this.phase + scrollAngle;
            this.x = canvasW / 2 + Math.cos(angle) * this.orbitRadius;
            this.z = Math.sin(angle) * this.orbitRadius;

            if (this.y > canvasH + 20) {
                this.reset();
            }
        }
    }

    const particlePool = Array.from({ length: 45 }, () => new DnaParticle());

    let targetScrollRatio = 0;
    let currentScrollRatio = 0;

    const initialScrollMax = document.documentElement.scrollHeight - window.innerHeight;
    targetScrollRatio = initialScrollMax > 0 ? window.scrollY / initialScrollMax : 0;
    currentScrollRatio = targetScrollRatio;

    window.addEventListener('scroll', () => {
        const scrollMax = document.documentElement.scrollHeight - window.innerHeight;
        targetScrollRatio = scrollMax > 0 ? window.scrollY / scrollMax : 0;
    });

    let lastTime = 0;
    function renderDna(time) {
        lastTime = time;

        currentScrollRatio += (targetScrollRatio - currentScrollRatio) * 0.08;
        if (Math.abs(targetScrollRatio - currentScrollRatio) < 0.0001) {
            currentScrollRatio = targetScrollRatio;
        }

        dnaCtx.clearRect(0, 0, canvasW, canvasH);

        const scrollAngle = currentScrollRatio * Math.PI * 2 * 3.5;
        const autoAngle = time * 0.00035;
        const baseAngle = scrollAngle + autoAngle;

        lerpCardTilts();
        updateOrbitTransitions(currentScrollRatio);

        const nodeCount = 38;
        const spacing = (canvasH - 80) / nodeCount;
        const helixRadius = Math.min(canvasW * 0.16, 75);

        const renderQueue = [];

        particlePool.forEach(p => {
            p.update(baseAngle * 0.5);
            renderQueue.push({
                type: 'particle',
                x: p.x, y: p.y, z: p.z,
                size: p.size, opacity: p.opacity, color: p.color
            });
        });

        for (let i = 0; i < nodeCount; i++) {
            const nodeY = 40 + i * spacing;
            const twistPhase = i * 0.22;
            const angleA = baseAngle + twistPhase;
            const angleB = baseAngle + twistPhase + Math.PI;

            const xA = canvasW / 2 + Math.cos(angleA) * helixRadius;
            const zA = Math.sin(angleA) * helixRadius;
            const xB = canvasW / 2 + Math.cos(angleB) * helixRadius;
            const zB = Math.sin(angleB) * helixRadius;

            renderQueue.push({ type: 'rung', x1: xA, x2: xB, y: nodeY, z: (zA + zB) / 2 });
            renderQueue.push({ type: 'node', x: xA, y: nodeY, z: zA, color: 'cyan' });
            renderQueue.push({ type: 'node', x: xB, y: nodeY, z: zB, color: 'magenta' });
        }

        renderQueue.sort((a, b) => a.z - b.z);

        renderQueue.forEach(item => {
            const normalizedZ = (item.z + helixRadius) / (2 * helixRadius || 1);

            if (item.type === 'node') {
                const nodeSize = 4.5 + normalizedZ * 5.5;
                const nodeOpacity = 0.2 + normalizedZ * 0.8;

                dnaCtx.beginPath();
                dnaCtx.arc(item.x, item.y, nodeSize * (item.z > 0 ? 2.5 : 1.5), 0, Math.PI * 2);
                dnaCtx.fillStyle = item.color === 'cyan'
                    ? `rgba(0, 242, 254, ${nodeOpacity * 0.25})`
                    : `rgba(243, 85, 218, ${nodeOpacity * 0.25})`;
                dnaCtx.fill();

                dnaCtx.beginPath();
                dnaCtx.arc(item.x, item.y, nodeSize, 0, Math.PI * 2);
                dnaCtx.fillStyle = item.color === 'cyan'
                    ? `rgba(0, 242, 254, ${nodeOpacity})`
                    : `rgba(243, 85, 218, ${nodeOpacity})`;
                dnaCtx.fill();

                if (item.z > 0) {
                    dnaCtx.beginPath();
                    dnaCtx.arc(item.x, item.y, nodeSize * 0.4, 0, Math.PI * 2);
                    dnaCtx.fillStyle = `rgba(255, 255, 255, ${nodeOpacity * 0.9})`;
                    dnaCtx.fill();
                }

            } else if (item.type === 'rung') {
                const rungOpacity = 0.08 + normalizedZ * 0.42;
                const midX = (item.x1 + item.x2) / 2;
                dnaCtx.lineWidth = 1 + normalizedZ * 1.5;

                dnaCtx.beginPath();
                dnaCtx.moveTo(item.x1, item.y);
                dnaCtx.lineTo(midX + 0.5, item.y);
                dnaCtx.strokeStyle = `rgba(0, 242, 254, ${rungOpacity})`;
                dnaCtx.stroke();

                dnaCtx.beginPath();
                dnaCtx.moveTo(midX - 0.5, item.y);
                dnaCtx.lineTo(item.x2, item.y);
                dnaCtx.strokeStyle = `rgba(243, 85, 218, ${rungOpacity})`;
                dnaCtx.stroke();

            } else if (item.type === 'particle') {
                const size = item.size * (0.8 + normalizedZ * 0.4);
                dnaCtx.beginPath();
                dnaCtx.arc(item.x, item.y, size, 0, Math.PI * 2);
                dnaCtx.fillStyle = item.color === 'cyan'
                    ? `rgba(0, 242, 254, ${item.opacity})`
                    : `rgba(243, 85, 218, ${item.opacity})`;
                dnaCtx.fill();
            }
        });

        requestAnimationFrame(renderDna);
    }
    requestAnimationFrame(renderDna);

    // ----------------------------------------------------------------------
    // 6. 3D CSS Orbital Cards (works for any number of cards)
    // ----------------------------------------------------------------------
    let orbitRadius = 0;

    function resizeOrbitStage() {
        if (window.innerWidth >= 1024) {
            orbitRadius = Math.min(window.innerWidth * 0.13, 220) + 140;
        } else {
            orbitRadius = 0;
            projectCards.forEach(card => {
                card.style.transform = '';
                card.style.opacity = '';
            });
        }
    }
    resizeOrbitStage();

    function initScrollDependentTransforms() {
        updateOrbitTransitions(currentScrollRatio);
    }

    function updateOrbitTransitions(scrollRatio) {
        if (window.innerWidth < 1024) {
            return;
        }

        // Cards span (N-1)/N of a full circle so scroll 0..1 lines up
        // card 1..N with the front of the orbit.
        const baseOrbitAngle = scrollRatio * Math.PI * 2 * ((N - 1) / N);

        let closestCardIdx = 0;
        let highestZ = -Infinity;

        projectCards.forEach((card, i) => {
            const cardAngle = -baseOrbitAngle + (i * Math.PI * 2 / N);

            const x = Math.sin(cardAngle) * orbitRadius;
            const z = Math.cos(cardAngle) * orbitRadius;

            const spacingY = 120;
            const y = (i - scrollRatio * (N - 1)) * spacingY;

            const rotationY = -cardAngle * (180 / Math.PI);

            const normalizedZ = (z + orbitRadius) / (2 * orbitRadius || 1);
            const scale = 0.65 + normalizedZ * 0.35;
            const opacity = 0.2 + normalizedZ * 0.8;

            const baseTransform = `translate3d(${x}px, ${y}px, ${z}px) rotateY(${rotationY}deg) scale(${scale})`;
            card.dataset.baseTransform = baseTransform;

            const tiltX = parseFloat(card.dataset.tiltX || 0);
            const tiltY = parseFloat(card.dataset.tiltY || 0);
            card.style.transform = `${baseTransform} rotateX(${tiltX}deg) rotateY(${tiltY}deg)`;
            card.style.opacity = opacity;

            if (z > highestZ) {
                highestZ = z;
                closestCardIdx = i;
            }
        });

        if (closestCardIdx !== activeProjectIdx) {
            syncActiveProject(closestCardIdx);
        }
    }

    // ----------------------------------------------------------------------
    // 7. Detail panel + skills sync
    // ----------------------------------------------------------------------
    const activeProjectIndexEl = document.getElementById('activeProjectIndex');
    const projectDetailsEl = document.getElementById('projectDetails');
    const projTitleEl = document.getElementById('projTitle');
    const projStatusEl = document.getElementById('projStatus');
    const projLatencyEl = document.getElementById('projLatency');
    const projDescEl = document.getElementById('projDesc');
    const specTypeEl = document.getElementById('specType');
    const specDraftsEl = document.getElementById('specDrafts');
    const specWordsEl = document.getElementById('specWords');
    const projAboutTextEl = document.getElementById('projAboutText');
    const projTechTagsEl = document.getElementById('projTechTags');
    const projFeaturesEl = document.getElementById('projFeatures');
    const projActionsEl = document.getElementById('projActions');

    // Scramble text effect
    function decryptText(element, targetText, duration = 400) {
        const chars = '!@#$%^&*()_+{}:"<>?|[];\',./~`0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';
        let frame = 0;
        const totalFrames = Math.floor(duration / 16);

        if (element._decryptInterval) {
            clearInterval(element._decryptInterval);
        }

        element._decryptInterval = setInterval(() => {
            let currentText = '';
            for (let i = 0; i < targetText.length; i++) {
                if (targetText[i] === ' ') {
                    currentText += ' ';
                    continue;
                }
                if (frame / totalFrames > i / targetText.length) {
                    currentText += targetText[i];
                } else {
                    currentText += chars[Math.floor(Math.random() * chars.length)];
                }
            }

            element.innerText = currentText;

            if (frame >= totalFrames) {
                element.innerText = targetText;
                clearInterval(element._decryptInterval);
            }
            frame++;
        }, 16);
    }

    function renderActions(p) {
        const buttons = [];

        if (p.embed) {
            buttons.push(`
                <button class="btn btn-primary" type="button" data-open="embed">
                    <span class="btn-glow"></span>
                    <i class="fa-solid fa-play"></i> LAUNCH PRESENTATION
                </button>`);
            buttons.push(`
                <a class="btn btn-secondary" href="${p.embed.url}" target="_blank" rel="noopener">
                    <i class="fa-solid fa-arrow-up-right-from-square"></i> OPEN IN NEW TAB
                </a>`);
        } else {
            const lastIdx = p.drafts.length - 1;
            p.drafts.forEach((d, di) => {
                const isPrimary = di === lastIdx;
                buttons.push(`
                    <button class="btn ${isPrimary ? 'btn-primary' : 'btn-secondary'}" type="button" data-draft="${di}">
                        ${isPrimary ? '<span class="btn-glow"></span>' : ''}
                        <i class="fa-solid fa-book-open"></i> READ ${d.btn}
                    </button>`);
            });
        }
        projActionsEl.innerHTML = buttons.join('');
    }

    function syncActiveProject(index) {
        activeProjectIdx = index;
        const token = ++syncToken;

        projectCards.forEach((card, idx) => card.classList.toggle('active', idx === index));
        navDots.forEach((dot, idx) => dot.classList.toggle('active', idx === index));

        projectDetailsEl.classList.add('switching');

        setTimeout(() => {
            if (token !== syncToken) return; // a newer selection took over

            const p = pieces[index];
            const ready = readyDrafts(p);

            activeProjectIndexEl.innerText = `PIECE // ${pad(index + 1)}`;

            decryptText(projTitleEl, p.title, 500);
            decryptText(projStatusEl, p.status, 350);
            decryptText(specTypeEl, p.type, 400);

            const draftsText = p.embed ? 'LIVE' : `${ready.length}/${p.drafts.length}`;
            const wordsText = p.embed ? '—' : (pieceWords(p) ? pieceWords(p).toLocaleString('en-US') : '—');
            decryptText(specDraftsEl, draftsText, 400);
            decryptText(specWordsEl, wordsText, 400);

            projLatencyEl.innerHTML = `<i class="fa-solid fa-file-lines"></i> ${p.info}`;
            projDescEl.innerText = p.desc;
            projAboutTextEl.innerText = p.about;

            projTechTagsEl.innerHTML = p.skills.map(t => `<span class="tech-tag">${t}</span>`).join('');
            projFeaturesEl.innerHTML = p.highlights.map(f => `<li>${f}</li>`).join('');

            renderActions(p);
            highlightTechMatrix(p.skillKeys);

            projectDetailsEl.classList.remove('switching');
        }, 300);
    }

    function highlightTechMatrix(skills) {
        document.querySelectorAll('.skill-chip').forEach(chip => {
            chip.classList.toggle('highlight-tech', skills.includes(chip.getAttribute('data-skill')));
        });
    }

    // Initial state
    setTimeout(() => {
        activeProjectIdx = -1; // force first sync to run
        syncActiveProject(0);
    }, 100);

    // ----------------------------------------------------------------------
    // 8. Glare & 3D tilt on cards
    // ----------------------------------------------------------------------
    projectCards.forEach(card => {
        card.dataset.tiltX = '0';
        card.dataset.tiltY = '0';
        card.dataset.targetTiltX = '0';
        card.dataset.targetTiltY = '0';

        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);

            const cx = rect.width / 2;
            const cy = rect.height / 2;
            card.dataset.targetTiltX = ((cy - y) / cy * 10).toFixed(3);
            card.dataset.targetTiltY = ((x - cx) / cx * 10).toFixed(3);
        });

        card.addEventListener('mouseleave', () => {
            card.dataset.targetTiltX = '0';
            card.dataset.targetTiltY = '0';
            card.style.setProperty('--mouse-x', '50%');
            card.style.setProperty('--mouse-y', '50%');
        });
    });

    function lerpCardTilts() {
        projectCards.forEach(card => {
            const tx = parseFloat(card.dataset.targetTiltX || 0);
            const ty = parseFloat(card.dataset.targetTiltY || 0);
            const cx = parseFloat(card.dataset.tiltX || 0);
            const cy = parseFloat(card.dataset.tiltY || 0);
            card.dataset.tiltX = (cx + (tx - cx) * 0.12).toFixed(4);
            card.dataset.tiltY = (cy + (ty - cy) * 0.12).toFixed(4);
        });
    }

    // ----------------------------------------------------------------------
    // 9. Tabs, navigation and card selection
    // ----------------------------------------------------------------------
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabPanes = document.querySelectorAll('.tab-pane');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const tabTarget = btn.getAttribute('data-tab');
            tabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            tabPanes.forEach(pane => {
                pane.classList.toggle('active', pane.id === `tab-${tabTarget}`);
            });
        });
    });

    const navItems = document.querySelectorAll('.nav-item');
    const panels = {
        projects: document.getElementById('projects-panel'),
        skills: document.getElementById('skills-panel')
    };

    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const target = item.getAttribute('data-target');

            navItems.forEach(n => n.classList.remove('active'));
            item.classList.add('active');

            Object.keys(panels).forEach(key => {
                panels[key].classList.toggle('hide-panel', key !== target);
            });

            if (target === 'projects') {
                scrollToProject(activeProjectIdx);
            }
        });
    });

    function scrollToProject(index) {
        if (window.innerWidth < 1024) {
            if (index !== activeProjectIdx) syncActiveProject(index);
            return;
        }
        const scrollMax = document.documentElement.scrollHeight - window.innerHeight;
        const targetScroll = (index / (N - 1)) * scrollMax;
        window.scrollTo({ top: targetScroll, behavior: 'smooth' });
    }

    navDots.forEach(dot => {
        dot.addEventListener('click', () => {
            scrollToProject(parseInt(dot.getAttribute('data-index')));
        });
    });

    projectCards.forEach(card => {
        const choose = (e) => {
            const index = parseInt(card.getAttribute('data-index'));
            if (!card.classList.contains('active')) {
                e.preventDefault();
                scrollToProject(index);
            }
        };
        card.addEventListener('click', choose);
        card.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') choose(e);
        });
    });

    // ----------------------------------------------------------------------
    // 10. Reader (full piece / embedded presentation)
    // ----------------------------------------------------------------------
    const readerEl = document.getElementById('reader');
    const readerBody = document.getElementById('readerBody');
    const readerTabs = document.getElementById('readerTabs');
    const readerTag = document.getElementById('readerTag');
    const readerTitle = document.getElementById('readerTitle');
    const readerExternal = document.getElementById('readerExternal');
    const readerClose = document.getElementById('readerClose');

    let readerPiece = null;
    let readerDraft = 0;
    let lastFocus = null;

    function renderReaderBody() {
        const p = readerPiece;
        readerBody.innerHTML = '';
        readerBody.scrollTop = 0;
        readerBody.classList.toggle('embed', !!p.embed);

        if (p.embed) {
            const frame = document.createElement('iframe');
            frame.className = 'reader-frame';
            frame.src = p.embed.url;
            frame.title = p.embed.title;
            frame.allowFullscreen = true;
            frame.setAttribute('allow', 'fullscreen; autoplay; clipboard-write');
            readerBody.appendChild(frame);
            return;
        }

        const d = p.drafts[readerDraft];

        if (d.pending) {
            const box = document.createElement('div');
            box.className = 'reader-pending';
            box.innerHTML = `
                <i class="fa-solid fa-hourglass-half"></i>
                <h3>This draft hasn’t been added yet</h3>
                <p>To add it, open <code>content.js</code>, find “${p.short}”, and replace the <code>pending: true</code> entry for <strong>${d.label.toLowerCase()}</strong> with the text of the draft.</p>`;
            readerBody.appendChild(box);
            return;
        }

        const paper = document.createElement('article');
        paper.className = 'reader-paper';

        if (d.byline && d.byline.length) {
            const by = document.createElement('div');
            by.className = 'reader-byline';
            d.byline.forEach(line => {
                const span = document.createElement('span');
                span.textContent = line;
                by.appendChild(span);
            });
            paper.appendChild(by);
        }

        if (d.docTitle) {
            const h = document.createElement('h3');
            h.className = 'reader-doc-title';
            h.textContent = d.docTitle;
            paper.appendChild(h);
        }

        d.paragraphs.forEach(entry => {
            if (typeof entry === 'string') {
                const para = document.createElement('p');
                para.textContent = entry;
                paper.appendChild(para);
                return;
            }

            if (entry.heading) {
                const h = document.createElement('h4');
                h.className = 'reader-heading';
                h.textContent = entry.heading;
                paper.appendChild(h);
                if (entry.sub) {
                    const sub = document.createElement('p');
                    sub.className = 'reader-goal';
                    sub.textContent = entry.sub;
                    paper.appendChild(sub);
                }
            } else if (entry.label) {
                const label = document.createElement('div');
                label.className = 'reader-label';
                label.textContent = entry.label;
                paper.appendChild(label);
                const para = document.createElement('p');
                para.className = 'no-indent';
                para.textContent = entry.text;
                paper.appendChild(para);
            } else if (entry.score !== undefined) {
                const badge = document.createElement('div');
                badge.className = 'reader-score';
                badge.innerHTML = `<span>MY SCORE</span><strong>${entry.score}</strong><span>/ 5</span>`;
                paper.appendChild(badge);
            } else if (entry.note) {
                const note = document.createElement('p');
                note.className = 'reader-note no-indent';
                note.textContent = entry.note;
                paper.appendChild(note);
            }
        });

        const foot = document.createElement('div');
        foot.className = 'reader-foot';
        foot.textContent = `${countWords(d.paragraphs).toLocaleString('en-US')} words`;
        paper.appendChild(foot);

        readerBody.appendChild(paper);
    }

    function renderReaderTabs() {
        const p = readerPiece;
        readerTabs.innerHTML = '';
        if (p.embed || p.drafts.length < 2) return;

        p.drafts.forEach((d, di) => {
            const b = document.createElement('button');
            b.type = 'button';
            b.className = 'reader-tab' + (di === readerDraft ? ' active' : '');
            b.textContent = d.label;
            b.addEventListener('click', () => {
                readerDraft = di;
                renderReaderTabs();
                renderReaderBody();
            });
            readerTabs.appendChild(b);
        });
    }

    function openReader(pieceIdx, draftIdx = 0) {
        readerPiece = pieces[pieceIdx];
        readerDraft = draftIdx;
        lastFocus = document.activeElement;

        readerTag.textContent = readerPiece.badge.text;
        readerTitle.textContent = readerPiece.embed ? readerPiece.embed.title : readerPiece.short;

        if (readerPiece.embed) {
            readerExternal.href = readerPiece.embed.url;
            readerExternal.hidden = false;
        } else {
            readerExternal.hidden = true;
        }

        renderReaderTabs();
        renderReaderBody();

        document.body.classList.add('reader-open');
        document.documentElement.style.overflow = 'hidden';
        readerEl.classList.add('open');
        readerEl.setAttribute('aria-hidden', 'false');
        readerClose.focus();
    }

    function closeReader() {
        readerEl.classList.remove('open');
        readerEl.setAttribute('aria-hidden', 'true');
        document.body.classList.remove('reader-open');
        document.documentElement.style.overflow = '';

        // Stop the embedded presentation so it doesn't keep running
        setTimeout(() => {
            if (!readerEl.classList.contains('open')) readerBody.innerHTML = '';
        }, 400);

        if (lastFocus && lastFocus.focus) lastFocus.focus();
    }

    readerClose.addEventListener('click', closeReader);
    readerEl.addEventListener('click', (e) => {
        if (e.target === readerEl) closeReader();
    });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && readerEl.classList.contains('open')) closeReader();
    });

    projActionsEl.addEventListener('click', (e) => {
        const btn = e.target.closest('button');
        if (!btn) return;
        if (btn.dataset.open === 'embed') {
            openReader(activeProjectIdx, 0);
        } else if (btn.dataset.draft !== undefined) {
            openReader(activeProjectIdx, parseInt(btn.dataset.draft));
        }
    });

    // ----------------------------------------------------------------------
    // 11. Clock
    // ----------------------------------------------------------------------
    const systemTimeEl = document.getElementById('systemTime');

    function updateClock() {
        const now = new Date();
        const hrs = String(now.getUTCHours()).padStart(2, '0');
        const mins = String(now.getUTCMinutes()).padStart(2, '0');
        const secs = String(now.getUTCSeconds()).padStart(2, '0');
        systemTimeEl.innerText = `${hrs}:${mins}:${secs} UTC`;
    }
    updateClock();
    setInterval(updateClock, 1000);

});