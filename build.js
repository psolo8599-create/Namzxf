export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ status: false, message: 'Method tidak diizinkan' });
  }

  try {
    const { url, name, email, logo } = req.body || {};

    if (!url) {
      return res.status(400).json({ status: false, message: 'URL wajib diisi' });
    }

    const generatorUrl = `https://web2apk-cg.zone.id/tools/web2app?url=${encodeURIComponent(url)}&name=${encodeURIComponent(name || '')}&email=${encodeURIComponent(email || '')}`;

    return res.status(200).json({
      status: true,
      appName: name || 'Aplikasi Web',
      download: generatorUrl,
      logoPreview: logo || null
    });

  } catch (err) {
    return res.status(500).json({ status: false, message: err.message });
  }
}