import { siteUrl } from '../src/lib/site.ts';

export function onRequest(context) {
  const requestUrl = new URL(context.request.url);
  if (requestUrl.hostname !== 'toukei-site.pages.dev') {
    return context.next();
  }

  const destination = new URL(siteUrl);
  destination.pathname = requestUrl.pathname;
  destination.search = requestUrl.search;
  return Response.redirect(destination, 301);
}
