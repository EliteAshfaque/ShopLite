# ShopLite

Small catalog app I built for this assignment. Expo + TypeScript. Same code on iOS, Android and web.

You can browse products, search by name, open a product, heart it, and add it to a cart. Favorites and cart are still there after you close the app.

## Setup

Node 22 or newer.

```bash
npm install

npm run ios
npm run android
npm run web
```

If a simulator is already open, those should just launch. On a real device I used Expo Go (`npx expo start`).

Web runs at http://localhost:8081 after `npm run web`. There is also a hosted build at https://shoplite.expo.app.

## Overview

- Product list with image, name and price
- Client-side search
- Details screen with favorite toggle and add to cart
- Favorites tab, same grid as the list
- Deep links: `/product/{id}` on web, `myshoplite://product/{id}` on native
- 1 column under 768px, 2 columns from 768px up

On phones you pull the list to refresh. On web there is a refresh button next to search. If the mock API is down I fall back to a local JSON file.

Stack: Expo Router, Redux Toolkit, redux-persist, AsyncStorage, Axios, Jest, ESLint, Prettier.

## Technical decisions

### State

One Redux store, three slices. I would not use Context for this.

`products` loads the catalog through `loadProducts` (`createAsyncThunk` + `extraReducers`). That thunk calls `fetchProducts()` in `src/services/productService.ts`, which tags each result as `live` (API) or `backup` (local JSON). Catalog is not persisted — pull to refresh / the web refresh button reloads it. Cart and favorites only reconcile against a **live** catalog so a network fallback does not wipe saved data.

`favorites` and `cart` are normal reducers (`toggleFavorite`, `addToCart`, `setQuantity`).

Screens use hooks instead of wiring the store in every file:

- `useProducts()`
- `useFavoriteIds()`
- `useCartItemCount()`

### Layout

Routes in `app/` only render screens from `src/features/`. Shared UI is in `src/components/`. API code is in `src/services/`.

Wide web (1024+) gets a sidebar. Below that it is the bottom tabs.

### Persistence

redux-persist, whitelist `favorites` and `cart` only. AsyncStorage on native, localStorage on web. If a storage **read** fails on startup, writes are blocked until the app reloads successfully, so an empty rehydrate cannot overwrite valid data.

### Performance

`FlatList` + memoized `ProductCard`. Search filters what is already in the store so typing does not fire another request. After the first load, list / details / favorites / cart all read the same `products` slice.

### Security

No login, no payments, no API keys in the repo. Product payload is checked at runtime in `isProduct` before the UI uses it. Favorites and cart IDs stay on the device.

### Errors and edge cases

Failed product images fall back to a placeholder (`ProductImage`). Cart and favorites drop stale IDs only after a **live** catalog load. Backup catalog data shows a banner on the product list. If AsyncStorage fails on startup, the app shows retry (full reload) / continue instead of crashing.

### Testing

```bash
npm test
```

- ProductCard render, press, favorite
- products slice success / fail (including `live` vs `backup` metadata)
- favorites and cart reducers
- cart and favorites reconcile only on live catalog loads; backup loads keep persisted ids
- favorites written to AsyncStorage via redux-persist
- product grid cell width for one-column, two-column, and odd row counts

I also run `npm run typecheck` and `npm run lint`.

## API

`https://mocki.io/v1/c53fb45e-5085-487a-afac-0295f62fb86e`

`{ id, name, description, price, image }[]`

The assignment mock URL was returning 404 while I was building this. With network available, the app tries that URL first, then the same catalog JSON on GitHub, and tags the result as **live** (no banner). Only when every network fetch fails does it load bundled `recoveredCatalog.json` as **backup** and show the offline notice. If that file is also invalid you get the error screen with retry.

Deep link scheme is `myshoplite` in `app.json`.

## Screenshots

List screen (products + search), 1 column on mobile:

![listing](assets/screenshots/listing.png)

Same list on web, 2 columns:

![web listing](assets/screenshots/listing-web.png)

Details, with favorite toggle:

![details](assets/screenshots/product-details.png)

Favorites:

![favorites](assets/screenshots/favorites.png)

Deep link `/product/1` (`https://shoplite.expo.app/product/1`, native is `myshoplite://product/1`):

![deep link](assets/screenshots/deep-link.png)
