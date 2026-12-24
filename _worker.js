export default {
	async fetch(request, env) {
		const out = [];
		out.push('colo=' + (request.cf ? request.cf.colo : 'nocf'));
		out.push('ADMIN=' + (env.ADMIN ? 'set' : 'unset'));
		out.push('KV=' + (env.KV && typeof env.KV.get === 'function' ? 'bound' : 'missing'));
		try {
			const d = await crypto.subtle.digest('MD5', new TextEncoder().encode('abc'));
			out.push('MD5=' + Array.from(new Uint8Array(d)).map(b => b.toString(16).padStart(2, '0')).join(''));
		} catch (e) { out.push('MD5ERR=' + String(e && e.message || e)); }
		try {
			const d = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('abc'));
			out.push('SHA256=len' + new Uint8Array(d).length);
		} catch (e) { out.push('SHA256ERR=' + String(e && e.message || e)); }
		out.push('HTMLRewriter=' + typeof HTMLRewriter);
		out.push('ws=' + typeof WebSocket);
		return new Response(out.join(String.fromCharCode(10)), { headers: { 'content-type': 'text/plain; charset=utf-8' } });
	}
}
