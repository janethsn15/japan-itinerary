"use client";

import { useEffect, useMemo, useState } from "react";

type City = "Tokyo" | "Shibu Onsen" | "Kyoto" | "Osaka";

type Day = {
  id: number;
  date: string;
  weekday: string;
  city: City;
  japanese: string;
  title: string;
  summary: string;
  events: {
    time: string;
    title: string;
    note?: string;
    url?: string;
    linkLabel?: string;
    guide?: {
      title: string;
      intro: string;
      important?: string;
      steps: { title: string; items: string[] }[];
      links?: { label: string; url: string }[];
    };
  }[];
  stay: string;
  transfer?: string;
};

type GuidePlace = {
  name: string;
  address: string;
  placeType?: string;
  mapQuery?: string;
  url?: string;
  distanceKm?: number;
  categoryLabel?: string;
};

type GuideGroup = {
  category: string;
  places: readonly GuidePlace[];
};

const days: Day[] = [
  {
    id: 1,
    date: "09",
    weekday: "WED",
    city: "Tokyo",
    japanese: "東京",
    title: "Haneda to Shinjuku after dark",
    summary: "Check in, shop Isetan, stop at Bic Camera for a mini camera, then follow Shinjuku's neon from Godzilla Head to Golden Gai.",
    events: [
      { time: "15:05", title: "Delta 7 arrives at Haneda", note: "From Los Angeles · allow 60–90 minutes for immigration and bags" },
      {
        time: "16:45",
        title: "Airport Limousine Bus to Tokyu Kabukicho Tower",
        note: "Best arrival option for 2 people with 1 carry-on and 1 checked bag · avoids rush-hour trains and Shinjuku Station",
        url: "https://www.tokyubus.co.jp/airport/kabukicho-haneda.html",
        linkLabel: "OFFICIAL BUS DETAILS",
        guide: {
          title: "Haneda arrival instructions",
          intro: "Use the direct bus when the wait is reasonable. Your suitcases can travel in the luggage compartment, and the Kabukicho Tower stop keeps the final walk simple.",
          important: "Check the live departure board after customs. Current Terminal 3 departures near your arrival window are 4:45 PM and 6:45 PM. If the direct-bus wait is longer than 45 minutes, use the Busta Shinjuku backup below.",
          steps: [
            {
              title: "Buy two tickets in the Terminal 3 arrivals hall",
              items: [
                "After immigration, customs, and baggage claim, look for the orange Airport Limousine Bus counter or ticket machines.",
                "Choose “Tokyu Kabukicho Tower / Shinjuku Kabukicho.” The adult fare is ¥1,400 each—¥2,800 total for two people.",
                "Buy tickets for the specific departure shown on the screen and keep them ready for boarding.",
              ],
            },
            {
              title: "Board the direct Kabukicho Tower bus",
              items: [
                "Follow the bus signs from the Terminal 3 arrivals level down to the 1F bus boarding area, then go to Stop 1. The direct route uses Stop 3 at Terminal 1 and Stop 4 at Terminal 2.",
                "Give the checked suitcase—and the carry-on too, if preferred—to the attendant for tagging and under-bus storage. Keep passports, money, medication, and electronics with you.",
                "Allow about 65–75 minutes to Tokyu Kabukicho Tower; evening traffic can add time.",
              ],
            },
            {
              title: "Walk to Shinjuku Granbell Hotel",
              items: [
                "Get off at Tokyu Kabukicho Tower and open the saved walking-directions link before leaving the stop.",
                "The hotel is about 640 meters away—roughly a 7–10 minute walk—at 2-14-5 Kabukicho. Stay on the main, well-lit streets and follow the live map through Kabukicho.",
              ],
            },
            {
              title: "Backup if the direct wait exceeds 45 minutes",
              items: [
                "Buy two Airport Limousine Bus tickets to Shinjuku Expressway Bus Terminal (Busta Shinjuku) instead.",
                "At Terminal 3, the Busta Shinjuku route uses Stop 3. After arrival, take a taxi to Shinjuku Granbell Hotel—usually about 10–15 minutes and roughly ¥1,000–¥1,500 depending on traffic.",
              ],
            },
          ],
          links: [
            {
              label: "Current timetable and fare",
              url: "https://www.tokyubus.co.jp/airport/kabukicho-haneda.html",
            },
            {
              label: "Haneda terminal bus-stop guide",
              url: "https://www.tokyo-haneda.com/en/access/bus/index.html?tab=terminal3",
            },
            {
              label: "Walking directions to the hotel",
              url: "https://www.google.com/maps/dir/?api=1&origin=Tokyu+Kabukicho+Tower%2C+Kabukicho%2C+Shinjuku%2C+Tokyo&destination=Shinjuku+Granbell+Hotel%2C+2-14-5+Kabukicho%2C+Shinjuku%2C+Tokyo&travelmode=walking",
            },
          ],
        },
      },
      { time: "18:00", title: "Check in at Shinjuku Granbell Hotel", note: "2-14-5 Kabukicho, Shinjuku, Tokyo 160-0021 · drop bags and keep the first-night essentials handy" },
      {
        time: "18:30",
        title: "Isetan Shinjuku",
        note: "Shop the main building before its 8 PM close; the seventh-floor restaurants stay open later",
        url: "https://cp.mistore.jp/global/en/shinjuku.html",
        linkLabel: "ISETAN DETAILS",
      },
      {
        time: "19:20",
        title: "Bic Camera Shinjuku East",
        note: "Shop for a mini camera at 3-29-1 Shinjuku, a short walk from Isetan · bring your passport for eligible tax-free shopping",
        url: "https://www.biccamera.com/bc/i/shop/shoplist/shop116.jsp",
        linkLabel: "STORE DETAILS",
      },
      { time: "20:15", title: "Back to the hotel to get ready", note: "Freshen up, change, and have a quick rest before the late night" },
      {
        time: "21:15",
        title: "Godzilla Head from Godzilla Road",
        note: "See the landmark above Shinjuku Toho Building; close-up terrace access is currently limited to hotel guests and lounge customers",
        url: "https://gracery.com/shinjuku/page/godzilla/en/",
        linkLabel: "GODZILLA GUIDE",
      },
      {
        time: "21:45",
        title: "Golden Gai bar hop",
        note: "Most tiny bars open around 8 PM; choose visitor-friendly signs and ask before taking photos",
        url: "https://www.gotokyo.org/en/spot/62/index.html",
        linkLabel: "GOLDEN GAI GUIDE",
      },
      {
        time: "23:30",
        title: "Kabukichō late-night circuit",
        note: "Choose Kabuki Hall for food and music, an arcade, karaoke, or a late bar; politely ignore street touts",
        url: "https://www.tokyu-kabukicho-tower.jp/entertainment_and_restaurant/",
        linkLabel: "KABUKICHO TOWER",
      },
      {
        time: "00:30",
        title: "Optional love-hotel stop or stay",
        note: "HOTEL ATLAS is an adults-only Kabukichō option with short-rest and overnight plans; reserve through its official site or Booking.com",
        url: "https://hotel-atlas.jp/reserve/",
        linkLabel: "HOTEL ATLAS",
      },
    ],
    stay: "Shinjuku · Night 1",
  },
  {
    id: 2,
    date: "10",
    weekday: "THU",
    city: "Kyoto",
    japanese: "京都",
    title: "Kyoto arrival & the Golden Pavilion",
    summary: "Arrive at the Higashiyama hotel at 3 PM, head straight to Kinkaku-ji before closing, then explore the Nishiki Market area.",
    events: [
      { time: "08:30", title: "Check out in Shinjuku", note: "A comfortable start after the first-night bar crawl" },
      { time: "09:30", title: "Shinjuku to Shinagawa", note: "Use a local JR train and allow time to find the Shinkansen platforms" },
      { time: "10:30", title: "Shinkansen to Kyoto", note: "Choose a morning departure that leaves plenty of time for the 3 PM hotel arrival" },
      {
        time: "15:00",
        title: "Arrive at the Kyoto hotel",
        note: "542-2 Furukawachō, Higashiyama Ward, Kyoto, 605-0026, Japan · check in and drop bags",
        url: "https://www.google.com/maps/search/?api=1&query=542-2+Furukawacho%2C+Higashiyama+Ward%2C+Kyoto%2C+605-0026%2C+Japan",
        linkLabel: "OPEN IN MAPS",
      },
      {
        time: "15:15",
        title: "Taxi to Kinkaku-ji",
        note: "Leave immediately after dropping the bags; a taxi is the safest choice for reaching the temple before its 5 PM close",
        url: "https://www.google.com/maps/dir/?api=1&origin=542-2+Furukawacho%2C+Higashiyama+Ward%2C+Kyoto%2C+605-0026%2C+Japan&destination=Kinkaku-ji%2C+1+Kinkakujicho%2C+Kita+Ward%2C+Kyoto%2C+603-8361%2C+Japan&travelmode=driving",
        linkLabel: "DIRECTIONS",
      },
      {
        time: "16:00",
        title: "Kinkaku-ji · Golden Pavilion",
        note: "Follow the garden route around the reflecting pond; the temple is open until 5 PM",
        url: "https://www.shokoku-ji.jp/en/kinkakuji/access/",
        linkLabel: "OFFICIAL VISITOR GUIDE",
      },
      {
        time: "17:30",
        title: "Nishiki Market area & dinner",
        note: "Some market stalls may be closing, so browse what is still open, explore the neighboring arcades, and choose dinner nearby",
        url: "https://www.kyoto-nishiki.or.jp/",
        linkLabel: "NISHIKI MARKET",
      },
      { time: "20:00", title: "Return to the hotel neighborhood", note: "Find the closest station, convenience store, and breakfast spot before settling in" },
    ],
    stay: "Kyoto · Night 1",
    transfer: "Tokyo → Kyoto",
  },
  {
    id: 3,
    date: "11",
    weekday: "FRI",
    city: "Kyoto",
    japanese: "京都",
    title: "Kiyomizu-dera, tea ceremony & Chishakuin",
    summary: "Wake up early for Kiyomizu-dera and Higashiyama, enjoy the included kimono fitting and noon geisha tea ceremony, visit Chishakuin, then have dinner at UZU Kyoto.",
    events: [
      { time: "06:15", title: "Wake up early", note: "Have a light breakfast and dress warmly for a winter morning on foot" },
      {
        time: "06:45",
        title: "Walk to Kiyomizu-dera",
        note: "Set out from the Higashiyama hotel before the streets get busy",
        url: "https://www.google.com/maps/dir/?api=1&origin=542-2+Furukawacho%2C+Higashiyama+Ward%2C+Kyoto%2C+605-0026%2C+Japan&destination=Kiyomizu-dera%2C+Kyoto%2C+Japan&travelmode=walking",
        linkLabel: "WALKING DIRECTIONS",
      },
      {
        time: "07:30",
        title: "Explore Kiyomizu-dera",
        note: "The temple opens at 6 AM, making this a peaceful time to see the main hall and morning views",
        url: "https://www.kiyomizudera.or.jp/en/location/",
        linkLabel: "OFFICIAL VISITOR GUIDE",
      },
      { time: "08:30", title: "Drink from Otowa Waterfall", note: "Visit the waterfall below the main hall and take a respectful turn at the spring" },
      { time: "09:00", title: "Explore the Higashiyama lanes", note: "Wander through Sannenzaka, Ninenzaka, and the streets around Yasaka Pagoda" },
      { time: "10:30", title: "Relax in Gion before the reservation", note: "Browse the neighborhood or stop for coffee, keeping the morning unhurried before check-in" },
      {
        time: "11:30",
        title: "Head to the tea ceremony venue",
        note: "Allow time to reach Gion and arrive about 15 minutes before the reservation",
        url: "https://www.google.com/maps/dir/?api=1&destination=572-7+Minami-gawa%2C+Gion-cho%2C+Higashi-iri%2C+Yamato-oji%2C+Shijo-dori%2C+Higashiyama-ku%2C+Kyoto-shi%2C+Kyoto%2C+Japan&travelmode=walking",
        linkLabel: "WALKING DIRECTIONS",
      },
      {
        time: "12:00",
        title: "Geisha tea ceremony & included kimono fitting",
        note: "The kimono fitting is included with the reservation · 572-7 Minami-gawa, Gion-cho, Higashi-iri, Yamato-oji, Shijo-dori, Higashiyama-ku, Kyoto-shi, Kyoto, Japan",
        url: "https://www.google.com/maps/search/?api=1&query=572-7+Minami-gawa%2C+Gion-cho%2C+Higashi-iri%2C+Yamato-oji%2C+Shijo-dori%2C+Higashiyama-ku%2C+Kyoto-shi%2C+Kyoto%2C+Japan",
        linkLabel: "OPEN IN MAPS",
      },
      { time: "13:30", title: "Lunch in Gion", note: "Choose an easy nearby stop after the ceremony and take a short break" },
      {
        time: "14:30",
        title: "Chishakuin Temple",
        note: "See the peaceful garden and celebrated painted screens after the ceremony",
        url: "https://www.google.com/maps/search/?api=1&query=Chishakuin+Temple%2C+Kyoto%2C+Japan",
        linkLabel: "OPEN IN MAPS",
      },
      { time: "15:45", title: "Return to the hotel neighborhood", note: "Take a relaxed Higashiyama stroll or rest after the early start" },
      {
        time: "TBD",
        title: "Dinner at Vegan Ramen UZU Kyoto",
        note: "Reservation time TBD · 146 Umenokicho, Nakagyo Ward, Kyoto, 604-0905, Japan · reservations are prioritized",
        url: "https://www.tablecheck.com/en/uzu-vegan/reserve/landing",
        linkLabel: "RESERVATION PAGE",
      },
    ],
    stay: "Kyoto · Night 2",
  },
  {
    id: 4,
    date: "12",
    weekday: "SAT",
    city: "Kyoto",
    japanese: "京都",
    title: "Torii gates, Zen gardens & Gion",
    summary: "Start before the crowds at Fushimi Inari, pause at Komyo-in's garden, then follow Gion's canal to Yasaka, Maruyama Park, and Kodaiji's bamboo grove.",
    events: [
      { time: "06:30", title: "Leave the Kyoto hotel", note: "Have a quick breakfast and take the train toward Fushimi Inari" },
      {
        time: "07:15",
        title: "Fushimi Inari Taisha",
        note: "Walk through the Senbon Torii gates early, before the busiest part of the day",
        url: "https://www.google.com/maps/search/?api=1&query=Fushimi+Inari+Taisha%2C+Kyoto%2C+Japan",
        linkLabel: "OPEN IN MAPS",
      },
      {
        time: "09:30",
        title: "Komyo-in Temple",
        note: "Slow down in the quiet moss and stone garden near Tofuku-ji",
        url: "https://www.google.com/maps/search/?api=1&query=Komyo-in+Temple%2C+15+Chome-809+Honmachi%2C+Higashiyama+Ward%2C+Kyoto%2C+605-0981%2C+Japan",
        linkLabel: "OPEN IN MAPS",
      },
      { time: "11:00", title: "Train to Gion + lunch", note: "Ride north toward Gion-Shijo and choose lunch near the canal" },
      {
        time: "12:30",
        title: "Walk along Shirakawa Canal",
        note: "Follow the willow-lined waterway and traditional streets of Gion Shirakawa",
        url: "https://www.google.com/maps/search/?api=1&query=Shirakawa+Canal%2C+Gion%2C+Kyoto%2C+Japan",
        linkLabel: "OPEN IN MAPS",
      },
      {
        time: "13:30",
        title: "Yasaka Shrine",
        note: "Enter through the landmark west gate and explore the shrine grounds",
        url: "https://www.google.com/maps/search/?api=1&query=Yasaka+Shrine%2C+Kyoto%2C+Japan",
        linkLabel: "OPEN IN MAPS",
      },
      {
        time: "14:15",
        title: "Maruyama Park",
        note: "Take a relaxed garden walk through the park directly behind Yasaka Shrine",
        url: "https://www.google.com/maps/search/?api=1&query=Maruyama+Park%2C+Kyoto%2C+Japan",
        linkLabel: "OPEN IN MAPS",
      },
      {
        time: "15:15",
        title: "Kodaiji Temple & bamboo grove",
        note: "See the Zen gardens and finish along Kodaiji's intimate bamboo path before the 5 PM final admission",
        url: "https://www.google.com/maps/search/?api=1&query=Kodaiji+Temple%2C+Kyoto%2C+Japan",
        linkLabel: "OPEN IN MAPS",
      },
      { time: "17:30", title: "Dinner around Gion", note: "Choose from your Kyoto food list or return to a favorite Higashiyama lane" },
    ],
    stay: "Kyoto · Night 3",
  },
  {
    id: 5,
    date: "13",
    weekday: "SUN",
    city: "Osaka",
    japanese: "大阪",
    title: "Nara morning, Osaka after dark",
    summary: "Leave Kyoto, explore Nara, check in at Meander Osaka, shop around Minami, and end the night in neon-lit Shinsekai.",
    events: [
      { time: "07:30", title: "Check out in Kyoto", note: "Have an early breakfast and bring only a small day bag for Nara" },
      {
        time: "08:15",
        title: "Train from Kyoto to Kintetsu-Nara Station",
        note: "Choose Kintetsu-Nara instead of JR Nara Station—it is closer to Nara Park and the deer area · allow about 45–55 minutes",
        url: "https://www.google.com/maps/dir/?api=1&origin=Kyoto+Station%2C+Kyoto%2C+Japan&destination=Kintetsu-Nara+Station%2C+Nara%2C+Japan&travelmode=transit",
        linkLabel: "TRAIN DIRECTIONS",
      },
      {
        time: "09:15",
        title: "Store suitcases at Kintetsu-Nara Station",
        note: "Use a large coin locker; if lockers are full, ask station staff for the nearest staffed luggage option",
        url: "https://www.kintetsu.co.jp/foreign/english/coinlocker/",
        linkLabel: "LOCKER INFORMATION",
      },
      {
        time: "09:30",
        title: "Explore Nara Park & meet the deer",
        note: "Walk toward the temple through the park; buy official deer crackers and keep maps or loose paper tucked away",
        url: "https://www.google.com/maps/search/?api=1&query=Nara+Park%2C+Nara%2C+Japan",
        linkLabel: "OPEN IN MAPS",
      },
      {
        time: "10:15",
        title: "Kasuga Taisha Shrine",
        note: "Walk through the lantern-lined approach and visit Nara's celebrated vermilion Shinto shrine",
        url: "https://www.google.com/maps/search/?api=1&query=Kasuga+Taisha+Shrine%2C+Nara%2C+Japan",
        linkLabel: "OPEN IN MAPS",
      },
      {
        time: "11:15",
        title: "Tōdai-ji Temple",
        note: "Visit the Great Buddha Hall; winter hours are 8 AM–5 PM",
        url: "https://www.todaiji.or.jp/en/information/haikan/",
        linkLabel: "OFFICIAL VISITOR GUIDE",
      },
      {
        time: "12:15",
        title: "Mizuyachaya tea-house break",
        note: "Stop at the traditional tea house near Nara Park for matcha, sweets, or a warm winter dish",
        url: "https://visitnara.jp/venues/D01057/",
        linkLabel: "TEA HOUSE DETAILS",
      },
      {
        time: "13:00",
        title: "Lunch at Maguro Koya · confirm Sunday opening",
        note: "December 13 is a Sunday. The restaurant lists irregular closures, but recent directories show Sunday closed—verify close to the trip and keep a Higashimuki Shopping Street backup",
        url: "https://magurokoyanara.com/",
        linkLabel: "RESTAURANT SITE",
      },
      { time: "14:30", title: "Collect the suitcases", note: "Return to Kintetsu-Nara Station and retrieve every bag before boarding" },
      { time: "15:00", title: "Train from Nara to Osaka", note: "Kintetsu-Nara → Osaka-Namba · about 40 minutes by rapid express" },
      {
        time: "16:00",
        title: "Check in at Meander Osaka",
        note: "1 Chome-5-16 Motomachi, Naniwa Ward, Osaka, 556-0016, Japan · drop the luggage and take a short break",
        url: "https://www.google.com/maps/search/?api=1&query=1+Chome-5-16+Motomachi%2C+Naniwa+Ward%2C+Osaka%2C+556-0016%2C+Japan",
        linkLabel: "OPEN IN MAPS",
      },
      {
        time: "16:45",
        title: "Head downtown to Osaka Minami",
        note: "Walk from the Motomachi hotel toward Shinsaibashi so the shopping streets, Dōtonbori, and Shinsekai flow south in one easy route",
        url: "https://www.google.com/maps/dir/?api=1&origin=1+Chome-5-16+Motomachi%2C+Naniwa+Ward%2C+Osaka%2C+556-0016%2C+Japan&destination=Shinsaibashi+Station%2C+Osaka%2C+Japan&travelmode=walking",
        linkLabel: "WALKING DIRECTIONS",
      },
      {
        time: "17:15",
        title: "Shinsaibashi-suji & Namba shopping",
        note: "Start shopping as soon as you reach downtown, then wander south through the covered arcade toward the neon",
        url: "https://www.google.com/maps/search/?api=1&query=Shinsaibashi-suji+Shopping+Street%2C+Osaka%2C+Japan",
        linkLabel: "OPEN IN MAPS",
      },
      {
        time: "19:00",
        title: "Dōtonbori dinner & canal walk",
        note: "See the Glico sign, follow the canal, and grab an easy Osaka-style dinner before the final stop",
        url: "https://www.google.com/maps/search/?api=1&query=Dotonbori%2C+Osaka%2C+Japan",
        linkLabel: "OPEN IN MAPS",
      },
      {
        time: "21:00",
        title: "Finish the night in Shinsekai",
        note: "Explore Tsutenkaku, Janjan Yokocho, kushikatsu spots, retro games, and the lively late-night streets",
        url: "https://www.google.com/maps/search/?api=1&query=Shinsekai%2C+Osaka%2C+Japan",
        linkLabel: "OPEN IN MAPS",
      },
      { time: "22:30", title: "Return to Meander Osaka", note: "Ride back to Motomachi and rest for the early Katsuo-ji start" },
    ],
    stay: "Meander Osaka · Night 1",
    transfer: "Kyoto → Nara → Osaka",
  },
  {
    id: 6,
    date: "14",
    weekday: "MON",
    city: "Osaka",
    japanese: "大阪",
    title: "Daruma morning & vintage Osaka",
    summary: "Catch a 7 AM train and taxi to Katsuo-ji for its 8 AM opening, then return downtown for vintage shopping in Amerikamura and Horie.",
    events: [
      { time: "06:35", title: "Leave Meander Osaka for Namba Station", note: "Walk from Motomachi and give yourselves enough time to reach the Midosuji Line platform before 7 AM" },
      {
        time: "07:00",
        title: "Train to Minoh-Kayano Station",
        note: "Take a northbound Osaka Metro Midosuji Line / Kita-Osaka Kyuko train from Namba · aim to arrive around 7:40 AM",
        url: "https://www.google.com/maps/dir/?api=1&origin=Namba+Station%2C+Osaka%2C+Japan&destination=Minoh-Kayano+Station%2C+Osaka%2C+Japan&travelmode=transit",
        linkLabel: "TRAIN DIRECTIONS",
      },
      {
        time: "07:40",
        title: "Taxi to Katsuo-ji",
        note: "Use the taxi stand by Minoh-Kayano Station's south exit · allow about 15–20 minutes and consider pre-booking for the early pickup",
        url: "https://www.google.com/maps/dir/?api=1&origin=Minoh-Kayano+Station%2C+Osaka%2C+Japan&destination=Katsuo-ji+Temple%2C+Minoh%2C+Osaka%2C+Japan&travelmode=driving",
        linkLabel: "TAXI ROUTE",
      },
      {
        time: "08:00",
        title: "Katsuo-ji Temple at opening",
        note: "Explore the daruma-filled grounds before the later buses arrive · current Monday hours are 8 AM–5 PM; recheck before the trip",
        url: "https://katsuo-ji-temple.or.jp/access/index.php",
        linkLabel: "OFFICIAL HOURS & ACCESS",
      },
      {
        time: "09:45",
        title: "Return toward central Osaka",
        note: "Take a taxi or the direct bus back to Minoh-Kayano, then ride the train to Shinsaibashi",
        url: "https://www.google.com/maps/dir/?api=1&origin=Katsuo-ji+Temple%2C+Minoh%2C+Osaka%2C+Japan&destination=Shinsaibashi+Station%2C+Osaka%2C+Japan&travelmode=transit",
        linkLabel: "RETURN ROUTE",
      },
      {
        time: "12:00",
        title: "Lunch around Shinsaibashi",
        note: "Refuel before an afternoon of vintage shops and downtown wandering",
        url: "https://www.google.com/maps/search/?api=1&query=Shinsaibashi%2C+Osaka%2C+Japan",
        linkLabel: "OPEN IN MAPS",
      },
      {
        time: "13:00",
        title: "Vintage shopping in Amerikamura",
        note: "Browse the secondhand clothing, record, and streetwear shops around Triangle Park",
        url: "https://www.google.com/maps/search/?api=1&query=Amerikamura%2C+Osaka%2C+Japan",
        linkLabel: "OPEN IN MAPS",
      },
      {
        time: "15:30",
        title: "Horie & Orange Street",
        note: "Continue through boutiques, vintage stores, design shops, and cafés along Tachibana-dori",
        url: "https://www.google.com/maps/search/?api=1&query=Orange+Street%2C+Horie%2C+Osaka%2C+Japan",
        linkLabel: "OPEN IN MAPS",
      },
      { time: "18:00", title: "Unhurried downtown evening", note: "Stay around Namba and Shinsaibashi for dinner, people-watching, and anything you want to revisit" },
    ],
    stay: "Meander Osaka · Night 2",
  },
  {
    id: 7,
    date: "15",
    weekday: "TUE",
    city: "Shibu Onsen",
    japanese: "渋温泉",
    title: "Snow monkeys & a ryokan evening",
    summary: "Leave Osaka at 8 AM, reach Shibu Onsen around 1–2 PM, leave the bags at Kokuya, visit the snow monkeys, then return for a restorative ryokan evening.",
    events: [
      { time: "07:15", title: "Check out of Meander Osaka", note: "Leave early enough to reach Shin-Osaka and board without rushing" },
      { time: "08:00", title: "Leave Osaka for Shibu Onsen", note: "Shin-Osaka → Nagoya → Nagano · reserve the earliest practical connections and confirm the December schedule" },
      { time: "12:15", title: "Nagano Dentetsu to Yudanaka", note: "Limited express · about 45–50 minutes · exact connection TBD" },
      {
        time: "13:10",
        title: "Taxi to Kokuya & leave the bags",
        note: "Ask Kokuya to hold the suitcases before check-in. Their free station shuttle begins at 3 PM, so a taxi is the fastest option for this early arrival.",
        url: "https://www.ichizaemon.com/lang_en/access/",
        linkLabel: "SHUTTLE & ACCESS",
      },
      {
        time: "13:30",
        title: "Taxi to the Snow Monkey Park trailhead",
        note: "Go directly to the Kanbayashi entrance with only a small day bag; this afternoon plan is time-sensitive",
      },
      { time: "13:50", title: "Forest walk to Jigokudani", note: "Allow 30–35 minutes each way and wear winter shoes with good grip" },
      {
        time: "14:25",
        title: "Snow Monkey Park",
        note: "Winter closing is generally 4 PM. This plan works best with arrival near 1 PM; if arrival slips toward 2 PM, visit the park at opening on December 16 instead.",
        url: "https://en.jigokudani-yaenkoen.co.jp/",
        linkLabel: "OFFICIAL PARK SITE",
      },
      { time: "15:10", title: "Walk back to the trailhead", note: "Leave enough time for the return walk before dark" },
      {
        time: "16:00",
        title: "Return to Kokuya & check in",
        note: "2200 Hirao, Yamanouchi, Shimotakai District, Nagano 381-0401, Japan · settle in and pick up the guest key for Shibu Onsen's nine public baths",
        url: "https://www.google.com/maps/search/?api=1&query=Kokuya+Ryokan%2C+2200+Hirao%2C+Yamanouchi%2C+Nagano+381-0401%2C+Japan",
        linkLabel: "OPEN IN MAPS",
      },
      { time: "17:00", title: "Relax at the ryokan", note: "Enjoy the baths, change into yukata, and slow down after the long travel day" },
      { time: "18:00", title: "Kaiseki dinner at Kokuya Ryokan" },
    ],
    stay: "Kokuya Ryokan · Night 1",
    transfer: "Osaka → Shibu Onsen",
  },
  {
    id: 8,
    date: "16",
    weekday: "WED",
    city: "Tokyo",
    japanese: "東京",
    title: "Slow onsen morning, then back to Tokyo",
    summary: "Enjoy a relaxed final morning at Kokuya, check out at 10 AM, and continue directly to Tokyo for the final three-night stay.",
    events: [
      { time: "07:30", title: "Breakfast at Kokuya", note: "Start slowly and enjoy the ryokan morning" },
      { time: "08:30", title: "Final onsen & Shibu stroll", note: "Pack first, then enjoy one last bath or a quiet walk through the hot-spring town" },
      { time: "10:00", title: "Check out of Kokuya Ryokan", note: "Collect every bag and confirm the best transfer to Yudanaka Station" },
      {
        time: "10:15",
        title: "Transfer to Yudanaka Station",
        note: "Use the ryokan shuttle, local bus, or taxi depending on the confirmed departure time",
        url: "https://www.ichizaemon.com/lang_en/access/",
        linkLabel: "SHUTTLE & ACCESS",
      },
      {
        time: "11:00",
        title: "Begin the journey back to Tokyo",
        note: "Yudanaka → Nagano Station on Nagano Dentetsu, then connect to the Hokuriku Shinkansen for Tokyo · confirm the December timetable",
        url: "https://www.nagaden-net.co.jp/snowmonkeyresorts",
        linkLabel: "TRANSPORT INFORMATION",
      },
      { time: "12:15", title: "Hokuriku Shinkansen to Tokyo", note: "Transfer at Nagano Station and continue directly to Tokyo · reserve seats once the exact connection is selected" },
      { time: "14:00", title: "Arrive in Tokyo & drop the bags", note: "Store the luggage if the room is not ready, then settle into the final hotel" },
      { time: "16:00", title: "Easy Tokyo afternoon", note: "Keep the first afternoon flexible for coffee, shopping, or a relaxed neighborhood walk" },
      { time: "18:30", title: "Dinner in Tokyo", note: "Choose something close to the hotel after the travel day" },
    ],
    stay: "Tokyo · Night 1 of 3",
    transfer: "Shibu Onsen → Tokyo",
  },
  {
    id: 9,
    date: "17",
    weekday: "THU",
    city: "Tokyo",
    japanese: "東京",
    title: "A full Tokyo day",
    summary: "Wake up in Tokyo with a full day for the places, food, and shopping you add to the City Guide.",
    events: [
      { time: "TBD", title: "Choose the day's Tokyo plan", note: "Build the route from your To Do, Eat, and Shop lists" },
    ],
    stay: "Tokyo · Night 2 of 3",
  },
  {
    id: 10,
    date: "18",
    weekday: "FRI",
    city: "Tokyo",
    japanese: "東京",
    title: "A full final day in Tokyo",
    summary: "Keep the day open for the Tokyo places you add to the City Guide.",
    events: [
      { time: "TBD", title: "Choose the day's Tokyo plan", note: "Build the route from your To Do, Eat, and Shop lists" },
    ],
    stay: "Tokyo · Night 3 of 3",
  },
  {
    id: 11,
    date: "19",
    weekday: "SAT",
    city: "Tokyo",
    japanese: "東京",
    title: "Tokyo to Los Angeles",
    summary: "Enjoy one last Tokyo morning, then fly home to LAX.",
    events: [
      { time: "08:00", title: "Breakfast + final packing", note: "Leave space for last-minute gifts" },
      { time: "TBD", title: "Airport transfer", note: "Add the airport and departure time when the return flight is confirmed" },
      { time: "TBD", title: "Fly to Los Angeles", note: "Tokyo → LAX" },
    ],
    stay: "Departure day",
  },
];

