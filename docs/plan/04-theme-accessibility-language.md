# 04 Theme, accessibility, language

## Theme

- The site follows the sun in Kampala: light from 07:00 to 19:00 there, dark at night. A visitor can choose light or dark instead, and that is remembered.
- The choice is applied before the page paints, so there is no flash.
- Colours are variables in `app/globals.css`. **Never write a hex colour in a component.** Use the Tailwind names (`bg-obsidian`, `text-softwhite`, `text-emerald-glow`) or `var(--gold)`.
- Names describe the dark theme for historical reasons: `obsidian` means page background and `softwhite` means main text, in both themes. `snow` and `ink` never change; use them over photographs.
- Gold is darker in the light theme so that text stays readable.

## Accessibility: WCAG 2.2 AA is the target

| Area | Rule |
| --- | --- |
| Structure | One `h1`, headings in order, labelled landmarks, skip link first |
| Navigation | Current page marked with `aria-current`; the phone menu reports open or closed, and Escape closes it |
| System map | Tabs that follow the standard arrow, Home and End keys |
| Picture viewer | Native dialog: focus stays inside, Escape closes, focus returns |
| Filters | Buttons with `aria-pressed`; the new count is announced |
| Forms | Visible labels; errors and success announced |
| Motion | Everything still works with reduced motion |
| Touch | Main controls at least 44 px |

ARIA is added only where HTML has no element for the job.

## Language

- **Our own pages:** `/sw` and `/fr`, one complete page each, from `lib/translations.ts`. Until a fluent speaker approves the text and `reviewed` is set to true, search engines are told not to list them.
- **Every other page:** the language menu opens it on Google Translate, marked "by Google". This covers nine languages, including Luganda.
- Google keeps the language in the page address. `components/TranslatedLinks.tsx` carries it from page to page, and the contact form sends to the real site.
- The menu never switches a visitor's language by location.

To add a language: copy an entry in `lib/translations.ts`, translate it, and set `page` for it in `lib/languages.ts`.
