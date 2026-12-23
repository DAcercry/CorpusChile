export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === '/api/tramites' && request.method === 'POST') {
      const { q = '', pagina = 1 } = await request.json();
      const consulta = q.trim().toLowerCase();

      if (consulta.length < 3) {
        return Response.json({ items: [], total: 0 });
      }

      const obj = await env.CORPUS_BUCKET.get('tramites/fichas-chileatiende.txt');
      if (!obj) {
        return Response.json({ error: 'Archivo no disponible' }, { status: 404 });
      }

      const texto = (await obj.text()).replace(/\r\n/g, '\n');
      const fichas = texto
        .split(/\n(?=[^\n]+\n={10,})/)
        .map(b => b.trim())
        .filter(Boolean);

      const coincidencias = [];
      for (const ficha of fichas) {
        if (!ficha.toLowerCase().includes(consulta)) continue;
        const lineas = ficha.split('\n');
        const titulo = lineas[0].trim();
        const cuerpo = lineas.slice(2).join('\n').split('# Llámanos al 101')[0].trim();
        coincidencias.push({ titulo, extracto: cuerpo.slice(0, 600) });
      }

      const porPagina = 5;
      const inicio = (Math.max(1, Number(pagina)) - 1) * porPagina;
      return Response.json({
        items: coincidencias.slice(inicio, inicio + porPagina),
        total: coincidencias.length
      });
    }

    return env.ASSETS.fetch(request);
  }
};
