const LEGACY_UA =
  /Nokia|Symbian|Series60|S60|MIDP|J2ME|CLDC|Opera Mini|Opera Mobi|SonyEricsson|BlackBerry|NetFront|Obigo|UP\.Browser/i;

export const onRequest: PagesFunction = async (context) => {
  const url = new URL(context.request.url);
  if (url.pathname !== '/' && url.pathname !== '/en' && url.pathname !== '/en/') {
    return context.next();
  }
  const ua = context.request.headers.get('user-agent') || '';
  if (!LEGACY_UA.test(ua)) {
    return context.next();
  }
  const nokiaUrl = new URL('/nokia/', url.origin);
  return context.env.ASSETS.fetch(new Request(nokiaUrl, context.request));
};
