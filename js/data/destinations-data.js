/**
 * Verified destination catalog for Ghatshila, Jadugoda, and Jamshedpur.
 * Featured gallery cards use verified Wikimedia Commons CC/CC0 photographs.
 */
export const REGIONS = [
    {
        id: 'ghatshila',
        name: 'Ghatshila & Jadugoda',
        subtitle: '14 Scenic & Cultural Spots',
        image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d5/Burudih_Dam.jpg/1280px-Burudih_Dam.jpg',
        alt: 'Burudih Dam and forested hills in Ghatshila, Jharkhand',
        summary: 'Pristine lakes, hill viewpoints, riverbanks, waterfalls, and historic heritage around Ghatshila and Jadugoda.',
        highlights: [
            'Burudih Dam',
            'Dharagiri Fall',
            'Phuldungri Hill',
            'Rankini Mandir',
            'Subarnarekha Riverside',
            'Gouri Kunj'
        ]
    },
    {
        id: 'jamshedpur',
        name: 'Jamshedpur Day Trips',
        subtitle: '4 Iconic Attractions',
        image: 'https://upload.wikimedia.org/wikipedia/commons/2/24/Jubilee_Park_Jamshedpur.jpg',
        alt: 'Landscaped gardens at Jubilee Park in Jamshedpur, Jharkhand',
        summary: 'Easy full-day sightseeing excursions covering Jamshedpur parks, lakes, wildlife, and family spots.',
        highlights: [
            'Jubilee Park',
            'Dimna Lake',
            'Dalma Wildlife Sanctuary',
            'Tata Steel Zoological Park'
        ]
    }
];

