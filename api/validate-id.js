 export default async function handler(req, res) {
​ if (req.method !== 'POST') return res.status(405).json({ error: 'Método no permitido' });
​ const { productId, fields } = req.body || {};
​ if (!productId || !fields) return res.status(400).json({ error: 'Faltan productId o fields' });
​ const apiKey = process.env.RECARGAZO_API_KEY;
​ if (!apiKey) return res.status(500).json({ error: 'RECARGAZO_API_KEY no configurada' });
​ try {
​ const response = await fetch(`[https://recargazo.com/api/v1/products/$](https://recargazo.com/api/v1/products/$){encodeURIComponent(productId)}/validate`, {
 ​method: 'POST',
 headers: { Authorization: Bearer ${apiKey}, 'Content-Type': 'application/json' },
​ body: JSON.stringify({ fields }),
​ });
 const data = await response.json();
 return res.status(response.status).json(data);
​ } catch (err) {
 return res.status(502).json({ error: 'Error al consultar Recargazo API' });
}
 }
