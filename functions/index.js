const { onCall, HttpsError } = require('firebase-functions/v2/https');
const { defineSecret, defineString } = require('firebase-functions/params');
const { setGlobalOptions } = require('firebase-functions/v2');

setGlobalOptions({ region: 'us-central1', maxInstances: 10 });

const googleClientId = defineString('GOOGLE_CLIENT_ID');
const googleClientSecret = defineSecret('GOOGLE_CLIENT_SECRET');
const googleRedirectUri = defineString('GOOGLE_REDIRECT_URI');
const githubClientId = defineString('GITHUB_MOBILE_CLIENT_ID');
const githubClientSecret = defineSecret('GITHUB_CLIENT_SECRET');
const githubRedirectUri = defineString('GITHUB_REDIRECT_URI');

function validateRequest(data, expectedRedirectUri) {
  if (!data || typeof data !== 'object') {
    throw new HttpsError('invalid-argument', 'Invalid OAuth request.');
  }

  const { code, redirectUri, codeVerifier } = data;
  if (
    typeof code !== 'string' ||
    code.length < 1 ||
    code.length > 2048 ||
    redirectUri !== expectedRedirectUri.value() ||
    typeof codeVerifier !== 'string' ||
    !/^[A-Za-z0-9._~-]{43,128}$/.test(codeVerifier)
  ) {
    throw new HttpsError('invalid-argument', 'Invalid OAuth callback data.');
  }

  return { code, redirectUri, codeVerifier };
}

async function exchangeToken(endpoint, parameters) {
  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: new URLSearchParams(parameters),
  });

  let result;
  try {
    result = await response.json();
  } catch {
    throw new HttpsError('internal', 'OAuth provider returned an invalid response.');
  }

  if (!response.ok || result.error) {
    // Do not include provider responses, authorization codes, or tokens in client errors or logs.
    throw new HttpsError('unauthenticated', 'Échange OAuth échoué. Réessayez de vous connecter.');
  }

  return result;
}

exports.exchangeGoogleOAuthCode = onCall(
  { secrets: [googleClientSecret] },
  async (request) => {
    const { code, redirectUri, codeVerifier } = validateRequest(
      request.data,
      googleRedirectUri
    );
    const tokens = await exchangeToken('https://oauth2.googleapis.com/token', {
      client_id: googleClientId.value(),
      client_secret: googleClientSecret.value(),
      code,
      code_verifier: codeVerifier,
      grant_type: 'authorization_code',
      redirect_uri: redirectUri,
    });

    if (typeof tokens.id_token !== 'string') {
      throw new HttpsError('unauthenticated', 'Google did not return an ID token.');
    }

    const result = { id_token: tokens.id_token };
    if (typeof tokens.access_token === 'string') {
      result.access_token = tokens.access_token;
    }
    return result;
  }
);

exports.exchangeGitHubOAuthCode = onCall(
  { secrets: [githubClientSecret] },
  async (request) => {
    const { code, redirectUri, codeVerifier } = validateRequest(
      request.data,
      githubRedirectUri
    );
    const tokens = await exchangeToken('https://github.com/login/oauth/access_token', {
      client_id: githubClientId.value(),
      client_secret: githubClientSecret.value(),
      code,
      code_verifier: codeVerifier,
      redirect_uri: redirectUri,
    });

    if (typeof tokens.access_token !== 'string') {
      throw new HttpsError('unauthenticated', 'GitHub did not return an access token.');
    }

    return { access_token: tokens.access_token };
  }
);
