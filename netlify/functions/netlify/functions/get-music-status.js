exports.handler = async (event) => {
  const taskId = event.queryStringParameters?.taskId;
  if (!taskId) return { statusCode: 400, body: JSON.stringify({ error: 'taskId dibutuhkan' }) };

  const apiKey = process.env.KIE_API_KEY;
  if (!apiKey) return { statusCode: 500, body: JSON.stringify({ error: 'API key tidak ada' }) };

  try {
    const res = await fetch(`https://api.kie.ai/api/v1/generate/record-info?taskId=${taskId}`, {
      headers: { 'Authorization': `Bearer ${apiKey}` }
    });

    const data = await res.json();

    if (data.code !== 200) throw new Error(data.msg || 'Gagal ambil status');

    const taskData = data.data;
    const status = taskData.status || 'UNKNOWN';
    let audioUrl = null;
    let message = `Status: ${status}`;

    if (status === 'SUCCESS' && taskData.response?.sunoData?.length > 0) {
      const track = taskData.response.sunoData[0];
      audioUrl = track.audioUrl || track.streamAudioUrl;
      message += `\nSelesai! Judul: ${track.title || 'Untitled'}\nDurasi: ${Math.round(track.duration || 0)} detik`;
    } else if (status.includes('FAILED') || status.includes('ERROR')) {
      message += `\nError: ${taskData.errorMessage || 'Unknown'}`;
    } else {
      message += '\nSedang diproses...';
    }

    return { statusCode: 200, body: JSON.stringify({ status, audioUrl, message }) };
  } catch (err) {
    return { statusCode: 500, body: JSON.stringify({ error: err.message }) };
  }
};
