// Copies the release named in src/lib/release.json into static/downloads, so
// visitors download Ekko from this site. Runs before every build. The files
// aren't committed: the releases repo keeps every version.
import { createHash } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';

const { version, repo } = JSON.parse(await readFile('src/lib/release.json', 'utf8'));
const from =
	process.env.EKKO_DOWNLOADS_FROM ?? `https://github.com/${repo}/releases/download/${version}`;
const targets = ['aarch64-apple-darwin', 'x86_64-apple-darwin', 'x86_64-unknown-linux-gnu'];

async function get(name) {
	const response = await fetch(`${from}/${name}`);
	if (!response.ok) throw new Error(`${from}/${name} answered ${response.status}`);
	return Buffer.from(await response.arrayBuffer());
}

try {
	const files = await Promise.all(
		targets.map(async (target) => {
			const name = `ekko-${target}.tar.gz`;
			const [archive, checksum] = await Promise.all([get(name), get(`${name}.sha256`)]);
			const actual = createHash('sha256').update(archive).digest('hex');
			if (!checksum.toString().startsWith(`${actual} `)) {
				throw new Error(`${name} doesn't match its checksum`);
			}
			return [
				[name, archive],
				[`${name}.sha256`, checksum]
			];
		})
	);
	await mkdir('static/downloads', { recursive: true });
	for (const [name, bytes] of files.flat()) await writeFile(`static/downloads/${name}`, bytes);
	console.log(`Fetched Ekko ${version} for ${targets.length} platforms`);
} catch (error) {
	// On Cloudflare, stop: the live site stays up, instead of getting dead download links.
	if (process.env.WORKERS_CI || process.env.CI) throw error;
	console.warn(`Downloads not fetched, so their links won't work in this build: ${error.message}`);
}
