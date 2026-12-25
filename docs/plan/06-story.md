# 06 The story

**If a system can't survive a blackout, it isn't made for Africa.** Everything on the site follows from that sentence.

## What we say, in this order

1. **Why we exist.** Most software was made for somewhere else. It assumes steady power, constant internet, cards, new phones and data kept abroad.
2. **What we build.** Any kind of system, at any size, from one phone to a continent.
3. **Proof.** Reberon Hotel first, then other clients.
4. **What we own.** Our own platforms.
5. **One question:** what must not stop?

Client projects are proof. They never set the limit of what we offer. A service page may describe work we haven't delivered yet, but it must say so if asked, and it must never show invented results.

## How it looks

One street in Kampala, drawn in `components/story/Skyline.tsx`. Five things happen to it, and the buildings keep working through all of them.

| Reality | What changes | Colour |
| --- | --- | --- |
| Blackout | Grid lights fail, stars come out | Gold |
| No signal | The mast loses its waves, the places stay linked to each other | Blue |
| Rain and bad roads | Storm, flooded road | Teal |
| Mobile Money and cash | Payments travel from a customer's phone | Yellow |
| Many languages | Greetings in seven languages | Coral |

- The home page moves through them every eight seconds. Choosing one stops the movement for good. There is a pause button.
- The reality on show colours the **whole page**. Inner pages use the one their subject has to survive: transport gets rain, finance gets Mobile Money. Set it with `reality` on `PageHeader`.
- Words are in `lib/realities.ts`, colours in `app/globals.css` under "Realities", drawings in `components/story/Weather.tsx`.
- Client pages keep the client's own colour.
- `.night` keeps a section dark in both themes.

## Care taken

- The flicker is two dips, under the limit of three flashes a second.
- With reduced motion, nothing moves until the visitor chooses a scene.
- The scene waits while it is out of view, or while someone is using its controls.
- The scenes are real tabs: arrow keys, Home and End work, and a change is announced only after the visitor asks for it.
- Every colour is checked for contrast in both themes.

## Writing

- Every service has a `blackout` line in `lib/services.ts`: what still works when the power goes.
- Say what happens to a person: "Reception checks guests in". Avoid "resilient infrastructure".
