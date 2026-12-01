HOW TO CHANGE THE PHOTOS ON THIS WEBSITE
========================================

You never need to touch any code. You only replace files in this folder.

1. Find the file name you want to change in the list below.
2. Save your photo in this folder with EXACTLY the same name
   (choose "Replace the file" when Windows asks).
3. Refresh the website with Ctrl + F5.

Not sure which file is which?
  Add ?labels to the end of the web address, for example  index.html?labels
  If the address already has a ? in it, add &labels instead,
  for example  product.html?id=01&labels
  Every image then shows its file name in a small black tag.
  The tags stay on while you click around in the same browser tab.
  To turn them off, use  index.html?labels=off  or close the tab.

Things to watch out for
  - Names must be lower case and end in .jpg
  - If a photo does not change, check that it is not called "hero.jpg.jpg"
    (in File Explorer: View > Show > File name extensions).
  - iPhone .HEIC photos must be exported as JPG first. Renaming is not enough.
  - Any photo shape works. The site crops it to fit and keeps the middle,
    so keep the important part of the photo near the centre.
  - Photos over about 1 MB load slowly. 2400 pixels wide is plenty.


MAIN PICTURES
-------------
File name              Where it appears                  Recommended shape
hero.jpg               Home: big picture at the top      Wide landscape 16:9 (2400 x 1350)
                       (headline sits at the bottom left; cropped tall on phones)
story.jpg              Home: brand story picture         Wide landscape 2:1 (2000 x 1000)
tile-tops.jpg          Home: Tops tile                   Portrait 4:5 (1200 x 1500)
tile-bottoms.jpg       Home: Bottoms tile                Portrait 4:5 (1200 x 1500)
tile-accessories.jpg   Home: Accessories tile            Portrait 4:5 (1200 x 1500)
                       (tiles are cropped to landscape 4:3 on phones)
about-1.jpg            About: first section              Portrait 4:5 (1200 x 1500)
about-2.jpg            About: second section             Portrait 4:5 (1200 x 1500)


PRODUCT PICTURES - all portrait 4:5 (1200 x 1500)
-------------------------------------------------
  a = main picture: Shop cards, Home "featured" cards, "You may also like",
      first in the Product page gallery, the cart panel and Profile sample orders
  b = second picture: shown when the mouse is over a card,
      and second in the Product page gallery

product-01-a.jpg   product-01-b.jpg   Training Tee          (Tops, featured on Home)
product-02-a.jpg   product-02-b.jpg   Cut-Off Tank          (Tops)
product-03-a.jpg   product-03-b.jpg   Heavyweight Hoodie    (Tops, featured on Home)
product-04-a.jpg   product-04-b.jpg   Training Shorts       (Bottoms, featured on Home)
product-05-a.jpg   product-05-b.jpg   Tapered Joggers       (Bottoms, featured on Home)
product-06-a.jpg   product-06-b.jpg   Relaxed Sweatpants    (Bottoms)
product-07-a.jpg   product-07-b.jpg   Lifting Gloves        (Accessories)
product-08-a.jpg   product-08-b.jpg   Crew Socks, 3 Pairs   (Accessories)
product-09-a.jpg   product-09-b.jpg   Lifting Belt          (Accessories)

To change a product's name, price or description, edit js/products.js
To change any other text, edit js/i18n.js
