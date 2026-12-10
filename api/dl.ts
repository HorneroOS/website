import download from '../src/data/download.json' with { type: 'json' };
import playground from '../src/data/playground.json' with { type: 'json' };
import { recordDownload, type DownloadBucket } from './_lib/metrics-store.js';

interface ResolvedTarget {
  url: string;
  bucket: DownloadBucket | null;
}

function resolveTarget(rawTarget: string | null): ResolvedTarget | null {
  const target = (rawTarget ?? '').trim().toLowerCase();
  if (!target) return null;

  const isoVersion = String(download.version).toLowerCase();
  const vmVersion = String(playground.vmImage.version).toLowerCase();

  if (target === 'iso' || target === `iso-${isoVersion}` || target === `iso-v${isoVersion}`) {
    return { url: download.iso.url, bucket: 'iso' };
  }
  if (target === 'vm' || target === 'qcow2' || target === `vm-${vmVersion}` || target === `vm-v${vmVersion}`) {
    return { url: playground.vmImage.url, bucket: 'vm' };
  }
  if (target === 'iso-sha256') {
    return { url: download.checksumUrl, bucket: null };
  }
  if (target === 'iso-sig') {
    return { url: download.signatureUrl, bucket: null };
  }
  if (target === 'vm-sha256') {
    return { url: playground.vmImage.sha256Url, bucket: null };
  }
  if (target === 'vm-sig') {
    return { url: playground.vmImage.signatureUrl, bucket: null };
  }
  return null;
}

async function handle(request: Request): Promise<Response> {
  const reqUrl = new URL(request.url);
  const targetParam =
    reqUrl.searchParams.get('target') ??
    reqUrl.pathname
      .replace(/^\/(?:api\/)?dl\/?/, '')
      .split('/')[0] ??
    null;

  const resolved = resolveTarget(targetParam);
  if (!resolved) {
    return new Response(JSON.stringify({ error: 'Unknown download target' }), {
      status: 404,
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
        'Cache-Control': 'no-store',
        'X-Robots-Tag': 'noindex',
      },
    });
  }

  if (resolved.bucket) {
    await recordDownload(resolved.bucket, request);
  }

  return new Response(null, {
    status: 302,
    headers: {
      Location: resolved.url,
      'Cache-Control': 'no-store, max-age=0',
      'X-Robots-Tag': 'noindex',
    },
  });
}

export async function GET(request: Request): Promise<Response> {
  return handle(request);
}

export async function HEAD(request: Request): Promise<Response> {
  return handle(request);
}