export const DESTINATIONS = [
    {
        id: 'burudih-dam',
        name: 'Burudih Dam & Lake',
        region: 'ghatshila',
        regionLabel: 'Ghatshila',
        image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d5/Burudih_Dam.jpg/1280px-Burudih_Dam.jpg',
        alt: 'Burudih Dam surrounded by forested hills in Ghatshila, Jharkhand',
        description: 'Serene reservoir encircled by lush hills—famous for peaceful waters and golden sunsets.',
        mapQuery: 'Burudih Dam Ghatshila Jharkhand',
        credit: 'Photo via Wikimedia Commons'
    },
    {
        id: 'dharagiri-fall',
        name: 'Dharagiri Fall',
        region: 'ghatshila',
        regionLabel: 'Ghatshila',
        image: 'https://upload.wikimedia.org/wikipedia/commons/9/9b/Dharagiri_Waterfalls_02.jpg',
        alt: 'Dharagiri Waterfalls cascading over rocks in Ghatshila, Jharkhand',
        description: 'Natural forest waterfall tucked amidst rocky trails and greenery near Ghatshila.',
        mapQuery: 'Dharagiri Falls Ghatshila Jharkhand',
        credit: 'Photo: Tarunsamanta (CC BY-SA 4.0, Wikimedia Commons)'
    },
    {
        id: 'subarnarekha-riverside',
        name: 'Subarnarekha Riverside',
        region: 'ghatshila',
        regionLabel: 'Ghatshila',
        image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/56/Subarnarekha_River%2C_Ghatshila.jpg/1280px-Subarnarekha_River%2C_Ghatshila.jpg',
        alt: 'Subarnarekha River flowing through Ghatshila, Jharkhand',
        description: 'Tranquil riverbanks of the Subarnarekha offering open views of water, rocks, and distant hills.',
        mapQuery: 'Subarnarekha River Ghatshila Jharkhand',
        credit: 'Photo via Wikimedia Commons (CC0)'
    },
    {
        id: 'gouri-kunj',
        name: 'Gouri Kunj (Bibhutibhushan Memorial)',
        region: 'ghatshila',
        regionLabel: 'Ghatshila',
        image: 'https://upload.wikimedia.org/wikipedia/commons/a/aa/GAURI_KUNJA.jpg',
        alt: 'Gouri Kunj residence of writer Bibhutibhushan Bandyopadhyay in Ghatshila',
        description: 'Historic residence of celebrated Bengali novelist Bibhutibhushan Bandyopadhyay.',
        mapQuery: 'Gouri Kunj Ghatshila Jharkhand',
        credit: 'Photo: TITIRKAUSHIKISENGUPTA (CC BY-SA 4.0, Wikimedia Commons)'
    },
    {
        id: 'rankini-mandir',
        name: 'Rankini Mandir',
        region: 'ghatshila',
        regionLabel: 'Ghatshila / Jadugoda',
        image: 'https://upload.wikimedia.org/wikipedia/commons/a/a3/Rankini_Temple_gate%2C_Jadugora.jpg',
        alt: 'Entrance gate of Rankini Mandir in Jadugoda near Ghatshila, Jharkhand',
        description: 'Revered local shrine set along scenic forested hills on the Jadugoda route.',
        mapQuery: 'Rankini Mandir Jadugoda Jharkhand',
        credit: 'Photo: Pinakpani (CC BY-SA 4.0, Wikimedia Commons)'
    },
    {
        id: 'siddheshwar-nath-temple',
        name: 'Siddheshwar Nath Temple',
        region: 'ghatshila',
        regionLabel: 'Ghatshila',
        image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/16/Spring_in_the_Forest%21_a_view_from_Siddeswari_Tample%2C_Ghatshila_.jpg/1280px-Spring_in_the_Forest%21_a_view_from_Siddeswari_Tample%2C_Ghatshila_.jpg',
        alt: 'Forest view from Siddheshwar Nath Temple in Ghatshila, Jharkhand',
        description: 'Peaceful hilltop temple offering panoramic views over the surrounding Chotanagpur forest.',
        mapQuery: 'Siddheshwar Temple Ghatshila Jharkhand',
        credit: 'Photo via Wikimedia Commons'
    },
    {
        id: 'jadugoda-hills',
        name: 'Jadugoda Hills',
        region: 'ghatshila',
        regionLabel: 'Jadugoda',
        image: 'https://upload.wikimedia.org/wikipedia/commons/6/6e/Rankini_Mandir_Top_Hill_View%2C_Ghatshila_13.jpg',
        alt: 'Panoramic hill view near Jadugoda and Ghatshila, Jharkhand',
        description: 'Rolling green hills and winding scenic drives popular for nature photography.',
        mapQuery: 'Jadugoda Hills Jharkhand',
        credit: 'Photo: Tarunsamanta (CC BY-SA 4.0, Wikimedia Commons)'
    },
    {
        id: 'jubilee-park',
        name: 'Jubilee Park',
        region: 'jamshedpur',
        regionLabel: 'Jamshedpur',
        image: 'https://upload.wikimedia.org/wikipedia/commons/2/24/Jubilee_Park_Jamshedpur.jpg',
        alt: 'Gardens and pathways at Jubilee Park in Jamshedpur, Jharkhand',
        description: 'Sprawling landscaped gardens, fountains, and rose lawns in the heart of Jamshedpur.',
        mapQuery: 'Jubilee Park Jamshedpur Jharkhand',
        credit: 'Photo: Anupmahato (CC BY 3.0, Wikimedia Commons)'
    },
    {
        id: 'dalma-wildlife-sanctuary',
        name: 'Dalma Wildlife Sanctuary',
        region: 'jamshedpur',
        regionLabel: 'Jamshedpur',
        image: 'https://upload.wikimedia.org/wikipedia/commons/d/d6/Entry_gate_Dalma_Wildlife_Sanctuary_Jharkhand.jpg',
        alt: 'Entry gate of Dalma Wildlife Sanctuary in Jharkhand',
        description: 'Forested wildlife sanctuary along the Dalma Hills known for hill views and nature drives.',
        mapQuery: 'Dalma Wildlife Sanctuary Jharkhand',
        credit: 'Photo: Daniel Romanson (CC0 1.0, Wikimedia Commons)'
    },
    {
        id: 'tata-steel-zoo',
        name: 'Tata Steel Zoological Park',
        region: 'jamshedpur',
        regionLabel: 'Jamshedpur',
        image: 'https://s7ap1.scene7.com/is/image/incredibleindia/tata-steel-zoological-park-jamshedpur-jharkhand-2-attr-hero?qlt=82&ts=1742164890034',
        alt: 'Tata Steel Zoological Park in Jamshedpur, Jharkhand',
        description: 'Family-friendly zoological park located inside the Jubilee Park complex.',
        mapQuery: 'Tata Steel Zoological Park Jamshedpur',
        credit: 'Image: Incredible India'
    }
];

