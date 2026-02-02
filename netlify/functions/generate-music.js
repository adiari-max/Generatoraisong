exports.handler = async (event) => {
  if (event.httpMethod !== 'POST') return { statusCode: 405 };

  const body = JSON.parse(event.body || '{}');
  const apiKey = process.env.KIE_API_KEY;

  if (!apiKey) return { statusCode: 500, body: JSON.stringify({ error: 'API key tidak ada di env' }) };

  const payload = {
    prompt: body.prompt || '',
    customMode: true,
    instrumental: body.instrumental ?? true,
    model: body.model || 'V5',
    callBackUrl: process.env.CALLBACK_URL || 'https://YOUR-SITE.netlify.app/.netlify/functions/callback', // WAJIB! Set di Netlify env
    style: body.style || 'Classical',
    title: body.title || 'Untitled',
    negativeTags: body.negativeTags || '',
    styleWeight: body.styleWeight || 0.75,
    weirdnessConstraint: body.weirdnessConstraint || 0.4,
    audioWeight: body.audioWeight || 0.8
  };

  try {
    const res = await fetch('https://api.kie.ai/api/v1/generate', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload)
    });

    const data = await res.json();

    if (data.code !== 200) throw new Error(data.msg || 'API error');

    const taskId = data.data?.taskId;
    if (!taskId) throw new Error('No taskId');

    return { statusCode: 200, body: JSON.stringify({ success: true, taskId }) };
  } catch (err) {
    return { statusCode: 500, body: JSON.stringify({ error: err.message }) };
  }
};
