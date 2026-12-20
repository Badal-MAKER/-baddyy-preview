// Stage 7.1 — Core Web Vitals arithmetic shared by the benchmark and its unit test.

/**
 * CLS as Chrome reports it: the largest session window of layout shifts (without recent input). A window ends after a
 * gap of more than 1 s or when it would exceed 5 s. `shifts` = [[startTimeMs, value], …] in time order.
 */
export function cls(shifts) {
  let best = 0, sum = 0, start = -Infinity, last = -Infinity;
  for (const [t, value] of shifts) {
    if (t - last > 1000 || t - start > 5000) { sum = 0; start = t; }
    sum += value; last = t; best = Math.max(best, sum);
  }
  return best;
}
