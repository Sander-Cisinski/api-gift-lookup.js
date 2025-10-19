// api/gift-lookup.js
export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ ok:false, error:'Method not allowed' });
  }

  let body = {};
  try { body = typeof req.body === 'object' ? req.body : JSON.parse(req.body || '{}'); }
  catch { return res.status(400).json({ ok:false, error:'Invalid JSON body' }); }

  const raw = (body.code || '').toString().trim().toUpperCase();
  if (!raw) return res.status(400).json({ ok:false, error:'Missing code' });

  // --- logique de test simple ---
  if (raw.startsWith('VINYL3-')) {
    return res.status(200).json({ ok:true, product_handle:'test-abonnement-a-offrir', duration_label:'3M' });
  }
  if (raw.startsWith('VINYL6-')) {
    return res.status(200).json({ ok:true, product_handle:'test-abonnement-6m-a-offrir', duration_label:'6M' });
  }

  return res.status(404).json({ ok:false, error:'Gift code invalid or not recognized' });
}
