'use strict';
async function minesMatch(diff) {
    FX.reset();
    const { cols, rows, mines: minesCount } = diff;
    const cs = Math.min(46, Math.floor((W - 44) / cols), Math.floor((H - 165) / rows));
    let grid = Array.from({length: rows}, () => Array.from({length: cols}, () => ({ m: false, r: false, f: false, adj: 0 })));
    let firstClick = true, over = false, win = false, left = cols*rows - minesCount;
    let flagTool = false, flagsCount = 0, startedAt = 0, elapsedSec = 0, pendingTouch = null;

    const placeMines = (ex, ey) => {
        let placed = 0;
        while(placed < minesCount) {
            let x = rnd(0, cols)|0, y = rnd(0, rows)|0;
            if(!grid[y][x].m && (Math.abs(x-ex)>1 || Math.abs(y-ey)>1)) { grid[y][x].m = true; placed++; }
        }
        for(let r=0; r<rows; r++) for(let c=0; c<cols; c++) {
            if(grid[r][c].m) continue;
            let a = 0;
            for(let dr=-1; dr<=1; dr++) for(let dc=-1; dc<=1; dc++) {
                if(r+dr>=0 && r+dr<rows && c+dc>=0 && c+dc<cols && grid[r+dr][c+dc].m) a++;
            }
            grid[r][c].adj = a;
        }
        startedAt = now();
    };

    const reveal = (r, c) => {
        if(r<0 || r>=rows || c<0 || c>=cols || grid[r][c].r || grid[r][c].f) return;
        grid[r][c].r = true; left--; sfx('beep');
        if(grid[r][c].m) { over = true; sfx('boom'); FX.shake = 15; return; }
        if(grid[r][c].adj === 0) {
            for(let dr=-1; dr<=1; dr++) for(let dc=-1; dc<=1; dc++) reveal(r+dr, c+dc);
        }
    };

    const toggleFlag = cell => {
        if(cell.r) return;
        cell.f = !cell.f;
        flagsCount += cell.f ? 1 : -1;
        sfx('coin');
    };

    const chordReveal = (r, c) => {
        const cell = grid[r][c];
        if (!cell.r || cell.adj <= 0) return;
        let adjFlags = 0;
        for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) {
            const nr = r + dr, nc = c + dc;
            if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && grid[nr][nc].f) adjFlags++;
        }
        if (adjFlags !== cell.adj) return;
        for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) {
            const nr = r + dr, nc = c + dc;
            if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && !grid[nr][nc].f && !grid[nr][nc].r) {
                reveal(nr, nc);
            }
        }
        if (!over && left === 0) { win = true; sfx('bonus'); }
    };

    const toggleBtn = [W/2 - 108, 62, 216, 30];
    const drawBg = () => {
        backdrop();
        text(`САПЁР · ${diff.label}`, W/2, 32, { size: 30, bold: true, color: [100, 200, 255] });
        chip(24, 22, `💣 ${minesCount - flagsCount}`, GOLD, 'left');
        chip(W - 24, 22, `⏱ ${elapsedSec}с`, LIME, 'right');
        const activeFlag = flagTool || held.has('Space');
        panel(...toggleBtn, { fill: activeFlag ? '#2b2416' : '#182032', stroke: activeFlag ? css(GOLD, .8) : css(LIME, .45), r: 15 });
        text(activeFlag ? 'Режим: 🚩 Флаг' : 'Режим: ⛏ Копать', W/2, toggleBtn[1] + 15, { size: 14, bold: true, color: activeFlag ? GOLD : INK });
    };

    if (!await countdown(drawBg)) return 'menu';

    const ox = (W - cols*cs)/2, oy = 112;
    const colors = [null, [21, 80, 153], [33, 98, 47], [168, 47, 54], [113, 64, 130], [112, 80, 18], [132, 63, 25], [52, 73, 94], [25, 50, 34]];

    let lastBoard;
    for (;;) {
        const t = now(), { keys, clicks, rclicks } = pump();
        for (const e of keys) {
            if (is(e, 'Escape')) return 'menu';
            if (is(e, 'KeyF')) flagTool = !flagTool;
        }
        if (!firstClick && !over && !win) elapsedSec = Math.floor((t - startedAt) / 1000);

        let flagMode = flagTool || held.has('Space');

        const activateCell = (gx, gy, cPos) => {
            if(gx < 0 || gx >= cols || gy < 0 || gy >= rows) return;
            let cell = grid[gy][gx];
            if(cell.r) { chordReveal(gy, gx); }
            else if(flagMode) { toggleFlag(cell); haptic(10); }
            else if(!cell.f) {
                if(firstClick) { placeMines(gx, gy); firstClick = false; }
                if(cell.m) { cell.r = true; over = true; sfx('boom'); haptic([22, 30, 22]); FX.shake = 15; burst(cPos.x, cPos.y, RED, 30); }
                else { reveal(gy, gx); if(!over && left === 0) { win = true; sfx('bonus'); } }
            }
        };

        if(!over && !win) {
            for(const rc of rclicks) {
                const gx = Math.floor((rc.x - ox)/cs), gy = Math.floor((rc.y - oy)/cs);
                if(gx>=0 && gx<cols && gy>=0 && gy<rows) toggleFlag(grid[gy][gx]);
            }
            for(const c of clicks) {
                if(inRect(c, toggleBtn)) { flagTool = !flagTool; sfx('beep'); haptic(8); continue; }
                let gx = Math.floor((c.x - ox)/cs), gy = Math.floor((c.y - oy)/cs);
                if(gx>=0 && gx<cols && gy>=0 && gy<rows) {
                    if (mouse.touch && !grid[gy][gx].r) {
                        pendingTouch = { gx, gy, start: performance.now(), pos: c, flagged: false };
                    } else {
                        activateCell(gx, gy, c);
                    }
                }
            }
            if (pendingTouch) {
                const curGx = Math.floor((mouse.x - ox) / cs), curGy = Math.floor((mouse.y - oy) / cs);
                if (mouse.down) {
                    if (Math.abs(curGx - pendingTouch.gx) > 0 || Math.abs(curGy - pendingTouch.gy) > 0) {
                        pendingTouch = null;
                    } else if (!pendingTouch.flagged && performance.now() - pendingTouch.start >= 280) {
                        toggleFlag(grid[pendingTouch.gy][pendingTouch.gx]);
                        haptic(16);
                        pendingTouch.flagged = true;
                        lastBoard = undefined;
                    }
                } else {
                    if (!pendingTouch.flagged) {
                        activateCell(pendingTouch.gx, pendingTouch.gy, pendingTouch.pos);
                        lastBoard = undefined;
                    }
                    pendingTouch = null;
                }
            }
        }

        const hoverX = Math.floor((mouse.x - ox) / cs), hoverY = Math.floor((mouse.y - oy) / cs);
        const hover = hoverX >= 0 && hoverX < cols && hoverY >= 0 && hoverY < rows ? hoverY * cols + hoverX : -1;
        const stamp = [canvasRevision, hover, elapsedSec, flagTool ? 1 : 0, held.has('Space') ? 1 : 0, flagsCount].join('|');
        if (stamp === lastBoard && !clicks.length && !rclicks.length && !pendingTouch && !FX.p.length) { await present(); continue; }
        lastBoard = stamp;
        drawBg();

        panel(ox - 6, oy - 6, cols*cs + 12, rows*cs + 12, { fill: '#121622', r: 10, stroke: 'rgba(255,255,255,0.1)' });

        for(let r=0; r<rows; r++) for(let c=0; c<cols; c++) {
            let x = ox + c*cs, y = oy + r*cs, cell = grid[r][c];
            if(cell.r) {
                panel(x+1, y+1, cs-2, cs-2, { fill: cell.m ? '#4c1d28' : '#dce3f0', r: 6 });
                if(cell.m) { text('💣', x+cs/2, y+cs/2+2, { size: Math.round(cs * .52) }); }
                else if(cell.adj > 0) text(cell.adj, x+cs/2, y+cs/2+2, { size: Math.round(cs * .6), bold: true, color: colors[cell.adj] });
            } else {
                let hov = inRect(mouse, [x, y, cs, cs]) && !over && !win;
                panel(x+1, y+1, cs-2, cs-2, { fill: hov ? '#313e58' : '#232c40', r: 6, stroke: 'rgba(255,255,255,0.22)' });
                if(cell.f) text('🚩', x+cs/2, y+cs/2+2, { size: Math.round(cs * .52) });
                if(over && cell.m && !cell.f) text('💣', x+cs/2, y+cs/2+2, { size: Math.round(cs * .52), alpha: 0.55 });
            }
        }
        hints([['ПКМ / F / Пробел', 'флажок'], ['Клик по цифре', 'открыть соседей'], ['ESC', 'меню']], H - 28);

        if(over) { await finishAnim(drawBg, 40); return endScreen('Взорвался!', [`Сложность: ${diff.label}`, `Время: ${elapsedSec}с`], RED); }
        if(win) {
            recordWin('mines');
            const record = recordBestScore('mines_' + diff.id, elapsedSec, { lowerIsBetter: true, label: `${elapsedSec}с` });
            await finishAnim(drawBg, 40);
            return endScreen('Победа!', [`Сложность: ${diff.label}`, `Время: ${elapsedSec}с`], GREEN, { record });
        }

        updateFx(); drawFx(); await present();
    }
}
async function mines() {
    const diff = await configureGame('Сапёр', 'Открой все безопасные клетки, не задев мины.', 'mines', [{ options: [
        [1, { id: 'easy', cols: 9, rows: 9, mines: 10, label: 'Новичок' }, 'Новичок', 'Поле 9×9 · 10 мин'],
        [2, { id: 'medium', cols: 15, rows: 10, mines: 20, label: 'Классик' }, 'Классик', 'Поле 15×10 · 20 мин'],
        [3, { id: 'hard', cols: 20, rows: 13, mines: 45, label: 'Профи' }, 'Профи', 'Поле 20×13 · 45 мин']
    ] }]);
    if (!diff) return;
    while(await minesMatch(diff) === 'again');
}
