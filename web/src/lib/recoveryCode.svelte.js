// recoveryCode.svelte.js - a new recovery code waiting to be shown once (REDESIGN 3.16a). Profile sets it after
// creating an account or resetting a password; App shows it in RecoveryCodeSheet. It lives here, not in Profile,
// because signing in swaps the signed-out Profile for the signed-in one, which would lose it.
// Drafted with help from Claude (AI); reviewed and modified by the team.
export const pendingCode = $state({ code: "", after: null });

export function showRecoveryCode(code, after = null) {
  pendingCode.after = after;
  pendingCode.code = code;
}

export function recoveryCodeSaved() {
  const after = pendingCode.after;
  pendingCode.code = ""; pendingCode.after = null;
  if (after) after();
}
