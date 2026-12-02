import { mkdir, writeFile } from 'node:fs/promises';
import { dirname } from 'node:path';
import { performance } from 'node:perf_hooks';

const [url, outputPath = 'docs/performance/load-test.json', totalText = '30', concurrencyText = '5'] =
  process.argv.slice(2);

if (!url) {
  console.error('Uso: node scripts/load-test.mjs <url> [salida] [total] [concurrencia]');
  process.exit(1);
}

const total = Number(totalText);
const concurrency = Number(concurrencyText);

if (!Number.isInteger(total) || total < 1 || !Number.isInteger(concurrency) || concurrency < 1) {
  throw new TypeError('El total y la concurrencia deben ser enteros mayores que cero.');
}

let nextRequest = 0;
const measurements = [];
const testStarted = performance.now();

async function worker() {
  while (nextRequest < total) {
    const requestNumber = nextRequest++;
    const separator = url.includes('?') ? '&' : '?';
    const requestUrl = `${url}${separator}load-test=${Date.now()}-${requestNumber}`;
    const started = performance.now();

    try {
      const response = await fetch(requestUrl, { cache: 'no-store' });
      const body = await response.arrayBuffer();
      measurements.push({
        request: requestNumber + 1,
        status: response.status,
        ok: response.ok,
        durationMs: Math.round(performance.now() - started),
        bytes: body.byteLength,
      });
    } catch (error) {
      measurements.push({
        request: requestNumber + 1,
        status: 0,
        ok: false,
        durationMs: Math.round(performance.now() - started),
        bytes: 0,
        error: error.message,
      });
    }
  }
}

await Promise.all(Array.from({ length: Math.min(concurrency, total) }, () => worker()));

const elapsedMs = Math.round(performance.now() - testStarted);
const sortedDurations = measurements.map(({ durationMs }) => durationMs).sort((a, b) => a - b);
const percentile = (fraction) =>
  sortedDurations[Math.min(sortedDurations.length - 1, Math.ceil(sortedDurations.length * fraction) - 1)];
const successes = measurements.filter(({ ok }) => ok).length;

const result = {
  timestamp: new Date().toISOString(),
  url,
  total,
  concurrency,
  summary: {
    successes,
    failures: total - successes,
    elapsedMs,
    requestsPerSecond: Number((total / (elapsedMs / 1000)).toFixed(2)),
    averageMs: Math.round(sortedDurations.reduce((sum, value) => sum + value, 0) / total),
    p50Ms: percentile(0.5),
    p95Ms: percentile(0.95),
    maxMs: sortedDurations.at(-1),
    transferredBytes: measurements.reduce((sum, { bytes }) => sum + bytes, 0),
  },
  measurements: measurements.sort((a, b) => a.request - b.request),
};

await mkdir(dirname(outputPath), { recursive: true });
await writeFile(outputPath, `${JSON.stringify(result, null, 2)}\n`, 'utf8');
console.log(JSON.stringify(result.summary, null, 2));

if (result.summary.failures > 0) process.exitCode = 1;
