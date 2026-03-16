const q = new URLSearchParams(window.location.search).get('q');
if (q) {
	const btn = document.createElement('a');
	btn.href = `https://www.google.com/maps/search/${encodeURIComponent(q)}`;
	btn.innerText = 'Maps';
	btn.style.cssText = 'padding:10px; color:#1a73e8; text-decoration:none; display:inline-block; font-family:sans-serif;';

	const nav = document.querySelector('#hdtb-msb') || document.querySelector('div[role="navigation"]');
	if (nav) nav.appendChild(btn);
}
