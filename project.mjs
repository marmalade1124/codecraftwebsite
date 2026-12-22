export function buildInquiryUrl(href, plan, extras) {
  const url = new URL(href);
  url.searchParams.set('project', plan);
  for (const extra of extras) url.searchParams.append('extra', extra);
  return url.href;
}