const beforeLeaving = [
  {
    id: "visit-japan-web",
    category: "Entry forms",
    title: "Complete Visit Japan Web",
    detail: "Fill in the immigration and customs declaration online, then take a screenshot of the QR code generated at the end.",
    url: "https://www.vjw.digital.go.jp/main/#/vjwplo001",
    linkLabel: "OPEN VISIT JAPAN WEB",
  },
  {
    id: "holafly-esim",
    category: "Connectivity",
    title: "Buy eSIM from Holafly",
  },
  {
    id: "download-apps",
    category: "Phone setup",
    title: "Download travel apps",
    apps: ["LINE", "Payke", "Tabelog", "Stamp Quest"],
  },
] as const;

const appsToDownload = [
  {
    name: "LINE",
    use: "Discounts",
    detail: "Use LINE to find and save discount offers during the trip.",
  },
  {
    name: "Payke",
    use: "Shopping help",
    detail: "Use Payke for discounts and product information while shopping.",
  },
  {
    name: "Tabelog",
    use: "Restaurant reservations",
    detail: "Use the English version to research restaurants and make reservations.",
    url: "https://tabelog.onelink.me/IfVY/dzolmf88?af_ad=itsgracechin_july",
  },
  {
    name: "Stamp Quest",
    use: "Stamp locations",
    detail: "Use Stamp Quest to locate collectible stamp spots during the trip.",
  },
] as const;

