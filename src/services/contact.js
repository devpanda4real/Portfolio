export async function sendInquiry(recipient, fields, request = fetch) {
  const payload = Object.fromEntries(
    ['name', 'email', 'subject', 'message'].map(key => [key, fields[key].trim()])
  );
  if (Object.values(payload).some(value => !value) || fields._honey) return 'invalid';

  if (payload.name.length > 100 || payload.email.length > 254 || payload.subject.length > 150 ||
      payload.message.length > 5000 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email) ||
      [payload.subject, payload.name].some(value => /[\r\n]/.test(value))) return 'invalid';

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 20000);
  try {
    const response = await request('https://formsubmit.co/ajax/' + recipient, {
      method: 'POST',
      headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...payload, _subject: 'Portfolio inquiry — ' + payload.subject, _honey: '' }),
      signal: controller.signal,
      credentials: 'omit',
      referrerPolicy: 'origin'
    });
    if (response.status === 429) return 'cooldown';
    const result = await response.json();
    if (/activat|confirm your email|verify your email/i.test(result?.message || '')) return 'activation';
    return response.ok && [true, 'true'].includes(result?.success) ? 'accepted' : 'error';
  } catch {
    return 'error';
  } finally {
    clearTimeout(timer);
  }
}
