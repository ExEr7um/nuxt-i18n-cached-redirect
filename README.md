# Locale redirect is lost on cached routes

```sh
npm install
npm run build
npm start
curl -i -H 'Accept-Language: fr' http://localhost:3000/
```

Expected: `302` to `/fr`. Actual: `200` with the English page.

The redirect works with `@nuxtjs/i18n` 10.1.1 and breaks in 10.1.2. Adding `nitro@3.0.26122300` to the dependencies gives the same result on Nitro 3.