const travelTips = [
  {
    icon: "🛂",
    title: "Carry your passport",
    detail: "You may need it for tax-free shopping and tourist discounts.",
  },
  {
    icon: "🎟️",
    title: "Ask for tourist coupons",
    detail: "Check the mall’s Information Counter for special discounts.",
  },
  {
    icon: "📱",
    title: "Use apps for coupons",
    detail: "Search travel and shopping apps for discounts before visiting.",
  },
  {
    icon: "🚆",
    title: "Avoid train rush hours",
    detail: "Weekdays: 7:00–9:30 AM & 5:00–8:00 PM\nWeekends: 11:00 AM–12:30 PM & 5:00–9:00 PM",
  },
  {
    icon: "🏨",
    title: "Stay near Shinagawa Station",
    detail: "Convenient airport access and easy connections to Tokyo and Osaka.",
  },
  {
    icon: "🗻",
    title: "Tokyo → Kyoto train",
    detail: "Sit on the right side for a chance to see Mt. Fuji. Seats D/E in regular cars; Seat D in Green Car.",
  },
] as const;

const trainLegs = [
  { from: "Tokyo", to: "Kyoto", date: "DEC 10", time: "~2H 10M", note: "Tōkaidō Shinkansen" },
  { from: "Kyoto", to: "Nara → Osaka", date: "DEC 13", time: "~1H 35M rail", note: "Kintetsu · sightseeing stop" },
  { from: "Osaka", to: "Shibu Onsen", date: "DEC 15", time: "~5H", note: "Via Nagoya + Nagano" },
  { from: "Shibu Onsen", to: "Tokyo", date: "DEC 16", time: "~2H 45M", note: "Via Yudanaka + Nagano · Hokuriku Shinkansen" },
];

