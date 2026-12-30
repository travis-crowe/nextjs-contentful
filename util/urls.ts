import { URL_PROTOCOL_REGEX, WWW_REGEX } from '@constants';

export function removeWWW(url: string): string {
  return url.replace(WWW_REGEX, '');
}

export function removeProtocol(url: string, keepWWW = false): string {
  const newUrl = url.replace(URL_PROTOCOL_REGEX, '');

  return keepWWW ? newUrl : removeWWW(newUrl);
}

export function getDomain(url: string): string {
  try {
    return removeWWW(new URL(url).hostname);
  } catch {
    return '';
  }
}
