import axios from 'axios';

const MSG91_BASE_URL = 'https://control.msg91.com/api/v5/otp';

export async function sendOtp(mobile: string, templateId: string, authKey: string) {
  const response = await axios.post(
    MSG91_BASE_URL,
    { mobile, template_id: templateId },
    { headers: { authkey: authKey } },
  );
  return response.data;
}

export async function verifyOtp(mobile: string, otp: string, authKey: string) {
  const response = await axios.get(`${MSG91_BASE_URL}/verify`, {
    headers: { authkey: authKey },
    params: { mobile, otp },
  });
  return response.data;
}
