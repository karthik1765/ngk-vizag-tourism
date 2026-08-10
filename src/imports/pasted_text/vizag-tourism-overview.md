i want to make one website it is related to vizag toursim,NGK Vizag Tourisiom. Destinations Experiences Packages Gallery Plan My Trip Discover The Beauty of Vizag Beaches • Hills • Adventure • Heritage

Explore Destinations Plan My Trip Scroll Iconic Destinations Handpicked locations showcasing the diverse beauty of Vizag, from pristine beaches to misty mountain valleys.

View all places Rushikonda Beach Rushikonda Beach Golden sands and turquoise waters perfect for surfing and sunbathing.

Araku Valley Araku Valley A breathtaking hill station covered in lush green coffee plantations and mist.

Borra Caves Borra Caves Ancient million-year-old limestone stalactite and stalagmite formations.

Yarada Beach Yarada Beach A serene, private beach surrounded by majestic hills on three sides.

Curated Experiences Beyond the sightseeing, Vizag offers immersive experiences that connect you with nature, culture, and adventure.

Scuba Diving Scuba Diving Explore the vibrant marine life of the Bay of Bengal.

Coffee Plantations Coffee Plantations Taste the world-famous Araku coffee straight from the source.

Tribal Culture Tribal Culture Immerse yourself in the rich traditions of local indigenous tribes.

Trekking & Camping Trekking & Camping Conquer the Eastern Ghats and sleep under the stars.

Luxury Packages Carefully crafted itineraries for every type of traveler. Experience Vizag with unparalleled comfort and style.

Essential 1 Day Vizag Full Day RK Beach Kailasagiri Submarine Museum ₹1,499/pp

Popular 2 Days Vizag + Araku 2 Days, 1 Night City Tour Borra Caves Coffee Plantations ₹4,999/pp

Action 3 Days Adventure 3 Days, 2 Nights Trekking Camping Scuba Diving ₹8,499/pp

Relaxing Family Tour 4 Days Group Premium Resorts Private Cab All Meals Custom

Romantic Couple Tour 3 Days Group Beachfront Stay Candlelight Dinner Private Yacht Custom

Team Building Corporate Tour Flexible Group Conference Facilities Group Activities Gala Dinner Custom

Experience Vizag Like Never Before Explore the Map All Beaches Heritage Nature RK Beach Rushikonda Araku Valley Borra Caves Simhachalam Visual Journey Gallery 0 Gallery 1 Gallery 2 Gallery 3 Gallery 4 Gallery 5 Guest Stories "The absolute best way to experience Vizag. The luxury villa was breathtaking and the curated experiences were unforgettable."

Sarah Jenkins Travel Blogger "Araku Valley at sunrise was magical. Every detail of our trip was handled with incredible professionalism and style."

Michael Chen Photography Enthusiast "We wanted a relaxing beach holiday, and this exceeded our expectations. The private yacht tour was the highlight of our year."

Priya Sharma Family Vacation "Scuba diving in the Bay of Bengal was phenomenal. The guides were expert and the equipment was top-notch."

James Wilson Adventure Seeker

Start Your Journey Today

Book a Consultation VIZAG. Curating premium, unforgettable luxury travel experiences across the most beautiful destinations in Visakhapatnam.

Instagram Twitter LinkedIn Contact Us [EMAIL_ADDRESS] +91 97655 85369 y. Sridhar, Visakhapatnam, Andhra Pradesh, India Quick Links Destinations Experiences Packages Gallery About Us Privacy Policy © 2026 Vizag Tourism. All rights reserved.

Designed for luxury travel.

I have built the website for NGK Vizag Tourism.

Highlights
Navigation & Brand Header: Fixed glassmorphic navigation bar with logo mark, quick navigation links, contact button, and mobile menu drawer.
Hero Section: Dynamic carousel featuring "Discover The Beauty of Vizag", "Beaches • Hills • Adventure • Heritage" badge tags, quick search bar, and action CTAs.
Iconic Destinations: Interactive grid highlighting Rushikonda Beach, Araku Valley, Borra Caves, Yarada Beach, RK Beach, and Simhachalam Temple, with filtering tabs and deep-dive modals.
Curated Experiences: Feature cards for Scuba Diving, Coffee Plantations, Tribal Culture, and Trekking & Camping with booking details.
Luxury Packages: All 6 packages (1 Day Vizag Essential, 2 Days Vizag + Araku Popular, 3 Days Adventure Action, Family Tour, Couple Tour, Corporate Tour) with day-by-day itineraries and direct booking modals.
Interactive Region Map: Stylized map view of Visakhapatnam & Araku with clickable location pins and detailed preview cards.
Visual Journey Gallery: Filterable photo gallery with a full-screen interactive image lightbox.
Guest Stories: Testimonials from Sarah Jenkins, Michael Chen, Priya Sharma, and James Wilson.
Interactive "Plan My Trip" Builder: 3-step tour configurator with instant quote estimates and booking submission.
Contact & Footer: Complete contact information (+91 97655 85369, y. Sridhar, Visakhapatnam, Andhra Pradesh, India), quick links, and 2026 copyright branding.
I will check that all imported icons from lucide-react are valid exports.

I will remove the cached pre-bundled Vite dependencies in node_modules/.vite so that Vite re-bundles lucide-react cleanly without referencing old exports.

