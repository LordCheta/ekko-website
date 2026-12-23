import release from './release.json';

export const VERSION = release.version;

/** Public home of the release notes, older versions and issues. The source repo is private. */
export const RELEASES = `https://github.com/${release.repo}`;

/** Served by this site; scripts/fetch-downloads.mjs puts the files there. */
export const downloads = [
	{ label: 'Mac with Apple silicon', file: '/downloads/ekko-aarch64-apple-darwin.tar.gz' },
	{ label: 'Mac with Intel', file: '/downloads/ekko-x86_64-apple-darwin.tar.gz' },
	{ label: 'Linux (x86-64)', file: '/downloads/ekko-x86_64-unknown-linux-gnu.tar.gz' }
];