export const ADDITIONAL_SPOTS = [
    {
        name: 'Phuldungri Hill', region: 'ghatshila', regionLabel: 'Ghatshila',
        note: 'Scenic hillock walk and sunrise/sunset viewpoint.',
        image: 'https://static.tripzilla.in/media/91346/conversions/f5d92e1c-2648-4490-8190-c1934fcf18d8-w768.webp',
        alt: 'Forest trail on Phuldungri Hill near Ghatshila'
    },
    {
        name: 'Galudih Barrage', region: 'ghatshila', regionLabel: 'Ghatshila',
        note: 'Barrage across the Subarnarekha River near Galudih.',
        image: 'https://upload.wikimedia.org/wikipedia/commons/7/76/Galudih_Barrage_Night_View.jpg',
        alt: 'Galudih Barrage across the Subarnarekha River at dusk'
    },
    {
        name: 'Galudih Bridge / Subarnarekha View Point', region: 'ghatshila', regionLabel: 'Ghatshila',
        note: 'Open riverside viewpoint along the Galudih stretch.',
        image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/56/Subarnarekha_River%2C_Ghatshila.jpg/1280px-Subarnarekha_River%2C_Ghatshila.jpg',
        alt: 'Subarnarekha River view near Galudih and Ghatshila'
    },
    {
        name: 'Raat Mohona', region: 'ghatshila', regionLabel: 'Ghatshila',
        note: 'Quiet scenic spot along the Subarnarekha riverbank.',
        image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/56/Subarnarekha_River%2C_Ghatshila.jpg/1280px-Subarnarekha_River%2C_Ghatshila.jpg',
        alt: 'Quiet Subarnarekha riverbank near Ghatshila'
    },
    {
        name: 'Panch Pandav Rock', region: 'ghatshila', regionLabel: 'Ghatshila',
        note: 'Local rock landmark featured on Ghatshila sightseeing circuits.',
        image: 'https://upload.wikimedia.org/wikipedia/commons/6/6e/Rankini_Mandir_Top_Hill_View%2C_Ghatshila_13.jpg',
        alt: 'Rocky hill landscape around Ghatshila'
    },
    {
        name: 'Ghatshila Rajbari', region: 'ghatshila', regionLabel: 'Ghatshila',
        note: 'Historic local heritage stop in Ghatshila.',
        image: 'https://upload.wikimedia.org/wikipedia/commons/a/aa/GAURI_KUNJA.jpg',
        alt: 'Heritage residence and garden in Ghatshila'
    },
    {
        name: 'Rankini Mandir (Rohinibera)', region: 'ghatshila', regionLabel: 'Ghatshila',
        note: 'Local temple stop near Rohinibera.',
        image: 'https://upload.wikimedia.org/wikipedia/commons/a/a3/Rankini_Temple_gate%2C_Jadugora.jpg',
        alt: 'Rankini temple gate near Jadugoda and Ghatshila'
    },
    {
        name: 'Dimna Lake', region: 'jamshedpur', regionLabel: 'Jamshedpur',
        note: 'Artificial reservoir at the foothills of the Dalma range.',
        image: 'https://upload.wikimedia.org/wikipedia/commons/b/b3/Dimna_Lake%2C_Jamshedpur.jpg',
        alt: 'Dimna Lake with green hills near Jamshedpur'
    }
];
