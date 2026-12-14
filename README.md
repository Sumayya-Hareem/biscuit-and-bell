# Biscuit & Bell

A multi-page website for a made-up neighbourhood cat shop. It is a sample site: the shop, prices, reviews and people are placeholders, and none of the forms send anything.

## Pages

- `index.html`: home, with a video slideshow and Bell's night-shift clip
- `shop.html`: 18 products with filters, a food finder, saved items and a basket
- `product.html#<id>`: a page for each product
- `adopt.html` and `cat.html#<id>`: the adoption corner and a page for each cat
- `services.html`: grooming, cat hotel, vet check-in, microchipping and behaviour chat, with a sample booking form
- `school.html` and `guide.html#<id>`: care guides, a first-week checklist and a household safety check
- `community.html`, `about.html` and `visit.html`: reviews, wall of fame, events, story, opening hours and map

Detail pages read their id from the URL hash, for example `product.html#cat-tree`.

## Running it

There is no build step. Open `index.html` in a browser, or serve the folder:

```
python3 -m http.server 8000
```

It also works on GitHub Pages from the repository root, because every link is relative.

The basket, saved items and checklist are kept in the browser's `localStorage`.

## Credits

Cat photos are by Max Ogden from [maxogden/cats](https://github.com/maxogden/cats). Product photos are from Pexels, and the videos are Mixkit stock videos under the Mixkit free licence. The full list with links is under "Photo and video credits" in the footer of every page. Copyright of the photos and videos stays with their authors.