const initialBookings = [
  { id: "flight", label: "Flight to Tokyo", detail: "Delta 7 · LAX Dec 8 at 10:05 AM → HND Dec 9 at 3:05 PM", done: true },
  { id: "tokyo1", label: "Shinjuku Granbell Hotel", detail: "Dec 9–10 · 1 night · 2-14-5 Kabukicho, Shinjuku, Tokyo 160-0021", done: false },
  { id: "kyoto", label: "Kyoto hotel", detail: "Dec 10–13 · 3 nights · 542-2 Furukawachō, Higashiyama Ward, Kyoto 605-0026", done: false },
  { id: "osaka", label: "Meander Osaka", detail: "Dec 13–15 · 2 nights · 1 Chome-5-16 Motomachi, Naniwa Ward, Osaka 556-0016", done: false },
  { id: "nagano", label: "Kokuya Ryokan", detail: "Dec 15–16 · 1 night · 2200 Hirao, Yamanouchi, Shimotakai District, Nagano 381-0401", done: false },
  { id: "tokyo2", label: "Tokyo hotel · final stay", detail: "Dec 16–19 · 3 nights", done: false },
  { id: "return-flight", label: "Flight home", detail: "Dec 19 · Tokyo → LAX · add airport and time", done: false },
  { id: "trains", label: "Intercity trains", detail: "Reserve seats once travel times are set", done: false },
  { id: "special", label: "Special reservations", detail: "HOTEL ATLAS opens reservations about 1 month ahead; add Shibuya Sky later", done: false },
];

const cityGuides = [
  { city: "Tokyo", japanese: "東京", dates: "DEC 9 · 16–19", tone: "coral" },
  { city: "Kyoto", japanese: "京都", dates: "DEC 10–13", tone: "sage" },
  { city: "Osaka", japanese: "大阪", dates: "DEC 13–15", tone: "blue" },
  { city: "Shibu Onsen", japanese: "渋温泉", dates: "DEC 15–16", tone: "gold" },
] as const;

const guideSections = [
  { title: "To do", japanese: "見る", hint: "Sights, experiences, and neighborhoods" },
  { title: "To eat", japanese: "食べる", hint: "Restaurants, cafés, bars, and market bites" },
  { title: "To shop", japanese: "買う", hint: "Stores, markets, vintage, and souvenirs" },
] as const;

