# Fastor mobile UI

A React and Vite implementation of the four screens in the supplied Figma design export.

## Live Link = https://brahmaverse-ai-azure.vercel.app/

## Run locally

```sh
npm ci
npm run dev
```

Open the URL printed by Vite. For a production build, run `npm run build`.

## Demo flow

Enter any 10-digit mobile number and any 6-digit code. Open the pizza promotion,
choose a portion and quantity, then add the item to the cart. The blue button on
the menu shows the cart selection.

Direct screen links are available at `/#signup`, `/#verify`, `/#home` and
`/#detail`. The demo uses local React state. SMS delivery, payments and live
order tracking are outside the frontend demo. Food photos and the status, keypad, and menu icons come from the Figma export.

## Figma measurements

The reference frames are 375 × 812 px. Positions below use the top-left
corner of each frame as the origin.

| Screen | Elements checked |
| --- | --- |
| Signup | Phone field at (20, 232), 335 × 48 px. Get OTP at (20, 457), 334 × 48 px. |
| Verification | Code fields at (20, 222), each 36 × 48 px. Continue at (20, 469), 334 × 48 px. |
| Home | Best seller photos start at (29, 222). Promotion at (28, 350), 323 × 128 px. First order starts at (26, 576). |
| Product | Pizza at (24, 82), 323 × 223 px, with 36 px corners. Add to cart at (20, 722), 334 × 48 px. |

The primary buttons use Mulish SemiBold at 16 px, #FF5701, and 10 px
corners. Menu and product copy use League Spartan, the location and
greeting use Inter, and the signup terms use Poppins.
