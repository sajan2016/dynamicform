const ALLOWED_TAGS = new Set([
  'A',
  'B',
  'BR',
  'CODE',
  'DIV',
  'EM',
  'H1',
  'H2',
  'H3',
  'I',
  'LI',
  'OL',
  'P',
  'SPAN',
  'STRONG',
  'U',
  'UL',
]);

export function looksLikeHtml(value: string) {
  return /<\/?[a-z][\s\S]*>/i.test(value);
}

export function escapeHtml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function sanitizeHtml(html: string) {
  const documentNode = new DOMParser().parseFromString(html, 'text/html');

  const walk = (node: Node) => {
    [...node.childNodes].forEach((child) => {
      if (child.nodeType !== Node.ELEMENT_NODE) {
        return;
      }

      const element = child as HTMLElement;
      if (!ALLOWED_TAGS.has(element.tagName)) {
        element.replaceWith(...element.childNodes);
        return;
      }

      [...element.attributes].forEach((attribute) => {
        if (element.tagName === 'A' && attribute.name === 'href') {
          if (!/^https?:\/\//i.test(attribute.value)) {
            element.removeAttribute('href');
          }
          return;
        }
        element.removeAttribute(attribute.name);
      });

      if (element.tagName === 'A') {
        element.setAttribute('target', '_blank');
        element.setAttribute('rel', 'noreferrer');
      }

      walk(element);
    });
  };

  walk(documentNode.body);
  return documentNode.body.innerHTML;
}

export function toEditorHtml(value: string) {
  if (!value) {
    return '';
  }

  if (looksLikeHtml(value)) {
    return sanitizeHtml(value);
  }

  return escapeHtml(value).replace(/\n/g, '<br>');
}

export function toPlainText(value: unknown, fallback = '—') {
  if (typeof value !== 'string' || !value.trim()) {
    return fallback;
  }

  if (!looksLikeHtml(value)) {
    return value;
  }

  const documentNode = new DOMParser().parseFromString(value, 'text/html');
  const text = documentNode.body.textContent?.trim();
  return text || fallback;
}