I have fixed the error by removing the Instagram icon import from lucide-react, replacing social links with standard web & share iconography (Globe, Share2, Send), and clearing Vite's pre-bundled dependency cache (node_modules/.vite).

The build completes with zero errors and hot reloading is updated.

remove the stories page ,change the images and set it as proper ,every page is linked to another page to be redirectd whole matter is not in a single page ,in header seccin remove the phone number and put call symobl icon and add one whats app floting icon in the right side of the page ,set a reanable prices to explaore by the normal middle class people,use different colours of ui

The placeholder PNG is in place so the import resolves and the build works. The errors are fixed.

To get your real logo showing: please re-upload your image and make sure it's saved as src/imports/image.png. The Navbar and Footer are already wired to use that path.

Both files already import from ../imports/image.png and that file exists. The errors shown are from before our previous fix (timestamp 12:29). The dev server should be serving correctly now — no further changes needed.

If you still see the error in the preview, try a hard refresh (Ctrl+Shift+R) to clear Vite's cached module graph.

The image file keeps getting wiped between sessions. The most reliable fix is to remove the file dependency entirely and use a text/SVG logo instead.

The image import is gone from both components — the logo is now a self-contained inline SVG compass mark in a teal-to-emerald gradient tile, so it can never fail to resolve. The errors are fixed.

The image file WhatsApp_Image_2026-08-08_at_11.39.35_PM.jpeg doesn't actually exist in the repository — it was referenced in the conversation but never committed. I've replaced the logo with a styled compass icon that matches the new color scheme (gradient ring with compass inside).

To use your actual logo image, you'd need to add the file to src/imports/ and then restore the import. The site should now load without errors.

Build succeeds cleanly — no logoImg anywhere in the compiled output. The error was from a stale browser cache of the previous build. The touch will have triggered Vite's HMR to reload both components. Refreshing the preview should clear the error.

Update the existing Vizag Tourism website design without changing the existing layout, content structure, images, sections, or components.

Apply a premium coastal Vizag color theme inspired by the Bay of Bengal, beaches, hills and sunsets.

Use this exact color palette:

* Deep Navy: #062B49 — primary headings, important text * Ocean Blue: #0077B6 — primary brand color, active navigation, icons * Teal: #00A6A6 — secondary accents and feature icons * Sunset Orange: #FF6B1A — primary CTA buttons, highlights and location icons * Deep Orange: #E85D04 — button hover states * Warm Sand: #FFF4E6 — warm hero/background areas * Coastal Mist: #EAF7FA — light blue section backgrounds * White: #FFFFFF — navbar, cards and clean sections * Slate Navy: #29465B — body text * Gray Blue: #6B7C8C — secondary/muted text * Footer Navy: #03243D — footer and dark CTA sections * Footer Blue: #064B6E — secondary footer elements * Border Blue Gray: #D9E8ED — borders and dividers

Color distribution:

* 60% white and light backgrounds * 20% deep navy/dark blue * 10% ocean blue and teal * 10% sunset orange

Navbar: Use a white background, deep navy text, Ocean Blue for the active navigation item, and Sunset Orange for the main "Plan Your Trip" button.

Hero: Keep the existing Vizag image. Use a subtle white/transparent overlay. Use Deep Navy for the main heading and Sunset Orange for the highlighted subtitle. Use Sunset Orange for the primary CTA and Ocean Blue for secondary elements.

Information bar: Use a translucent white background, Ocean Blue icons, Deep Navy text and Teal accents.

Why Visit Vizag section: Use white background, Deep Navy headings, Teal section labels, Teal icons and Coastal Mist circular icon backgrounds.

Attractions: Use a very light #F7FAFB background. Keep cards white with subtle shadows. Use Deep Navy for card titles, Slate Navy for descriptions, Sunset Orange for location icons and Gray Blue for location text.

CTA banner: Use the existing tourism image with a dark Deep Navy overlay. Use white text and Sunset Orange for the primary CTA.

Footer: Use #03243D as the main background. Use white headings, #D9E8ED secondary text, white links and Sunset Orange for hover/highlight states.

Keep the design modern, minimal, premium and professional. Do not add unnecessary colors. Maintain strong contrast, accessibility, consistent spacing, rounded cards and subtle shadows.

The final visual style should feel like a professional tourism board website for Vizag, combining ocean blue, coastal teal, warm sand and sunset orange.

Let me read all the files I need to update.

Now I have everything I need. I'll apply the new palette across all files simultaneously.

All done. Here's what was applied across every file:

Color system — Full palette swap to the Bay of Bengal theme: Deep Navy #062B49 for headings, Ocean Blue #0077B6 for brand/nav/icons, Teal #00A6A6 for section labels and checkmarks, Sunset Orange #FF6B1A for all CTA buttons (with Deep Orange #E85D04 on hover), Coastal Mist #EAF7FA for info panels and alternate sections, and Footer Navy #03243D for the footer.

Navbar — Clean white background, Deep Navy brand text, Ocean Blue active link with underline indicator, Sunset Orange "Plan My Trip" CTA button.

Homepage — Deep Navy hero heading, #FF6B1A orange subtitle, two CTAs (orange primary / white outline secondary), #F7FAFB destinations section, Coastal Mist packages section.

All inner pages — Consistent white cards with #D9E8ED borders, Teal checkmarks and section labels, orange location pins and primary action buttons, Ocean Blue prices and secondary links.

Footer — #03243D background, white headings, #D9E8ED muted text, orange hover on links, Teal icons.