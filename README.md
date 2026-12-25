# James Finn: personal training and online coaching

Portfolio site for James Finn, a personal trainer in Hull. Built with Next.js, React, TypeScript, Tailwind CSS, Motion, Three.js and React Three Fiber.

## Run it

Needs Node.js 20.9 or newer.

```powershell
npm install
npm run dev
```

Other commands: `npm run build`, `npm start`, `npm run lint`, `npm run typecheck`.

## Before launch: check with James

Everything below is set in [src/config/site.ts](src/config/site.ts).

| What | Setting | Now |
| --- | --- | --- |
| WhatsApp number, taken from an old graphic | `contact.whatsapp.confirmed` | `false`, so the site shows "awaiting confirmation" beside it |
| Free first session still offered | `consultation.introSessionConfirmed` | `false`, so the site points to his PureGym profile instead of promising it |
| "Book your free consultation" wording | `consultation.cta` | As briefed. Change it if consultations are not free |
| Online and in-person prices | `programmes.online.price`, `programmes.inPerson.price` | `null`, shown as "Enquire for current pricing" |
| 6 Week Shred | `programmes.shred.status` | `"past"`. Set to `"live"` only if James is running it, and check the price first |
| Photographs | `photos.hero`, `photos.portrait` | His PureGym profile portrait. **Permission to use it here still needs confirming.** Set to `null` to remove |
| Client transformations | `transformations`, `demoGallery` | **Demo stock photos of models, labelled as demo.** Empty `demoGallery` before launch, or add approved clients to `transformations`, which replaces them |
| Privacy policy and terms | `src/app/privacy`, `src/app/terms` | Drafts for James to review. Remove the "Draft" line in `LegalPage.tsx` once approved |

Use only photographs James owns or has permission to publish. The demo photos and their sources are listed in `CREDITS.md`.

## Settings for the live site

Copy `.env.example` to `.env.local`, or set these with your host:

- `NEXT_PUBLIC_SITE_URL`: the live address. Used for search, sharing and the sitemap.
- `NEXT_PUBLIC_ENQUIRY_ENDPOINT`: optional. See below.

## How enquiries work

There is no backend. The form checks the details, then opens WhatsApp with the enquiry written out, and the visitor presses send there. The site never says an enquiry has been sent or a session booked at that point.

To receive enquiries by email instead, set `NEXT_PUBLIC_ENQUIRY_ENDPOINT` to a form service such as Formspree, or to your own API. The form then POSTs JSON with `name`, `email`, `whatsapp`, `goal`, `coachingType`, `experience`, `message` and `consent`. Any 2xx reply counts as sent. The privacy policy text switches to match.

## Adding a client transformation

Put the photos in `public/photos`, then add an entry:

```ts
export const transformations: ClientTransformation[] = [
  {
    id: "client-a",
    name: "Client A",
    before: { src: "/photos/a-before.webp", alt: "Client A before coaching", width: 1200, height: 900 },
    after: { src: "/photos/a-after.webp", alt: "Client A after coaching", width: 1200, height: 900 },
    duration: "16 weeks",
    metrics: [{ label: "Verified measure", value: "Verified figure" }],
    testimonial: "The client's own approved words",
  },
];
```

Get written consent for the photos, figures and quote first. The gallery length adjusts itself.

## 3D scene

One fixed canvas sits behind the page. All equipment is built in code, so there are no model files to load. `src/components/scene/poses.ts` sets where each object sits in each section.

- Phones and modest devices get a lighter version: fewer pixels, no shadows, less dust.
- Visitors with reduced motion, data saver or no WebGL get the page without the 3D equipment. The hero photo shows for everyone.
- Add `?3d=off`, `?3d=low` or `?3d=high` to the address to preview each one.

## Measuring conversions

No analytics are installed and no cookies are set. The site fires a `jf:conversion` browser event for `consultation_cta_click`, `whatsapp_enquiry`, `instagram_enquiry`, `coaching_enquiry` and `quiz_complete`, with no personal details. To record them, add your analytics after getting consent, then listen:

```ts
window.addEventListener("jf:conversion", (e) => {
  // (e as CustomEvent).detail is { event, source }
});
```

Update the privacy policy if you do.
