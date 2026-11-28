# PriceProof - build notes

Attempt 4 for make.fun black-friday-deal-finder-01, built 28 November
2026 (Black Friday weekend). PriceProof is a static Black Friday deal
finder: every card is a real deal read on a real page, with the store,
the sale price, the usual price, the discount, a link, the time the
price was checked, and an honest verdict on whether the discount is
what it claims to be.

Totals: 122 deals, 62 stores, 28 categories; verdicts 14 true-low /
74 strong / 24 routine / 10 inflated. Cross-store comparisons: 3
products priced at two stores each (Cyberpunk 2077, Bose
QuietComfort Headphones, NBA 2K27).

## How the prices were checked

- Every deal carried over from the previous board (DealProof,
  attempt 3) was re-read on its source page on the evening of
  28 November 2026 (15:00-15:01 UTC) before being kept. All 88
  prices were confirmed unchanged; none had to be dropped.
- 34 new deals were found and read on live pages the same evening.
- Two candidates were dropped after checking: Adobe Creative Cloud
  Pro at $29.99/mo (the source itself says the offer ended
  27 November) and a Spotify 3-months-free listing ($0 is a standing
  trial, not a Black Friday price, and it was sourced from search
  results only).
- Two near-matches were deliberately NOT price-matched: Hogwarts
  Legacy at Epic is the Digital Deluxe edition while the Humble
  Bundle card is the standard edition, and the two HP OmniBook 5
  cards are different models (14-inch Flip at HP, 16-inch at
  Staples). Each card says so in its note.
- Known source caveats, disclosed rather than hidden: the Skimwire
  Samsung guide's own price check is dated 17-18 November (the page
  as served tonight is unchanged and Samsung's sale runs to
  30 November); the Crutchfield pair was confirmed through the
  DansDeals sale page's current listings plus Crutchfield's own
  product data after a direct fetch of that page failed; the camera
  hub copy is dated 25 November, but Adorama's own product pages
  show the same Nikon Z8 and Sony a7 IV prices tonight with offers
  ending 29 November; the Sweetwater roundup's own check is dated
  21 November and was corroborated tonight by a second roundup; the
  Digital Citizen VPN table was compiled 17-21 November and read
  again tonight with prices unchanged; the Surface Laptop has two
  readings ($1,299.99 on 21 November, $1,199.99 on 27 November) and
  the card uses the later one and says so.

## What changed from DealProof (attempt 3)

- 88 deals grew to 122, 40 stores to 62, 22 categories to 28.
- Every price re-checked on the evening of 28 November, hours
  before this board was published, instead of the morning.
- A third cross-store comparison (NBA 2K27: Amazon disc $30 vs
  Xbox digital $31.49).
- Six new categories: Cameras, PC Components, Consoles, Monitors,
  Outdoor, Courses.
- The board leads with a biggest-savings podium and a comparison
  strip, verdict filter chips show live counts, cards run four to
  a row so the first screen shows far more deals, and there is a
  dedicated stores index page.
- Two Staples cards are labelled inflated because Staples quotes a
  self-declared "comp. value" as the usual price; calling that out
  is the point of the board.

## The board

