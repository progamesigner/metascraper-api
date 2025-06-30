import { logger } from '@bogeychan/elysia-logger';
import { serverTiming } from '@elysiajs/server-timing';
import { swagger } from '@elysiajs/swagger';
import { Elysia, t } from 'elysia';
import { default as createMetascraper } from 'metascraper';
import { default as audioRules } from 'metascraper-audio';
import { default as authorRules } from 'metascraper-author';
import { default as dateRules } from 'metascraper-date';
import { default as descriptionRules } from 'metascraper-description';
import { default as iframeRules } from 'metascraper-iframe';
import { default as imageRules } from 'metascraper-image';
import { default as instagramRules } from 'metascraper-instagram';
import { default as langRules } from 'metascraper-lang';
import { default as logoRules } from 'metascraper-logo';
import { default as logoFaviconRules } from 'metascraper-logo-favicon';
import { default as publisherRules } from 'metascraper-publisher';
import { default as spotifyRules } from 'metascraper-spotify';
import { default as telegramRules } from 'metascraper-telegram';
import { default as titleRules } from 'metascraper-title';
import { default as urlRules } from 'metascraper-url';
import { default as videoRules } from 'metascraper-video';
import { default as xRules } from 'metascraper-x';
import { default as youtubeRules } from 'metascraper-youtube';

const metascraper = createMetascraper([
  // Core essential rules
  audioRules(),
  authorRules(),
  dateRules(),
  descriptionRules(),
  iframeRules(),
  imageRules(),
  langRules(),
  logoFaviconRules(),
  logoRules(),
  publisherRules(),
  titleRules(),
  urlRules(),
  videoRules(),

  // Vendor specific rules
  instagramRules(),
  spotifyRules(),
  telegramRules(),
  xRules(),
  youtubeRules(),
]);

new Elysia()
  .use(logger())
  .use(serverTiming())
  .use(swagger())
  .get(
    '/',
    async ({ query: { url } }) =>
      fetch(url)
        .then((response) => response.text())
        .then((html) => metascraper({ html, url }))
        .then(Response.json),
    {
      query: t.Object({
        url: t.Readonly(
          t.String({ format: 'uri', description: 'The URL to scrape' }),
        ),
      }),
    },
  )
  .post(
    '/',
    async ({ body: html, headers: { 'x-scrape-url': url } }) =>
      metascraper({ html, url }).then(Response.json),
    {
      body: t.String(),
      headers: t.Object({
        'x-scrape-url': t.Readonly(
          t.String({ format: 'uri', description: 'The base URL' }),
        ),
      }),
    },
  )
  .onError(({ code, error }) => {
    console.error(error);
    return Response.json({ error: code }, { status: 500 });
  })
  .listen(3000, (server) => {
    console.log(`Listening on http://${server.hostname}:${server.port} ...`);
  });
