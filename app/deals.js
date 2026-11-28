// Deal data for DealHound's Black Friday 2026 finder.
// Every price below was checked on Nov 28, 2026: Best Buy and Target prices were
// read on the store's own product or search page; Amazon and Walmart prices were
// read in The Shortcut's Black Friday deals roundup (prices checked Fri Nov 27
// afternoon) and Popular Science's Amazon Black Friday roundup (updated Nov 24).
// `sale` and `was` are the store's own numbers; discount and savings are computed
// from them in verdict.js, so the figures on screen always add up.
// `lowest` is set only where the source reported a record-low price.

export const CHECKED_ON = 'Nov 28, 2026';

export const DEALS = [
  // ---- Best Buy (read on bestbuy.com, Nov 28, 2026) ----
  { id: 'hisense-qd5-98', name: 'Hisense 98" QD5 Hi-QLED 4K Fire TV (2026)', store: 'Best Buy', cat: 'TV', sale: 799.99, was: 2499.99, url: 'https://www.bestbuy.com/site/6685580.p?skuId=6685580', source: 'Best Buy product page', note: 'Doorbuster — ends Nov 28' },
  { id: 'lg-c6-65', name: 'LG 65" C6 OLED evo AI 4K Smart TV (2026)', store: 'Best Buy', cat: 'TV', sale: 1399.99, was: 2699.99, url: 'https://www.bestbuy.com/site/6673112.p?skuId=6673112', source: 'Best Buy product page', note: 'Doorbuster — ends Nov 28' },
  { id: 'iphone-air', name: 'Apple iPhone Air 256GB (Unlocked)', store: 'Best Buy', cat: 'Phones', sale: 799.99, was: 1099.99, url: 'https://www.bestbuy.com/product/apple-iphone-air-256gb-unlocked-space-black/JJGCQLRKC2', source: 'Best Buy product page', note: 'Unlocked, 256GB, Space Black' },
  { id: 'sony-xm5', name: 'Sony WH-1000XM5 Noise Cancelling Headphones', store: 'Best Buy', cat: 'Audio', sale: 169.99, was: 398.00, url: 'https://www.bestbuy.com/site/6505727.p?skuId=6505727', source: 'Best Buy product page', note: 'Black — lowest price reported', lowest: true },

  // ---- Walmart (The Shortcut roundup, prices checked Nov 27) ----
  { id: 'switch2-bundle-wm', name: 'Nintendo Switch 2 + Mario Kart World Bundle', store: 'Walmart', cat: 'Gaming', sale: 499.00, was: 549.99, url: 'https://www.walmart.com/ip/Nintendo-Switch-2-Mario-Kart-World-Bundle/20865751029', source: 'The Shortcut — Black Friday deals', note: 'Bundle with Mario Kart World', group: 'switch2-bundle' },
  { id: 'quest-3s-wm', name: 'Meta Quest 3S 128GB VR Headset', store: 'Walmart', cat: 'Gaming', sale: 297.00, was: 349.99, url: 'https://www.walmart.com/ip/17134772732', source: 'The Shortcut — Black Friday deals', note: '128GB' },
  { id: 'dualsense-wm', name: 'PlayStation DualSense Wireless Controller', store: 'Walmart', cat: 'Gaming', sale: 54.00, was: 74.99, url: 'https://www.walmart.com/ip/18248000428', source: 'The Shortcut — Black Friday deals', note: 'PS5 controller', group: 'dualsense' },
  { id: 'onn-tv-43-wm', name: 'onn 43" 1080p Smart TV', store: 'Walmart', cat: 'TV', sale: 89.00, was: 178.00, url: 'https://www.walmart.com/ip/20232568012', source: 'The Shortcut — Black Friday deals', note: '1080p smart TV' },
  { id: 'airpods-pro-3-wm', name: 'Apple AirPods Pro 3', store: 'Walmart', cat: 'Audio', sale: 149.00, was: 249.00, url: 'https://mttswdr.co/walmart-airpods-pro-3', source: 'The Shortcut — Black Friday deals', note: 'Lowest price yet', lowest: true, group: 'airpods-pro-3' },
  { id: 'beats-studio-pro-wm', name: 'Beats Studio Pro Over-Ear Headphones', store: 'Walmart', cat: 'Audio', sale: 99.00, was: 299.00, url: 'https://www.walmart.com/search?q=Beats+Studio+Pro', source: 'The Shortcut — Black Friday deals', note: 'Over-ear, noise cancelling' },

  // ---- Amazon (The Shortcut roundup, prices checked Nov 27) ----
  { id: 'galaxy-s26-ultra-amz', name: 'Samsung Galaxy S26 Ultra 256GB', store: 'Amazon', cat: 'Phones', sale: 949.99, was: 1399.99, url: 'https://www.amazon.com/dp/B0G4SX6C1G', source: 'The Shortcut — Black Friday deals', note: '256GB' },
  { id: 'fire-stick-4k-amz', name: 'Amazon Fire TV Stick 4K', store: 'Amazon', cat: 'TV', sale: 19.99, was: 59.99, url: 'https://www.amazon.com/dp/B0G4XRP464', source: 'The Shortcut — Black Friday deals', note: 'Lowest price reported', lowest: true },
  { id: 'airpods-pro-3-amz', name: 'Apple AirPods Pro 3', store: 'Amazon', cat: 'Audio', sale: 149.00, was: 249.00, url: 'https://www.amazon.com/dp/B0FQFB8FMG', source: 'The Shortcut — Black Friday deals', note: 'Lowest price yet', lowest: true, group: 'airpods-pro-3' },
  { id: 'dualsense-edge-amz', name: 'PlayStation DualSense Edge Wireless Controller', store: 'Amazon', cat: 'Gaming', sale: 169.00, was: 199.99, url: 'https://www.amazon.com/dp/B0BSYFB99D', source: 'The Shortcut — Black Friday deals', note: 'Pro controller for PS5' },
  { id: 'echo-studio-amz', name: 'Amazon Echo Studio Smart Speaker', store: 'Amazon', cat: 'Smart Home', sale: 159.99, was: 219.99, url: 'https://www.amazon.com/dp/B0DMQ1QMVV', source: 'The Shortcut — Black Friday deals', note: 'Smart speaker with Alexa' },

  // ---- Amazon (Popular Science roundup, updated Nov 24, 2026) ----
  { id: 'ninja-airfryer-amz', name: 'Ninja Air Fryer XL 5.5-Quart', store: 'Amazon', cat: 'Kitchen', sale: 89.99, was: 179.99, url: 'https://www.amazon.com/dp/B08QKTXT1N', source: 'Popular Science — Amazon deals', note: '5.5-quart basket' },
  { id: 'bose-micro-amz', name: 'Bose SoundLink Micro (2nd Gen) Speaker', store: 'Amazon', cat: 'Audio', sale: 79.00, was: 129.00, url: 'https://www.amazon.com/dp/B0FF4RY23S', source: 'Popular Science — Amazon deals', note: 'Sandstone color at this price' },
  { id: 'breville-barista-amz', name: 'Breville Barista Express Espresso Machine', store: 'Amazon', cat: 'Kitchen', sale: 494.95, was: 699.95, url: 'https://www.amazon.com/dp/B00CH9QWOU', source: 'Popular Science — Amazon deals', note: 'BES870XL, brushed stainless' },
  { id: 'dyson-v9-amz', name: 'Dyson V9 Motorbar Cordless Vacuum', store: 'Amazon', cat: 'Home', sale: 269.95, was: 599.99, url: 'https://www.amazon.com/dp/B0HGNPTSMT', source: 'Popular Science — Amazon deals', note: 'Lowest price reported', lowest: true },
  { id: 'echo-show-21-amz', name: 'Amazon Echo Show 21 Smart Display', store: 'Amazon', cat: 'Smart Home', sale: 349.99, was: 499.99, url: 'https://www.amazon.com/dp/B0CDWWS127', source: 'Popular Science — Amazon deals', note: '21-inch smart display' },
  { id: 'kindle-paperwhite-amz', name: 'Amazon Kindle Paperwhite (16GB)', store: 'Amazon', cat: 'Tablets', sale: 129.99, was: 199.99, url: 'https://www.amazon.com/dp/B0CFPJYX7P', source: 'Popular Science — Amazon deals', note: '16GB e-reader' },
  { id: 'fire-stick-4k-plus-amz', name: 'Amazon Fire TV Stick 4K Plus', store: 'Amazon', cat: 'TV', sale: 29.99, was: 69.99, url: 'https://www.amazon.com/dp/B0F7Z4QZTT', source: 'Popular Science — Amazon deals', note: 'Streaming stick' },
  { id: 'lego-battle-droid-amz', name: 'LEGO Star Wars Battle Droid with STAP', store: 'Amazon', cat: 'Toys', sale: 83.99, was: 139.99, url: 'https://www.amazon.com/dp/B0DRW6VY43', source: 'Popular Science — Amazon deals', note: 'LEGO Star Wars set' },
  { id: 'magna-tiles-amz', name: 'Magna-Tiles Classic 100-Piece Set', store: 'Amazon', cat: 'Toys', sale: 83.99, was: 119.99, url: 'https://www.amazon.com/dp/B000CBSNRY', source: 'Popular Science — Amazon deals', note: '100 magnetic tiles' },
  { id: 'lego-trex-amz', name: 'LEGO Creator 3-in-1 T. rex', store: 'Amazon', cat: 'Toys', sale: 41.99, was: 59.99, url: 'https://www.amazon.com/dp/B0CV21CH75', source: 'Popular Science — Amazon deals', note: 'Creator 3-in-1 set' },
  { id: 'galaxy-book4-edge-amz', name: 'Samsung Galaxy Book4 Edge 16" Laptop', store: 'Amazon', cat: 'Laptops', sale: 1139.43, was: 1999.00, url: 'https://www.amazon.com/dp/B0HHHYBHL1', source: 'Popular Science — Amazon deals', note: '16-inch laptop' },
  { id: 'dyson-v15-amz', name: 'Dyson V15 Detect Cordless Vacuum', store: 'Amazon', cat: 'Home', sale: 598.50, was: 849.99, url: 'https://www.amazon.com/dp/B0GXX8KQY7', source: 'Popular Science — Amazon deals', note: 'Cordless stick vacuum' },
  { id: 'shark-powerdetect-amz', name: 'Shark PowerDetect NeverTouch Robot Vacuum & Mop', store: 'Amazon', cat: 'Home', sale: 349.99, was: 899.99, url: 'https://www.amazon.com/dp/B0DDYZ4VK4', source: 'Popular Science — Amazon deals', note: 'Robot vacuum and mop' },
  { id: 'dyson-airwrap-amz', name: 'Dyson Airwrap i.d. Multi-Styler Set', store: 'Amazon', cat: 'Beauty', sale: 499.99, was: 709.99, url: 'https://www.amazon.com/dp/B0GQD9Y72Z', source: 'Popular Science — Amazon deals', note: 'Multi-styler set' },
  { id: 'kitchenaid-artisan-amz', name: 'KitchenAid Artisan 5-Quart Tilt-Head Stand Mixer', store: 'Amazon', cat: 'Kitchen', sale: 349.00, was: 499.99, url: 'https://www.amazon.com/dp/B00007G309', source: 'Popular Science — Amazon deals', note: '5-quart tilt-head' },
  { id: 'vitamix-5200-amz', name: 'Vitamix 5200 Blender', store: 'Amazon', cat: 'Kitchen', sale: 299.95, was: 499.95, url: 'https://www.amazon.com/dp/B008H4SLV6', source: 'Popular Science — Amazon deals', note: 'Blender' },
  { id: 'staub-cocotte-amz', name: 'Staub 4-Quart Round Cast Iron Cocotte', store: 'Amazon', cat: 'Kitchen', sale: 144.95, was: 379.99, url: 'https://www.amazon.com/dp/B003G65YQ0', source: 'Popular Science — Amazon deals', note: '4-quart round cocotte' },

  // ---- Target (read on target.com, Nov 28, 2026) ----
  { id: 'ipad-a16-tgt', name: 'Apple iPad (A16) 11" Wi-Fi', store: 'Target', cat: 'Tablets', sale: 379.99, was: 449.99, url: 'https://www.target.com/s?searchTerm=ipad+a16', source: 'Target.com search', note: '11-inch Wi-Fi, from $379.99' },
  { id: 'macbook-neo-tgt', name: 'Apple MacBook Neo (A18 Pro) 256GB', store: 'Target', cat: 'Laptops', sale: 649.99, was: 699.99, url: 'https://www.target.com/s?searchTerm=macbook+neo', source: 'Target.com search', note: '256GB laptop' },
  { id: 'watch-12-tgt', name: 'Apple Watch Series 12', store: 'Target', cat: 'Wearables', sale: 299.99, was: 399.99, url: 'https://www.target.com/s?searchTerm=apple+watch+series+12', source: 'Target.com search', note: 'From $299.99 — 42mm GPS' },
  { id: 'airpods-pro-3-tgt', name: 'Apple AirPods Pro 3', store: 'Target', cat: 'Audio', sale: 149.99, was: 249.99, url: 'https://mttswdr.co/target-airpods-pro-3-deal', source: 'Target.com product page', note: 'Lowest price yet', lowest: true, group: 'airpods-pro-3' },
  { id: 'dualsense-tgt', name: 'PlayStation DualSense Wireless Controller', store: 'Target', cat: 'Gaming', sale: 54.99, was: 74.99, url: 'https://www.target.com/s?searchTerm=dualsense+wireless+controller', source: 'Target.com search', note: 'PS5 controller', group: 'dualsense' },
];

export const STORES = ['Amazon', 'Best Buy', 'Target', 'Walmart'];

export const CATEGORIES = [...new Set(DEALS.map((d) => d.cat))].sort();
