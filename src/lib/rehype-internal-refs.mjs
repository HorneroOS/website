// Rehype plugin: upgrade internal links in Markdown docs into ClickUp/Linear-style
// reference chips (`data-internal-ref="doc|section|page"` + `data-ref-kind="..."`)
// with crisp inline SVG icons (`aria-hidden="true"`) and optional muted `#section`
// badges when targeting a specific anchor on another page.
// External links remain distinct regular links with a subtle `aria-hidden` arrow.
import {
  classifyInternalRef,
  formatSectionBadge,
  getRefIconShapes,
  isExternalHttpHref,
  shouldShowSectionBadge,
} from './internal-refs.mjs';

const HEADING_TAGS = new Set(['h1', 'h2', 'h3', 'h4', 'h5', 'h6']);
const MEDIA_TAGS = new Set(['img', 'svg', 'picture', 'figure', 'video']);

const textOf = (node) => {
  if (!node) return '';
  if (node.type === 'text') return node.value ?? '';
  return (node.children ?? []).map(textOf).join('');
};

const containsMedia = (node) => {
  if (!node || typeof node !== 'object') return false;
  if (node.type === 'element' && MEDIA_TAGS.has(node.tagName)) return true;
  if (node.type === 'raw' && /<(?:img|svg|picture|figure)\b/i.test(node.value ?? '')) return true;
  return Array.isArray(node.children) && node.children.some(containsMedia);
};

const addClass = (node, name) => {
  node.properties ??= {};
  const existing = node.properties.className;
  const list = Array.isArray(existing) ? existing : existing ? [String(existing)] : [];
  if (!list.includes(name)) list.push(name);
  node.properties.className = list;
};

const buildIconNode = (kind) => ({
  type: 'element',
  tagName: 'svg',
  properties: {
    className: ['internal-ref__icon'],
    ariaHidden: 'true',
    focusable: 'false',
    viewBox: '0 0 16 16',
    width: 14,
    height: 14,
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.5,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
  },
  children: getRefIconShapes(kind).map((shape) => ({
    type: 'element',
    tagName: shape.tag,
    properties: { ...shape.attrs },
    children: [],
  })),
});

export default function rehypeInternalRefs() {
  return (tree) => {
    const walk = (node, insideHeading = false) => {
      if (!node || !Array.isArray(node.children)) return;
      const inHeading = insideHeading || (node.type === 'element' && HEADING_TAGS.has(node.tagName));

      for (const child of node.children) {
        if (child.type !== 'element') continue;

        if (child.tagName === 'a') {
          const props = (child.properties ??= {});
          const href = typeof props.href === 'string' ? props.href : '';
          if (!inHeading && href && !props.dataInternalRef && !containsMedia(child)) {
            const labelText = textOf(child).replace(/\s+/g, ' ').trim();
            if (labelText) {
              const ref = classifyInternalRef(href);
              if (ref) {
                props.dataInternalRef = ref.type;
                props.dataRefKind = ref.kind;
                addClass(child, 'internal-ref');

                const newChildren = [
                  buildIconNode(ref.kind),
                  {
                    type: 'element',
                    tagName: 'span',
                    properties: { className: ['internal-ref__label'] },
                    children: child.children ?? [],
                  },
                ];

                if (shouldShowSectionBadge(ref, labelText)) {
                  newChildren.push({
                    type: 'element',
                    tagName: 'span',
                    properties: { className: ['internal-ref__section'], ariaHidden: 'true' },
                    children: [
                      {
                        type: 'element',
                        tagName: 'span',
                        properties: { className: ['internal-ref__sep'] },
                        children: [{ type: 'text', value: '›' }],
                      },
                      {
                        type: 'element',
                        tagName: 'span',
                        properties: { className: ['internal-ref__hash'] },
                        children: [{ type: 'text', value: formatSectionBadge(ref.hash) }],
                      },
                    ],
                  });
                }

                child.children = newChildren;
                continue;
              }

              if (isExternalHttpHref(href)) {
                props.dataExternalLink = '';
                if (!/[↗→]$/.test(labelText)) {
                  child.children = [
                    ...(child.children ?? []),
                    {
                      type: 'element',
                      tagName: 'span',
                      properties: { className: ['external-link-arrow'], ariaHidden: 'true' },
                      children: [{ type: 'text', value: '↗' }],
                    },
                  ];
                }
              }
            }
          }
          continue;
        }

        walk(child, inHeading);
      }
    };

    walk(tree, false);
  };
}
