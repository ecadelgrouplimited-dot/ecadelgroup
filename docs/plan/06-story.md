# 06 The story

**If a system can't survive a blackout, it isn't made for Africa.** Everything on the site follows from that sentence.

## What we say, in this order

1. **Why we exist.** Most software was made for somewhere else. It assumes steady power, constant internet, cards, new phones and data kept abroad.
2. **What we build.** Any kind of system, at any size, from one phone to a continent.
3. **Proof.** Reberon Hotel first, then other clients.
4. **What we own.** Seven platforms of our own.
5. **One question:** what must not stop?

Client projects are proof. They never set the limit of what we offer. A service page may describe work we haven't delivered yet, but it must say so if asked, and it must never show invented results.

## How it looks

One street in Kampala at nightfall, drawn in `components/story/Skyline.tsx`.

- **Grid lights** go out when the power does. **Held lights** stay on: the school, clinic, shop, hotel and depot.
- On the landing page the power fails once by itself. The visitor can then use the switch.
- Every inner page opens on the same street with the power out, looking at one lit place. Choose it with `place`.
- Gold means "still working". Don't use it only as decoration.
- `.night` keeps a section dark in both themes.

## Care taken

- The flicker is two dips, under the limit of three flashes a second.
- With reduced motion, nothing changes until the visitor presses the switch.
- The switch is a real switch for screen readers, and the four places announce what changed.
- The drawing is decorative. The words under it carry the meaning.

## Writing

- Every service has a `blackout` line in `lib/services.ts`: what still works when the power goes.
- Say what happens to a person: "Reception checks guests in". Avoid "resilient infrastructure".