const kyotoToDoGroups = [
  {
    category: "Northern Kyoto",
    places: [
      { name: "Kinkaku-ji", address: "1 Kinkakujicho, Kita Ward, Kyoto, 603-8361, Japan", placeType: "Temple" },
    ],
  },
  {
    category: "Higashiyama temples & lanes",
    places: [
      { name: "Kiyomizu-dera", address: "1 Chome-294 Kiyomizu, Higashiyama Ward, Kyoto, 605-0862, Japan", placeType: "Temple" },
      { name: "Otowa Waterfall", address: "Kiyomizu-dera, 1 Chome-294 Kiyomizu, Higashiyama Ward, Kyoto, 605-0862, Japan", placeType: "Waterfall" },
      { name: "Sannenzaka", address: "3 Chome Kiyomizu, Higashiyama Ward, Kyoto, Japan", placeType: "Historic street" },
      { name: "Ninenzaka", address: "Masuyacho, Higashiyama Ward, Kyoto, 605-0826, Japan", placeType: "Historic street" },
      { name: "Yasaka Pagoda", address: "388 Yasakakamimachi, Higashiyama Ward, Kyoto, 605-0827, Japan", placeType: "Pagoda" },
      { name: "Chishakuin Temple", address: "964 Higashikawaracho, Higashiyama Ward, Kyoto, 605-0951, Japan", placeType: "Temple" },
      { name: "Fuga Kimono Rental", address: "Higashiyama Ward, Kyoto, Japan", placeType: "Experience" },
    ],
  },
  {
    category: "Eastern Kyoto gardens",
    places: [
      { name: "Tenju-an", address: "86-8 Nanzenji Fukuchicho, Sakyo Ward, Kyoto, 606-8435, Japan", placeType: "Temple" },
    ],
  },
  {
    category: "Southern Kyoto & Gion",
    places: [
      { name: "Fushimi Inari Taisha", address: "68 Fukakusa Yabunouchicho, Fushimi Ward, Kyoto, 612-0882, Japan", placeType: "Shrine" },
      { name: "Komyo-in Temple", address: "15 Chome-809 Honmachi, Higashiyama Ward, Kyoto, 605-0981, Japan", placeType: "Temple" },
      { name: "Shirakawa Canal", address: "Gion Shirakawa, Higashiyama Ward, Kyoto, Japan", placeType: "Scenic walk" },
      { name: "Yasaka Shrine", address: "625 Gionmachi Kitagawa, Higashiyama Ward, Kyoto, 605-0073, Japan", placeType: "Shrine" },
      { name: "Maruyama Park", address: "Maruyamacho, Higashiyama Ward, Kyoto, 605-0071, Japan", placeType: "Park" },
      { name: "Kodaiji Temple & Bamboo Grove", address: "526 Shimogawara-cho, Higashiyama Ward, Kyoto, 605-0825, Japan", placeType: "Temple" },
    ],
  },
] as const;

const kyotoFoodGroups = [
  {
    category: "Ramen",
    places: [
      { name: "Kyoto Wamen Yukichi Honpo", address: "506-1 Higashigawacho, Nakagyo Ward, Kyoto, 604-8046, Japan" },
      { name: "Honke Daiichi Asahi Honten", address: "845 Higashishiokojicho, Shimogyo Ward, Kyoto, 600-8216, Japan" },
      { name: "Tentenyu — Ichijoji Main Shop", address: "49 Ichijoji Nishisuginomiyacho, Sakyo Ward, Kyoto, 606-8112, Japan" },
      { name: "Hakata-Nagahama-Ramen Miyoshi", address: "辻田ビル 1階 115 Ishiyacho, Nakagyo Ward, Kyoto, 604-8002, Japan" },
    ],
  },
  {
    category: "Sushi",
    places: [
      { name: "Sushi Ishimatsu", address: "36 Shishigatani Honenin Nishimachi, Sakyo Ward, Kyoto, 606-8427, Japan" },
      { name: "Sushi Bar Sashisu", address: "Japan, 〒600-8216 Kyoto, Shimogyo Ward, Higashishiokojicho, 590-2 ヨドバシカメラマルチメディア京都 1F" },
    ],
  },
  {
    category: "Tempura, beef & comfort food",
    places: [
      { name: "Tendon Makino Kyoto Teramachi", address: "481-3 Nakasujicho, Nakagyo Ward, Kyoto, 604-8047, Japan" },
      { name: "Gion Tempura Koromo", address: "570-8 Gionmachi Minamigawa, Higashiyama Ward, Kyoto, 605-0074, Japan" },
      { name: "Kichi Kichi Omurice", address: "185-4 Zaimokucho, Nakagyo Ward, Kyoto, 604-8017, Japan" },
      { name: "GYUKATSU Kyoto Katsugyu Sanjo-Kawaramachi", address: "河原町三条KSビル B1F 28 Ishibashicho, Nakagyo Ward, Kyoto, 604-8036, Japan" },
      { name: "Hikiniku to Come (Kyoto)", address: "363 Kiyomotocho, Higashiyama Ward, Kyoto, 605-0084, Japan" },
      { name: "Kyoto Kaiseki Yakiniku (BBQ) HIRO Gion Yamana-an", address: "16 Benzaitencho, Higashiyama Ward, Kyoto, 605-0086, Japan" },
    ],
  },
  {
    category: "Beer & gyoza",
    places: [
      { name: "Beer Komachi", address: "444 Hachikencho, Higashiyama Ward, Kyoto, 605-0027, Japan" },
      { name: "Chao Chao Gyoza — Sanjo Kiyamachi", address: "117 Ishiyacho, Nakagyo Ward, Kyoto, 604-8002, Japan" },
    ],
  },
  {
    category: "Sake & dining",
    places: [
      { name: "Fushimi Sake Village", address: "82-2 Hiranocho, Fushimi Ward, Kyoto, 612-8057, Japan" },
    ],
  },
  {
    category: "Coffee & tea houses",
    places: [
      { name: "Rokujuan", address: "101 Nishirokkakucho, Nakagyo Ward, Kyoto, 604-8217, Japan" },
      { name: "GOKAGO", address: "2 Chome-258 Kiyomizu, Higashiyama Ward, Kyoto, 605-0862, Japan" },
    ],
  },
] as const;

const osakaFoodGroups = [
  {
    category: "Food streets",
    places: [
      {
        name: "Ura Tenma Tenjin Yokocho",
        address: "Tenma, Kita Ward, Osaka, Japan",
        mapQuery: "Ura Tenma Tenjin Yokocho Osaka",
      },
    ],
  },
  {
    category: "Sushi & wagyu",
    places: [
      {
        name: "Oyaji Saigo no Nigiri Shinsaibashi",
        address: "Shinsaibashi, Chuo Ward, Osaka, Japan",
        url: "https://tabelog.com/en/osaka/A2701/A270201/27127757/",
      },
      {
        name: "Wagyu Idaten",
        address: "Osaka, Japan · open the map for the current location",
        mapQuery: "Wagyu Idaten Osaka",
      },
    ],
  },
  {
    category: "Kushikatsu",
    places: [
      {
        name: "Kushikatsu Daruma",
        address: "Multiple Osaka locations · choose the nearest branch",
        mapQuery: "Kushikatsu Daruma Osaka",
      },
    ],
  },
  {
    category: "Izakaya & standing bars",
    places: [
      {
        name: "Stand Wakewake · Uranamba",
        address: "2 Chome-1-9 Sennichimae, Chuo Ward, Osaka, 542-0074, Japan",
      },
    ],
  },
] as const;

const osakaToDoGroups = [
  {
    category: "Downtown Osaka",
    places: [
      {
        name: "Shinsaibashi-Suji Shopping Street",
        address: "Shinsaibashi, Chuo Ward, Osaka, Japan",
        placeType: "Shopping street",
        mapQuery: "Shinsaibashi-Suji Shopping Street Osaka",
      },
      {
        name: "Hozen-ji Temple",
        address: "1 Chome-2-16 Namba, Chuo Ward, Osaka, 542-0076, Japan",
        placeType: "Temple",
      },
      {
        name: "Shinsekai",
        address: "Ebisuhigashi, Naniwa Ward, Osaka, Japan",
        placeType: "Neighborhood",
        mapQuery: "Shinsekai Osaka",
      },
      {
        name: "Dotonbori",
        address: "Dotonbori, Chuo Ward, Osaka, Japan",
        placeType: "Neighborhood",
        mapQuery: "Dotonbori Osaka",
      },
    ],
  },
  {
    category: "Minoh day trip",
    places: [
      {
        name: "Katsuo-ji Temple",
        address: "2914-1 Aomatani, Minoh, Osaka, 562-8508, Japan",
        placeType: "Temple",
      },
    ],
  },
] as const;

