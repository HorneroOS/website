// GFM task lists render `<input type="checkbox" disabled>` with no accessible
// name, which fails axe `label`. Name each checkbox from its list item text so
// the docs checklists (for example the interaction contract) stay accessible.
// Wrap Markdown tables in `<div class="table-scroll" tabindex="0">` to match
// Signal table framing and satisfy axe `scrollable-region-focusable`.
// Also ensure `<pre>` regions are focusable and tag blockquotes as Signal callouts.
const textOf = (node) => {
  if (!node) return '';
  if (node.type === 'text') return node.value ?? '';
  if (node.tagName === 'input' || node.tagName === 'ul' || node.tagName === 'ol') return '';
  return (node.children ?? []).map(textOf).join('');
};

const CAUTION_RE =
  /^(?:apple silicon|aviso para apple silicon|breaking change|cambio disruptivo|superseded|superado|release gate|compuerta de publicaci[oó]n|extension trust boundary|l[ií]mite de confianza|system boundary|l[ií]mite de sistema|policy on webassembly)/i;

const STATUS_RE =
  /^(?:development|desarrollo|release status|estado de release|published release|release publicada|honest|estado honesto|estado real|product truth|regla de verdad|dated snapshot|instant[aá]nea fechada|scope note|nota de alcance)/i;

const addClass = (node, name) => {
  node.properties ??= {};
  const existing = node.properties.className;
  const list = Array.isArray(existing) ? existing : existing ? [String(existing)] : [];
  if (!list.includes(name)) list.push(name);
  node.properties.className = list;
};

export default function rehypeTaskLabels() {
  return (tree) => {
    const walk = (node) => {
      if (!node || !Array.isArray(node.children)) return;

      const nextChildren = [];
      for (const child of node.children) {
        if (child.tagName === 'table') {
          const isAlreadyWrapped =
            node.tagName === 'div' &&
            Array.isArray(node.properties?.className) &&
            node.properties.className.includes('table-scroll');
          if (!isAlreadyWrapped) {
            walk(child);
            nextChildren.push({
              type: 'element',
              tagName: 'div',
              properties: { className: ['table-scroll'], tabIndex: 0 },
              children: [child],
            });
            continue;
          }
        }

        if (child.tagName === 'pre') {
          child.properties ??= {};
          if (child.properties.tabIndex === undefined && child.properties.tabindex === undefined) {
            child.properties.tabIndex = 0;
          }
        }

        if (child.tagName === 'blockquote') {
          addClass(child, 'doc-callout');
          const firstPara = (child.children ?? []).find((c) => c.tagName === 'p');
          const firstStrong = (firstPara?.children ?? []).find((c) => c.tagName === 'strong');
          const prefix = textOf(firstStrong).trim();
          let kind = 'note';
          if (prefix && CAUTION_RE.test(prefix)) kind = 'caution';
          else if (prefix && STATUS_RE.test(prefix)) kind = 'status';
          child.properties.dataCallout = kind;
        }

        if (child.tagName === 'li') {
          const input =
            (child.children ?? []).find(
              (c) => c.tagName === 'input' && c.properties?.type === 'checkbox',
            ) ??
            (child.children ?? [])
              .flatMap((c) => c.children ?? [])
              .find((c) => c.tagName === 'input' && c.properties?.type === 'checkbox');
          if (input && !input.properties['aria-label'] && !input.properties.ariaLabel) {
            const label = (child.children ?? []).map(textOf).join('').replace(/\s+/g, ' ').trim();
            if (label) input.properties.ariaLabel = label;
          }
        }

        walk(child);
        nextChildren.push(child);
      }

      node.children = nextChildren;
    };

    walk(tree);
  };
}
