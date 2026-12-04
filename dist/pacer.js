export function charsToReveal(backlog, elapsedMs, done, opts = {}) {
    if (backlog <= 0)
        return 0;
    if (done && backlog > 0) {
        // Finish quickly but not instantly: at most ~250ms to drain.
        return Math.max(1, Math.ceil((backlog * elapsedMs) / 250));
    }
    const base = opts.baseCps ?? 60;
    const maxLag = opts.maxLagMs ?? 1500;
    const catchUpCps = (backlog / maxLag) * 1000;
    const cps = Math.max(base, catchUpCps);
    return Math.min(backlog, Math.max(1, Math.round((cps * elapsedMs) / 1000)));
}
/** Avoids cutting a surrogate pair (emoji) in half. */
export function safeCut(text, end) {
    const code = text.charCodeAt(end - 1);
    return code >= 0xd800 && code <= 0xdbff ? end + 1 : end;
}
//# sourceMappingURL=pacer.js.map