const osakaShopGroups = [
  {
    category: "Capsule toys",
    places: [
      {
        name: "Gachapon stores",
        address: "Shinsaibashi & Namba · choose a nearby location",
        mapQuery: "gachapon Shinsaibashi Osaka",
      },
    ],
  },
  {
    category: "Luxury resale & vintage",
    places: [
      {
        name: "OKURA Osaka Main Store",
        address: "2 Chome-5-3 Shinsaibashisuji, Chuo Ward, Osaka, Japan",
        mapQuery: "OKURA Osaka Main Store",
      },
      {
        name: "2nd STREET",
        address: "Multiple Shinsaibashi locations · choose the nearest branch",
        mapQuery: "2nd STREET Shinsaibashi Osaka",
      },
      {
        name: "DAIKOKUYA",
        address: "Osaka · open the map for the nearest branch",
        mapQuery: "DAIKOKUYA luxury resale Osaka",
      },
      {
        name: "ALLU Shinsaibashi",
        address: "2 Chome-1-19 Shinsaibashisuji, Chuo Ward, Osaka, Japan",
        mapQuery: "ALLU Shinsaibashi Osaka",
      },
      {
        name: "GALLERY RARE Shinsaibashi",
        address: "Shinsaibashi, Chuo Ward, Osaka, Japan",
        mapQuery: "GALLERY RARE Shinsaibashi Osaka",
      },
      {
        name: "Purchase Shop RIZ Shinsaibashi",
        address: "Shinsaibashi, Chuo Ward, Osaka, Japan",
        mapQuery: "Purchase Shop RIZ Shinsaibashi Osaka",
      },
      {
        name: "KOMEHYO Osaka Shinsaibashi",
        address: "Shinsaibashi, Chuo Ward, Osaka, Japan",
        mapQuery: "KOMEHYO Osaka Shinsaibashi",
      },
      {
        name: "BRAND OFF Shinsaibashi",
        address: "Shinsaibashi, Chuo Ward, Osaka, Japan",
        mapQuery: "BRAND OFF Shinsaibashi Osaka",
      },
      {
        name: "GINZO Shinsaibashi",
        address: "Shinsaibashi, Chuo Ward, Osaka, Japan",
        mapQuery: "GINZO Shinsaibashi Osaka",
      },
      {
        name: "BirthDay",
        address: "Osaka · open the map for the current location",
        mapQuery: "BirthDay vintage Osaka",
      },
      {
        name: "RAGTAG Shinsaibashi",
        address: "Shinsaibashi, Chuo Ward, Osaka, Japan",
        mapQuery: "RAGTAG Shinsaibashi Osaka",
      },
      {
        name: "AMONA Shinsaibashi",
        address: "Shinsaibashi, Chuo Ward, Osaka, Japan",
        mapQuery: "AMONA Shinsaibashi vintage Osaka",
      },
      {
        name: "FUKU CHAN",
        address: "Osaka · open the map for the nearest location",
        mapQuery: "FUKU CHAN vintage Osaka",
      },
      {
        name: "Tokioka Shinsaibashi",
        address: "Shinsaibashi, Chuo Ward, Osaka, Japan",
        mapQuery: "Tokioka Shinsaibashi Osaka",
      },
      {
        name: "Hedy Osaka",
        address: "Minami-Horie, Nishi Ward, Osaka, Japan",
        mapQuery: "Hedy Osaka Minami Horie",
      },
      {
        name: "KINDAL Amerikamura",
        address: "Amerikamura, Chuo Ward, Osaka, Japan",
        mapQuery: "KINDAL Amerikamura Osaka",
      },
      {
        name: "ECOSTYLE Vintage Osaka Shinsaibashi",
        address: "Shinsaibashi, Chuo Ward, Osaka, Japan",
        mapQuery: "ECOSTYLE Vintage Osaka Shinsaibashi",
      },
    ],
  },
  {
    category: "Japanese denim",
    places: [
      {
        name: "MOMOTARO JEANS OSAKA",
        address: "1-12-10 Kitahorie, Nishi Ward, Osaka, 550-0014, Japan",
      },
      {
        name: "STUDIO D'ARTISAN OSAKA",
        address: "SONO Yotsubashi Building 1F, 1-11-9 Minamihorie, Nishi Ward, Osaka, 550-0015, Japan",
      },
    ],
  },
] as const;

const kyotoPlaceCoordinates: Record<string, { lat: number; lng: number }> = {
  "Kinkaku-ji": { lat: 35.0394, lng: 135.7292 },
  "Tenju-an": { lat: 35.0111, lng: 135.7921 },
  "Kiyomizu-dera": { lat: 34.9949, lng: 135.7850 },
  "Otowa Waterfall": { lat: 34.9948, lng: 135.7854 },
  Sannenzaka: { lat: 34.9965, lng: 135.7813 },
  Ninenzaka: { lat: 34.9983, lng: 135.7806 },
  "Yasaka Pagoda": { lat: 34.9985, lng: 135.7799 },
  "Chishakuin Temple": { lat: 34.9878, lng: 135.7759 },
  "Fuga Kimono Rental": { lat: 34.9955, lng: 135.7830 },
  "Fushimi Inari Taisha": { lat: 34.9671, lng: 135.7727 },
  "Komyo-in Temple": { lat: 34.9740, lng: 135.7735 },
  "Shirakawa Canal": { lat: 35.0062, lng: 135.7726 },
  "Yasaka Shrine": { lat: 35.0037, lng: 135.7786 },
  "Maruyama Park": { lat: 35.0035, lng: 135.7814 },
  "Kodaiji Temple & Bamboo Grove": { lat: 35.0006, lng: 135.7807 },
};

const kyotoRestaurantCoordinates: Record<string, { lat: number; lng: number }> = {
  "Kyoto Wamen Yukichi Honpo": { lat: 35.0057, lng: 135.7673 },
  "Honke Daiichi Asahi Honten": { lat: 34.9872, lng: 135.7587 },
  "Tentenyu — Ichijoji Main Shop": { lat: 35.0462, lng: 135.7858 },
  "Hakata-Nagahama-Ramen Miyoshi": { lat: 35.0084, lng: 135.7711 },
  "Sushi Ishimatsu": { lat: 35.0270, lng: 135.7920 },
  "Sushi Bar Sashisu": { lat: 34.9882, lng: 135.7589 },
  "Tendon Makino Kyoto Teramachi": { lat: 35.0067, lng: 135.7674 },
  "Gion Tempura Koromo": { lat: 35.0030, lng: 135.7780 },
  "Kichi Kichi Omurice": { lat: 35.0076, lng: 135.7707 },
  "GYUKATSU Kyoto Katsugyu Sanjo-Kawaramachi": { lat: 35.0090, lng: 135.7690 },
  "Hikiniku to Come (Kyoto)": { lat: 35.0050, lng: 135.7750 },
  "Kyoto Kaiseki Yakiniku (BBQ) HIRO Gion Yamana-an": { lat: 35.0061, lng: 135.7723 },
  "Beer Komachi": { lat: 35.0090, lng: 135.7794 },
  "Chao Chao Gyoza — Sanjo Kiyamachi": { lat: 35.0084, lng: 135.7711 },
  "Fushimi Sake Village": { lat: 34.9324, lng: 135.7608 },
  Rokujuan: { lat: 35.0072, lng: 135.7562 },
  GOKAGO: { lat: 34.9965, lng: 135.7810 },
};

const kyotoToDoPlaces = kyotoToDoGroups.flatMap((group) => group.places);
const allKyotoFood = kyotoFoodGroups.flatMap((group) =>
  group.places.map((place) => ({ ...place, category: group.category })),
);

function distanceBetweenKm(
  first: { lat: number; lng: number },
  second: { lat: number; lng: number },
) {
  const toRadians = (degrees: number) => degrees * (Math.PI / 180);
  const earthRadiusKm = 6371;
  const latitudeDistance = toRadians(second.lat - first.lat);
  const longitudeDistance = toRadians(second.lng - first.lng);
  const firstLatitude = toRadians(first.lat);
  const secondLatitude = toRadians(second.lat);
  const haversine = Math.sin(latitudeDistance / 2) ** 2
    + Math.cos(firstLatitude) * Math.cos(secondLatitude) * Math.sin(longitudeDistance / 2) ** 2;

  return earthRadiusKm * 2 * Math.atan2(Math.sqrt(haversine), Math.sqrt(1 - haversine));
}

function googleMapsDirections(name: string, address: string) {
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(`${name}, ${address}`)}`;
}

function guidePlaceLink(place: GuidePlace) {
  if (place.url) return place.url;
  if (place.mapQuery) {
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place.mapQuery)}`;
  }
  return googleMapsDirections(place.name, place.address);
}

const cityOptions: ("All" | City)[] = ["All", "Tokyo", "Kyoto", "Osaka", "Shibu Onsen"];

