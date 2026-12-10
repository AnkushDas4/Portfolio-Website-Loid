export interface SafeAnchorProps {
  href: string;
  target: '_blank';
  rel: 'noopener noreferrer';
}

export function isValidHttpUrl(url: string | undefined | null): boolean {
  if (!url) return false;
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function getExternalLinkProps(url: string): SafeAnchorProps {
  const safeHref = isValidHttpUrl(url) ? url : 'https://sednium.com';
  return {
    href: safeHref,
    target: '_blank',
    rel: 'noopener noreferrer',
  };
}
