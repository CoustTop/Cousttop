export default async function handler(req, res) {
  if (req.method === 'POST') {
    try {
      const body = req.body;
      // Aquí iría la lógica de registro en tu base de datos
      return res.status(200).json({ message: 'Usuario registrado' });
    } catch (error) {
      return res.status(500).json({ message: 'Error en el servidor' });
    }
  }
  return res.status(405).json({ message: 'Método no permitido' });
}