export default function Home() {
  const [completed, setCompleted] = useState<number[]>([]);
  const [booked, setBooked] = useState<string[]>(["flight"]);
  const [beforeLeavingDone, setBeforeLeavingDone] = useState<string[]>([]);
  const [filter, setFilter] = useState<"All" | City>("All");
  const [menuOpen, setMenuOpen] = useState(false);
  const [nearbyKyotoPlace, setNearbyKyotoPlace] = useState("all");

  useEffect(() => {
    const savedDays = window.localStorage.getItem("nihon-completed-days");
    const savedBookings = window.localStorage.getItem("nihon-bookings");
    const savedBeforeLeaving = window.localStorage.getItem("nihon-before-leaving");
    if (savedDays) setCompleted(JSON.parse(savedDays));
    if (savedBookings) {
      const validBookingIds = new Set(initialBookings.map((booking) => booking.id));
      setBooked(JSON.parse(savedBookings).filter((id: string) => validBookingIds.has(id)));
    }
    if (savedBeforeLeaving) setBeforeLeavingDone(JSON.parse(savedBeforeLeaving));
  }, []);

  const visibleDays = useMemo(
    () => (filter === "All" ? days : days.filter((day) => day.city === filter)),
    [filter],
  );

  const selectedKyotoPlace = nearbyKyotoPlace === "all"
    ? null
    : kyotoToDoPlaces.find((place) => place.name === nearbyKyotoPlace) ?? null;

  const nearbyKyotoFoodGroups = useMemo<readonly GuideGroup[]>(() => {
    if (nearbyKyotoPlace === "all") return kyotoFoodGroups;

    const origin = kyotoPlaceCoordinates[nearbyKyotoPlace];
    if (!origin) return kyotoFoodGroups;

    const closestPlaces = allKyotoFood
      .map((place) => {
        const coordinates = kyotoRestaurantCoordinates[place.name];
        return {
          ...place,
          categoryLabel: place.category,
          distanceKm: coordinates ? distanceBetweenKm(origin, coordinates) : Number.POSITIVE_INFINITY,
        };
      })
      .filter((place) => Number.isFinite(place.distanceKm))
      .sort((first, second) => first.distanceKm - second.distanceKm)
      .slice(0, 6);

    return [{ category: `Closest to ${nearbyKyotoPlace}`, places: closestPlaces }];
  }, [nearbyKyotoPlace]);

  const progress = Math.round((completed.length / days.length) * 100);
  const bookingProgress = Math.round((booked.length / initialBookings.length) * 100);

  function toggleDay(id: number) {
    const next = completed.includes(id)
      ? completed.filter((dayId) => dayId !== id)
      : [...completed, id];
    setCompleted(next);
    window.localStorage.setItem("nihon-completed-days", JSON.stringify(next));
  }

  function toggleBooking(id: string) {
    const next = booked.includes(id)
      ? booked.filter((bookingId) => bookingId !== id)
      : [...booked, id];
    setBooked(next);
    window.localStorage.setItem("nihon-bookings", JSON.stringify(next));
  }

  function toggleBeforeLeaving(id: string) {
    const next = beforeLeavingDone.includes(id)
      ? beforeLeavingDone.filter((itemId) => itemId !== id)
      : [...beforeLeavingDone, id];
    setBeforeLeavingDone(next);
    window.localStorage.setItem("nihon-before-leaving", JSON.stringify(next));
  }

  function closeMenu() {
    setMenuOpen(false);
  }

  function showNearbyFood(placeName: string) {
    setNearbyKyotoPlace(placeName);
    window.requestAnimationFrame(() => {
      document.getElementById("kyoto-eat-filter")?.scrollIntoView({ behavior: "smooth", block: "center" });
    });
  }

  return (
    <main>
      <header className="topbar">
        <a className="brand" href="#top" aria-label="Japan itinerary home">
          <span className="brand-mark" aria-hidden="true" />
          <span>NIHON NOTES</span>
        </a>
        <div className="trip-date" aria-label="Trip dates December 9 through 19, 2026">
          <span>DEC 09</span>
          <span className="date-line" />
          <span>DEC 19 · 2026</span>
        </div>
        <button className="menu-button" aria-expanded={menuOpen} aria-controls="trip-menu" onClick={() => setMenuOpen(true)}>
          MENU <span aria-hidden="true">☰</span>
        </button>
      </header>

      <div className={`menu-overlay ${menuOpen ? "is-open" : ""}`} onClick={closeMenu} aria-hidden={!menuOpen} />
      <aside className={`menu-drawer ${menuOpen ? "is-open" : ""}`} id="trip-menu" aria-label="Trip menu">
        <button className="menu-close" onClick={closeMenu} aria-label="Close trip menu">×</button>
        <p className="eyebrow">TRIP INDEX</p>
        <nav>
          <a href="#travel-tips" onClick={closeMenu}><span>01</span> Travel tips</a>
          <a href="#itinerary" onClick={closeMenu}><span>02</span> Itinerary</a>
          <a href="#city-guide" onClick={closeMenu}><span>03</span> City guide</a>
          <a href="#trains" onClick={closeMenu}><span>04</span> Train plan</a>
          <a href="#bookings" onClick={closeMenu}><span>05</span> Booking board</a>
          <a href="#notes" onClick={closeMenu}><span>06</span> Trip notes</a>
        </nav>
        <div className="menu-stamp"><span>11</span><small>DAYS IN<br />JAPAN</small></div>
      </aside>

      <section className="welcome-hero" id="top" aria-label="Welcome to Nihon Notes Japan 2026">
        <img src="./og-v4.png" alt="Nihon Notes Japan 2026 with cranes, cherry blossoms, Mount Fuji, and traditional Japanese architecture" />
        <a className="welcome-enter" href="#travel-tips">EXPLORE THE TRIP <span>↓</span></a>
      </section>

      <section className="hero" id="travel-tips">
        <div className="hero-copy">
          <div className="hero-tip-heading">
            <div>
              <p className="eyebrow">KNOW BEFORE YOU GO · 旅のヒント</p>
              <h1 className="tips-title">Travel <em>tips.</em></h1>
            </div>
            <p>Small details that can make your days in Japan smoother, easier, and more rewarding.</p>
          </div>
          <ul className="hero-tip-grid">
            {travelTips.map((tip, index) => (
              <li key={tip.title}>
                <span className="tip-number">0{index + 1}</span>
                <span className="tip-icon" aria-hidden="true">{tip.icon}</span>
                <div>
                  <b>{tip.title}</b>
                  <p>{tip.detail}</p>
                </div>
              </li>
            ))}
          </ul>
          <div className="hero-actions">
            <a className="primary-action" href="#itinerary">VIEW ITINERARY <span>↓</span></a>
            <span className="arrival-note"><b>ARRIVAL</b> DEC 9 · 3:05 PM · HANEDA</span>
          </div>
        </div>

        <aside className="prep-card" aria-label="Things to do before leaving">
          <div className="prep-card-heading">
            <span>BEFORE YOU GO</span>
            <span>{beforeLeaving.length} TASK{beforeLeaving.length === 1 ? "" : "S"}</span>
          </div>
          <div className="prep-intro">
            <p>旅の準備</p>
            <h2>Things to do<br /><em>before leaving.</em></h2>
          </div>
          <div className="prep-progress" aria-label={`${beforeLeavingDone.length} of ${beforeLeaving.length} tasks complete`}>
            <div><span style={{ width: `${(beforeLeavingDone.length / beforeLeaving.length) * 100}%` }} /></div>
            <b>{beforeLeavingDone.length}/{beforeLeaving.length} READY</b>
          </div>
          <div className="prep-list">
            {beforeLeaving.map((item, index) => {
              const isDone = beforeLeavingDone.includes(item.id);
              return (
                <article className={`prep-task ${isDone ? "is-done" : ""}`} key={item.id}>
                  <button className="prep-task-toggle" onClick={() => toggleBeforeLeaving(item.id)}>
                    <span className="prep-check">{isDone ? "✓" : (index + 1).toString().padStart(2, "0")}</span>
                    <span>
                      <small>{item.category}</small>
                      <b>{item.title}</b>
                    </span>
                    <em>{isDone ? "READY" : "TO DO"}</em>
                  </button>
                  {("detail" in item || "apps" in item || "url" in item) && (
                    <div className="prep-task-detail">
                      {"detail" in item && <p>{item.detail}</p>}
                      {"apps" in item && (
                        <ul>
                          {item.apps.map((app) => <li key={app}>{app}</li>)}
                        </ul>
                      )}
                      {"url" in item && (
                        <a href={item.url} target="_blank" rel="noreferrer">{item.linkLabel} ↗</a>
                      )}
                    </div>
                  )}
                </article>
              );
            })}
          </div>
          <div className="prep-apps">
            <div className="prep-apps-heading">
              <h3>Apps to download</h3>
              <span>{appsToDownload.length} APPS</span>
            </div>
            <div className="prep-app-list">
              {appsToDownload.map((app) => (
                <details key={app.name}>
                  <summary>
                    <span>
                      <b>{app.name}</b>
                      <small>{app.use}</small>
                    </span>
                    <span className="app-expand" aria-hidden="true">+</span>
                  </summary>
                  <div className="prep-app-detail">
                    <p>{app.detail}</p>
                    {"url" in app && (
                      <a href={app.url} target="_blank" rel="noreferrer">OPEN ENGLISH RESERVATION LINK ↗</a>
                    )}
                  </div>
                </details>
              ))}
            </div>
          </div>
          <p className="prep-caption">Check each item when it&apos;s ready. Your progress stays saved on this device.</p>
        </aside>
      </section>

      <section className="trip-dashboard" aria-label="Trip progress">
        <div className="progress-block">
          <div className="progress-copy">
            <span>TRIP PROGRESS</span>
            <b>{completed.length} OF {days.length} DAYS COMPLETE</b>
          </div>
          <div className="progress-track" aria-label={`${progress}% complete`}>
            <span style={{ width: `${progress}%` }} />
          </div>
          <strong>{progress}%</strong>
        </div>
        <div className="quick-fact"><span>次</span><div><small>NEXT UP</small><b>Haneda → Shinjuku · 3:05 PM</b></div></div>
        <div className="quick-fact"><span>宿</span><div><small>NIGHTS</small><b>10 nights · 5 stays</b></div></div>
      </section>

      <section className="itinerary-section" id="itinerary">
        <div className="section-heading">
          <div>
            <p className="eyebrow">DAY BY DAY · 旅程</p>
            <h2>Your winter story</h2>
          </div>
          <p>Tap a day when it&apos;s done. Open any card for the plan.</p>
        </div>

        <div className="city-filters" aria-label="Filter itinerary by city">
          {cityOptions.map((city) => (
            <button key={city} className={filter === city ? "active" : ""} onClick={() => setFilter(city)}>
              {city}
            </button>
          ))}
        </div>

        <div className="day-list">
          {visibleDays.map((day) => {
            const isDone = completed.includes(day.id);
            return (
              <article className={`day-card city-${day.city.toLowerCase().replaceAll(" ", "-")} ${isDone ? "is-complete" : ""}`} key={day.id}>
                <button className="day-check" onClick={() => toggleDay(day.id)} aria-label={`${isDone ? "Mark incomplete" : "Mark complete"}: day ${day.id}, ${day.title}`}>
                  <span>{isDone ? "✓" : day.id.toString().padStart(2, "0")}</span>
                </button>
                <div className="day-date"><b>{day.date}</b><span>{day.weekday}<br />DEC</span></div>
                <details className="day-details" open={day.id === 1}>
                  <summary>
                    <span className="city-tag">{day.city.toUpperCase()} · {day.japanese}</span>
                    <h3>{day.title}</h3>
                    <p>{day.summary}</p>
                    <span className="expand-label"><i /> VIEW DAY</span>
                  </summary>
                  <div className="day-schedule">
                    {day.events.map((event) => (
                      <div className="schedule-row" key={`${day.id}-${event.time}-${event.title}`}>
                        <time>{event.time}</time>
                        <div>
                          <b>{event.title}</b>
                          {event.note && <small>{event.note}</small>}
                          {event.url && (
                            <a className="event-link" href={event.url} target="_blank" rel="noreferrer">
                              {event.linkLabel ?? "DETAILS"} ↗
                            </a>
                          )}
                        </div>
                        {event.guide && (
                          <details className="arrival-guide">
                            <summary>
                              <span>{event.guide.title}</span>
                              <strong>OPEN GUIDE</strong>
                            </summary>
                            <div className="arrival-guide-body">
                              <p>{event.guide.intro}</p>
                              {event.guide.important && <aside>{event.guide.important}</aside>}
                              <ol>
                                {event.guide.steps.map((step) => (
                                  <li key={step.title}>
                                    <h5>{step.title}</h5>
                                    <ul>
                                      {step.items.map((item) => <li key={item}>{item}</li>)}
                                    </ul>
                                  </li>
                                ))}
                              </ol>
                              {event.guide.links && (
                                <nav aria-label="Arrival guide links">
                                  {event.guide.links.map((link) => (
                                    <a href={link.url} target="_blank" rel="noreferrer" key={link.label}>{link.label}</a>
                                  ))}
                                </nav>
                              )}
                            </div>
                          </details>
                        )}
                      </div>
                    ))}
                  </div>
                </details>
                <div className="day-meta">
                  {day.transfer && <span className="transfer-label">↗ TRAIN DAY</span>}
                  <b>{day.stay}</b>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="city-guide-section" id="city-guide">
        <div className="section-heading">
          <div>
            <p className="eyebrow">CITY BY CITY · 街のリスト</p>
            <h2>Places for later</h2>
          </div>
          <p>Kyoto&apos;s sightseeing and food lists are taking shape, and Osaka&apos;s sightseeing, food, and shopping lists are now loaded. The remaining city guides are ready for your next additions.</p>
        </div>

        <div className="city-guide-list">
          {cityGuides.map((guide, cityIndex) => (
            <article className={`guide-city guide-${guide.tone}`} key={guide.city}>
              <header>
                <span>0{cityIndex + 1}</span>
                <div>
                  <p>{guide.dates}</p>
                  <h3>{guide.city} <em>{guide.japanese}</em></h3>
                </div>
              </header>
              <div className="guide-columns">
                {guideSections.map((section) => {
                  const isKyotoToDo = guide.city === "Kyoto" && section.title === "To do";
                  const isKyotoEat = guide.city === "Kyoto" && section.title === "To eat";
                  const isOsakaToDo = guide.city === "Osaka" && section.title === "To do";
                  const isOsakaEat = guide.city === "Osaka" && section.title === "To eat";
                  const isOsakaShop = guide.city === "Osaka" && section.title === "To shop";
                  const placeGroups: readonly GuideGroup[] | null = isKyotoToDo
                    ? kyotoToDoGroups
                    : isKyotoEat
                      ? nearbyKyotoFoodGroups
                      : isOsakaToDo
                        ? osakaToDoGroups
                        : isOsakaEat
                          ? osakaFoodGroups
                          : isOsakaShop
                            ? osakaShopGroups
                            : null;

                  return (
                    <div
                      className={`guide-bucket ${placeGroups ? "has-places" : ""}`}
                      id={isKyotoEat ? "kyoto-eat-filter" : undefined}
                      key={`${guide.city}-${section.title}`}
                    >
                      <span>{section.japanese}</span>
                      <h4>{section.title}</h4>
                      <p>{section.hint}</p>
                      {isKyotoEat && (
                        <div className="nearby-food-filter">
                          <label htmlFor="nearby-kyoto-place">Find food near</label>
                          <select
                            id="nearby-kyoto-place"
                            value={nearbyKyotoPlace}
                            onChange={(event) => setNearbyKyotoPlace(event.target.value)}
                          >
                            <option value="all">All Kyoto food</option>
                            {kyotoToDoGroups.map((group) => (
                              <optgroup label={group.category} key={group.category}>
                                {group.places.map((place) => (
                                  <option value={place.name} key={place.name}>{place.name}</option>
                                ))}
                              </optgroup>
                            ))}
                          </select>
                          <p>
                            {selectedKyotoPlace
                              ? `Showing the six closest saved places to eat near ${selectedKyotoPlace.name}.`
                              : "Choose any Kyoto sight to see the nearest saved food spots."}
                          </p>
                        </div>
                      )}
                      {placeGroups ? (
                        <div className="guide-place-groups">
                          {placeGroups.map((group) => (
                            <section className="guide-place-group" key={group.category}>
                              <h5>{group.category}</h5>
                              <ul>
                                {group.places.map((place) => (
                                  <li key={place.name}>
                                    <a href={guidePlaceLink(place)} target="_blank" rel="noreferrer">
                                      <b>{place.name}</b><span aria-hidden="true">↗</span>
                                    </a>
                                    {(isKyotoToDo || isOsakaToDo) && place.placeType && (
                                      <span className="place-type">{place.placeType}</span>
                                    )}
                                    <small>{place.address}</small>
                                    {place.distanceKm !== undefined && (
                                      <small className="place-distance">
                                        ≈ {place.distanceKm.toFixed(1)} km away · {place.categoryLabel} · straight-line estimate
                                      </small>
                                    )}
                                    {isKyotoToDo && (
                                      <button
                                        className={`nearby-food-button ${nearbyKyotoPlace === place.name ? "is-active" : ""}`}
                                        type="button"
                                        onClick={() => showNearbyFood(place.name)}
                                      >
                                        {nearbyKyotoPlace === place.name ? "SHOWING NEARBY FOOD" : "FIND FOOD NEARBY"}
                                      </button>
                                    )}
                                  </li>
                                ))}
                              </ul>
                            </section>
                          ))}
                        </div>
                      ) : (
                        <div className="guide-placeholder">READY FOR YOUR LIST <b>+</b></div>
                      )}
                    </div>
                  );
                })}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="trains-section" id="trains">
        <div className="section-heading light">
          <div>
            <p className="eyebrow">MOVE WITH EASE · 鉄道</p>
            <h2>The rail plan</h2>
          </div>
          <p>Four simple travel legs connect the whole loop.</p>
        </div>
        <div className="train-grid">
          {trainLegs.map((leg, index) => (
            <article className="train-card" key={`${leg.from}-${leg.to}`}>
              <div className="train-card-top"><span>{leg.date}</span><span>0{index + 1}</span></div>
              <div className="train-cities">
                <b>{leg.from}</b><span>→</span><b>{leg.to}</b>
              </div>
              <div className="train-card-bottom"><span>{leg.note}</span><strong>{leg.time}</strong></div>
            </article>
          ))}
        </div>
        <p className="rail-note"><span>RAIL NOTE</span> A nationwide JR Pass may not be the best value for this route. Compare individual tickets with a regional pass once exact trains are chosen.</p>
      </section>

      <section className="bookings-section" id="bookings">
        <div className="bookings-intro">
          <p className="eyebrow">BEFORE YOU GO · 予約</p>
          <h2>The booking board</h2>
          <p>One calm list for the decisions that make the trip real. Your checks stay saved on this device.</p>
          <div className="booking-score">
            <div><span style={{ width: `${bookingProgress}%` }} /></div>
            <b>{booked.length}/{initialBookings.length} READY</b>
          </div>
        </div>
        <div className="booking-list">
          {initialBookings.map((booking) => {
            const isBooked = booked.includes(booking.id);
            return (
              <button className={isBooked ? "booked" : ""} key={booking.id} onClick={() => toggleBooking(booking.id)}>
                <span className="booking-check">{isBooked ? "✓" : "+"}</span>
                <span><b>{booking.label}</b><small>{booking.detail}</small></span>
                <em>{isBooked ? "READY" : "TO BOOK"}</em>
              </button>
            );
          })}
        </div>
      </section>

      <section className="notes-section" id="notes">
        <div className="notes-number">11</div>
        <div>
          <p className="eyebrow">GOOD TO KNOW</p>
          <h2>Leave a little room<br />for the unexpected.</h2>
        </div>
        <div className="notes-grid">
          <div><span>01</span><b>Pack for winter</b><p>Warm layers, a compact umbrella, and shoes with grip for Shibu Onsen.</p></div>
          <div><span>02</span><b>Travel light</b><p>Forward larger bags from Tokyo to Kyoto and take a small bag to Shibu Onsen.</p></div>
          <div><span>03</span><b>Stay connected</b><p>Arrange an eSIM or pocket Wi-Fi before landing.</p></div>
          <div><span>04</span><b>Nightlife smarts</b><p>Confirm cover charges before entering, skip street touts, and do not drink or smoke in Golden Gai&apos;s lanes.</p></div>
        </div>
      </section>

      <footer>
        <div className="footer-mark"><span /> NIHON NOTES</div>
        <p>DECEMBER 09—19 · TOKYO, KYOTO, OSAKA & SHIBU ONSEN</p>
        <a href="#top">BACK TO TOP ↑</a>
      </footer>
    </main>
  );
}