| Deal | Store | Sale / usual | Verdict | Checked (UTC) | Source |
| --- | --- | --- | --- | --- | --- |
| Cyberpunk 2077 | Steam | $17.99 / $59.99 | true-low | 2026-11-28 15:00 | https://gametechreport.com/steam-black-friday-deals/ |
| Split Fiction | Steam | $29.99 / $49.99 | true-low | 2026-11-28 15:00 | https://gametechreport.com/steam-black-friday-deals/ |
| Silent Hill 2 | Steam | $19.59 / $69.99 | true-low | 2026-11-28 15:00 | https://gametechreport.com/steam-black-friday-deals/ |
| Hades | Steam | $6.24 / $24.99 | true-low | 2026-11-28 15:00 | https://gametechreport.com/steam-black-friday-deals/ |
| Kingdom Come: Deliverance II Royal Edition | GOG | $23.99 / $79.99 | strong | 2026-11-28 15:00 | https://www.digitalcitizen.life/assassins-creed-shadows-28-ubisoft-black-friday-2026-pc-game-store-sales/ |
| Fallout 4: Game of the Year Edition | GOG | $9.99 / $39.99 | strong | 2026-11-28 15:00 | https://www.digitalcitizen.life/assassins-creed-shadows-28-ubisoft-black-friday-2026-pc-game-store-sales/ |
| Hogwarts Legacy (Steam key) | Humble Bundle | $6 / $59.99 | strong | 2026-11-28 15:00 | https://www.digitalcitizen.life/assassins-creed-shadows-28-ubisoft-black-friday-2026-pc-game-store-sales/ |
| Assassin's Creed Shadows | Ubisoft Store | $28 / $69.99 | strong | 2026-11-28 15:00 | https://www.digitalcitizen.life/assassins-creed-shadows-28-ubisoft-black-friday-2026-pc-game-store-sales/ |
| Assassin's Creed Valhalla | Ubisoft Store | $15 / $59.99 | strong | 2026-11-28 15:00 | https://www.digitalcitizen.life/assassins-creed-shadows-28-ubisoft-black-friday-2026-pc-game-store-sales/ |
| Capcom Collection Black Friday Edition bundle (29 games + 3 DLC) | Fanatical | $161.17 / $997.12 | strong | 2026-11-28 15:00 | https://www.pcguide.com/news/fanaticals-black-friday-bundle-can-help-you-save-over-800-on-29-steam-deck-friendly-games-and-three-dlcs/ |
| Marvel's Spider-Man 2 | PlayStation Store | $29.99 / $69.99 | strong | 2026-11-28 15:00 | https://www.digitalcitizen.life/playstation-black-friday-2026-ps-plus-premium-dualsense-54-no-ps5-discount/ |
| PlayStation Plus Premium, 12 months | PlayStation Store | $107.19/yr / $159.99/yr | routine | 2026-11-28 15:00 | https://www.digitalcitizen.life/playstation-black-friday-2026-ps-plus-premium-dualsense-54-no-ps5-discount/ |
| Forza Horizon 6 Premium Edition | Xbox / Microsoft Store | $89.99 / $119.99 | routine | 2026-11-28 15:00 | https://egw.news/gaming/news/38633/xbox-black-friday-sale-is-live-with-discounts-on-g-Xr_DVK7FD |
| NBA 2K27 | Xbox / Microsoft Store | $31.49 / $69.99 | strong | 2026-11-28 15:00 | https://egw.news/gaming/news/38633/xbox-black-friday-sale-is-live-with-discounts-on-g-Xr_DVK7FD |
| NBA 2K27 (console disc) | Amazon | $30 / $70 | strong | 2026-11-28 15:00 | https://9to5toys.com/2026/11/27/amazon-official-black-friday-sale-live-2026/ |
| Super Mario Odyssey | Nintendo eShop | $41.99 / $59.99 | routine | 2026-11-28 15:00 | https://twistedvoxel.com/nintendo-eshop-black-friday-sale-2026/ |
| Mario + Rabbids Kingdom Battle | Nintendo eShop | $5.99 / $39.99 | strong | 2026-11-28 15:00 | https://twistedvoxel.com/nintendo-eshop-black-friday-sale-2026/ |
| NordVPN Basic, 2-year plan | NordVPN | $2.99/mo / $11.59/mo | inflated | 2026-11-28 15:00 | https://www.frankvpn.com/black-friday-vpn-deals/ |
| Surfshark Starter, 2-year plan | Surfshark | $1.99/mo / $6.58/mo | routine | 2026-11-28 15:00 | https://www.frankvpn.com/black-friday-vpn-deals/ |
| ExpressVPN Basic, 2-year plan | ExpressVPN | $2.79/mo / $8.33/mo | routine | 2026-11-28 15:00 | https://www.frankvpn.com/black-friday-vpn-deals/ |
| Proton VPN Plus, 1-year plan | Proton VPN | $2.99/mo / $6.99/mo | routine | 2026-11-28 15:00 | https://www.frankvpn.com/black-friday-vpn-deals/ |
| CyberGhost VPN, 2-year plan | CyberGhost | $2.19/mo / $4.64/mo | strong | 2026-11-28 15:00 | https://www.digitalcitizen.life/cyberghost-219-vpn-black-friday-nordvpn-surfshark/ |
| Private Internet Access VPN, 3-year plan | Private Internet Access | $1.89/mo / $11.95/mo | strong | 2026-11-28 15:00 | https://www.digitalcitizen.life/cyberghost-219-vpn-black-friday-nordvpn-surfshark/ |
| 1Password Individual, first year | 1Password | $35.88/yr / $47.88/yr | inflated | 2026-11-28 15:00 | https://www.aitoolguide.fyi/blog/black-friday-ai-software-deals-2026.html |
| pCloud 2TB Lifetime | pCloud | $379 / $499 | inflated | 2026-11-28 15:00 | https://www.aitoolguide.fyi/blog/black-friday-ai-software-deals-2026.html |
| Disney+ and Hulu Basic (with ads) bundle | Disney+ / Hulu | $4.99/mo / $12.99/mo | strong | 2026-11-28 15:00 | https://universal.net/black-friday-streaming-deals-2026-the-best-deals-live-now-and-what-to-expect/ |
| HBO Max Basic with ads | HBO Max | $5.49/mo / $10.99/mo | strong | 2026-11-28 15:00 | https://universal.net/black-friday-streaming-deals-2026-the-best-deals-live-now-and-what-to-expect/ |
| Paramount+ Premium | Paramount+ | $2.99/mo / $13.99/mo | routine | 2026-11-28 15:00 | https://universal.net/black-friday-streaming-deals-2026-the-best-deals-live-now-and-what-to-expect/ |
| Apple TV | Apple | $6.99/mo / $14.99/mo | strong | 2026-11-28 15:00 | https://universal.net/black-friday-streaming-deals-2026-the-best-deals-live-now-and-what-to-expect/ |
| Audible Standard | Audible | $0.99/mo / $14.95/mo | strong | 2026-11-28 15:00 | https://universal.net/black-friday-streaming-deals-2026-the-best-deals-live-now-and-what-to-expect/ |
| Crunchyroll Mega Fan | Crunchyroll | $5.99/mo / $13.99/mo | strong | 2026-11-28 15:00 | https://www.dealnews.com/Crunchyroll/ |
| Peacock Premium (annual) | Peacock | $89.99/yr / $129.99/yr | routine | 2026-11-28 15:00 | https://www.dealnews.com/Peacock/ |
| Starz (annual plan) | Starz | $12/yr / $69.99/yr | strong | 2026-11-28 15:00 | https://www.dealnews.com/Starz/ |
| MasterClass Annual | MasterClass | $60/yr / $120/yr | routine | 2026-11-28 15:00 | https://www.dealnews.com/MasterClass/ |
| Coursera Plus Annual | Coursera | $239/yr / $399/yr | routine | 2026-11-28 15:00 | https://www.dealnews.com/Coursera/ |
| Hogwarts Legacy Digital Deluxe Edition | Epic Games Store | $6.99 / $69.99 | strong | 2026-11-28 15:00 | https://www.dealnews.com/Epic-Games-Store/ |
| Red Dead Redemption 2: Ultimate Edition | Epic Games Store | $19.99 / $99.99 | strong | 2026-11-28 15:00 | https://www.dealnews.com/Epic-Games-Store/ |
| Mortal Kombat 1 (PC) | Green Man Gaming | $6.60 / $49.99 | strong | 2026-11-28 15:00 | https://www.dealnews.com/Green-Man-Gaming/ |
| Ghost of Tsushima Director's Cut (PC) | Green Man Gaming | $27 / $59.99 | strong | 2026-11-28 15:00 | https://www.dealnews.com/Green-Man-Gaming/ |
| Cyberpunk 2077 | GOG | $17.99 / $59.99 | true-low | 2026-11-28 15:00 | https://www.gog.com/en/game/cyberpunk_2077 |
| Ninja DualZone 8-Qt Air Fryer (DZ801) | Kohl's | $129.99 / $219.99 | strong | 2026-11-28 15:00 | https://topsave.org/black-friday-2026-deals/ |
| KitchenAid Classic 4.5-Qt Stand Mixer | Target | $279.99 / $399.99 | strong | 2026-11-28 15:00 | https://topsave.org/black-friday-2026-deals/ |
| Gourmia 8-Qt Digital Window Air Fryer | Walmart | $39 / $119 | strong | 2026-11-28 15:00 | https://topsave.org/black-friday-2026-deals/ |
| Le Creuset Signature 2.5-Qt. Cast Iron French Oven | Williams Sonoma | $170 / $310 | strong | 2026-11-28 15:00 | https://www.supermall.com/stores/williams-sonoma/black-friday |
| De'Longhi Magnifica Evo Fully Automatic Espresso Machine | Williams Sonoma | $550 / $900 | strong | 2026-11-28 15:00 | https://www.supermall.com/stores/williams-sonoma/black-friday |
| Shark HydroVac MessMaster WD260 3-in-1 Cordless Vacuum & Mop | Walmart | $129 / $299 | strong | 2026-11-28 15:00 | https://topsave.org/black-friday-2026-deals/ |
| Gracie Oaks Janin 71-inch Kitchen Pantry Cabinet | Wayfair | $166.99 / $499.99 | inflated | 2026-11-28 15:00 | https://topsave.org/black-friday-2026-deals/ |
| Bungalow Rose Shetucket 6'7" x 9' Performance Rug | Wayfair | $139.99 / $285 | strong | 2026-11-28 15:00 | https://topsave.org/black-friday-2026-deals/ |
| Basics by Wayfair Arched Full-Length Floor Mirror | Wayfair | $53.99 / $299 | inflated | 2026-11-28 15:00 | https://topsave.org/black-friday-2026-deals/ |
| Anneli Upholstered King Bed | Crate & Barrel | $1,799 / $2,299 | routine | 2026-11-28 15:00 | https://www.crateandbarrel.com/anneli-upholstered-king-bed/s222905 |
| BILLY Bookcase | IKEA | $65 / $79 | routine | 2026-11-28 15:00 | https://www.supermall.com/stores/ikea/black-friday |
| PUMA Men's Electro Sneakers | Macy's | $37 / $70 | strong | 2026-11-28 15:00 | https://topsave.org/black-friday-2026-deals/ |
| Afform The Small Traveller | Nordstrom | $57 / $85 | strong | 2026-11-28 15:00 | https://mom.travel/blog/nordstrom-black-friday-deals-2026-11-27/ |
| Ninja Blendboss Tumbler Blender | Macy's | $90 / $130 | strong | 2026-11-28 15:00 | https://globalcommunityweekly.substack.com/p/behold-black-friday-deals-that-are |
| Technivorm Moccamaster KB | Amazon | $228 / $340 | strong | 2026-11-28 15:00 | https://globalcommunityweekly.substack.com/p/behold-black-friday-deals-that-are |
| Dyson V9 Motorbar Cordless Vacuum | Dyson | $269 / $599 | true-low | 2026-11-28 15:00 | https://mom.travel/blog/dyson-black-friday-vacuum-deals-2026-11-27/ |
| Dyson Airwrap i.d. Multi-Styler | Dyson | $499 / $649 | strong | 2026-11-28 15:00 | https://mom.travel/blog/dyson-black-friday-vacuum-deals-2026-11-27/ |
| Shark FlexStyle Air Styling & Drying System | Ulta Beauty | $199.99 / $299.99 | strong | 2026-11-28 15:00 | https://www.nytimes.com/wirecutter/reviews/best-ulta-black-friday-deals/ |
| Charlotte Tilbury Hollywood Superstar Glow Kit | Ulta Beauty | $22.40 / $32 | routine | 2026-11-28 15:00 | https://www.nytimes.com/wirecutter/reviews/best-ulta-black-friday-deals/ |
| Dyson Ball Animal 3 | Dyson | $299 / $449 | strong | 2026-11-28 15:00 | https://mom.travel/blog/dyson-black-friday-vacuum-deals-2026-11-27/ |
| DeWalt Atomic 20V Max 2-Tool Combo Kit (DCK225D2) | Home Depot | $149 / $249 | strong | 2026-11-28 15:00 | https://www.popsci.com/gear/best-black-friday-power-tool-deals/ |
| Milwaukee M18 Brushless 1/2-Inch Compact Drill/Driver Kit (3601-21P) | Home Depot | $99 / $199 | strong | 2026-11-28 15:00 | https://www.popsci.com/gear/best-black-friday-power-tool-deals/ |
| Milwaukee M18 5-Tool Combo Kit (3692-25) | Home Depot | $349 / $699 | strong | 2026-11-28 15:00 | https://topsave.org/black-friday-2026-deals/ |
| PITTSBURGH 3 Ton Low-Profile Floor Jack with Rapid Pump | Harbor Freight | $99.99 / $169.99 | strong | 2026-11-28 15:00 | https://www.hfqpdb.com/ |
| Kobalt 24V Max Brushless Drill/Driver and Impact Driver Combo Kit | Lowe's | $79 / $149 | strong | 2026-11-28 15:00 | https://www.popsci.com/gear/best-black-friday-power-tool-deals/ |
| DeWalt 12-Inch Double-Bevel Sliding Compound Miter Saw (DWS780) | Lowe's | $399 / $649 | strong | 2026-11-28 15:00 | https://www.popsci.com/gear/best-black-friday-power-tool-deals/ |
| Glow Recipe Watermelon Glow Ultra-Fine Mist, 75ml | Sephora | $14.50 / $29 | strong | 2026-11-28 15:00 | https://www.insiderbeauty.com/blog/black-friday-beauty-deals-2026 |
| Medicube Holiday Skincare Kits | Target | $12 / $20 | routine | 2026-11-28 15:00 | https://topsave.org/black-friday-2026-deals/ |
| Ring Indoor Cam Security Camera | Target | $24.99 / $49.99 | strong | 2026-11-28 15:00 | https://topsave.org/black-friday-2026-deals/ |
| Google Nest Thermostat | Amazon | $89.99 / $129.99 | routine | 2026-11-28 15:00 | https://www.koupon.ai/articles/deal-news/black-friday-smart-home-deals-october-29-2026 |
| KONG AirDog Football Dog Toy | Chewy | $6.39 / $17.99 | strong | 2026-11-28 15:00 | https://petterritory.net/2026/11/27/best-black-friday-pet-deals-2026/ |
| Boxiecat Self-Cleaning Probiotic Cat Litter, 40 lb | Chewy | $41.99 / $50.39 | routine | 2026-11-28 15:00 | https://petterritory.net/2026/11/27/best-black-friday-pet-deals-2026/ |
| Caldwell's Potty Bells (2-pack) | Chewy | $10.99 / $24.99 | strong | 2026-11-28 15:00 | https://petterritory.net/2026/11/27/best-black-friday-pet-deals-2026/ |
| LEGO Star Wars Grogu with Hover Pram 75403 | Walmart | $64.99 / $99.99 | strong | 2026-11-28 15:00 | https://topsave.org/black-friday-2026-deals/ |
| LEGO Creator 3-in-1 Red Panda Set 31394 | Walmart | $15 / $29.99 | strong | 2026-11-28 15:00 | https://topsave.org/black-friday-2026-deals/ |
| CB2 Snake Bronze Table Lamp | CB2 | $139 / $169 | routine | 2026-11-28 15:00 | https://globalcommunityweekly.substack.com/p/behold-black-friday-deals-that-are |
| REI Co-op Activator Soft-Shell Hoodie (Women's) | REI | $79 / $169 | strong | 2026-11-28 15:00 | https://mom.travel/blog/rei-black-friday-deals-2026-11-27/ |
| Patagonia Windsweep Jacket (Men's) | REI | $119 / $199 | strong | 2026-11-28 15:00 | https://mom.travel/blog/rei-black-friday-deals-2026-11-27/ |
| Beats 360 Wireless Over-Ear Headphones | Amazon | $249 / $349 | true-low | 2026-11-28 15:00 | https://9to5toys.com/2026/11/27/amazon-official-black-friday-sale-live-2026/ |
| Apple Watch Ultra 4 | Amazon | $649 / $799 | true-low | 2026-11-28 15:00 | https://9to5toys.com/2026/11/27/amazon-official-black-friday-sale-live-2026/ |
| OLED iPad mini (A20 Pro) 128GB | Amazon | $599 / $699 | true-low | 2026-11-28 15:00 | https://9to5toys.com/2026/11/27/amazon-official-black-friday-sale-live-2026/ |
| Amazon Echo Time | Amazon | $100 / $200 | true-low | 2026-11-28 15:00 | https://9to5toys.com/2026/11/27/amazon-official-black-friday-sale-live-2026/ |
| Amazon Fire TV Stick 4K | Amazon | $20 / $60 | true-low | 2026-11-28 15:00 | https://9to5toys.com/2026/11/27/amazon-official-black-friday-sale-live-2026/ |
| Google Pixel 11 Pro | Amazon | $749 / $1,099 | strong | 2026-11-28 15:00 | https://9to5toys.com/2026/11/27/amazon-official-black-friday-sale-live-2026/ |
| Samsung Galaxy Buds 4 Pro | Amazon | $170 / $250 | true-low | 2026-11-28 15:00 | https://9to5toys.com/2026/11/27/amazon-official-black-friday-sale-live-2026/ |
| PlayStation DualSense Edge Wireless Controller | Amazon | $170 / $200 | routine | 2026-11-28 15:00 | https://9to5toys.com/2026/11/27/amazon-official-black-friday-sale-live-2026/ |
| GameSir Super Nova Wireless Controller (Switch 2) | GameStop | $20 / $50 | strong | 2026-11-28 15:01 | https://slopoutlet.com/news/gamestop-black-friday-2026-deals-ps5-640-switch-2-bundle-500-trade-in-bonus |
| Nintendo Switch 2 + Mario Kart World Bundle | GameStop | $500 / $550 | routine | 2026-11-28 15:01 | https://insider-gaming.com/gamestop-black-friday-2026/ |
| Marshall Stanmore III Bluetooth Home Speaker | Best Buy | $250 / $400 | strong | 2026-11-28 15:00 | https://9to5toys.com/2026/11/18/official-2026-best-buy-black-friday-sale-now-live/ |
| Google Home Speaker (2026) | Best Buy | $80 / $100 | true-low | 2026-11-28 15:00 | https://9to5toys.com/2026/11/18/official-2026-best-buy-black-friday-sale-now-live/ |
| IK Multimedia TONEX Pedal | Sweetwater | $299.99 / $429.99 | strong | 2026-11-28 15:01 | https://www.landonmediainc.com/blogs/sweetwater-black-friday-2026 |
| Fender American Professional II Telecaster Deluxe | Sweetwater | $1,689.99 / $1,889.99 | routine | 2026-11-28 15:01 | https://www.landonmediainc.com/blogs/sweetwater-black-friday-2026 |
| Beats by Dr. Dre Solo4 On-Ear Wireless Bluetooth Headphones | Walmart | $69 / $199 | strong | 2026-11-28 15:00 | https://comicbook.com/crate/walmart-early-black-friday-deals-2026/ |
| Hisense 75-inch Class H5R1 Series 4K UHD HDR Smart Roku TV | Walmart | $328 / $668 | strong | 2026-11-28 15:00 | https://comicbook.com/crate/walmart-early-black-friday-deals-2026/ |
| Sansui 34-inch Curved Gaming Monitor | Staples | $149.99 / $299.99 | inflated | 2026-11-28 15:01 | https://www.businesswire.com/news/home/20261102617336/en/Staples-Holiday-Deals-Start-Now-With-Weekly-Dash-Deals-Black-Friday-and-Cyber-Week-Deals-Up-to-50-Off |
| Corsair K65 Plus Wireless 75% Mechanical Gaming Keyboard | Walmart | $79 / $159.99 | strong | 2026-11-28 15:00 | https://comicbook.com/crate/walmart-early-black-friday-deals-2026/ |
| AMD Ryzen 7 9850X3D 3-in-1 Bundle (CPU + ASUS B850E TUF motherboard + 32GB DDR5-6000) | Micro Center | $829.99 / $1,155 | strong | 2026-11-28 15:01 | https://www.pcguide.com/news/micro-centers-ryzen-7-9850x3d-bundle-saves-you-over-300-on-three-components-including-32gb-ddr5-ram/ |
| Nikon Z8 Body | Adorama | $3,196.95 / $4,296.95 | strong | 2026-11-28 15:01 | https://www.dailycameranews.com/2026/10/black-friday-camera-deals/ |
| Sony a7 IV Body | Adorama | $1,998 / $2,498 | strong | 2026-11-28 15:01 | https://www.dailycameranews.com/2026/10/black-friday-camera-deals/ |
| Lenovo IdeaPad Slim 3i 15.6-inch FHD Laptop for Business | Walmart | $419.99 / $739.89 | inflated | 2026-11-28 15:00 | https://esim.holafly.com/travel-tips/black-friday-laptop-deals/ |
| HP OmniBook 5 16-inch Laptop (Intel Core Ultra 7) | Staples | $699.99 / $1,499.99 | inflated | 2026-11-28 15:01 | https://www.businesswire.com/news/home/20261102617336/en/Staples-Holiday-Deals-Start-Now-With-Weekly-Dash-Deals-Black-Friday-and-Cyber-Week-Deals-Up-to-50-Off |
| Surface Pro 13-inch (12th Edition), X2 Elite, OLED, 16GB / 512GB | Microsoft Store | $1,499.99 / $1,799.99 | routine | 2026-11-28 15:01 | https://www.digitalcitizen.life/surface-pro-oled-1499-microsoft-store-black-friday-surface-laptop-8/ |
| Surface Laptop 13.8-inch (8th Edition), X2 Elite, 16GB / 512GB | Microsoft Store | $1,199.99 / $1,699.99 | strong | 2026-11-28 15:01 | https://techcheatcodes.com/news/2026/microsoft-surface-laptop-black-friday-sale-ends-nov-28/ |
| Bose QuietComfort Headphones | Target | $169.99 / $359.99 | strong | 2026-11-28 15:00 | https://www.macrumors.com/2026/11/18/targets-early-black-friday/?ref=imeionline.com |
| Sony ULT Wear Bluetooth Headphones | Target | $149.99 / $249.99 | strong | 2026-11-28 15:00 | https://www.macrumors.com/2026/11/18/targets-early-black-friday/?ref=imeionline.com |
| 65-inch Samsung 4K Crystal Series Smart TV | Target | $299.99 / $399.99 | routine | 2026-11-28 15:00 | https://www.macrumors.com/2026/11/18/targets-early-black-friday/?ref=imeionline.com |
| MacBook Neo | Target | $649.99 / $699.99 | routine | 2026-11-28 15:00 | https://www.macrumors.com/2026/11/18/targets-early-black-friday/?ref=imeionline.com |
| Samsung 9100 PRO 2TB PCIe 5.0 NVMe SSD | Newegg | $349.99 / $679.99 | strong | 2026-11-28 15:00 | https://www.businesswire.com/news/home/20261118527754/en/Newegg-Kicks-Off-Black-Friday-with-Thousands-of-Tech-Deals-and-New-Doorbusters-Every-Morning |
| MSI Vector 16 HX AI Gaming Laptop (RTX 5070 Ti) | Newegg | $1,599 / $1,999 | strong | 2026-11-28 15:00 | https://www.businesswire.com/news/home/20261118527754/en/Newegg-Kicks-Off-Black-Friday-with-Thousands-of-Tech-Deals-and-New-Doorbusters-Every-Morning |
| GIGABYTE Radeon RX 9070 GRE Gaming OC 12GB | Newegg | $729.99 / $799.99 | routine | 2026-11-28 15:00 | https://www.businesswire.com/news/home/20261118527754/en/Newegg-Kicks-Off-Black-Friday-with-Thousands-of-Tech-Deals-and-New-Doorbusters-Every-Morning |
| Samsung Galaxy S26 Ultra 256GB | Samsung | $1,049.99 / $1,399.99 | strong | 2026-11-28 15:00 | https://www.skimwire.com/samsung-black-friday-2026-dates-tech-deals/ |
| Samsung 65-inch OLED S90H TV (QN65S90HAEXZA) | Samsung | $1,399.99 / $2,699.99 | inflated | 2026-11-28 15:00 | https://www.skimwire.com/samsung-black-friday-2026-dates-tech-deals/ |
| Samsung Galaxy Tab S10 FE (10.9-inch, 128GB) | Samsung | $349.99 / $549.99 | strong | 2026-11-28 15:00 | https://www.skimwire.com/samsung-black-friday-2026-dates-tech-deals/ |
| Dell XPS 13 3K Touchscreen Laptop (Core 5 320 / 8GB / 256GB) | Dell | $550 / $750 | true-low | 2026-11-28 15:00 | https://9to5toys.com/2026/11/24/dell-massive-black-friday-sale-up-to-1000-off/ |
| Alienware 16 Aurora QHD+ Gaming Laptop (Core 7 240H / 16GB / 512GB / RTX 5050) | Dell | $1,100 / $2,000 | strong | 2026-11-28 15:00 | https://9to5toys.com/2026/11/24/dell-massive-black-friday-sale-up-to-1000-off/ |
| Sonos Arc Ultra Dolby Atmos Soundbar | Crutchfield | $849 / $1,099 | strong | 2026-11-28 15:00 | https://www.dansdeals.com/advertisement/crutchfield-black-friday-sale-sonos-arc-ultra-849-lg-65%e2%80%b3-c6-oled-tv-1399-99-sennheiser-momentum-4-189-95-jbl-marshall-klipsch-and-more/ |
| Sennheiser Momentum 4 Wireless Noise Canceling Headphones | Crutchfield | $189.95 / $299.95 | strong | 2026-11-28 15:00 | https://www.dansdeals.com/advertisement/crutchfield-black-friday-sale-sonos-arc-ultra-849-lg-65%e2%80%b3-c6-oled-tv-1399-99-sennheiser-momentum-4-189-95-jbl-marshall-klipsch-and-more/ |
| Hisense 100-inch Class QD7 QLED Smart TV | Costco | $999.99 / $1,699 | strong | 2026-11-28 15:00 | https://www.buyvia.com/deals/black-friday-2026-costco-best-deals/ |
| Dell 15.6-inch Touchscreen Laptop (Core Ultra 7) | Costco | $799.99 / $1,199 | strong | 2026-11-28 15:00 | https://www.buyvia.com/deals/black-friday-2026-costco-best-deals/ |
| Lenovo LOQ Essential 15-inch Intel with RTX 3050 | Lenovo | $849.99 / $1,476.99 | inflated | 2026-11-28 15:00 | https://esim.holafly.com/travel-tips/black-friday-laptop-deals/ |
| HP OmniBook 5 Flip 2-in-1 Laptop 14-fp0000 | HP | $549.99 / $999.99 | strong | 2026-11-28 15:00 | https://esim.holafly.com/travel-tips/black-friday-laptop-deals/ |
| Bose QuietComfort Wireless Headphones | B&H Photo | $169 / $359 | strong | 2026-11-28 15:00 | https://www.dealnews.com/s973/B-H-Photo-Video/ |

## How the site is put together

- app/data.js holds the board above; app/format.js, app/score.js and
  app/state.js hold the money maths, verdict logic and filtering;
  app/views.js renders the board, store index, store, category and
  deal pages; app/main.js routes between them from the URL hash, so
  every view is a shareable link; app/style.css is the whole design.
- main.ts at the repo root copies app/ and screenshots/ into the
  output folder and writes the dossier (dossier.json) through the
  kit's buildDossier, so a bare run hands in exactly this site.
- Screenshots in screenshots/ are real renders of this site taken
  with headless Chromium on 28 November 2026: the board, a deal page
  with its price comparison, a filtered view, and the board on a
  phone-width screen.
