# Content

Every word on the site lives here, one file per part of the page, with all languages side by side:

```ts
tagline: {
    en: "I build *fast, tested, production-grade* web interfaces.",
    pl: "Tworzę *szybkie, dokładnie przetestowane* interfejsy webowe gotowe na produkcję.",
    uk: "Я створюю *швидкі, ретельно протестовані* вебінтерфейси production-рівня.",
},
```

`index.ts` assembles `source` and pins it with `satisfies ContentSource` (`src/types/content.ts`). A translatable field is `Localized`: one string for every language of `locales.ts`, so a text missing in one of them fails the type check. `sections` in `site.ts` decides which sections the page shows and in what order.

## Markup

The longer texts accept a small markup - `**bold**`, `*accent*`, `[label](target)` - in the rich fields listed in `src/i18n/fields.ts` only. It is rendered by one component without raw HTML and stripped for meta tags and images.

## Checks

The build checks the content and names the field of every problem, among others: an empty text, broken markup, an unknown link reference, a link that is not https, mail, an anchor or a site path, a file missing from `public/`, a section listed twice, a button pointing at a section that is not on the page, a month not written as `YYYY-MM`, a period that ends before it starts.

## Languages and addresses

The languages and the default one come from `locales.ts`; the addresses follow them. The default language lives at `/`, every other one under its prefix:

| Address                                 | What it shows                                          |
| --------------------------------------- | ------------------------------------------------------ |
| `/`                                     | the page in the default language, English              |
| `/pl`, `/uk`                            | the page in Polish, in Ukrainian                       |
| `/en`, `/en/...`                        | a permanent redirect to the same address without `/en` |
| an unknown address under `/pl` or `/uk` | a 404 page in that language                            |
| any other unknown address               | a 404 page in the default language                     |

An unknown address that looks like a file - a dot in it, as in `/old.pdf` - skips this and gets the framework's plain 404. The site never picks a language for the visitor and sets no cookies: the address alone decides.

## Recipes

- **A section.** Add its id to `SECTION_IDS` in `src/constants/sections.ts`; its texts to a new file here, added to `source` in `index.ts` under the section's id; its type, extending `SectionMeta` (`label`, and `nav` - `null` keeps it out of the navigation), to `ContentSource` in `src/types/content.ts`, and its slice to the fixture in `src/test/fixtures/content`; the component to `src/components/sections/<Name>/` and to `SECTIONS`; then list the id in `site.sections`. The type of `SECTIONS` fails until the component is there.
- **A language.** Add it to `LOCALES` and `LOCALE_META` in `locales.ts`; the type check then lists every `Localized` field still missing it. Add its letters to `UNICODES` in `scripts/web-fonts.mjs` and build the web fonts again; the static fonts of `theme/fonts/` must cover its alphabet too, as they draw the previews. Routing, metadata, the sitemap, the previews and the tests follow `LOCALES` by themselves.
- **A field.** Add it to the type in `src/types/content.ts`, the value to its file here and to the fixture; a field with markup also goes to `richFields` in `src/i18n/fields.ts`, a link, file, month, period or refs object to `linkFields`, `fileFields`, `monthFields`, `periodFields` or `refsFields`, so `validateContent` checks it. The component reads it from its `content` slice.
