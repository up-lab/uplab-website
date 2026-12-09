(function () {
	// Reveal on scroll
	const items = document.querySelectorAll('.reveal');
	if ('IntersectionObserver' in window) {
		const io = new IntersectionObserver(
			(entries) => {
				entries.forEach((entry) => {
					if (!entry.isIntersecting) return;
					entry.target.classList.add('is-visible');
					io.unobserve(entry.target);
				});
			},
			{ threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
		);
		items.forEach((el) => {
			// Stagger siblings that enter together.
			const siblings = el.parentElement ? [...el.parentElement.children].filter((c) => c.classList.contains('reveal')) : [];
			el.style.setProperty('--delay', `${Math.max(0, siblings.indexOf(el)) * 70}ms`);
			io.observe(el);
		});
	} else {
		items.forEach((el) => el.classList.add('is-visible'));
	}

	// Cursor spotlight on cards
	document.querySelectorAll('.card').forEach((card) => {
		card.addEventListener('pointermove', (e) => {
			const r = card.getBoundingClientRect();
			card.style.setProperty('--mx', `${e.clientX - r.left}px`);
			card.style.setProperty('--my', `${e.clientY - r.top}px`);
		});
	});

	// Nav background once scrolled
	const nav = document.querySelector('.nav');
	const onScroll = () => nav.classList.toggle('is-scrolled', window.scrollY > 8);
	onScroll();
	window.addEventListener('scroll', onScroll, { passive: true });

	const year = document.querySelector('[data-year]');
	if (year) year.textContent = new Date().getFullYear();
})();

(function () {
	const card = document.querySelector('.cir-bench');
	if (!card) return;
	const C = { agents37: '#4a90e2', Orble: '#d45aa8', Munito: '#a35ae0', Boat: '#b8683a', Instabox: '#c88a3a', Styne: '#2f9a5a', Luxor: '#e0a13a', Depot: '#d8dce2', briq: '#f06a3c', Namespace: '#c4457f', Blacksmith: '#4a9a56', 'GitHub-hosted': '#5b73b8' };
	const R = (n, v, w, p, ext) => ({ n, v, w, p, ext: !!ext });
	const DATA = {
		rust: {
			cost: {
				title: 'Cost per job',
				main: [R('agents37', '$0.0013', 2, '56× cheaper'), R('Orble', '$0.0013', 2, '55× cheaper'), R('Munito', '$0.0013', 2, '53× cheaper'), R('Boat', '$0.0017', 3, '41× cheaper'), R('Instabox', '$0.0018', 3, '39× cheaper'), R('Styne', '$0.0028', 4, '25× cheaper')],
				ext: [R('Blacksmith', '$0.0280', 39, '', 1), R('Namespace', '$0.0360', 50, '', 1), R('GitHub-hosted', '$0.0720', 100, '', 1)]
			},
			time: {
				title: 'Full job time',
				main: [R('Munito', '2m 25s', 47, '53% faster'), R('Luxor', '2m 49s', 55, ''), R('Namespace', '2m 51s', 55, '', 1), R('Orble', '2m 52s', 56, '44% faster'), R('Depot', '2m 58s', 58, ''), R('briq', '3m 4s', 60, '')],
				ext: [R('Blacksmith', '3m 17s', 64, '', 1), R('GitHub-hosted', '5m 9s', 100, '', 1)]
			}
		},
		ts: {
			cost: {
				title: 'Cost per job',
				main: [R('agents37', '$0.0026', 2, '51× cheaper'), R('Styne', '$0.0031', 2, '41× cheaper'), R('Munito', '$0.0032', 2, '41× cheaper'), R('Orble', '$0.0032', 2, '40× cheaper'), R('Boat', '$0.0043', 3, '31× cheaper'), R('Instabox', '$0.0046', 3, '28× cheaper')],
				ext: [R('Blacksmith', '$0.0560', 42, '', 1), R('Namespace', '$0.0840', 64, '', 1), R('GitHub-hosted', '$0.1320', 100, '', 1)]
			},
			time: {
				title: 'Full job time',
				main: [R('Munito', '5m 26s', 52, '48% faster'), R('Styne', '6m 21s', 60, ''), R('Depot', '6m 21s', 60, '39% faster'), R('Luxor', '6m 21s', 60, ''), R('briq', '6m 31s', 62, '38% faster'), R('Namespace', '6m 35s', 62, '', 1)],
				ext: [R('Blacksmith', '6m 45s', 64, '', 1), R('GitHub-hosted', '10m 32s', 100, '', 1)]
			}
		}
	};
	const state = { lang: 'rust', metric: 'cost' };
	const main = card.querySelector('[data-cir-main]');
	const ext = card.querySelector('[data-cir-ext]');
	const title = card.querySelector('[data-cir-title]');
	const esc = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;');
	const row = (r, i, ranked) =>
		`<li><span class="cir-rank">${ranked ? String(i + 1).padStart(2, '0') : ''}</span><strong>${esc(r.n)}</strong><em class="cir-via${r.ext ? ' cir-ext' : ''}">${r.ext ? 'External' : 'Via CI Router'}</em><span class="cir-bar"><i style="--w:${r.w}%;--c:${C[r.n] || '#888'}"></i></span><span class="cir-price">${esc(r.v)}</span><span class="cir-pill${r.p ? '' : ' cir-pill-off'}">${esc(r.p)}</span></li>`;
	const render = () => {
		const d = DATA[state.lang][state.metric];
		title.textContent = d.title;
		main.innerHTML = d.main.map((r, i) => row(r, i, true)).join('');
		ext.innerHTML = d.ext.map((r, i) => row(r, i, false)).join('');
		card.querySelectorAll('[data-cir-lang]').forEach((b) => {
			const on = b.dataset.cirLang === state.lang;
			b.classList.toggle('is-on', on);
			b.setAttribute('aria-selected', on);
		});
		card.querySelectorAll('[data-cir-metric]').forEach((b) => {
			const on = b.dataset.cirMetric === state.metric;
			b.classList.toggle('is-on', on);
			b.setAttribute('aria-pressed', on);
		});
	};
	card.addEventListener('click', (e) => {
		const l = e.target.closest('[data-cir-lang]');
		const m = e.target.closest('[data-cir-metric]');
		if (l) state.lang = l.dataset.cirLang;
		else if (m) state.metric = m.dataset.cirMetric;
		else return;
		render();
	});
	render();
})();
