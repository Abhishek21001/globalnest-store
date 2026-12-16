# GlobalNest — free starter storefront

This is a static storefront starter built with HTML, CSS and JavaScript. It is designed for a zero-subscription launch and can be hosted on GitHub Pages.

## Included
- Responsive storefront and product catalogue
- Category filters
- Shopping bag with quantity controls
- USD, GBP, CAD and AUD display (illustrative fixed conversion rates)
- WhatsApp order-enquiry flow
- About, FAQ and contact sections
- No paid theme, framework or backend required

## Important before publishing
This is a demo storefront, not a live transactional ecommerce system.
- Product listings, images and prices are examples. Confirm that each product is offered by your chosen supplier, replace mockups with supplier-approved images, and enter current supplier costs.
- Currency conversion rates are fixed illustrative values in app.js, not live exchange rates.
- The website does not collect card payments, calculate tax, confirm inventory, create supplier orders or automatically sync fulfilment.
- The customer bag is held in page memory only and clears when the page is refreshed.
- Add your WhatsApp Business number to config.js as digits only, including country code. Do not publish until you have tested it.
- Add a store email if desired. Add accurate shipping, returns, privacy and terms policies before accepting orders.
- Confirm your Indian business, GST/export, payment gateway, foreign exchange and destination-country obligations with qualified providers/advisers.

## Configure your store
1. Open config.js.
2. Set whatsappNumber to your business number in international format, digits only.
3. Set storeEmail if you want to add an email contact in a future revision.
4. In app.js, replace the sample products, prices, descriptions and images with verified supplier listings.
5. Update the illustrative currency rates in rates or remove currency conversion until you have a reliable rate source.

## Publish free with GitHub Pages
1. Open Settings → Pages in this repository.
2. Under Build and deployment, choose Deploy from a branch, select main and / (root), then save.
3. Wait for GitHub Pages to publish the site. The URL will be shown in the Pages settings.
4. Open the published URL on a phone and computer. Test every link, filter, currency selector, cart and WhatsApp enquiry.
5. Keep the repository public for the free GitHub Pages option. GitHub Pages is static hosting; it is not a payment processor or ecommerce backend.

## Suggested order workflow
1. Customer adds products and sends an enquiry.
2. You reply manually and confirm destination, product, variant, supplier stock, production cost, shipping, duties/taxes, delivery estimate and total.
3. Send a payment request only through a payment provider that has approved your account and supports the transaction.
4. After funds are actually available and the order details are verified, place the supplier order.
5. Send tracking details and manage customer support/refunds manually.

## Files
- index.html — page structure
- styles.css — responsive styling
- app.js — product catalogue, filters, currency display and cart
- config.js — store-specific settings