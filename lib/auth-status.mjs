// Identity is provided by Sites dispatch. This does not grant model access.
export function authStatusPayload(user, signInPath, signOutPath) {
  return {
    signedIn: Boolean(user),
    signInPath,
    signOutPath,
    identityProvider: 'chatgpt',
    automaticEvaluation: {
      available: false,
      reason: 'chatgpt_plan_inference_not_configured',
    },
  };
}
