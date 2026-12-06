# Field & Fable

A responsive Ethiopia-focused animal goods storefront concept with a small Node.js API. It includes Birr-priced example products, category filters, a shopping bag, a sample checkout endpoint, example pet profiles, and meet-and-greet inquiries. Addis Ababa is the illustrative launch area; it is not a real service commitment.

## Run locally

Requires Node.js 18 or newer. No package installation is needed.

```sh
npm start
```

Open `http://localhost:3000`. If port 3000 is already in use, choose another port:

```powershell
$env:PORT = '3187'; npm start
```

Then open `http://localhost:3187`.

## Deploy on Netlify

The included `netlify.toml` publishes the `public` folder and deploys the API as Netlify Functions. The `/api/products`, `/api/pets`, `/api/orders`, and `/api/pet-inquiries` routes are mapped to those functions.

From a terminal with the Netlify CLI installed and signed in, run:

```sh
netlify deploy --prod
```

The first deploy may ask you to create or link a Netlify site. Netlify will print the public URL when deployment finishes.

## Deploy on Render

The included `render.yaml` describes a free Node web service. In Render, create a new Blueprint from this project/repository and deploy the `field-and-fable` service. Render will provide the public URL after the first build.

## Demo behavior

- Checkout is a sample flow and does not take payment.
- Orders and pet inquiries are demo-only. Netlify Functions do not save them permanently; connect a database and a secure order/contact workflow before accepting real orders.
- Newsletter signup only displays a demo confirmation.
- Product cards use custom inline illustrations inspired by the reference cards. Pet portraits are illustrative Unsplash photos, and the Ethiopian highland landscape is credited on the page to A. Davey under CC BY 2.0. Replace sample portraits with authorized photos before a real launch.
- Product prices are examples in Ethiopian Birr. Meat and poultry prices are shown as references from public listings, while eggs, pet goods, and textiles use sample amounts. Check the current seller and pack size before publishing real prices.
- The Ethiopian highlands landscape image is credited in the page to A. Davey under CC BY 2.0.
- Before taking real orders, connect a durable database, a payment provider, and a secure order/contact workflow. Confirm farm sourcing, availability, pricing, delivery terms, and animal care details before publishing them as real claims.
