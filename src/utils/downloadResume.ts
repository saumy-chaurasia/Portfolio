import { RESUME_DOWNLOAD_NAME, RESUME_PDF_URL } from '../data/portfolioFacts';

/**
 * Downloads the resume PDF reliably as a file attachment with a clean filename,
 * preventing browsers or embedded iframes from navigating away from the portfolio.
 * Falls back to the native anchor link if fetch is unavailable.
 */
export async function downloadResumeFile(): Promise<boolean> {
  try {
    const response = await fetch(RESUME_PDF_URL, { cache: 'no-cache' });
    if (!response.ok) {
      throw new Error(`Resume request failed with status ${response.status}`);
    }

    const blob = await response.blob();
    const pdfBlob =
      blob.type === 'application/pdf' ? blob : new Blob([blob], { type: 'application/pdf' });
    const objectUrl = URL.createObjectURL(pdfBlob);

    const anchor = document.createElement('a');
    anchor.href = objectUrl;
    anchor.download = RESUME_DOWNLOAD_NAME;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();

    setTimeout(() => {
      URL.revokeObjectURL(objectUrl);
    }, 5000);

    return true;
  } catch {
    return false;
  }
}
