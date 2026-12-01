// Machine-readable 7-compositor matrix (M6a.3). Generated from the same
// data module as /desktop, so the endpoint can never drift from the page.
import { compositorMatrix } from '../../data/compositors';

export const prerender = true;

export const GET = () =>
  new Response(
    JSON.stringify(
      {
        source: 'src/data/product/editions.json (pinned catalogue) via src/data/compositors.ts',
        note: 'planned means no live session or capability is asserted until QA promotes it in the catalogue',
        compositors: compositorMatrix,
      },
      null,
      2,
    ),
    { headers: { 'content-type': 'application/json; charset=utf-8' } },
  );
