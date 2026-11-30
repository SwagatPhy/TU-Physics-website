// Type and size of a file in public/, worked out when the site is built,
// so document lists never show a hand-typed (and soon wrong) size.
// A path that doesn't exist stops the build with a clear message.

import { statSync } from 'node:fs';
import { join } from 'node:path';

export interface FileInfo {
	type: string; // "PDF", "PNG", ...
	size: string; // "275 KB", "2.3 MB"
}

export function fileInfo(publicPath: string): FileInfo {
	const fullPath = join(process.cwd(), 'public', publicPath);
	let bytes: number;
	try {
		bytes = statSync(fullPath).size;
	} catch {
		throw new Error(`File not found in public/: ${publicPath}`);
	}
	const type = (publicPath.split('.').pop() ?? '').toUpperCase();
	const size = bytes >= 1_000_000 ? `${(bytes / 1_000_000).toFixed(1)} MB` : `${Math.max(1, Math.round(bytes / 1000))} KB`;
	return { type, size };
}
