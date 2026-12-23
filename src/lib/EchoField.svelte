<script lang="ts">
	import { onMount } from 'svelte';

	// A shimmering lattice of dots behind a section. Clipboard-shaped echoes travel through it: on
	// a timer from `from` or `origin`, and from any button pressed inside the section. The cursor
	// lights the dots around it and leaves small echoes behind. Everything softens behind text.
	// The parent needs `position: relative; isolation: isolate`.
	type Props = {
		/** CSS variables for resting dots and for dots inside an echo. */
		dot: string;
		hot: string;
		/** Opacity of resting dots. */
		rest?: number;
		/** Seconds between automatic echoes. 0 turns them off. */
		every?: number;
		/** Where automatic echoes start: an element in the section, or a fraction of its size. */
		from?: string;
		origin?: [number, number];
		onecho?: (speed: number) => void;
	};
	let { dot, hot, rest = 0.16, every = 0, from, origin = [0.5, 0.5], onecho }: Props = $props();

	const SPEED = 230; // px per second
	const REACH = 1500; // px an echo travels before it is dropped
	const GLOW = 150; // px lit around the cursor
	const TRAIL = 170; // px the cursor moves between small echoes
	const TRAIL_REACH = 210;
	const SHADES = 6; // opacity steps in the shimmer, each drawn in one go

	type Echo = { x: number; y: number; r: number; small: boolean };

	let canvas: HTMLCanvasElement;

	onMount(() => {
		const host = canvas.parentElement!;
		const ctx = canvas.getContext('2d');
		if (!ctx) return;

		const css = getComputedStyle(host);
		const [dotColor, hotColor, glowColor] = [dot, hot, '--signal'].map((name) =>
			css.getPropertyValue(name).trim()
		);
		const still = matchMedia('(prefers-reduced-motion: reduce)');

		let w = 0;
		let h = 0;
		let raf = 0;
		let last = 0;
		let sinceEcho = Math.max(0, every - 1);
		let visible = false;
		let time = 0;
		let echoes: Echo[] = [];
		let dots: { x: number; y: number; ease: number }[] = [];
		const trail = { x: 0, y: 0 };
		const pointer = { x: 0, y: 0, tx: 0, ty: 0, amount: 0, over: false };

		/** Lays out the dots, marking the ones behind text so they can stay quiet. */
		function layout() {
			const base = host.getBoundingClientRect();
			const range = document.createRange();
			const lines = [...host.querySelectorAll('h1, h2, h3, p, dt, dd, nav a')].flatMap(
				(element) => {
					range.selectNodeContents(element);
					return [...range.getClientRects()].map((line) => ({
						left: line.left - base.left - 8,
						right: line.right - base.left + 8,
						top: line.top - base.top - 2,
						bottom: line.bottom - base.top + 2
					}));
				}
			);
			const gap = w < 700 ? 24 : 28;
			dots = [];
			for (let y = gap / 2; y < h; y += gap) {
				for (let x = gap / 2; x < w; x += gap) {
					const behindText = lines.some(
						(l) => x > l.left && x < l.right && y > l.top && y < l.bottom
					);
					dots.push({ x, y, ease: behindText ? 0.25 : 1 });
				}
			}
		}

		function resize() {
			w = host.clientWidth;
			h = host.clientHeight;
			const dpr = Math.min(devicePixelRatio || 1, 2);
			canvas.width = Math.round(w * dpr);
			canvas.height = Math.round(h * dpr);
			ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
			layout();
			draw();
		}

		const bump = (distance: number, width: number) => Math.exp(-((distance / width) ** 2));

		function draw() {
			ctx!.clearRect(0, 0, w, h);
			const lit: number[] = [];
			const shades = Array.from({ length: SHADES }, () => new Path2D());
			for (const { x, y, ease } of dots) {
				let wave = 0;
				let glow = 0;
				let px = 0;
				let py = 0;
				for (const e of echoes) {
					const dx = (x - e.x) * 1.2;
					const dy = y - e.y;
					const limit = e.r + 80;
					if (dx > limit || dx < -limit || dy > limit || dy < -limit) continue;
					// A fourth-power distance makes the front a rounded rectangle, like a clipboard.
					const d = Math.sqrt(Math.sqrt(dx * dx * dx * dx + dy * dy * dy * dy));
					const behind = e.r - d;
					if (behind > 290) continue;
					let strength;
					if (e.small) {
						strength = 0.45 * bump(behind, 20) * (1 - e.r / TRAIL_REACH);
						glow += strength;
					} else {
						// One strong front, then two fainter repeats.
						strength =
							(bump(behind, 34) + 0.55 * bump(behind - 100, 30) + 0.3 * bump(behind - 200, 28)) *
							Math.exp(-e.r / 1300);
						wave += strength;
					}
					px += (dx / (d + 1)) * strength;
					py += (dy / (d + 1)) * strength;
				}
				if (pointer.amount > 0.01) {
					const gx = x - pointer.x;
					const gy = y - pointer.y;
					glow += Math.exp(-(gx * gx + gy * gy) / (GLOW * GLOW * 0.4)) * pointer.amount;
				}
				wave *= ease;
				glow *= ease;
				if (wave > 0.04 || glow > 0.04) {
					lit.push(x + px * ease * 7, y + py * ease * 7, Math.min(1, wave), Math.min(1, glow));
				} else {
					const shimmer =
						0.5 + 0.5 * Math.sin(x * 0.009 + time * 0.9) * Math.sin(y * 0.012 - time * 0.7);
					const size = 1.2 + shimmer * ease * 0.8;
					const path = shades[Math.min(SHADES - 1, Math.floor(shimmer * ease * SHADES))];
					path.moveTo(x + size, y);
					path.arc(x, y, size, 0, 7);
				}
			}
			ctx!.fillStyle = dotColor;
			shades.forEach((path, i) => {
				ctx!.globalAlpha = rest * (0.6 + (i / (SHADES - 1)) * 0.8);
				ctx!.fill(path);
			});
			for (let i = 0; i < lit.length; i += 4) {
				const [x, y, wave, glow] = [lit[i], lit[i + 1], lit[i + 2], lit[i + 3]];
				const power = Math.max(wave, glow);
				ctx!.fillStyle = glow > wave ? glowColor : hotColor;
				ctx!.globalAlpha = rest + (0.75 - rest) * power;
				ctx!.beginPath();
				ctx!.arc(x, y, 1.5 + power * 2.9, 0, 7);
				ctx!.fill();
			}
		}

		function echo(x: number, y: number, small = false) {
			// Keep the newest few of each kind, so a busy cursor never drops a full echo.
			const same = echoes.filter((e) => e.small === small).slice(small ? -7 : -5);
			echoes = [...echoes.filter((e) => e.small !== small), ...same, { x, y, r: 0, small }];
		}

		function centerOf(element: Element) {
			const box = element.getBoundingClientRect();
			const base = host.getBoundingClientRect();
			return [box.left - base.left + box.width / 2, box.top - base.top + box.height / 2] as const;
		}

		function frame(now: number) {
			raf = requestAnimationFrame(frame);
			const dt = Math.min(0.05, (now - last) / 1000);
			last = now;

			time += dt;
			sinceEcho += dt;
			if (every && sinceEcho >= every) {
				sinceEcho = 0;
				const source = from && host.querySelector(from);
				if (source) echo(...centerOf(source));
				else echo(origin[0] * w, origin[1] * h);
				onecho?.(SPEED);
			}
			for (const e of echoes) e.r += SPEED * dt;
			echoes = echoes.filter((e) => e.r < (e.small ? TRAIL_REACH : REACH));

			const ease = 1 - Math.exp(-dt * 9);
			pointer.x += (pointer.tx - pointer.x) * ease;
			pointer.y += (pointer.ty - pointer.y) * ease;
			pointer.amount += ((pointer.over ? 1 : 0) - pointer.amount) * ease;

			draw();
		}

		function sync() {
			cancelAnimationFrame(raf);
			raf = 0;
			if (still.matches) {
				echoes = [];
				pointer.amount = 0;
				draw();
			} else if (visible && !document.hidden) {
				last = performance.now();
				raf = requestAnimationFrame(frame);
			}
		}

		function move(event: PointerEvent) {
			if (event.pointerType !== 'mouse') return;
			const base = host.getBoundingClientRect();
			pointer.tx = event.clientX - base.left;
			pointer.ty = event.clientY - base.top;
			if (!pointer.over && pointer.amount < 0.05) {
				pointer.x = pointer.tx;
				pointer.y = pointer.ty;
			}
			if (Math.hypot(pointer.tx - trail.x, pointer.ty - trail.y) > TRAIL && !still.matches) {
				trail.x = pointer.tx;
				trail.y = pointer.ty;
				echo(trail.x, trail.y, true);
			}
			pointer.over = true;
		}
		const leave = () => (pointer.over = false);
		function press(event: MouseEvent) {
			const button = (event.target as Element).closest('button');
			if (button && !still.matches) echo(...centerOf(button));
		}

		const sizes = new ResizeObserver(resize);
		sizes.observe(host);
		// Text moves when the web fonts arrive, so find it again.
		document.fonts.ready.then(() => w && resize());
		const views = new IntersectionObserver(([entry]) => {
			visible = entry.isIntersecting;
			sync();
		});
		views.observe(host);
		host.addEventListener('pointermove', move);
		host.addEventListener('pointerleave', leave);
		// Capture, so the button is measured before its own handler can re-render the list.
		host.addEventListener('click', press, true);
		document.addEventListener('visibilitychange', sync);
		still.addEventListener('change', sync);

		return () => {
			cancelAnimationFrame(raf);
			sizes.disconnect();
			views.disconnect();
			host.removeEventListener('pointermove', move);
			host.removeEventListener('pointerleave', leave);
			host.removeEventListener('click', press, true);
			document.removeEventListener('visibilitychange', sync);
			still.removeEventListener('change', sync);
		};
	});
</script>

<canvas bind:this={canvas} aria-hidden="true"></canvas>

<style>
	canvas {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		z-index: -1;
		pointer-events: none;
		/* The dots thin out at both ends, so one section's pattern never stops at a line. */
		mask-image: linear-gradient(
			to bottom,
			transparent,
			#000 var(--fade-top, 200px),
			#000 calc(100% - 140px),
			transparent
		);
	}
</style>
