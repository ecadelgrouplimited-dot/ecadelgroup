# 04 Theme, accessibility, language

## Theme

- Dark is the default because it is the brand. The visitor's choice is remembered.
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

## Language (next phase)

Automatic translation in the visitor's browser is invisible to search engines and often wrong in Ugandan languages. Plan:

1. **Addresses per language:** `/fr/work/reberon-hotel`, with English staying where it is.
2. **Order:** Swahili, French, then Luganda.
3. **How:** text already lives in `lib/`. A script translates each entry with an AI model into `lib/i18n/<language>/`, keyed to the English text so only changed text is redone.
4. **Review:** a fluent speaker approves each file. Unapproved pages stay out of search with `noindex`.
5. **Switcher:** next to the theme button; each language written in its own name; choice remembered; never switched by location.
6. **Search:** `hreflang` links between versions, and a sitemap per language.

Text still written inside the older About, Labs and Contact sections has to move into `lib/` first.
