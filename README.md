# urstore.co — free shopping app starter

A responsive, installable PWA starter with product catalogue, category filters, search, sorting, product detail dialogs, cart, wishlist and a demo order enquiry form.

## Important before launch
- Product names, prices and photos are sample/demo content. Replace them with products you actually sell and have permission to use.
- The checkout is **not a payment gateway**. It only prepares an order enquiry locally. No order is sent to a store owner.
- Cart and wishlist are stored in the visitor's browser using local storage. They are not synced across devices.
- Google Fonts and product photos are loaded from external services, so those images/fonts need internet access.
- Do not collect customer personal details until you have a privacy notice and a secure process to receive and protect enquiries.

## Publish free with GitHub Pages
1. Create or sign in to a GitHub account.
2. Create a **public** repository named `urstore`.
3. Upload all files and folders from this project (keep `index.html` at the repository root).
4. Open **Settings → Pages**.
5. Under **Build and deployment**, choose **Deploy from a branch**.
6. Choose branch `main` and folder `/ (root)`, then Save.
7. Wait for the Pages URL shown on that screen. It will look like `https://YOUR-USERNAME.github.io/urstore/`.
8. Open the URL on your phone. In Safari on iPhone use Share → Add to Home Screen. In Chrome on Android use the menu → Install app / Add to Home screen.

## Edit products
Open `app.js` and edit the `products` array near the top. Each product has:
- `id`: unique number
- `name`: product name
- `category`: category label
- `price`: number in INR
- `tag`: small label (can be empty)
- `image`: public image URL
- `desc`: short description

Make sure product categories match the category list in `app.js`.

## Update after editing
Upload the changed files to the same GitHub repository. GitHub Pages will redeploy automatically.

## Free custom-domain note
The free Pages URL is included. A custom `.co` domain is normally paid, and you must own it to use it.
