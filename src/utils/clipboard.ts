export interface ClipboardResult {
  ok: boolean;
  error?: string;
}

export function isClipboardSupported(): boolean {
  return (
    typeof navigator !== 'undefined' &&
    typeof navigator.clipboard?.writeText === 'function'
  );
}

/**
 * Copies text using the browser Clipboard API.
 * Returns { ok: false, error } on any failure so callers never show false success.
 */
export async function copyToClipboard(text: string): Promise<ClipboardResult> {
  if (!text) {
    return {
      ok: false,
      error: 'There is no password to copy.',
    };
  }

  if (!isClipboardSupported()) {
    return {
      ok: false,
      error:
        'Clipboard access is unavailable in this browser or context. Please select and copy manually.',
    };
  }

  try {
    await navigator.clipboard.writeText(text);
    return { ok: true };
  } catch {
    return {
      ok: false,
      error:
        'Unable to copy password. Please allow clipboard permissions and try again.',
    };
  }
}
