import { getChatGPTUser, chatGPTSignInPath, chatGPTSignOutPath } from '../../chatgpt-auth';
import { authStatusPayload } from '../../../lib/auth-status.mjs';

export const dynamic = 'force-dynamic';

export async function GET() {
  const user = await getChatGPTUser();
  const payload = authStatusPayload(user, chatGPTSignInPath('/#account'), chatGPTSignOutPath('/#account'));
  return Response.json(payload, {
    headers: {
      'Cache-Control': 'private, no-store, max-age=0',
      'Pragma': 'no-cache',
      'Vary': 'Cookie',
      'X-Content-Type-Options': 'nosniff',
    },
  });
}
