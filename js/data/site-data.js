import { REGIONS, DESTINATIONS, ADDITIONAL_SPOTS } from './destinations-data.js';

/**
 * Core content for Bajrang Tour And Travels.
 * All services, packages, fleet categories, reviews, and FAQs are grounded in verified existing data.
 */
export const SITE_DATA = {
    hero: {
        badge: 'Trusted Local Travel Partner • Ghatshila, Jharkhand',
        headline: 'Explore Ghatshila & Jamshedpur with Comfort and Local Care',
        subheadline:
            'Safe journeys, comfortable rides, and affordable fares for Ghatshila sightseeing, railway station transfers, family holidays, and Jamshedpur day trips.',
        slides: [
            {
                image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d5/Burudih_Dam.jpg/1280px-Burudih_Dam.jpg',
                alt: 'Scenic water and surrounding hills at Burudih Dam in Ghatshila, Jharkhand'
            },
            {
                image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d1/Sunset_at_Burudih_Lake%2C_Ghatshila._Jharkhand_%2C_India.jpg/1280px-Sunset_at_Burudih_Lake%2C_Ghatshila._Jharkhand_%2C_India.jpg',
                alt: 'Golden sunset reflection over Burudih Lake in Ghatshila'
            },
            {
                image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/56/Subarnarekha_River%2C_Ghatshila.jpg/1280px-Subarnarekha_River%2C_Ghatshila.jpg',
                alt: 'Subarnarekha River flowing past green hills in Ghatshila, Jharkhand'
            },
            {
                image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/16/Spring_in_the_Forest%21_a_view_from_Siddeswari_Tample%2C_Ghatshila_.jpg/1280px-Spring_in_the_Forest%21_a_view_from_Siddeswari_Tample%2C_Ghatshila_.jpg',
                alt: 'Forest landscape view near Siddheshwar Nath Temple in Ghatshila'
            }
        ]
    },

    services: [
        {
            icon: 'ph-map-pin-line',
            title: 'Local Sightseeing Tours',
            description: 'Guided sightseeing across Ghatshila, Jadugoda, Mosabani, Narwa, and Jamshedpur attractions.'
        },
        {
            icon: 'ph-train',
            title: 'Railway Station Transfers',
            description: 'Timely pickups and drops at Ghatshila Railway Station for Howrah and regional trains.'
        },
        {
            icon: 'ph-car',
            title: 'Car & Auto Rentals',
            description: 'Bolero, Scorpio, AC Ertiga, and local Auto rentals with experienced local drivers.'
        },
        {
            icon: 'ph-users-four',
            title: 'Family & Group Holidays',
            description: 'Comfortable, customizable itineraries for families, weekend travelers, and group tours.'
        },
        {
            icon: 'ph-users-three',
            title: 'Wedding & Event Vehicles',
            description: 'Clean AC Ertiga and SUV arrangements for weddings and family functions.'
        },
        {
            icon: 'ph-briefcase',
            title: 'Outstation & Corporate Trips',
            description: 'Reliable long-distance cabs and professional travel arrangements outside Ghatshila.'
        }
    ],

    regions: REGIONS,
    destinations: DESTINATIONS,
    additionalSpots: ADDITIONAL_SPOTS,

    packages: [
        {
            id: 'basic',
            title: 'Basic',
            duration: '1 Day / Budget',
            tag: 'Affordable',
            popular: false,
            priceLabel: 'Custom Fare on WhatsApp',
            description: 'Perfect for a quick Ghatshila getaway with essential local sightseeing and comfortable transport.',
            inclusions: [
                '8 Hours Local Sightseeing',
                'Comfortable Local Transport',
                'Lunch Included'
            ],
            itinerary: [
                'Morning: Pickup from Ghatshila Station or hotel, visit Gouri Kunj and local sights.',
                'Midday: Lunch break followed by Subarnarekha riverside and temple visits.',
                'Evening: Sunset visit at Burudih Dam and drop-off.'
            ]
        },
        {
            id: 'premium',
            title: 'Premium',
            duration: '2 Nights / 3 Days',
            tag: 'Most Popular',
            popular: true,
            priceLabel: 'Custom Quote on WhatsApp',
            description: 'Our best-seller for families—comfortable hotel stay, dedicated SUV, authentic meals, and guided sightseeing.',
            inclusions: [
                'Premium Hotel Stay',
                'Dedicated SUV (Bolero / Scorpio)',
                'All Meals Included',
                'Guided Local Tour',
                'Station Pickup & Drop'
            ],
            itinerary: [
                'Day 1: Ghatshila Station pickup, hotel check-in, and Burudih Lake sunset.',
                'Day 2: Full-day sightseeing covering Dharagiri Fall, Rankini Mandir, and Galudih.',
                'Day 3: Morning local heritage visit (Gouri Kunj / Rajbari) and station drop.'
            ]
        },
        {
            id: 'pro',
            title: 'Pro',
            duration: '3 Nights / 4 Days',
            tag: 'Luxury',
            popular: false,
            priceLabel: 'Custom Quote on WhatsApp',
            description: 'An unhurried experience with resort accommodation, private AC SUV, special dining, and custom itinerary.',
            inclusions: [
                'Luxury Resort Stay',
                'Private AC SUV',
                'Exclusive Dining',
                'Custom Itinerary (Ghatshila + Jamshedpur)',
                'VIP Station Transfers'
            ],
            itinerary: [
                'Day 1: VIP station transfer, resort check-in, and relaxed evening by Subarnarekha.',
                'Day 2: Ghatshila hills, waterfalls, and temples at your own pace.',
                'Day 3: Optional Jamshedpur excursion (Jubilee Park, Dimna Lake, Dalma).',
                'Day 4: Leisure morning, souvenir stop, and station drop.'
            ]
        }
    ],

    fleet: [
        {
            id: 'bolero',
            name: 'Bolero SUV',
            category: 'Local & Hill Sightseeing',
            image: 'assets/images/vehicles/bolero.svg',
            alt: 'Bolero SUV illustration for Ghatshila sightseeing tours',
            specs: ['SUV', 'Experienced Local Driver', 'Seating: Confirm on Enquiry'],
            description: 'Well-suited for Ghatshila hill roads, Dharagiri Fall routes, and family sightseeing.'
        },
        {
            id: 'scorpio',
            name: 'Scorpio SUV',
            category: 'Family & Outstation',
            image: 'assets/images/vehicles/scorpio.svg',
            alt: 'Scorpio SUV illustration for family and outstation travel',
            specs: ['AC SUV', 'Spacious Cabin', 'Seating: Confirm on Enquiry'],
            description: 'Comfortable ride for 2–4 day packages, Jamshedpur day trips, and outstation drops.'
        },
        {
            id: 'ertiga',
            name: 'AC Ertiga',
            category: 'Weddings & Events',
            image: 'assets/images/vehicles/ertiga.svg',
            alt: 'AC Ertiga MPV illustration for wedding and family bookings',
            specs: ['AC MPV', 'Event & Family Ready', 'Seating: Confirm on Enquiry'],
            description: 'Available for wedding bookings, corporate travel, and smooth highway journeys.'
        },
        {
            id: 'auto',
            name: 'Local Auto',
            category: 'Budget Local Transfers',
            image: 'assets/images/vehicles/auto.svg',
            alt: 'Local Auto illustration for short Ghatshila sightseeing',
            specs: ['Budget Friendly', 'Short Local Routes', 'Station Transfers'],
            description: 'Practical option for quick station pickups and nearby town sightseeing.'
        }
    ],

    testimonials: [
        {
            name: 'Sumanta Halder',
            rating: 5,
            text: 'It provides best travel experience. Very professional service and the driver was very knowledgeable about all the local spots. Highly recommended!',
            date: '2 months ago'
        },
        {
            name: 'Rajesh Kumar',
            rating: 5,
            text: 'Amazing trip to Burudih Dam and Phuldungri Hills. The package was value for money and everything was well organized. Will definitely come back!',
            date: '1 month ago'
        },
        {
            name: 'Priya Sharma',
            rating: 4,
            text: 'Good experience there. The team arranged everything from station pickup to hotel. Very comfortable journey. Only wish the food options were more varied.',
            date: '3 weeks ago'
        },
        {
            name: 'Amit Das',
            rating: 5,
            text: 'Best tour operator in Ghatshila! We had a family trip with kids and they took care of everything. The sunset at Burudih Lake was unforgettable.',
            date: '1 week ago'
        }
    ],

    faqs: [
        {
            question: 'When is the best time to visit Ghatshila?',
            answer: 'The ideal time to visit is between October and March. The weather is very pleasant during these months, and the peak season is from 15th December to 15th January.'
        },
        {
            question: 'How do I reach Ghatshila from Kolkata?',
            answer: 'Ghatshila is well-connected by train from Howrah. You can take the Steel Express, Ispat Express, or Kurla Express. The journey takes about 3.5 to 4 hours.'
        },
        {
            question: 'Are your packages customizable?',
            answer: 'Yes, 100%! We can tailor packages based on your group size, hotel preferences, and the places you wish to visit. Contact us on WhatsApp or phone for a custom quote.'
        },
        {
            question: 'Do you provide car rental without a package?',
            answer: 'Yes, we offer Bolero, Scorpio, AC Ertiga, and Auto rentals for local sightseeing in Ghatshila and nearby areas like Mosabani, Narwa, Jadugoda, and Jamshedpur.'
        },
        {
            question: 'Is Ghatshila safe for families and solo travelers?',
            answer: 'Yes. Ghatshila is popular with families, couples, and solo travelers alike, and our local drivers ensure safe, comfortable travel throughout your tour.'
        },
        {
            question: 'What should I carry for the trip?',
            answer: 'Carry comfortable walking shoes, sunscreen, a hat, mosquito repellent, and a water bottle. During winters (Nov–Feb), carry light woolens—and a camera for the lake and hill views.'
        }
    ]
};
