/* Interactive Calgary Stampede Park map data (sourced from calgarystampede.com/map). */

const MAP_DATA = {
  "bounds": {
    "north": 51.04451,
    "south": 51.026937,
    "east": -114.034343,
    "west": -114.072389,
    "aspectRatio": 1.3614456
  },
  "defaultCenter": {
    "lat": 51.0357314,
    "lng": -114.05440400857,
    "x": 47.272,
    "y": 49.96
  },
  "userStart": {
    "title": "Victoria Park Entry Gate",
    "x": 35.6,
    "y": 37.6,
    "lat": 51.037903,
    "lng": -114.058845
  },
  "filterGroups": [
    {
      "type": "Amenities",
      "values": [
        "ATMs",
        "Attractions",
        "Entertainment",
        "First Aid",
        "Food & Drinks",
        "Guest Services",
        "Lockers",
        "Lost Kids Centre",
        "Lost and Found",
        "Mothers' Rooms",
        "New Foods",
        "Parking",
        "Rest Areas",
        "Security",
        "Shopping",
        "Smoking Area",
        "Transportation",
        "Venue",
        "Washrooms"
      ]
    },
    {
      "type": "Categories",
      "values": [
        "Agriculture Zone",
        "Arts & Culture",
        "Corporate Hosting",
        "Food & Drinks",
        "For Kids",
        "Indigenous Culture",
        "Licensed Venues",
        "Lotteries & Draws",
        "Main Events",
        "Music",
        "New Foods",
        "Rides & Attractions",
        "Shopping",
        "Shows"
      ]
    },
    {
      "type": "Venues",
      "values": [
        "Agriculture Barns",
        "Agriculture Building in the Agriculture Zone Presented by Brandt",
        "Altalink Hall in the Nutrien Western Event Centre",
        "BMO Centre",
        "BMO Centre - Stage of Wonders",
        "BMO Centre - Stampede Cellar Champion Wine Experience",
        "BMO Centre - Western Oasis",
        "Clubhouse Restaurant",
        "Coca-Cola Stage",
        "Country Trail in the Agriculture Zone Presented by Brandt",
        "Cowboys Casino",
        "Dog Bowl Arena in Community Park South",
        "Elbow River Camp Presented By Enbridge",
        "Elbow River Camp Stage",
        "GMC Stadium",
        "Infield Seats",
        "Ladue Lookout",
        "Midway Rides & Games",
        "Monster Energy Compound",
        "Nashville North",
        "Northern Lights Arena in the Agriculture Zone Presented by Brandt",
        "Nutrien Western Event Centre",
        "Rangeland Tent",
        "Sam Centre",
        "Scotiabank Saddledome",
        "Scotiabank Saddledome Steps",
        "Stampede Lotteries Tent",
        "The Big Four Roadhouse",
        "The Range Food Hall",
        "Tunreef Foods",
        "Victoria Pavilion",
        "WOW Stage",
        "Wine Garden"
      ]
    }
  ],
  "places": [
    {
      "id": "bicycle-parking",
      "title": "Bicycle Parking",
      "lat": 51.041108,
      "lng": -114.044094,
      "x": 74.37,
      "y": 19.36,
      "placeTypes": [
        "Parking"
      ],
      "categories": [],
      "pinKind": "parking",
      "description": "Bicycle Parking area serving Stampede Park visitors.",
      "image": "",
      "hours": [
        {
          "day": "Daily",
          "hours": "7:00 AM \u2013 1:00 AM"
        }
      ],
      "events": [],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "Parking"
      }
    },
    {
      "id": "bicycle-parking-2",
      "title": "Bicycle Parking",
      "lat": 51.038033,
      "lng": -114.058406,
      "x": 36.752,
      "y": 36.864,
      "placeTypes": [
        "Parking"
      ],
      "categories": [],
      "pinKind": "parking",
      "description": "Bicycle Parking area serving Stampede Park visitors.",
      "image": "",
      "hours": [
        {
          "day": "Daily",
          "hours": "7:00 AM \u2013 1:00 AM"
        }
      ],
      "events": [],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "Parking"
      }
    },
    {
      "id": "concessions-inc",
      "title": "CONCESSIONS INC.",
      "lat": 51.036789,
      "lng": -114.054936,
      "x": 45.875,
      "y": 43.939,
      "placeTypes": [
        "Food & Drinks"
      ],
      "categories": [
        "New Foods"
      ],
      "pinKind": "new-food",
      "description": "PORTUGUESE TART PINEAPPLE\nSpinning off of the most popular Portuguese street food \"Pasteis de nata\" or the Portuguese Tart, this smooth buttery sweet tart soft serve garnished with cinnamon sugar and shortbread served on top of a cool fresh pineapple blend is sure to smash your sweet Stampede cravings!",
      "image": "",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "11:00 AM \u2013 11:00 PM"
        }
      ],
      "events": [
        {
          "id": "concessions-inc-special",
          "title": "Featured Item: CONCESSIONS INC.",
          "time": "11:00 AM \u2013 11:00 PM",
          "category": "Food & Drinks \u2022 New Foods",
          "fee": "Menu pricing",
          "description": "PORTUGUESE TART PINEAPPLE"
        }
      ],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "New Foods"
      }
    },
    {
      "id": "ogopogo-mac-and-cheese",
      "title": "Ogopogo Mac and Cheese",
      "lat": 51.036759,
      "lng": -114.054576,
      "x": 46.819,
      "y": 44.111,
      "placeTypes": [
        "Food & Drinks"
      ],
      "categories": [
        "New Foods"
      ],
      "pinKind": "new-food",
      "description": "NASHVILLE HOT CHICKEN MAC\nNashville Hot Chicken Mac is here! Our classic mac topped with crispy chicken coated in Nashville hot rub, deep fried pickles and a creamy dill white sauce!",
      "image": "",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "11:00 AM \u2013 11:00 PM"
        }
      ],
      "events": [
        {
          "id": "ogopogo-mac-and-cheese-special",
          "title": "Featured Item: Ogopogo Mac and Cheese",
          "time": "11:00 AM \u2013 11:00 PM",
          "category": "Food & Drinks \u2022 New Foods",
          "fee": "Menu pricing",
          "description": "NASHVILLE HOT CHICKEN MAC"
        }
      ],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "New Foods"
      }
    },
    {
      "id": "enmax-charging-station",
      "title": "ENMAX Charging Station",
      "lat": 51.037211,
      "lng": -114.055767,
      "x": 43.689,
      "y": 41.538,
      "placeTypes": [
        "Rest Areas"
      ],
      "categories": [],
      "pinKind": "transit",
      "description": "Shaded rest area, picnic seating, or ENMAX mobile charging station.",
      "image": "",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "10:00 AM \u2013 11:00 PM"
        }
      ],
      "events": [],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "Rest Areas"
      }
    },
    {
      "id": "enmax-charging-station-2",
      "title": "ENMAX Charging Station",
      "lat": 51.036294,
      "lng": -114.052806,
      "x": 51.472,
      "y": 46.76,
      "placeTypes": [
        "Rest Areas"
      ],
      "categories": [],
      "pinKind": "transit",
      "description": "Shaded rest area, picnic seating, or ENMAX mobile charging station.",
      "image": "",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "10:00 AM \u2013 11:00 PM"
        }
      ],
      "events": [],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "Rest Areas"
      }
    },
    {
      "id": "enmax-charging-station-3",
      "title": "ENMAX Charging Station",
      "lat": 51.035754,
      "lng": -114.054784,
      "x": 46.274,
      "y": 49.831,
      "placeTypes": [
        "Rest Areas"
      ],
      "categories": [],
      "pinKind": "transit",
      "description": "Shaded rest area, picnic seating, or ENMAX mobile charging station.",
      "image": "",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "10:00 AM \u2013 11:00 PM"
        }
      ],
      "events": [],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "Rest Areas"
      }
    },
    {
      "id": "enmax-charging-station-4",
      "title": "ENMAX Charging Station",
      "lat": 51.036506,
      "lng": -114.057956,
      "x": 37.936,
      "y": 45.552,
      "placeTypes": [
        "Rest Areas"
      ],
      "categories": [],
      "pinKind": "transit",
      "description": "Shaded rest area, picnic seating, or ENMAX mobile charging station.",
      "image": "",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "10:00 AM \u2013 11:00 PM"
        }
      ],
      "events": [],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "Rest Areas"
      }
    },
    {
      "id": "enmax-charging-station-5",
      "title": "ENMAX Charging Station",
      "lat": 51.034027,
      "lng": -114.055123,
      "x": 45.381,
      "y": 59.659,
      "placeTypes": [
        "Rest Areas"
      ],
      "categories": [],
      "pinKind": "transit",
      "description": "Shaded rest area, picnic seating, or ENMAX mobile charging station.",
      "image": "",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "10:00 AM \u2013 11:00 PM"
        }
      ],
      "events": [],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "Rest Areas"
      }
    },
    {
      "id": "enmax-charging-station-6",
      "title": "ENMAX Charging Station",
      "lat": 51.037643,
      "lng": -114.055166,
      "x": 45.268,
      "y": 39.081,
      "placeTypes": [
        "Rest Areas"
      ],
      "categories": [],
      "pinKind": "transit",
      "description": "Shaded rest area, picnic seating, or ENMAX mobile charging station.",
      "image": "",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "10:00 AM \u2013 11:00 PM"
        }
      ],
      "events": [],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "Rest Areas"
      }
    },
    {
      "id": "tour-bus-parking",
      "title": "Tour Bus Parking",
      "lat": 51.032195,
      "lng": -114.058139,
      "x": 37.455,
      "y": 70.082,
      "placeTypes": [
        "Transportation"
      ],
      "categories": [],
      "pinKind": "transit",
      "description": "Convenient rideshare, taxi, or transit pickup and drop-off zone.",
      "image": "",
      "hours": [
        {
          "day": "Daily",
          "hours": "7:00 AM \u2013 1:00 AM"
        }
      ],
      "events": [],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "Transportation"
      }
    },
    {
      "id": "uber-taxi-rideshare",
      "title": "Uber/Taxi/Rideshare",
      "lat": 51.031406,
      "lng": -114.05662,
      "x": 41.447,
      "y": 74.575,
      "placeTypes": [
        "Transportation"
      ],
      "categories": [],
      "pinKind": "transit",
      "description": "Convenient rideshare, taxi, or transit pickup and drop-off zone.",
      "image": "",
      "hours": [
        {
          "day": "Daily",
          "hours": "7:00 AM \u2013 1:00 AM"
        }
      ],
      "events": [],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "Transportation"
      }
    },
    {
      "id": "uber-taxi-rideshare-2",
      "title": "Uber/Taxi/Rideshare",
      "lat": 51.04061,
      "lng": -114.056668,
      "x": 41.32,
      "y": 22.196,
      "placeTypes": [
        "Transportation"
      ],
      "categories": [],
      "pinKind": "transit",
      "description": "Convenient rideshare, taxi, or transit pickup and drop-off zone.",
      "image": "",
      "hours": [
        {
          "day": "Daily",
          "hours": "7:00 AM \u2013 1:00 AM"
        }
      ],
      "events": [],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "Transportation"
      }
    },
    {
      "id": "bicycle-parking-3",
      "title": "Bicycle Parking",
      "lat": 51.040038,
      "lng": -114.056926,
      "x": 40.644,
      "y": 25.451,
      "placeTypes": [
        "Parking"
      ],
      "categories": [],
      "pinKind": "parking",
      "description": "Bicycle Parking area serving Stampede Park visitors.",
      "image": "",
      "hours": [
        {
          "day": "Daily",
          "hours": "7:00 AM \u2013 1:00 AM"
        }
      ],
      "events": [],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "Parking"
      }
    },
    {
      "id": "bicycle-parking-4",
      "title": "Bicycle Parking",
      "lat": 51.031908,
      "lng": -114.057806,
      "x": 38.331,
      "y": 71.715,
      "placeTypes": [
        "Parking"
      ],
      "categories": [],
      "pinKind": "parking",
      "description": "Bicycle Parking area serving Stampede Park visitors.",
      "image": "",
      "hours": [
        {
          "day": "Daily",
          "hours": "7:00 AM \u2013 1:00 AM"
        }
      ],
      "events": [],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "Parking"
      }
    },
    {
      "id": "bicycle-parking-5",
      "title": "Bicycle Parking",
      "lat": 51.03937,
      "lng": -114.054072,
      "x": 48.145,
      "y": 29.253,
      "placeTypes": [
        "Parking"
      ],
      "categories": [],
      "pinKind": "parking",
      "description": "Bicycle Parking area serving Stampede Park visitors.",
      "image": "",
      "hours": [
        {
          "day": "Daily",
          "hours": "7:00 AM \u2013 1:00 AM"
        }
      ],
      "events": [],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "Parking"
      }
    },
    {
      "id": "accessible-washroom",
      "title": "Accessible Washroom",
      "lat": 51.036596,
      "lng": -114.051081,
      "x": 56.005,
      "y": 45.042,
      "placeTypes": [
        "Washrooms"
      ],
      "categories": [],
      "pinKind": "washroom",
      "description": "Public accessible washroom facilities on Stampede Park.",
      "image": "",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "10:00 AM \u2013 11:00 PM"
        }
      ],
      "events": [],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "Washrooms"
      }
    },
    {
      "id": "accessible-washroom-2",
      "title": "Accessible Washroom",
      "lat": 51.035875,
      "lng": -114.055145,
      "x": 45.325,
      "y": 49.14,
      "placeTypes": [
        "Washrooms"
      ],
      "categories": [],
      "pinKind": "washroom",
      "description": "Public accessible washroom facilities on Stampede Park.",
      "image": "",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "10:00 AM \u2013 11:00 PM"
        }
      ],
      "events": [],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "Washrooms"
      }
    },
    {
      "id": "accessible-washroom-3",
      "title": "Accessible Washroom",
      "lat": 51.034769,
      "lng": -114.054544,
      "x": 46.904,
      "y": 55.436,
      "placeTypes": [
        "Washrooms"
      ],
      "categories": [],
      "pinKind": "washroom",
      "description": "Public accessible washroom facilities on Stampede Park.",
      "image": "",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "10:00 AM \u2013 11:00 PM"
        }
      ],
      "events": [],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "Washrooms"
      }
    },
    {
      "id": "accessible-washroom-4",
      "title": "Accessible Washroom",
      "lat": 51.034432,
      "lng": -114.054801,
      "x": 46.227,
      "y": 57.356,
      "placeTypes": [
        "Washrooms"
      ],
      "categories": [],
      "pinKind": "washroom",
      "description": "Public accessible washroom facilities on Stampede Park.",
      "image": "",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "10:00 AM \u2013 11:00 PM"
        }
      ],
      "events": [],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "Washrooms"
      }
    },
    {
      "id": "accessible-washroom-5",
      "title": "Accessible Washroom",
      "lat": 51.033649,
      "lng": -114.055059,
      "x": 45.55,
      "y": 61.809,
      "placeTypes": [
        "Washrooms"
      ],
      "categories": [],
      "pinKind": "washroom",
      "description": "Public accessible washroom facilities on Stampede Park.",
      "image": "",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "10:00 AM \u2013 11:00 PM"
        }
      ],
      "events": [],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "Washrooms"
      }
    },
    {
      "id": "accessible-washroom-6",
      "title": "Accessible Washroom",
      "lat": 51.033003,
      "lng": -114.055673,
      "x": 43.936,
      "y": 65.485,
      "placeTypes": [
        "Washrooms"
      ],
      "categories": [],
      "pinKind": "washroom",
      "description": "Public accessible washroom facilities on Stampede Park.",
      "image": "",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "10:00 AM \u2013 11:00 PM"
        }
      ],
      "events": [],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "Washrooms"
      }
    },
    {
      "id": "accessible-washroom-7",
      "title": "Accessible Washroom",
      "lat": 51.031992,
      "lng": -114.057033,
      "x": 40.362,
      "y": 71.237,
      "placeTypes": [
        "Washrooms"
      ],
      "categories": [],
      "pinKind": "washroom",
      "description": "Public accessible washroom facilities on Stampede Park.",
      "image": "",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "10:00 AM \u2013 11:00 PM"
        }
      ],
      "events": [],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "Washrooms"
      }
    },
    {
      "id": "accessible-washroom-8",
      "title": "Accessible Washroom",
      "lat": 51.034317,
      "lng": -114.056974,
      "x": 40.517,
      "y": 58.009,
      "placeTypes": [
        "Washrooms"
      ],
      "categories": [],
      "pinKind": "washroom",
      "description": "Public accessible washroom facilities on Stampede Park.",
      "image": "",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "10:00 AM \u2013 11:00 PM"
        }
      ],
      "events": [],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "Washrooms"
      }
    },
    {
      "id": "accessible-washroom-9",
      "title": "Accessible Washroom",
      "lat": 51.035902,
      "lng": -114.05787,
      "x": 38.162,
      "y": 48.986,
      "placeTypes": [
        "Washrooms"
      ],
      "categories": [],
      "pinKind": "washroom",
      "description": "Public accessible washroom facilities on Stampede Park.",
      "image": "",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "10:00 AM \u2013 11:00 PM"
        }
      ],
      "events": [],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "Washrooms"
      }
    },
    {
      "id": "accessible-washroom-10",
      "title": "Accessible Washroom",
      "lat": 51.036456,
      "lng": -114.058406,
      "x": 36.752,
      "y": 45.838,
      "placeTypes": [
        "Washrooms"
      ],
      "categories": [],
      "pinKind": "washroom",
      "description": "Public accessible washroom facilities on Stampede Park.",
      "image": "",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "10:00 AM \u2013 11:00 PM"
        }
      ],
      "events": [],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "Washrooms"
      }
    },
    {
      "id": "accessible-washroom-11",
      "title": "Accessible Washroom",
      "lat": 51.037333,
      "lng": -114.055552,
      "x": 44.253,
      "y": 40.847,
      "placeTypes": [
        "Washrooms"
      ],
      "categories": [],
      "pinKind": "washroom",
      "description": "Public accessible washroom facilities on Stampede Park.",
      "image": "",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "10:00 AM \u2013 11:00 PM"
        }
      ],
      "events": [],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "Washrooms"
      }
    },
    {
      "id": "accessible-washroom-12",
      "title": "Accessible Washroom",
      "lat": 51.037603,
      "lng": -114.056582,
      "x": 41.546,
      "y": 39.312,
      "placeTypes": [
        "Washrooms"
      ],
      "categories": [],
      "pinKind": "washroom",
      "description": "Public accessible washroom facilities on Stampede Park.",
      "image": "",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "10:00 AM \u2013 11:00 PM"
        }
      ],
      "events": [],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "Washrooms"
      }
    },
    {
      "id": "accessible-washroom-13",
      "title": "Accessible Washroom",
      "lat": 51.038048,
      "lng": -114.057162,
      "x": 40.023,
      "y": 36.778,
      "placeTypes": [
        "Washrooms"
      ],
      "categories": [],
      "pinKind": "washroom",
      "description": "Public accessible washroom facilities on Stampede Park.",
      "image": "",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "10:00 AM \u2013 11:00 PM"
        }
      ],
      "events": [],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "Washrooms"
      }
    },
    {
      "id": "accessible-washroom-14",
      "title": "Accessible Washroom",
      "lat": 51.038358,
      "lng": -114.057333,
      "x": 39.572,
      "y": 35.012,
      "placeTypes": [
        "Washrooms"
      ],
      "categories": [],
      "pinKind": "washroom",
      "description": "Public accessible washroom facilities on Stampede Park.",
      "image": "",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "10:00 AM \u2013 11:00 PM"
        }
      ],
      "events": [],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "Washrooms"
      }
    },
    {
      "id": "accessible-washroom-15",
      "title": "Accessible Washroom",
      "lat": 51.038857,
      "lng": -114.05684,
      "x": 40.869,
      "y": 32.171,
      "placeTypes": [
        "Washrooms"
      ],
      "categories": [],
      "pinKind": "washroom",
      "description": "Public accessible washroom facilities on Stampede Park.",
      "image": "",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "10:00 AM \u2013 11:00 PM"
        }
      ],
      "events": [],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "Washrooms"
      }
    },
    {
      "id": "accessible-washroom-16",
      "title": "Accessible Washroom",
      "lat": 51.039168,
      "lng": -114.055724,
      "x": 43.802,
      "y": 30.405,
      "placeTypes": [
        "Washrooms"
      ],
      "categories": [],
      "pinKind": "washroom",
      "description": "Public accessible washroom facilities on Stampede Park.",
      "image": "",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "10:00 AM \u2013 11:00 PM"
        }
      ],
      "events": [],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "Washrooms"
      }
    },
    {
      "id": "accessible-washroom-17",
      "title": "Accessible Washroom",
      "lat": 51.039519,
      "lng": -114.055102,
      "x": 45.437,
      "y": 28.408,
      "placeTypes": [
        "Washrooms"
      ],
      "categories": [],
      "pinKind": "washroom",
      "description": "Public accessible washroom facilities on Stampede Park.",
      "image": "",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "10:00 AM \u2013 11:00 PM"
        }
      ],
      "events": [],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "Washrooms"
      }
    },
    {
      "id": "accessible-washroom-18",
      "title": "Accessible Washroom",
      "lat": 51.039505,
      "lng": -114.057248,
      "x": 39.798,
      "y": 28.485,
      "placeTypes": [
        "Washrooms"
      ],
      "categories": [],
      "pinKind": "washroom",
      "description": "Public accessible washroom facilities on Stampede Park.",
      "image": "",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "10:00 AM \u2013 11:00 PM"
        }
      ],
      "events": [],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "Washrooms"
      }
    },
    {
      "id": "accessible-washroom-19",
      "title": "Accessible Washroom",
      "lat": 51.039977,
      "lng": -114.056497,
      "x": 41.771,
      "y": 25.797,
      "placeTypes": [
        "Washrooms"
      ],
      "categories": [],
      "pinKind": "washroom",
      "description": "Public accessible washroom facilities on Stampede Park.",
      "image": "",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "10:00 AM \u2013 11:00 PM"
        }
      ],
      "events": [],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "Washrooms"
      }
    },
    {
      "id": "accessible-washroom-20",
      "title": "Accessible Washroom",
      "lat": 51.040255,
      "lng": -114.056067,
      "x": 42.899,
      "y": 24.217,
      "placeTypes": [
        "Washrooms"
      ],
      "categories": [],
      "pinKind": "washroom",
      "description": "Public accessible washroom facilities on Stampede Park.",
      "image": "",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "10:00 AM \u2013 11:00 PM"
        }
      ],
      "events": [],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "Washrooms"
      }
    },
    {
      "id": "accessible-washroom-21",
      "title": "Accessible Washroom",
      "lat": 51.036226,
      "lng": -114.053278,
      "x": 50.231,
      "y": 47.144,
      "placeTypes": [
        "Washrooms"
      ],
      "categories": [],
      "pinKind": "washroom",
      "description": "Public accessible washroom facilities on Stampede Park.",
      "image": "",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "10:00 AM \u2013 11:00 PM"
        }
      ],
      "events": [],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "Washrooms"
      }
    },
    {
      "id": "accessible-parking",
      "title": "Accessible Parking",
      "lat": 51.03991,
      "lng": -114.057462,
      "x": 39.234,
      "y": 26.181,
      "placeTypes": [
        "Parking"
      ],
      "categories": [],
      "pinKind": "parking",
      "description": "Accessible Parking area serving Stampede Park visitors.",
      "image": "",
      "hours": [
        {
          "day": "Daily",
          "hours": "7:00 AM \u2013 1:00 AM"
        }
      ],
      "events": [],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "Parking"
      }
    },
    {
      "id": "parking",
      "title": "Parking",
      "lat": 51.040773,
      "lng": -114.057484,
      "x": 39.177,
      "y": 21.266,
      "placeTypes": [
        "Parking"
      ],
      "categories": [],
      "pinKind": "parking",
      "description": "Parking area serving Stampede Park visitors.",
      "image": "",
      "hours": [
        {
          "day": "Daily",
          "hours": "7:00 AM \u2013 1:00 AM"
        }
      ],
      "events": [],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "Parking"
      }
    },
    {
      "id": "centre-bar-eatery",
      "title": "Centre Bar & Eatery",
      "lat": 51.040579,
      "lng": -114.054952,
      "x": 45.832,
      "y": 22.372,
      "placeTypes": [
        "Food & Drinks"
      ],
      "categories": [],
      "pinKind": "food",
      "description": "Located on Stampede Park (Food & Drinks).",
      "image": "",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "11:00 AM \u2013 11:00 PM"
        }
      ],
      "events": [
        {
          "id": "centre-bar-eatery-special",
          "title": "Featured Item: Centre Bar & Eatery",
          "time": "11:00 AM \u2013 11:00 PM",
          "category": "Food & Drinks",
          "fee": "Menu pricing",
          "description": "Located on Stampede Park (Food & Drinks)."
        }
      ],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "Food & Drinks"
      }
    },
    {
      "id": "second-son-kitchen-cocktails",
      "title": "Second Son Kitchen + Cocktails",
      "lat": 51.040579,
      "lng": -114.054952,
      "x": 45.832,
      "y": 22.372,
      "placeTypes": [
        "Food & Drinks"
      ],
      "categories": [],
      "pinKind": "food",
      "description": "Located on Stampede Park (Food & Drinks).",
      "image": "",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "11:00 AM \u2013 11:00 PM"
        }
      ],
      "events": [
        {
          "id": "second-son-kitchen-cocktails-special",
          "title": "Featured Item: Second Son Kitchen + Cocktails",
          "time": "11:00 AM \u2013 11:00 PM",
          "category": "Food & Drinks",
          "fee": "Menu pricing",
          "description": "Located on Stampede Park (Food & Drinks)."
        }
      ],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "Food & Drinks"
      }
    },
    {
      "id": "greatest-little-outdoor-patio",
      "title": "Greatest Little Outdoor Patio",
      "lat": 51.040579,
      "lng": -114.054952,
      "x": 45.832,
      "y": 22.372,
      "placeTypes": [
        "Food & Drinks"
      ],
      "categories": [],
      "pinKind": "food",
      "description": "Located on Stampede Park (Food & Drinks).",
      "image": "",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "11:00 AM \u2013 11:00 PM"
        }
      ],
      "events": [
        {
          "id": "greatest-little-outdoor-patio-special",
          "title": "Featured Item: Greatest Little Outdoor Patio",
          "time": "11:00 AM \u2013 11:00 PM",
          "category": "Food & Drinks",
          "fee": "Menu pricing",
          "description": "Located on Stampede Park (Food & Drinks)."
        }
      ],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "Food & Drinks"
      }
    },
    {
      "id": "hitman-s-bar",
      "title": "Hitman's Bar",
      "lat": 51.040579,
      "lng": -114.054952,
      "x": 45.832,
      "y": 22.372,
      "placeTypes": [
        "Food & Drinks"
      ],
      "categories": [],
      "pinKind": "food",
      "description": "Located on Stampede Park (Food & Drinks).",
      "image": "",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "11:00 AM \u2013 11:00 PM"
        }
      ],
      "events": [
        {
          "id": "hitman-s-bar-special",
          "title": "Featured Item: Hitman's Bar",
          "time": "11:00 AM \u2013 11:00 PM",
          "category": "Food & Drinks",
          "fee": "Menu pricing",
          "description": "Located on Stampede Park (Food & Drinks)."
        }
      ],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "Food & Drinks"
      }
    },
    {
      "id": "cowboys-casino",
      "title": "Cowboys Casino",
      "lat": 51.040579,
      "lng": -114.054952,
      "x": 45.832,
      "y": 22.372,
      "placeTypes": [
        "Entertainment",
        "Venue"
      ],
      "categories": [
        "Music",
        "Licensed Venues",
        "Main Events"
      ],
      "pinKind": "entertainment",
      "description": "Located on Stampede Park (Music, Licensed Venues, Main Events).",
      "image": "",
      "hours": [
        {
          "day": "Open Daily",
          "hours": "24 Hours"
        }
      ],
      "events": [
        {
          "id": "cowboys-music",
          "title": "Cowboys Music Festival Tent",
          "time": "4:00 PM \u2013 2:00 AM",
          "category": "Music \u2022 Entertainment",
          "fee": "Ticketed (18+)",
          "description": "Massive Stampede festival tent featuring headline country, pop, and hip-hop artists."
        }
      ],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "Music, Licensed Venues, Main Events"
      }
    },
    {
      "id": "cowboys-dance-hall",
      "title": "Cowboys Dance Hall",
      "lat": 51.040579,
      "lng": -114.054952,
      "x": 45.832,
      "y": 22.372,
      "placeTypes": [
        "Entertainment"
      ],
      "categories": [
        "Music",
        "Licensed Venues"
      ],
      "pinKind": "entertainment",
      "description": "Located on Stampede Park (Music, Licensed Venues).",
      "image": "",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "6:00 PM \u2013 2:00 AM"
        }
      ],
      "events": [
        {
          "id": "dance-hall",
          "title": "Cowboys Country Dance & Live DJ",
          "time": "7:00 PM \u2013 2:00 AM",
          "category": "Music \u2022 Entertainment",
          "fee": "Cover / 18+",
          "description": "Two-steppin', live bands, and late-night Stampede nightlife."
        }
      ],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "Music, Licensed Venues"
      }
    },
    {
      "id": "melrose-food-drink",
      "title": "Melrose Food + Drink",
      "lat": 51.040579,
      "lng": -114.054952,
      "x": 45.832,
      "y": 22.372,
      "placeTypes": [
        "Food & Drinks"
      ],
      "categories": [],
      "pinKind": "food",
      "description": "Located on Stampede Park (Food & Drinks).",
      "image": "",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "11:00 AM \u2013 11:00 PM"
        }
      ],
      "events": [
        {
          "id": "melrose-food-drink-special",
          "title": "Featured Item: Melrose Food + Drink",
          "time": "11:00 AM \u2013 11:00 PM",
          "category": "Food & Drinks",
          "fee": "Menu pricing",
          "description": "Located on Stampede Park (Food & Drinks)."
        }
      ],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "Food & Drinks"
      }
    },
    {
      "id": "maisie-eatery",
      "title": "Maisie Eatery",
      "lat": 51.040362,
      "lng": -114.049201,
      "x": 60.947,
      "y": 23.608,
      "placeTypes": [
        "Food & Drinks"
      ],
      "categories": [],
      "pinKind": "food",
      "description": "Located on Stampede Park (Food & Drinks).",
      "image": "",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "11:00 AM \u2013 11:00 PM"
        }
      ],
      "events": [
        {
          "id": "maisie-eatery-special",
          "title": "Featured Item: Maisie Eatery",
          "time": "11:00 AM \u2013 11:00 PM",
          "category": "Food & Drinks",
          "fee": "Menu pricing",
          "description": "Located on Stampede Park (Food & Drinks)."
        }
      ],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "Food & Drinks"
      }
    },
    {
      "id": "sam-centre",
      "title": "Sam Centre",
      "lat": 51.040362,
      "lng": -114.049201,
      "x": 60.947,
      "y": 23.608,
      "placeTypes": [
        "Venue",
        "Attractions"
      ],
      "categories": [
        "Arts & Culture",
        "For Kids",
        "Main Events"
      ],
      "pinKind": "attraction",
      "description": "Sam Centre brings the Calgary Stampede story to life year-round with immersive multimedia galleries, interactive exhibits, and historic Stampede artifacts.",
      "image": "",
      "hours": [
        {
          "day": "Daily",
          "hours": "10:00 AM \u2013 6:00 PM"
        }
      ],
      "events": [
        {
          "id": "sam-immersion",
          "title": "Stampede History Immersive Multimedia Show",
          "time": "Every 30 mins (10:00 AM \u2013 5:30 PM)",
          "category": "Arts & Culture",
          "fee": "Ticketed / Discount with Park Pass",
          "description": "Floor-to-ceiling storytelling journey through 100+ years of Calgary Stampede history."
        },
        {
          "id": "sam-artifacts",
          "title": "Cowboy Hall & Heritage Artifacts Gallery",
          "time": "10:00 AM \u2013 6:00 PM",
          "category": "Arts & Culture \u2022 For Kids",
          "fee": "Included with Sam Centre Ticket",
          "description": "Interactive exhibits, rodeo trophies, vintage posters, and chuckwagon gear."
        }
      ],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "Arts & Culture, For Kids, Main Events"
      }
    },
    {
      "id": "bannock-booth",
      "title": "Bannock Booth",
      "lat": 51.037066,
      "lng": -114.048482,
      "x": 62.837,
      "y": 42.364,
      "placeTypes": [
        "Food & Drinks"
      ],
      "categories": [],
      "pinKind": "food",
      "description": "Located on Stampede Park (Food & Drinks).",
      "image": "",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "11:00 AM \u2013 11:00 PM"
        }
      ],
      "events": [
        {
          "id": "bannock-booth-special",
          "title": "Featured Item: Bannock Booth",
          "time": "11:00 AM \u2013 11:00 PM",
          "category": "Food & Drinks",
          "fee": "Menu pricing",
          "description": "Located on Stampede Park (Food & Drinks)."
        }
      ],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "Food & Drinks"
      }
    },
    {
      "id": "stage",
      "title": "Stage",
      "lat": 51.037211,
      "lng": -114.048316,
      "x": 63.274,
      "y": 41.538,
      "placeTypes": [
        "Entertainment"
      ],
      "categories": [],
      "pinKind": "stage",
      "description": "Youth Powwow, Sharing Our Culture, Hand Games",
      "image": "",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "10:00 AM \u2013 11:00 PM"
        }
      ],
      "events": [],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "Entertainment"
      }
    },
    {
      "id": "interpretive-programs",
      "title": "Interpretive Programs",
      "lat": 51.037243,
      "lng": -114.048525,
      "x": 62.724,
      "y": 41.355,
      "placeTypes": [
        "Attractions"
      ],
      "categories": [],
      "pinKind": "attraction",
      "description": "Indigenous Vendors, Interpretive Tours, Council Tipi",
      "image": "",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "10:00 AM \u2013 11:00 PM"
        }
      ],
      "events": [],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "Attractions"
      }
    },
    {
      "id": "first-nations-of-treaty-7",
      "title": "First Nations of Treaty 7",
      "lat": 51.037243,
      "lng": -114.048525,
      "x": 62.724,
      "y": 41.355,
      "placeTypes": [
        "Attractions"
      ],
      "categories": [],
      "pinKind": "attraction",
      "description": "Family Tipis and Storytelling",
      "image": "",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "10:00 AM \u2013 11:00 PM"
        }
      ],
      "events": [],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "Attractions"
      }
    },
    {
      "id": "ticket-office",
      "title": "Ticket Office",
      "lat": 51.033944,
      "lng": -114.056227,
      "x": 42.481,
      "y": 60.129,
      "placeTypes": [
        "Guest Services"
      ],
      "categories": [],
      "pinKind": "guest-services",
      "description": "Visitor info, park maps, accessibility assistance, and ticketing support.",
      "image": "",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "10:00 AM \u2013 11:00 PM"
        }
      ],
      "events": [],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "Guest Services"
      }
    },
    {
      "id": "clubhouse-ladue-lookout-rangeland-tent-30x-saloon",
      "title": "Clubhouse, LaDue Lookout, Rangeland Tent, 30X Saloon",
      "lat": 51.033163,
      "lng": -114.055724,
      "x": 43.802,
      "y": 64.574,
      "placeTypes": [
        "Food & Drinks"
      ],
      "categories": [],
      "pinKind": "food",
      "description": "Located on Stampede Park (Food & Drinks).",
      "image": "",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "11:00 AM \u2013 11:00 PM"
        }
      ],
      "events": [
        {
          "id": "clubhouse-ladue-lookout-rangeland-tent-30x-saloon-special",
          "title": "Featured Item: Clubhouse, LaDue Lookout, Rangeland Tent, 30X Saloon",
          "time": "11:00 AM \u2013 11:00 PM",
          "category": "Food & Drinks",
          "fee": "Menu pricing",
          "description": "Located on Stampede Park (Food & Drinks)."
        }
      ],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "Food & Drinks"
      }
    },
    {
      "id": "plains-junction-the-hitchin-post",
      "title": "Plains Junction/The Hitchin' Post",
      "lat": 51.033978,
      "lng": -114.0536,
      "x": 49.385,
      "y": 59.936,
      "placeTypes": [
        "Food & Drinks"
      ],
      "categories": [],
      "pinKind": "food",
      "description": "Located on Stampede Park (Food & Drinks).",
      "image": "",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "11:00 AM \u2013 11:00 PM"
        }
      ],
      "events": [
        {
          "id": "plains-junction-the-hitchin-post-special",
          "title": "Featured Item: Plains Junction/The Hitchin' Post",
          "time": "11:00 AM \u2013 11:00 PM",
          "category": "Food & Drinks",
          "fee": "Menu pricing",
          "description": "Located on Stampede Park (Food & Drinks)."
        }
      ],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "Food & Drinks"
      }
    },
    {
      "id": "the-lazy-s",
      "title": "The Lazy S",
      "lat": 51.033352,
      "lng": -114.055638,
      "x": 44.027,
      "y": 63.499,
      "placeTypes": [
        "Food & Drinks"
      ],
      "categories": [],
      "pinKind": "food",
      "description": "Located on Stampede Park (Food & Drinks).",
      "image": "",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "11:00 AM \u2013 11:00 PM"
        }
      ],
      "events": [
        {
          "id": "the-lazy-s-special",
          "title": "Featured Item: The Lazy S",
          "time": "11:00 AM \u2013 11:00 PM",
          "category": "Food & Drinks",
          "fee": "Menu pricing",
          "description": "Located on Stampede Park (Food & Drinks)."
        }
      ],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "Food & Drinks"
      }
    },
    {
      "id": "stampede-concessions",
      "title": "Stampede Concessions",
      "lat": 51.034297,
      "lng": -114.054952,
      "x": 45.832,
      "y": 58.124,
      "placeTypes": [
        "Food & Drinks"
      ],
      "categories": [],
      "pinKind": "food",
      "description": "Located on Stampede Park (Food & Drinks).",
      "image": "",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "11:00 AM \u2013 11:00 PM"
        }
      ],
      "events": [
        {
          "id": "stampede-concessions-special",
          "title": "Featured Item: Stampede Concessions",
          "time": "11:00 AM \u2013 11:00 PM",
          "category": "Food & Drinks",
          "fee": "Menu pricing",
          "description": "Located on Stampede Park (Food & Drinks)."
        }
      ],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "Food & Drinks"
      }
    },
    {
      "id": "ranahans",
      "title": "ranahans",
      "lat": 51.034297,
      "lng": -114.054952,
      "x": 45.832,
      "y": 58.124,
      "placeTypes": [
        "Food & Drinks"
      ],
      "categories": [],
      "pinKind": "food",
      "description": "Located on Stampede Park (Food & Drinks).",
      "image": "",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "11:00 AM \u2013 11:00 PM"
        }
      ],
      "events": [
        {
          "id": "ranahans-special",
          "title": "Featured Item: ranahans",
          "time": "11:00 AM \u2013 11:00 PM",
          "category": "Food & Drinks",
          "fee": "Menu pricing",
          "description": "Located on Stampede Park (Food & Drinks)."
        }
      ],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "Food & Drinks"
      }
    },
    {
      "id": "clubhouse-rustic-kitchen",
      "title": "Clubhouse Rustic Kitchen",
      "lat": 51.034297,
      "lng": -114.054952,
      "x": 45.832,
      "y": 58.124,
      "placeTypes": [
        "Food & Drinks"
      ],
      "categories": [],
      "pinKind": "food",
      "description": "Located on Stampede Park (Food & Drinks).",
      "image": "",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "11:00 AM \u2013 11:00 PM"
        }
      ],
      "events": [
        {
          "id": "clubhouse-rustic-kitchen-special",
          "title": "Featured Item: Clubhouse Rustic Kitchen",
          "time": "11:00 AM \u2013 11:00 PM",
          "category": "Food & Drinks",
          "fee": "Menu pricing",
          "description": "Located on Stampede Park (Food & Drinks)."
        }
      ],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "Food & Drinks"
      }
    },
    {
      "id": "stampede-rodeo",
      "title": "Stampede Rodeo",
      "lat": 51.033567,
      "lng": -114.05493,
      "x": 45.889,
      "y": 62.276,
      "placeTypes": [
        "Entertainment"
      ],
      "categories": [],
      "pinKind": "rodeo",
      "description": "Located on Stampede Park (Entertainment).",
      "image": "",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "10:00 AM \u2013 11:00 PM"
        }
      ],
      "events": [],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "Entertainment"
      }
    },
    {
      "id": "rangeland-derby-presented-by-play-alberta",
      "title": "Rangeland Derby Presented by Play Alberta",
      "lat": 51.033567,
      "lng": -114.05493,
      "x": 45.889,
      "y": 62.276,
      "placeTypes": [
        "Entertainment"
      ],
      "categories": [],
      "pinKind": "rodeo",
      "description": "Located on Stampede Park (Entertainment).",
      "image": "",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "10:00 AM \u2013 11:00 PM"
        }
      ],
      "events": [],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "Entertainment"
      }
    },
    {
      "id": "the-grandstand-show-presented-by-freedom-mobile",
      "title": "The Grandstand Show Presented by Freedom Mobile",
      "lat": 51.033567,
      "lng": -114.05493,
      "x": 45.889,
      "y": 62.276,
      "placeTypes": [
        "Entertainment"
      ],
      "categories": [],
      "pinKind": "rodeo",
      "description": "Located on Stampede Park (Entertainment).",
      "image": "",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "10:00 AM \u2013 11:00 PM"
        }
      ],
      "events": [],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "Entertainment"
      }
    },
    {
      "id": "maker-market",
      "title": "Maker Market",
      "lat": 51.037832,
      "lng": -114.056625,
      "x": 41.433,
      "y": 38.006,
      "placeTypes": [
        "Shopping"
      ],
      "categories": [],
      "pinKind": "shopping",
      "description": "Located on Stampede Park (Shopping).",
      "image": "",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "10:00 AM \u2013 11:00 PM"
        }
      ],
      "events": [],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "Shopping"
      }
    },
    {
      "id": "the-market",
      "title": "The Market",
      "lat": 51.03794,
      "lng": -114.056067,
      "x": 42.899,
      "y": 37.392,
      "placeTypes": [
        "Shopping"
      ],
      "categories": [],
      "pinKind": "shopping",
      "description": "Located on Stampede Park (Shopping).",
      "image": "",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "10:00 AM \u2013 11:00 PM"
        }
      ],
      "events": [],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "Shopping"
      }
    },
    {
      "id": "stampede-perk-caf",
      "title": "Stampede Perk Caf\u00e9",
      "lat": 51.037427,
      "lng": -114.054222,
      "x": 47.75,
      "y": 40.31,
      "placeTypes": [
        "Food & Drinks"
      ],
      "categories": [],
      "pinKind": "food",
      "description": "Located on Stampede Park (Food & Drinks).",
      "image": "",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "11:00 AM \u2013 11:00 PM"
        }
      ],
      "events": [
        {
          "id": "stampede-perk-caf-special",
          "title": "Featured Item: Stampede Perk Caf\u00e9",
          "time": "11:00 AM \u2013 11:00 PM",
          "category": "Food & Drinks",
          "fee": "Menu pricing",
          "description": "Located on Stampede Park (Food & Drinks)."
        }
      ],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "Food & Drinks"
      }
    },
    {
      "id": "the-grand-staircase",
      "title": "The Grand Staircase",
      "lat": 51.037211,
      "lng": -114.054265,
      "x": 47.637,
      "y": 41.538,
      "placeTypes": [
        "Attractions"
      ],
      "categories": [],
      "pinKind": "attraction",
      "description": "Calgary Stampede Showband and Guest Band Performances",
      "image": "",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "11:00 AM \u2013 8:00 PM"
        }
      ],
      "events": [
        {
          "id": "grand-staircase-band",
          "title": "Showband & Guest Band Pop-Up Sets",
          "time": "12:30 PM, 2:30 PM, 4:30 PM",
          "category": "Music \u2022 Shows",
          "fee": "Free with Park Admission",
          "description": "Outdoor brass and percussion performances along Stampede Trail."
        }
      ],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "Attractions"
      }
    },
    {
      "id": "bmo-centre-bmo-community-square",
      "title": "BMO Centre - BMO Community Square",
      "lat": 51.03806,
      "lng": -114.056537,
      "x": 41.667,
      "y": 36.71,
      "placeTypes": [
        "Attractions"
      ],
      "categories": [],
      "pinKind": "attraction",
      "description": "Located on Stampede Park (Attractions).",
      "image": "",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "10:00 AM \u2013 11:00 PM"
        }
      ],
      "events": [],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "Attractions"
      }
    },
    {
      "id": "bmo-centre-stage-of-wonders",
      "title": "BMO Centre - Stage of Wonders",
      "lat": 51.039046,
      "lng": -114.056926,
      "x": 40.644,
      "y": 31.096,
      "placeTypes": [
        "Attractions",
        "Venue"
      ],
      "categories": [
        "Shows",
        "For Kids"
      ],
      "pinKind": "stage",
      "description": "Located on Stampede Park (Shows, For Kids).",
      "image": "",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "11:00 AM \u2013 8:00 PM"
        }
      ],
      "events": [
        {
          "id": "magic-show",
          "title": "Stage of Wonders: Circus & Magic Spectacular",
          "time": "10:00 AM \u2013 11:00 AM & 3:00 PM",
          "category": "Shows \u2022 Attractions",
          "fee": "Free with Park Admission",
          "description": "Dazzling illusionists, aerialists, and acrobatics inside BMO Centre.",
          "scheduleEventId": "magic-show"
        }
      ],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "Shows, For Kids"
      }
    },
    {
      "id": "fleurs-de-villes",
      "title": "Fleurs de Villes",
      "lat": 51.03709,
      "lng": -114.055831,
      "x": 43.52,
      "y": 42.229,
      "placeTypes": [
        "Attractions"
      ],
      "categories": [],
      "pinKind": "attraction",
      "description": "Located on Stampede Park (Attractions).",
      "image": "",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "10:00 AM \u2013 11:00 PM"
        }
      ],
      "events": [],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "Attractions"
      }
    },
    {
      "id": "fleurs-de-villes-2",
      "title": "Fleurs de Villes",
      "lat": 51.037684,
      "lng": -114.055402,
      "x": 44.648,
      "y": 38.851,
      "placeTypes": [
        "Attractions"
      ],
      "categories": [],
      "pinKind": "attraction",
      "description": "Located on Stampede Park (Attractions).",
      "image": "",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "10:00 AM \u2013 11:00 PM"
        }
      ],
      "events": [],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "Attractions"
      }
    },
    {
      "id": "action-zone",
      "title": "Action Zone",
      "lat": 51.038497,
      "lng": -114.055452,
      "x": 44.517,
      "y": 34.219,
      "placeTypes": [
        "Attractions"
      ],
      "categories": [],
      "pinKind": "attraction",
      "description": "Rock Climbing, Escape Room, Fitset Ninja, Virtual Sim Racing",
      "image": "",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "10:00 AM \u2013 10:00 PM"
        }
      ],
      "events": [
        {
          "id": "action-zone-activities",
          "title": "Rock Climbing, Fitset Ninja & Virtual Sim Racing",
          "time": "10:00 AM \u2013 10:00 PM",
          "category": "Rides & Attractions \u2022 For Kids",
          "fee": "Free with Park Admission",
          "description": "Challenge obstacle courses, climbing walls, escape rooms, and VR racing simulators."
        }
      ],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "Attractions"
      }
    },
    {
      "id": "morley-hut",
      "title": "Morley Hut",
      "lat": 51.037246,
      "lng": -114.058203,
      "x": 37.288,
      "y": 41.338,
      "placeTypes": [
        "Attractions"
      ],
      "categories": [],
      "pinKind": "attraction",
      "description": "Located on Stampede Park (Attractions).",
      "image": "",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "10:00 AM \u2013 11:00 PM"
        }
      ],
      "events": [],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "Attractions"
      }
    },
    {
      "id": "rotary-house",
      "title": "Rotary House",
      "lat": 51.037022,
      "lng": -114.05817,
      "x": 37.372,
      "y": 42.613,
      "placeTypes": [
        "Attractions"
      ],
      "categories": [],
      "pinKind": "attraction",
      "description": "Located on Stampede Park (Attractions).",
      "image": "",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "10:00 AM \u2013 11:00 PM"
        }
      ],
      "events": [],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "Attractions"
      }
    },
    {
      "id": "stampede-lotteries-rotary-dream-home",
      "title": "Stampede Lotteries Rotary Dream Home",
      "lat": 51.036423,
      "lng": -114.055334,
      "x": 44.828,
      "y": 46.025,
      "placeTypes": [
        "Attractions"
      ],
      "categories": [],
      "pinKind": "lottery",
      "description": "Located on Stampede Park (Attractions).",
      "image": "",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "10:00 AM \u2013 11:00 PM"
        }
      ],
      "events": [],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "Attractions"
      }
    },
    {
      "id": "additional-seating-public-washrooms",
      "title": "Additional Seating & Public Washrooms",
      "lat": 51.035929,
      "lng": -114.057977,
      "x": 37.88,
      "y": 48.833,
      "placeTypes": [
        "Rest Areas"
      ],
      "categories": [],
      "pinKind": "washroom",
      "description": "Shaded rest area, picnic seating, or ENMAX mobile charging station.",
      "image": "",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "10:00 AM \u2013 11:00 PM"
        }
      ],
      "events": [],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "Rest Areas"
      }
    },
    {
      "id": "8-bit-roundup-classic-arcade-and-pinball",
      "title": "8-Bit Roundup: Classic Arcade and Pinball",
      "lat": 51.035929,
      "lng": -114.057977,
      "x": 37.88,
      "y": 48.833,
      "placeTypes": [
        "Entertainment"
      ],
      "categories": [],
      "pinKind": "entertainment",
      "description": "Located on Stampede Park (Entertainment).",
      "image": "",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "10:00 AM \u2013 11:00 PM"
        }
      ],
      "events": [],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "Entertainment"
      }
    },
    {
      "id": "bar-nineteen-twelve",
      "title": "Bar Nineteen Twelve",
      "lat": 51.036489,
      "lng": -114.058052,
      "x": 37.683,
      "y": 45.646,
      "placeTypes": [
        "Food & Drinks"
      ],
      "categories": [],
      "pinKind": "food",
      "description": "Located on Stampede Park (Food & Drinks).",
      "image": "",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "11:00 AM \u2013 11:00 PM"
        }
      ],
      "events": [
        {
          "id": "bar-nineteen-twelve-special",
          "title": "Featured Item: Bar Nineteen Twelve",
          "time": "11:00 AM \u2013 11:00 PM",
          "category": "Food & Drinks",
          "fee": "Menu pricing",
          "description": "Located on Stampede Park (Food & Drinks)."
        }
      ],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "Food & Drinks"
      }
    },
    {
      "id": "bud-light-stage-at-the-big-four-roadhouse",
      "title": "Bud Light Stage at The Big Four Roadhouse",
      "lat": 51.036489,
      "lng": -114.058052,
      "x": 37.683,
      "y": 45.646,
      "placeTypes": [
        "Entertainment"
      ],
      "categories": [],
      "pinKind": "stage",
      "description": "Located on Stampede Park (Entertainment).",
      "image": "",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "10:00 AM \u2013 11:00 PM"
        }
      ],
      "events": [],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "Entertainment"
      }
    },
    {
      "id": "banded-peak-battle-of-the-bulls",
      "title": "Banded Peak Battle of the Bulls",
      "lat": 51.036489,
      "lng": -114.058052,
      "x": 37.683,
      "y": 45.646,
      "placeTypes": [
        "Entertainment"
      ],
      "categories": [],
      "pinKind": "entertainment",
      "description": "Located on Stampede Park (Entertainment).",
      "image": "",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "10:00 AM \u2013 11:00 PM"
        }
      ],
      "events": [],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "Entertainment"
      }
    },
    {
      "id": "additional-seating-public-washrooms-2",
      "title": "Additional Seating & Public Washrooms",
      "lat": 51.036489,
      "lng": -114.058052,
      "x": 37.683,
      "y": 45.646,
      "placeTypes": [
        "Rest Areas"
      ],
      "categories": [],
      "pinKind": "washroom",
      "description": "Shaded rest area, picnic seating, or ENMAX mobile charging station.",
      "image": "",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "10:00 AM \u2013 11:00 PM"
        }
      ],
      "events": [],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "Rest Areas"
      }
    },
    {
      "id": "shania-twain-stampede-concert-series-presented-by-uber-eats",
      "title": "Shania Twain \u2013 Stampede Concert Series Presented by Uber Eats",
      "lat": 51.037292,
      "lng": -114.051948,
      "x": 53.728,
      "y": 41.078,
      "placeTypes": [
        "Entertainment"
      ],
      "categories": [
        "Main Events"
      ],
      "pinKind": "transit",
      "description": "Located on Stampede Park (Main Events).",
      "image": "",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "10:00 AM \u2013 11:00 PM"
        }
      ],
      "events": [],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "Main Events"
      }
    },
    {
      "id": "surge-2-stampede-basketball-game",
      "title": "SURGE 2 STAMPEDE Basketball Game",
      "lat": 51.037292,
      "lng": -114.051991,
      "x": 53.615,
      "y": 41.078,
      "placeTypes": [
        "Entertainment"
      ],
      "categories": [
        "Main Events"
      ],
      "pinKind": "entertainment",
      "description": "Located on Stampede Park (Main Events).",
      "image": "",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "10:00 AM \u2013 11:00 PM"
        }
      ],
      "events": [],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "Main Events"
      }
    },
    {
      "id": "nutrien-western-event-centre-concession-stand",
      "title": "Nutrien Western Event Centre Concession Stand",
      "lat": 51.035484,
      "lng": -114.053863,
      "x": 48.694,
      "y": 51.367,
      "placeTypes": [
        "Food & Drinks"
      ],
      "categories": [
        "Food & Drinks"
      ],
      "pinKind": "food",
      "description": "Located on Stampede Park (Food & Drinks).",
      "image": "",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "11:00 AM \u2013 11:00 PM"
        }
      ],
      "events": [
        {
          "id": "nutrien-western-event-centre-concession-stand-special",
          "title": "Featured Item: Nutrien Western Event Centre Concession Stand",
          "time": "11:00 AM \u2013 11:00 PM",
          "category": "Food & Drinks",
          "fee": "Menu pricing",
          "description": "Located on Stampede Park (Food & Drinks)."
        }
      ],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "Food & Drinks"
      }
    },
    {
      "id": "milk-cookie-shack-presented-by-alberta-milk",
      "title": "Milk & Cookie Shack presented by Alberta Milk",
      "lat": 51.036213,
      "lng": -114.054839,
      "x": 46.128,
      "y": 47.219,
      "placeTypes": [
        "Food & Drinks"
      ],
      "categories": [
        "Food & Drinks"
      ],
      "pinKind": "food",
      "description": "Located on Stampede Park (Food & Drinks).",
      "image": "",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "11:00 AM \u2013 11:00 PM"
        }
      ],
      "events": [
        {
          "id": "milk-cookie-shack-presented-by-alberta-milk-special",
          "title": "Featured Item: Milk & Cookie Shack presented by Alberta Milk",
          "time": "11:00 AM \u2013 11:00 PM",
          "category": "Food & Drinks",
          "fee": "Menu pricing",
          "description": "Located on Stampede Park (Food & Drinks)."
        }
      ],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "Food & Drinks"
      }
    },
    {
      "id": "gmc-stadium",
      "title": "GMC Stadium",
      "lat": 51.033775,
      "lng": -114.055305,
      "x": 44.903,
      "y": 61.095,
      "placeTypes": [
        "Venue"
      ],
      "categories": [
        "Main Events",
        "For Kids",
        "Shows",
        "Music",
        "Licensed Venues",
        "Food & Drinks",
        "Shopping",
        "Agriculture Zone"
      ],
      "pinKind": "rodeo",
      "description": "Catch the Stampede Rodeo every afternoon at 1:30 p.m. Then nightly, the Evening Show follows at 7:15 p.m.",
      "image": "https://cdn.craft.cloud/284c7dbf-9389-4754-b7ea-50312329b835/assets/contentful/20220717-SB-0328.jpg.jpg?fit=cover&format=webp&width=410&s=AxTey1P66nKeWQqbAzPw40UfuwjfPqNIFGYgOvLDZCg",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "11:00 AM \u2013 11:00 PM"
        }
      ],
      "events": [
        {
          "id": "stampede-rodeo",
          "title": "Calgary Stampede Rodeo",
          "time": "1:30 PM \u2013 4:30 PM",
          "category": "Main Events \u2022 Rodeo",
          "fee": "Ticketed (Includes Park Admission)",
          "description": "World-class bareback, saddle bronc, barrel racing, tie-down roping, steer wrestling, and bull riding."
        },
        {
          "id": "rangeland-derby",
          "title": "Rangeland Derby Chuckwagon Races",
          "time": "7:15 PM \u2013 8:45 PM",
          "category": "Evening Show",
          "fee": "Evening Show Ticket",
          "description": "Heart-pounding chuckwagon heats around the half-mile GMC Stadium track."
        },
        {
          "id": "relay-races",
          "title": "ENMAX Indigenous Relay Races",
          "time": "8:45 PM \u2013 9:15 PM",
          "category": "Evening Show \u2022 Indigenous Culture",
          "fee": "Evening Show Ticket",
          "description": "High-speed bareback riding exchanges from Treaty 7 and visiting Nations."
        },
        {
          "id": "grandstand-show",
          "title": "The Grandstand Show & Fireworks",
          "time": "9:15 PM \u2013 11:00 PM",
          "category": "Evening Show \u2022 Shows",
          "fee": "Evening Show Ticket",
          "description": "Live music, acrobatics, Young Canadians performances, and nightly fireworks finale."
        }
      ],
      "details": {
        "accessibility": "Accessible concourse seating, elevators, ramps & companion seats.",
        "entryGate": "Erlton Entry or Victoria Park Entry",
        "highlights": "Home of the Stampede Rodeo and Evening Show with nightly fireworks."
      }
    },
    {
      "id": "scotiabank-saddledome",
      "title": "Scotiabank Saddledome",
      "lat": 51.03737,
      "lng": -114.051985,
      "x": 53.63,
      "y": 40.636,
      "placeTypes": [
        "Venue"
      ],
      "categories": [
        "Shows",
        "Music",
        "Main Events"
      ],
      "pinKind": "venue",
      "description": "Located on Stampede Park (Shows, Music, Main Events).",
      "image": "",
      "hours": [
        {
          "day": "Event Days",
          "hours": "Doors 6:00 PM (Powwow 11:00 AM)"
        }
      ],
      "events": [
        {
          "id": "saddledome-concert",
          "title": "Stampede Concert Series Arena Show",
          "time": "7:30 PM \u2013 10:30 PM",
          "category": "Main Events \u2022 Music",
          "fee": "Ticketed (Includes Park Admission)",
          "description": "Major touring arena headliners live at the Scotiabank Saddledome."
        },
        {
          "id": "saddledome-powwow",
          "title": "Calgary Stampede Powwow",
          "time": "1:00 PM \u2013 6:00 PM",
          "category": "Arts & Culture \u2022 Indigenous Culture",
          "fee": "Included with Admission (Select Days)",
          "description": "Competitive traditional drumming, singing, and dancing presented with Powwow Times."
        },
        {
          "id": "surge-game",
          "title": "SURGE 2 STAMPEDE Pro Basketball",
          "time": "7:00 PM \u2013 9:30 PM",
          "category": "Main Events",
          "fee": "Ticketed",
          "description": "Calgary Surge Canadian Elite Basketball League Stampede showcase game."
        }
      ],
      "details": {
        "accessibility": "Full concourse wheelchair access, elevators, and accessible drop-off.",
        "entryGate": "Stampede Trail Entry or MacDonald Ave. Entry",
        "highlights": "Hosts major arena concerts, Calgary Stampede Powwow, and Surge basketball."
      }
    },
    {
      "id": "elbow-river-camp-presented-by-enbridge",
      "title": "Elbow River Camp Presented By Enbridge",
      "lat": 51.038108,
      "lng": -114.047925,
      "x": 64.301,
      "y": 36.435,
      "placeTypes": [
        "Venue"
      ],
      "categories": [
        "Indigenous Culture",
        "For Kids",
        "Shopping"
      ],
      "pinKind": "attraction",
      "description": "You are invited to experience cultures of the Siksika, Piikani, Kainai, Tsuut'ina and Stoney Nakoda First Nations in Elbow River Camp, presented by Enbridge.",
      "image": "https://cdn.craft.cloud/284c7dbf-9389-4754-b7ea-50312329b835/assets/contentful/Elbow-River-Camp-1.jpg.jpg?fit=cover&format=webp&width=410&s=g4IlxMsOStnE33qxsO1QRU9jhGbJmqQqp11cetrMldM",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "10:00 AM \u2013 9:00 PM"
        }
      ],
      "events": [
        {
          "id": "erc-tipis",
          "title": "Treaty 7 Family Tipis & Interpretive Tours",
          "time": "10:00 AM \u2013 9:00 PM",
          "category": "Indigenous Culture \u2022 For Kids",
          "fee": "Free with Park Admission",
          "description": "Learn traditions, stories, and regalia of Siksika, Piikani, Kainai, Tsuut'ina, and Stoney Nakoda Nations."
        },
        {
          "id": "erc-stage",
          "title": "Traditional Singing, Dancing & Youth Powwow",
          "time": "1:00 PM & 4:30 PM",
          "category": "Indigenous Culture \u2022 Shows",
          "fee": "Free with Park Admission",
          "description": "Cultural demonstrations, hand games, and traditional dancing on the Elbow River Camp Stage."
        },
        {
          "id": "erc-bannock",
          "title": "Bannock Booth & Artisan Market",
          "time": "10:00 AM \u2013 9:00 PM",
          "category": "Food & Drinks \u2022 Shopping",
          "fee": "Free entry",
          "description": "Fresh traditional bannock and handcrafted Indigenous beadwork and art."
        }
      ],
      "details": {
        "accessibility": "Paved pathways connecting tipis, stage, artisan booths, and Bannock Booth.",
        "entryGate": "MacDonald Ave. Entry",
        "highlights": "26 authentic tipis of the Treaty 7 First Nations along the Elbow River."
      }
    },
    {
      "id": "elbow-river-camp-stage",
      "title": "Elbow River Camp Stage",
      "lat": 51.037579,
      "lng": -114.04826,
      "x": 63.422,
      "y": 39.444,
      "placeTypes": [
        "Venue"
      ],
      "categories": [
        "Indigenous Culture",
        "For Kids"
      ],
      "pinKind": "stage",
      "description": "Located on Stampede Park (Indigenous Culture, For Kids).",
      "image": "https://cdn.craft.cloud/284c7dbf-9389-4754-b7ea-50312329b835/assets/contentful/52249080992_0b109c9c93_k.jpg.jpg?fit=cover&format=webp&width=410&s=VZ9RlOEgc9wLbfcTDHSwRjyTbbAFMJ2RDIzcAve3M9c",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "11:00 AM \u2013 8:00 PM"
        }
      ],
      "events": [
        {
          "id": "erc-stage-show",
          "title": "Sharing Our Culture & Youth Powwow",
          "time": "1:00 PM, 3:00 PM, 5:00 PM",
          "category": "Indigenous Culture",
          "fee": "Free with Park Admission",
          "description": "Youth powwow showcases, traditional hand games, and drum performances."
        }
      ],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "Indigenous Culture, For Kids"
      }
    },
    {
      "id": "lammle-s-western-wear",
      "title": "Lammle's Western Wear",
      "lat": 51.034108,
      "lng": -114.054995,
      "x": 45.719,
      "y": 59.199,
      "placeTypes": [
        "Shopping"
      ],
      "categories": [
        "Shopping"
      ],
      "pinKind": "shopping",
      "description": "Official Western Wear Supplier of the Calgary Stampede",
      "image": "",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "10:00 AM \u2013 11:00 PM"
        }
      ],
      "events": [],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "Shopping"
      }
    },
    {
      "id": "kids-midway",
      "title": "Kids' Midway",
      "lat": 51.036433,
      "lng": -114.051686,
      "x": 54.416,
      "y": 45.967,
      "placeTypes": [
        "Entertainment"
      ],
      "categories": [
        "Rides & Attractions",
        "For Kids"
      ],
      "pinKind": "attraction",
      "description": "Explore the Kids' Midway with your kids as they get their adrenaline and thrills from miniature versions of our best rides and games.",
      "image": "https://cdn.craft.cloud/284c7dbf-9389-4754-b7ea-50312329b835/assets/contentful/42485717405_5e9a163613_b.jpg.jpg?fit=cover&format=webp&width=410&s=BMRVS6xAg6LeIHCp3r0OATMJIG3CqmLvoxk6sA3qa1c",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "11:00 AM \u2013 11:00 PM"
        }
      ],
      "events": [
        {
          "id": "kids-midway-rides",
          "title": "Family & Kiddie Midway Rides",
          "time": "11:00 AM \u2013 11:00 PM",
          "category": "Rides & Attractions \u2022 For Kids",
          "fee": "Ride Coupons / Wristband",
          "description": "Kid-sized roller coasters, carousels, and family carnival games."
        }
      ],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "Rides & Attractions, For Kids"
      }
    },
    {
      "id": "altalink-hall-in-the-nutrien-western-event-centre",
      "title": "Altalink Hall in the Nutrien Western Event Centre",
      "lat": 51.035953,
      "lng": -114.054834,
      "x": 46.142,
      "y": 48.698,
      "placeTypes": [
        "Venue"
      ],
      "categories": [],
      "pinKind": "venue",
      "description": "Located on Stampede Park (Venue).",
      "image": "https://cdn.craft.cloud/284c7dbf-9389-4754-b7ea-50312329b835/assets/contentful/Agriculture_adventure.jpg.jpg?fit=cover&format=webp&width=410&s=saMD_-xFlJGVMmEVBcbymZqgOfxBT6fH7daSLT058F0",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "10:00 AM \u2013 8:00 PM"
        }
      ],
      "events": [
        {
          "id": "altalink-ag",
          "title": "Interactive Agriculture & Western Showcase",
          "time": "10:00 AM \u2013 7:30 PM",
          "category": "Agriculture Zone",
          "fee": "Free with Park Admission",
          "description": "Indoor exhibition hall featuring equestrian warmups and agricultural exhibits."
        }
      ],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "Venue"
      }
    },
    {
      "id": "rangeland-tent",
      "title": "Rangeland Tent",
      "lat": 51.032601,
      "lng": -114.055935,
      "x": 43.248,
      "y": 67.773,
      "placeTypes": [
        "Venue"
      ],
      "categories": [
        "Corporate Hosting"
      ],
      "pinKind": "venue",
      "description": "Start your day off at 11:30 a.m. with lunch and live music in the Rangeland Tent to set you in the Stampede mood for the day. The large tent and outdoor hosting area are the perfect setting for mingling with your guests before the Rodeo. The hearty buffet lunch will satisfy all menu preferences including those with dietary restrictions.",
      "image": "https://cdn.craft.cloud/284c7dbf-9389-4754-b7ea-50312329b835/assets/contentful/20220716-SR-0036.jpg.jpg?fit=cover&format=webp&width=410&s=8TwWFx54ZsK3E7QDd1NFHSVR_mxB0wbc16zDmCMb8-8",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "11:30 AM \u2013 5:00 PM"
        }
      ],
      "events": [
        {
          "id": "rangeland-lunch",
          "title": "Pre-Rodeo Buffet Lunch & Live Music",
          "time": "11:30 AM \u2013 1:30 PM",
          "category": "Corporate Hosting \u2022 Music",
          "fee": "Reserved Hospitality Pass",
          "description": "Hearty Western buffet and live acoustic entertainment ahead of the afternoon Rodeo."
        }
      ],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "Corporate Hosting"
      }
    },
    {
      "id": "ladue-lookout",
      "title": "Ladue Lookout",
      "lat": 51.034297,
      "lng": -114.054444,
      "x": 47.167,
      "y": 58.122,
      "placeTypes": [
        "Venue"
      ],
      "categories": [
        "Corporate Hosting"
      ],
      "pinKind": "venue",
      "description": "Named after Flores LaDue, an accomplished roper and performer and wife of Calgary Stampede founder Guy Weadick, the venue is located on the north end of the second level of the GMC Stadium and provides a unique space to host your group in heart of the action.",
      "image": "https://cdn.craft.cloud/284c7dbf-9389-4754-b7ea-50312329b835/assets/contentful/20230713-SK-2366.jpg.jpg?fit=cover&format=webp&width=410&s=7dXfMupgRVbThzEm6FyjXli4vwk1atnOM9otp6OnG4c",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "12:30 PM \u2013 11:00 PM"
        }
      ],
      "events": [
        {
          "id": "ladue-hosting",
          "title": "GMC Stadium Level-2 VIP Hosting",
          "time": "1:30 PM & 7:15 PM",
          "category": "Corporate Hosting",
          "fee": "Reserved Hospitality Pass",
          "description": "Elevated covered patio views of the Rodeo chutes and Chuckwagon track."
        }
      ],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "Corporate Hosting"
      }
    },
    {
      "id": "infield-seats",
      "title": "Infield Seats",
      "lat": 51.033528,
      "lng": -114.053603,
      "x": 49.377,
      "y": 62.498,
      "placeTypes": [
        "Venue"
      ],
      "categories": [
        "Corporate Hosting"
      ],
      "pinKind": "venue",
      "description": "A Stampede original experience in the Clubhouse Rustic Kitchen Restaurant in the 5th level of GMC Stadium. First opened in 1974, this hidden gem is the only sit-down restaurant in GMC Stadium offering flexibility and authenticity like no other venue on Stampede Park. Enjoy a western inspired buffet experience overlooking the arena and track.",
      "image": "https://cdn.craft.cloud/284c7dbf-9389-4754-b7ea-50312329b835/assets/contentful/infield.PNG.png?fit=cover&format=webp&width=410&s=wHSc526x3LS_ZPeqi8UZ8eJDzJwUvgijOZ6NAPePI84",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "12:30 PM \u2013 11:00 PM"
        }
      ],
      "events": [
        {
          "id": "infield-vip",
          "title": "Trackside Infield Rodeo & Evening Show",
          "time": "1:30 PM & 7:15 PM",
          "category": "Corporate Hosting",
          "fee": "Reserved Hospitality Pass",
          "description": "Up-close trackside seating right inside the GMC Stadium oval."
        }
      ],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "Corporate Hosting"
      }
    },
    {
      "id": "bmo-centre-stampede-cellar-champion-wine-experience",
      "title": "BMO Centre - Stampede Cellar Champion Wine Experience",
      "lat": 51.037751,
      "lng": -114.055531,
      "x": 44.309,
      "y": 38.467,
      "placeTypes": [
        "Venue"
      ],
      "categories": [
        "Food & Drinks"
      ],
      "pinKind": "food",
      "description": "Located on Stampede Park (Food & Drinks).",
      "image": "https://cdn.craft.cloud/284c7dbf-9389-4754-b7ea-50312329b835/assets/contentful/StampedeCellarCWE_WebBanner_240514_r3.png.png?fit=cover&format=webp&width=410&s=gi2KD24KHmLgOfOcXYMzG6xEHDCwYsPTlT3n0xt8ymU",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "12:00 PM \u2013 9:00 PM"
        }
      ],
      "events": [
        {
          "id": "cellar-tasting",
          "title": "Champion Wine Guided Tasting",
          "time": "12:00 PM \u2013 8:30 PM",
          "category": "Food & Drinks",
          "fee": "Tasting tokens",
          "description": "Sample gold-medal winners from the Stampede Cellar International Wine Competition."
        }
      ],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "Food & Drinks"
      }
    },
    {
      "id": "monster-energy-compound",
      "title": "Monster Energy Compound",
      "lat": 51.037476,
      "lng": -114.053485,
      "x": 49.687,
      "y": 40.03,
      "placeTypes": [
        "Venue",
        "Entertainment"
      ],
      "categories": [
        "Rides & Attractions",
        "Shows"
      ],
      "pinKind": "entertainment",
      "description": "They\u2019re very skilled, very brave and have tons of adrenaline. Located across from the Scotiabank Saddledome, watch these motocross athletes at the Monster Energy Compound reach new heights as they showcase their skills and perform crazy tricks.",
      "image": "https://cdn.craft.cloud/284c7dbf-9389-4754-b7ea-50312329b835/assets/contentful/FMX1.jpg.jpg?fit=cover&format=webp&width=410&s=cd1n_t417Asb1N3oXwnHrm9tm-kLITvRpGzcN7h_bqI",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "11:30 AM \u2013 9:30 PM"
        }
      ],
      "events": [
        {
          "id": "motorcycle-performance",
          "title": "Freestyle Motocross (FMX) Stunt Show",
          "time": "11:00 AM \u2013 12:00 PM, 3:00 PM, 5:30 PM, 8:00 PM",
          "category": "Shows \u2022 Rides & Attractions",
          "fee": "Free with Park Admission",
          "description": "High-flying motocross riders launching backflips and stunts across from the Saddledome.",
          "scheduleEventId": "motorcycle-performance"
        }
      ],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "Rides & Attractions, Shows"
      }
    },
    {
      "id": "nashville-north",
      "title": "Nashville North",
      "lat": 51.035005,
      "lng": -114.056003,
      "x": 43.069,
      "y": 54.093,
      "placeTypes": [
        "Venue"
      ],
      "categories": [
        "Music",
        "Main Events",
        "Licensed Venues",
        "Food & Drinks",
        "Shows"
      ],
      "pinKind": "stage",
      "description": "The Original Stampede Party Tent!",
      "image": "https://cdn.craft.cloud/284c7dbf-9389-4754-b7ea-50312329b835/assets/contentful/53943056849_1c29eca490_o.jpg.jpg?fit=cover&format=webp&width=410&s=6NSOagwd-WNxhSLohmZaGa9t_C4hbg3Yujb1kb0EX7c",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "11:00 AM \u2013 2:00 AM"
        }
      ],
      "events": [
        {
          "id": "nn-afternoon",
          "title": "Afternoon Country Jam",
          "time": "2:30 PM \u2013 6:00 PM",
          "category": "Music \u2022 Licensed Venues",
          "fee": "Free with Park Admission",
          "description": "Classic and contemporary country bands all afternoon inside the tent."
        },
        {
          "id": "nn-headliner",
          "title": "Nashville North Country Headliner",
          "time": "8:30 PM \u2013 11:00 PM",
          "category": "Main Events \u2022 Music",
          "fee": "Free with Park Admission (18+)",
          "description": "Chart-topping country performers live on the legendary Nashville North stage."
        },
        {
          "id": "nn-nightshift",
          "title": "Nightshift Late-Night Party",
          "time": "11:00 PM \u2013 2:00 AM",
          "category": "Music \u2022 Licensed Venues",
          "fee": "Free with Park Admission (18+)",
          "description": "High-energy DJ and country-party mashups until 2:00 AM."
        }
      ],
      "details": {
        "accessibility": "Ground-level tent access and accessible washrooms nearby.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "Original Stampede country party tent. 18+ after 8:00 PM."
      }
    },
    {
      "id": "bmo-kids-zone",
      "title": "BMO Kids' Zone",
      "lat": 51.036744,
      "lng": -114.050736,
      "x": 56.913,
      "y": 44.196,
      "placeTypes": [],
      "categories": [
        "For Kids"
      ],
      "pinKind": "attraction",
      "description": "Located on Stampede Park (For Kids).",
      "image": "",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "10:30 AM \u2013 8:00 PM"
        }
      ],
      "events": [
        {
          "id": "kids-zone-play",
          "title": "Crafts, Face Painting & Family Stage",
          "time": "11:00 AM \u2013 7:00 PM",
          "category": "For Kids",
          "fee": "Free with Park Admission",
          "description": "Shaded interactive play area, games, and entertainment designed for younger guests."
        }
      ],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "For Kids"
      }
    },
    {
      "id": "bmo-centre",
      "title": "BMO Centre",
      "lat": 51.037751,
      "lng": -114.055531,
      "x": 44.309,
      "y": 38.467,
      "placeTypes": [
        "Venue"
      ],
      "categories": [
        "Music",
        "Food & Drinks",
        "Shows",
        "Shopping",
        "Arts & Culture"
      ],
      "pinKind": "venue",
      "description": "Located on Stampede Park (Music, Food & Drinks, Shows, Shopping, Arts & Culture).",
      "image": "https://cdn.craft.cloud/284c7dbf-9389-4754-b7ea-50312329b835/assets/contentful/Image___1.jpg?fit=cover&format=webp&width=410&s=Ev1FYvq1kOHppQnIf2tCucSTM-6qp4gnmtOzjcs4LNA",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "10:00 AM \u2013 10:00 PM"
        }
      ],
      "events": [
        {
          "id": "bmo-fleurs",
          "title": "Fleurs de Villes Floral Exhibition",
          "time": "10:00 AM \u2013 10:00 PM",
          "category": "Arts & Culture",
          "fee": "Free with Park Admission",
          "description": "Fresh floral couture installations sculpted by Calgary floral artists."
        },
        {
          "id": "bmo-market",
          "title": "The Market & BMO Community Square",
          "time": "10:00 AM \u2013 10:00 PM",
          "category": "Shopping \u2022 For Kids",
          "fee": "Free with Park Admission",
          "description": "Over 150 artisan shops, family activations, and indoor air-conditioned lounging."
        },
        {
          "id": "magic-show",
          "title": "Stage of Wonders: Circus & Magic Show",
          "time": "12:00 PM, 3:00 PM, 6:00 PM",
          "category": "Shows \u2022 For Kids",
          "fee": "Free with Park Admission",
          "description": "All-Canadian theatrical circus and illusion show in Hall D.",
          "scheduleEventId": "magic-show"
        }
      ],
      "details": {
        "accessibility": "Full elevator/escalator access, mothers' rooms, lockers, and AC.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "Indoor market, Stage of Wonders, Fleurs de Villes, Western Oasis, and Wine Garden."
      }
    },
    {
      "id": "family-squeezed-lemonade",
      "title": "Family Squeezed Lemonade",
      "lat": 51.036532,
      "lng": -114.052675,
      "x": 51.817,
      "y": 45.404,
      "placeTypes": [
        "New Foods"
      ],
      "categories": [
        "New Foods"
      ],
      "pinKind": "new-food",
      "description": "Location: Family Squeezed Lemonade - Booth #2017\nLava Flow Lemonade: Dive into a wave of island flavour with a Lava Flow Lemonade, a refreshing, fruity twist on classic lemonade. Bursting with zesty fresh-squeezed lemons, this tropical treat swirls together coconut, juicy pineapple, smooth mango, and a cherry on top for that bold lava-like burst of colour and flavour. Each sip is like sipping a beach day; sunny, happy, and unforgettable.",
      "image": "https://cdn.craft.cloud/284c7dbf-9389-4754-b7ea-50312329b835/assets/contentful/Lava_Flow_2.png_2025-06-18-021611_fsis.png?fit=cover&format=webp&width=410&s=XC9Bm5emFoLJyofWH06iXWBmbIn3acN65xgXiFBJwNM",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "11:00 AM \u2013 11:00 PM"
        }
      ],
      "events": [
        {
          "id": "family-squeezed-lemonade-special",
          "title": "Featured Item: Family Squeezed Lemonade",
          "time": "11:00 AM \u2013 11:00 PM",
          "category": "Food & Drinks \u2022 New Foods",
          "fee": "Menu pricing",
          "description": "Location: Family Squeezed Lemonade - Booth #2017"
        }
      ],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "New Foods"
      }
    },
    {
      "id": "family-squeezed-lemonade-2",
      "title": "Family Squeezed Lemonade",
      "lat": 51.036966,
      "lng": -114.056564,
      "x": 41.594,
      "y": 42.931,
      "placeTypes": [
        "New Foods"
      ],
      "categories": [
        "New Foods"
      ],
      "pinKind": "new-food",
      "description": "Location: Family Squeezed Lemonade - Booth #2017\nLava Flow Lemonade: Dive into a wave of island flavour with a Lava Flow Lemonade, a refreshing, fruity twist on classic lemonade. Bursting with zesty fresh-squeezed lemons, this tropical treat swirls together coconut, juicy pineapple, smooth mango, and a cherry on top for that bold lava-like burst of colour and flavour. Each sip is like sipping a beach day; sunny, happy, and unforgettable.",
      "image": "https://cdn.craft.cloud/284c7dbf-9389-4754-b7ea-50312329b835/assets/contentful/Lava_Flow_2.png_2025-06-18-021611_fsis.png?fit=cover&format=webp&width=410&s=XC9Bm5emFoLJyofWH06iXWBmbIn3acN65xgXiFBJwNM",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "11:00 AM \u2013 11:00 PM"
        }
      ],
      "events": [
        {
          "id": "family-squeezed-lemonade-2-special",
          "title": "Featured Item: Family Squeezed Lemonade",
          "time": "11:00 AM \u2013 11:00 PM",
          "category": "Food & Drinks \u2022 New Foods",
          "fee": "Menu pricing",
          "description": "Location: Family Squeezed Lemonade - Booth #2017"
        }
      ],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "New Foods"
      }
    },
    {
      "id": "mr-pickle",
      "title": "Mr. Pickle",
      "lat": 51.035789,
      "lng": -114.055717,
      "x": 43.82,
      "y": 49.634,
      "placeTypes": [
        "New Foods"
      ],
      "categories": [
        "New Foods"
      ],
      "pinKind": "new-food",
      "description": "Mr Pickle - Booth #5001\nSpicy Pickle Fries: Hand-cut, fresh, and full of flavour! These crispy fries are brined to perfection, then seasoned with a bold blend of spices that\u2019ll keep you coming back for more. Each fry is packed with a tangy kick from the pickling process and a spicy punch that\u2019s perfectly balanced for maximum fun.",
      "image": "https://cdn.craft.cloud/284c7dbf-9389-4754-b7ea-50312329b835/assets/contentful/Spicy-Pickle-French-Fries-Plated.jpg?fit=cover&format=webp&width=410&s=tMM256tE7TCJrW47TlXni2GrjYT06uafaPmFPIxGgFQ",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "11:00 AM \u2013 11:00 PM"
        }
      ],
      "events": [
        {
          "id": "mr-pickle-special",
          "title": "Featured Item: Mr. Pickle",
          "time": "11:00 AM \u2013 11:00 PM",
          "category": "Food & Drinks \u2022 New Foods",
          "fee": "Menu pricing",
          "description": "Mr Pickle - Booth #5001"
        }
      ],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "New Foods"
      }
    },
    {
      "id": "wow-stage",
      "title": "WOW Stage",
      "lat": 51.039719,
      "lng": -114.055914,
      "x": 43.302,
      "y": 27.265,
      "placeTypes": [
        "Venue"
      ],
      "categories": [
        "Music",
        "Indigenous Culture"
      ],
      "pinKind": "stage",
      "description": "Located on Stampede Park (Music, Indigenous Culture).",
      "image": "https://cdn.craft.cloud/284c7dbf-9389-4754-b7ea-50312329b835/assets/contentful/MicrosoftTeams-image__30_.png.png?fit=cover&format=webp&width=410&s=_bQ2K9F_0C1PMfGUit6r7UYEqx4YWG9IjgmLvUbFjpA",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "11:30 AM \u2013 8:30 PM"
        }
      ],
      "events": [
        {
          "id": "wow-acoustic",
          "title": "Window on the West Acoustic Sessions",
          "time": "12:30 PM, 2:30 PM, 5:00 PM",
          "category": "Music",
          "fee": "Free with Park Admission",
          "description": "Intimate live folk, roots, and country performances in Western Oasis."
        },
        {
          "id": "wow-indigenous",
          "title": "Indigenous Cultural Spotlight",
          "time": "6:30 PM \u2013 8:00 PM",
          "category": "Indigenous Culture \u2022 Music",
          "fee": "Free with Park Admission",
          "description": "Contemporary and traditional Indigenous performers sharing songs and stories."
        }
      ],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "Music, Indigenous Culture"
      }
    },
    {
      "id": "the-range-food-hall",
      "title": "The Range Food Hall",
      "lat": 51.036263,
      "lng": -114.058052,
      "x": 37.683,
      "y": 46.932,
      "placeTypes": [
        "Venue"
      ],
      "categories": [
        "Food & Drinks",
        "Shopping"
      ],
      "pinKind": "food",
      "description": "Located on Stampede Park (Food & Drinks, Shopping).",
      "image": "https://cdn.craft.cloud/284c7dbf-9389-4754-b7ea-50312329b835/assets/contentful/MicrosoftTeams-image__33___1.jpg?fit=cover&format=webp&width=410&s=avbgRW1SBApFdVcCE_HsKdUHasZOPVYwmDUoVOIpXqw",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "11:00 AM \u2013 11:00 PM"
        }
      ],
      "events": [
        {
          "id": "range-dining",
          "title": "Roadhouse Dining & Local Food Vendors",
          "time": "11:00 AM \u2013 11:00 PM",
          "category": "Food & Drinks",
          "fee": "Menu pricing",
          "description": "Rotating local culinary concepts, Bar Nineteen Twelve cocktails, and shaded indoor seating."
        }
      ],
      "details": {
        "accessibility": "Indoor air-conditioned seating inside The Big Four building.",
        "entryGate": "Victoria Park Entry",
        "highlights": "Curated local eats, smoky BBQ, craft beers, and seating away from the sun."
      }
    },
    {
      "id": "the-big-four-roadhouse",
      "title": "The Big Four Roadhouse",
      "lat": 51.036263,
      "lng": -114.058052,
      "x": 37.683,
      "y": 46.932,
      "placeTypes": [
        "Venue"
      ],
      "categories": [
        "Music",
        "Licensed Venues",
        "Main Events",
        "Food & Drinks",
        "Shows",
        "Corporate Hosting"
      ],
      "pinKind": "stage",
      "description": "Catch some amazing artists and enjoy this unique destination on Stampede Park that offers good food, quality drinks and awesome music \u2013 all under one roof!",
      "image": "https://cdn.craft.cloud/284c7dbf-9389-4754-b7ea-50312329b835/assets/contentful/52233366497_c1ecfb630c_k.jpg.jpg?fit=cover&format=webp&width=410&s=Ozq2p6206lYd4889TJy-dlkLwQLJAeoXG4ikcOTX4qk",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "11:00 AM \u2013 1:00 AM"
        }
      ],
      "events": [
        {
          "id": "big4-arcade",
          "title": "8-Bit Roundup: Classic Arcade & Pinball",
          "time": "11:00 AM \u2013 11:00 PM",
          "category": "Entertainment \u2022 For Kids",
          "fee": "Free with Park Admission",
          "description": "Retro arcade cabinets, pinball machines, and casual indoor hangout space."
        },
        {
          "id": "big4-bulls",
          "title": "Banded Peak Battle of the Bulls",
          "time": "5:00 PM \u2013 7:00 PM",
          "category": "Shows \u2022 Entertainment",
          "fee": "Free with Park Admission",
          "description": "Mechanical bull challenges, Western hospitality, and patio games."
        },
        {
          "id": "big4-budlight",
          "title": "Bud Light Stage Live Concert",
          "time": "8:00 PM \u2013 11:30 PM",
          "category": "Main Events \u2022 Music",
          "fee": "Free with Park Admission",
          "description": "Live rock, country, and pop headliners inside The Big Four Roadhouse."
        }
      ],
      "details": {
        "accessibility": "Street-level entry, indoor air-conditioned seating, and accessible restrooms.",
        "entryGate": "Victoria Park Entry",
        "highlights": "Indoor live concerts, craft drinks, Battle of the Bulls, and 8-Bit Roundup arcade."
      }
    },
    {
      "id": "arepas-ranch",
      "title": "Arepas Ranch",
      "lat": 51.034506,
      "lng": -114.056352,
      "x": 42.151,
      "y": 56.93,
      "placeTypes": [
        "New Foods"
      ],
      "categories": [
        "New Foods"
      ],
      "pinKind": "new-food",
      "description": "Arepas Ranch - Booth #3007\nSassy Puerquita: A delicious stuffed arepa with juicy pulled pork, paired with a refreshing coleslaw mango salad, topped with crispy chicharr\u00f3n bits, and drizzled with our irresistible passion fruit spicy sauce. A bold touch, a perfect combination, and the unique signature of Arepas Ranch. Try it and let the flavours win you over!!!",
      "image": "https://cdn.craft.cloud/284c7dbf-9389-4754-b7ea-50312329b835/assets/contentful/Untitled-design.png?fit=cover&format=webp&width=410&s=k1UxucZ_NtOqZPY0sXDDGaIom5I5vHJuaDSy5-xqCWE",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "11:00 AM \u2013 11:00 PM"
        }
      ],
      "events": [
        {
          "id": "arepas-ranch-special",
          "title": "Featured Item: Arepas Ranch",
          "time": "11:00 AM \u2013 11:00 PM",
          "category": "Food & Drinks \u2022 New Foods",
          "fee": "Menu pricing",
          "description": "Arepas Ranch - Booth #3007"
        }
      ],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "New Foods"
      }
    },
    {
      "id": "hot-roasted-corn",
      "title": "Hot Roasted Corn",
      "lat": 51.03674,
      "lng": -114.056873,
      "x": 40.781,
      "y": 44.223,
      "placeTypes": [
        "New Foods"
      ],
      "categories": [
        "New Foods"
      ],
      "pinKind": "new-food",
      "description": "Location: Hot Roasted Corn - Booth#2041\nPurple Ube Sesame Street Corn: Gallop over to the corn roast! As if fusion couldn't get any more fusion, how about a purple ube sesame street corn? Roasted on the cob at 500 degrees, smothered hot in a cool purple ube mayo, garnished with hand chopped chives, Tajin spice, and black and white sesame seeds! Where hot meets cool and sweet meets spice!",
      "image": "https://cdn.craft.cloud/284c7dbf-9389-4754-b7ea-50312329b835/assets/contentful/Ube-1-2.png-1.png?fit=cover&format=webp&width=410&s=um3QFBZ0XiE4TLD6QuginSL-iQCbwZcV_IkXxn_6onk",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "11:00 AM \u2013 11:00 PM"
        }
      ],
      "events": [
        {
          "id": "hot-roasted-corn-special",
          "title": "Featured Item: Hot Roasted Corn",
          "time": "11:00 AM \u2013 11:00 PM",
          "category": "Food & Drinks \u2022 New Foods",
          "fee": "Menu pricing",
          "description": "Location: Hot Roasted Corn - Booth#2041"
        }
      ],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "New Foods"
      }
    },
    {
      "id": "the-dumpling-hero",
      "title": "The Dumpling Hero",
      "lat": 51.036101,
      "lng": -114.055669,
      "x": 43.946,
      "y": 47.859,
      "placeTypes": [
        "New Foods"
      ],
      "categories": [
        "New Foods"
      ],
      "pinKind": "new-food",
      "description": "Location: The Dumpling Hero - Booth #2103\nSpam-pede Bao: Inspired by a traditional Hawaiian snack filled with savoury spam, juicy garlic shrimp, sweet pineapple, fresh cucumbers, seaweed and drizzled with teriyaki sauce.\nCowboy Bao: East meets west with fried thick cut honey glazed bacon, sliced pickles and buffalo ranch dressing in our fluffy steamed bao.",
      "image": "https://cdn.craft.cloud/284c7dbf-9389-4754-b7ea-50312329b835/assets/contentful/photo-output-1.jpeg?fit=cover&format=webp&width=410&s=QMAEmSvLKaU1KDjpE_Vi17KYmTcSGbd9VBeegXpmsX0",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "11:00 AM \u2013 11:00 PM"
        }
      ],
      "events": [
        {
          "id": "the-dumpling-hero-special",
          "title": "Featured Item: The Dumpling Hero",
          "time": "11:00 AM \u2013 11:00 PM",
          "category": "Food & Drinks \u2022 New Foods",
          "fee": "Menu pricing",
          "description": "Location: The Dumpling Hero - Booth #2103"
        }
      ],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "New Foods"
      }
    },
    {
      "id": "cin-city-donuts-lemon-heaven-beverages",
      "title": "Cin City Donuts & Lemon Heaven Beverages",
      "lat": 51.036473,
      "lng": -114.056176,
      "x": 42.614,
      "y": 45.74,
      "placeTypes": [
        "New Foods"
      ],
      "categories": [
        "New Foods"
      ],
      "pinKind": "new-food",
      "description": "Cin City Donuts & Lemon Heaven Beverages - Booth #2108 \nSour Rainbow Crunch Mini Donuts: Get ready for a flavour explosion with our Sour Rainbow Crunch Mini Donuts! These little bites of happiness are coated in a sweet, sugary glaze and topped with vibrant freeze-dried sour Skittles dust for the ultimate tangy crunch in every bite! Bursting with fun colours and unbeatable flavour, these mini donuts are the perfect treat to make your day at the Stampede unforgettable! Don\u2019t miss out, grab yours now and taste the magic!",
      "image": "https://cdn.craft.cloud/284c7dbf-9389-4754-b7ea-50312329b835/assets/contentful/Sour-Rainbow-Crunch-Mini-Donuts-Freeze-Dried-Skittles-Pic-1.jpg?fit=cover&format=webp&width=410&s=JqG1Svs6C43KMmsyiukRAUzYQqD5SM4jHYlKawodeCk",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "11:00 AM \u2013 11:00 PM"
        }
      ],
      "events": [
        {
          "id": "cin-city-donuts-lemon-heaven-beverages-special",
          "title": "Featured Item: Cin City Donuts & Lemon Heaven Beverages",
          "time": "11:00 AM \u2013 11:00 PM",
          "category": "Food & Drinks \u2022 New Foods",
          "fee": "Menu pricing",
          "description": "Cin City Donuts & Lemon Heaven Beverages - Booth #2108 "
        }
      ],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "New Foods"
      }
    },
    {
      "id": "chicky-s-chicken",
      "title": "Chicky's Chicken",
      "lat": 51.036857,
      "lng": -114.054362,
      "x": 47.383,
      "y": 43.554,
      "placeTypes": [
        "New Foods"
      ],
      "categories": [
        "New Foods"
      ],
      "pinKind": "new-food",
      "description": "Chickys Chicken - Booth #2062\nPB&Jammin\u2019 Chicken: PB&J just grew up and chose violence. Grape jelly-glazed crispy chicken, hit with that savoury peanut satay drip, served in a waffle cone. Sweet, salty, wild.",
      "image": "https://cdn.craft.cloud/284c7dbf-9389-4754-b7ea-50312329b835/assets/contentful/57A99A99-BD3B-40F0-B153-C57241CF548C.jpg?fit=cover&format=webp&width=410&s=8GBeo6m6JNR-8UbZOcoFl21AJGY7Q4zymgZjsdJLq6E",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "11:00 AM \u2013 11:00 PM"
        }
      ],
      "events": [
        {
          "id": "chicky-s-chicken-special",
          "title": "Featured Item: Chicky's Chicken",
          "time": "11:00 AM \u2013 11:00 PM",
          "category": "Food & Drinks \u2022 New Foods",
          "fee": "Menu pricing",
          "description": "Chickys Chicken - Booth #2062"
        }
      ],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "New Foods"
      }
    },
    {
      "id": "waffle-wagon",
      "title": "Waffle Wagon",
      "lat": 51.036858,
      "lng": -114.056494,
      "x": 41.778,
      "y": 43.547,
      "placeTypes": [
        "New Foods"
      ],
      "categories": [
        "New Foods"
      ],
      "pinKind": "new-food",
      "description": "Location: Waffle Wagon - Booth #2047\nWaffle Pops: Each waffle is dipped in smooth, rich chocolate and coated in your choice of crunchy smarties, colorful sprinkles, or crushed cookies for a perfect mix of texture and flavor.",
      "image": "https://cdn.craft.cloud/284c7dbf-9389-4754-b7ea-50312329b835/assets/contentful/IMG_9668.jpeg?fit=cover&format=webp&width=410&s=HK8pjsIB6ml21aiuFIyo93uaxwrhw3OHzAW7OAWw-U4",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "11:00 AM \u2013 11:00 PM"
        }
      ],
      "events": [
        {
          "id": "waffle-wagon-special",
          "title": "Featured Item: Waffle Wagon",
          "time": "11:00 AM \u2013 11:00 PM",
          "category": "Food & Drinks \u2022 New Foods",
          "fee": "Menu pricing",
          "description": "Location: Waffle Wagon - Booth #2047"
        }
      ],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "New Foods"
      }
    },
    {
      "id": "family-squeezed-lemonade-3",
      "title": "Family Squeezed Lemonade",
      "lat": 51.03697,
      "lng": -114.057012,
      "x": 40.417,
      "y": 42.91,
      "placeTypes": [
        "New Foods"
      ],
      "categories": [
        "New Foods"
      ],
      "pinKind": "new-food",
      "description": "Location: Family Squeezed Lemonade - Booth #2000\nCrocodile-Aid Buckets: Swampy, sweet & totally wild: Step into the swamp with this over-the-top adventure straight from the heart of the bayou. Crocodile-Aid bucket is a jumbo-sized swampy sensation\u2014filled to the brim with ice-cold sweet tea mojito lemonade, bursting boba pearls, and swimming with chewy frogs and worms. Served in a clear bucket with a giant alligator, this drink is part refreshment, part candy treasure hunt, and full-on fun.\n\nLava Flow Lemonade: Dive into a wave of island flavour with a Lava Flow Lemonade, a refreshing, fruity twist on classic lemonade. Bursting with zesty fresh-squeezed lemons, this tropical treat swirls together coconut, juicy pineapple, smooth mango, and a cherry on top for that bold lava-like burst of colour and flavour. Each sip is like sipping a beach day; sunny, happy, and unforgettable.",
      "image": "https://cdn.craft.cloud/284c7dbf-9389-4754-b7ea-50312329b835/assets/contentful/Crocodile-2.jpg?fit=cover&format=webp&width=410&s=PUXx_YzW3s1VGsW73eb3vGKqJfZmMUhIiyFCkdX67a4",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "11:00 AM \u2013 11:00 PM"
        }
      ],
      "events": [
        {
          "id": "family-squeezed-lemonade-3-special",
          "title": "Featured Item: Family Squeezed Lemonade",
          "time": "11:00 AM \u2013 11:00 PM",
          "category": "Food & Drinks \u2022 New Foods",
          "fee": "Menu pricing",
          "description": "Location: Family Squeezed Lemonade - Booth #2000"
        }
      ],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "New Foods"
      }
    },
    {
      "id": "ogopogo-mini-donuts",
      "title": "Ogopogo Mini Donuts",
      "lat": 51.036972,
      "lng": -114.055402,
      "x": 44.648,
      "y": 42.901,
      "placeTypes": [
        "New Foods"
      ],
      "categories": [
        "New Foods"
      ],
      "pinKind": "new-food",
      "description": "Location: Ogopogo Mini Donuts - Booth #2027 \nOgopogo Creme Caramel Mini Donuts: A dozen warm mini donuts topped with vanilla custard, decadent caramel and rock sugar come together to create this classic favourite!",
      "image": "https://cdn.craft.cloud/284c7dbf-9389-4754-b7ea-50312329b835/assets/contentful/2025-Creme-Caramel.jpg?fit=cover&format=webp&width=410&s=iGDSGIaUXUhAsRoWvqsZ0bEPBpGqX1E5yaa-pT7Wyto",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "11:00 AM \u2013 11:00 PM"
        }
      ],
      "events": [
        {
          "id": "ogopogo-mini-donuts-special",
          "title": "Featured Item: Ogopogo Mini Donuts",
          "time": "11:00 AM \u2013 11:00 PM",
          "category": "Food & Drinks \u2022 New Foods",
          "fee": "Menu pricing",
          "description": "Location: Ogopogo Mini Donuts - Booth #2027 "
        }
      ],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "New Foods"
      }
    },
    {
      "id": "cravings-kettle-corn",
      "title": "Cravings Kettle Corn",
      "lat": 51.036847,
      "lng": -114.056287,
      "x": 42.321,
      "y": 43.611,
      "placeTypes": [
        "New Foods"
      ],
      "categories": [
        "New Foods"
      ],
      "pinKind": "new-food",
      "description": "Location: Cravings Kettle Corn - Booth #2049\nCalgary Mix Popcorn: A take on the traditional Chicago Mix but keeping it Canadian with a little spice! Maple caramel popcorn and Nashville hot cheese popcorn",
      "image": "https://cdn.craft.cloud/284c7dbf-9389-4754-b7ea-50312329b835/assets/contentful/calgary-mix.jpg?fit=cover&format=webp&width=410&s=Krh3W4GmXv0amktAcF9y7AVkO8kmnhyN15tRE3bcIMw",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "11:00 AM \u2013 11:00 PM"
        }
      ],
      "events": [
        {
          "id": "cravings-kettle-corn-special",
          "title": "Featured Item: Cravings Kettle Corn",
          "time": "11:00 AM \u2013 11:00 PM",
          "category": "Food & Drinks \u2022 New Foods",
          "fee": "Menu pricing",
          "description": "Location: Cravings Kettle Corn - Booth #2049"
        }
      ],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "New Foods"
      }
    },
    {
      "id": "mumbai-bites",
      "title": "Mumbai Bites",
      "lat": 51.036862,
      "lng": -114.055027,
      "x": 45.636,
      "y": 43.526,
      "placeTypes": [
        "New Foods"
      ],
      "categories": [
        "New Foods"
      ],
      "pinKind": "new-food",
      "description": "Location: Mumbai Bites - Booth#2058\nChow-Boy Bao: Soft, pillowy bao filled with slow-simmered spiced ground beef, chicken or soy, crispy fried noodles, and a sweet-heat mango salsa. The perfect balance of crunch and flavour in every bite.",
      "image": "https://cdn.craft.cloud/284c7dbf-9389-4754-b7ea-50312329b835/assets/contentful/photo-output.jpeg.png?fit=cover&format=webp&width=410&s=jQdD_NTE8_oBFbjEJlcxRViu9R6Ow5c4UZa8QyFRBis",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "11:00 AM \u2013 11:00 PM"
        }
      ],
      "events": [
        {
          "id": "mumbai-bites-special",
          "title": "Featured Item: Mumbai Bites",
          "time": "11:00 AM \u2013 11:00 PM",
          "category": "Food & Drinks \u2022 New Foods",
          "fee": "Menu pricing",
          "description": "Location: Mumbai Bites - Booth#2058"
        }
      ],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "New Foods"
      }
    },
    {
      "id": "mr-pickle-2",
      "title": "Mr. Pickle",
      "lat": 51.036824,
      "lng": -114.056691,
      "x": 41.261,
      "y": 43.743,
      "placeTypes": [
        "New Foods"
      ],
      "categories": [
        "New Foods"
      ],
      "pinKind": "new-food",
      "description": "Location: Mr. Pickle - Booth #2074\nSpicy Pickle Fries: Hand-cut, fresh, and full of flavour! These crispy fries are brined to perfection, then seasoned with a bold blend of spices that\u2019ll keep you coming back for more. Each fry is packed with a tangy kick from the pickling process and a spicy punch that\u2019s perfectly balanced for maximum fun.",
      "image": "https://cdn.craft.cloud/284c7dbf-9389-4754-b7ea-50312329b835/assets/contentful/Spicy-Pickle-French-Fries-Plated.jpg?fit=cover&format=webp&width=410&s=tMM256tE7TCJrW47TlXni2GrjYT06uafaPmFPIxGgFQ",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "11:00 AM \u2013 11:00 PM"
        }
      ],
      "events": [
        {
          "id": "mr-pickle-2-special",
          "title": "Featured Item: Mr. Pickle",
          "time": "11:00 AM \u2013 11:00 PM",
          "category": "Food & Drinks \u2022 New Foods",
          "fee": "Menu pricing",
          "description": "Location: Mr. Pickle - Booth #2074"
        }
      ],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "New Foods"
      }
    },
    {
      "id": "pizza-73",
      "title": "Pizza 73",
      "lat": 51.034646,
      "lng": -114.055885,
      "x": 43.378,
      "y": 56.134,
      "placeTypes": [
        "New Foods"
      ],
      "categories": [
        "New Foods"
      ],
      "pinKind": "new-food",
      "description": "Pizza 73 - Celebrating 40 Years In Alberta - Booth #3009\nDoritos Fried Pizza Slice On A Stick: A classic cheese slice gets halved, dipped in pancake batter, rolled in crushed Doritos, deep fried to crispy perfection, and skewered for easy handling. Finish it off with your choice of bold sauce drizzles, peppercorn ranch, buffalo & ranch, or smokey Texas BBQ & ranch, for a flavour explosion worthy of the wild west.",
      "image": "https://cdn.craft.cloud/284c7dbf-9389-4754-b7ea-50312329b835/assets/contentful/Stampede-Fried-Slices.jpg?fit=cover&format=webp&width=410&s=2o5sTwTUTY8VSz3u_LSWwbZtqn4e2TKEv_f_K9BFs78",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "11:00 AM \u2013 11:00 PM"
        }
      ],
      "events": [
        {
          "id": "pizza-73-special",
          "title": "Featured Item: Pizza 73",
          "time": "11:00 AM \u2013 11:00 PM",
          "category": "Food & Drinks \u2022 New Foods",
          "fee": "Menu pricing",
          "description": "Pizza 73 - Celebrating 40 Years In Alberta - Booth #3009"
        }
      ],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "New Foods"
      }
    },
    {
      "id": "so-cute-ice-cream",
      "title": "So Cute Ice Cream",
      "lat": 51.035883,
      "lng": -114.057506,
      "x": 39.118,
      "y": 49.099,
      "placeTypes": [
        "New Foods"
      ],
      "categories": [
        "New Foods"
      ],
      "pinKind": "new-food",
      "description": "Location: So Cute Ice Cream - Booth #2043\nSpicy Coconut Avocado Ice Cream: The viral silky smooth summer treat with a subtle kick has finally landed at Stampede park! Where coconut and avocado flavours freeze perfectly together with Tajin spice shaped into an avocado! This summer treat is as beautiful as it is delicious, inside and out!",
      "image": "https://cdn.craft.cloud/284c7dbf-9389-4754-b7ea-50312329b835/assets/contentful/IMG_2899-1-1.png_2025-06-18-015040_clbq.png?fit=cover&format=webp&width=410&s=oZJN6Hy0TKBLvZHuc8rGdkCdRGvkJH-h63xfiTyO3Hc",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "11:00 AM \u2013 11:00 PM"
        }
      ],
      "events": [
        {
          "id": "so-cute-ice-cream-special",
          "title": "Featured Item: So Cute Ice Cream",
          "time": "11:00 AM \u2013 11:00 PM",
          "category": "Food & Drinks \u2022 New Foods",
          "fee": "Menu pricing",
          "description": "Location: So Cute Ice Cream - Booth #2043"
        }
      ],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "New Foods"
      }
    },
    {
      "id": "twisted-pickles",
      "title": "Twisted Pickles",
      "lat": 51.037139,
      "lng": -114.054014,
      "x": 48.296,
      "y": 41.949,
      "placeTypes": [
        "New Foods"
      ],
      "categories": [
        "New Foods"
      ],
      "pinKind": "new-food",
      "description": "Location: Twisted Pickles - Booth #1003\nFreaky Tzatziki Twisted Pickle: Meet the Freaky Tzatziki Twisted Pickle, where the cool, creamy magic of tzatziki collides headfirst with a bold, battered pickle crunch. It\u2019s fresh, it\u2019s tangy, and it\u2019s got just the right amount of what the heck did I just taste?!",
      "image": "https://cdn.craft.cloud/284c7dbf-9389-4754-b7ea-50312329b835/assets/contentful/freaky_tzatziki_twisted_pickle.JPG.png?fit=cover&format=webp&width=410&s=aH3S2R7XrMXS-_rQR5r7vkcKUl3hkR9yBOJ7c3VWCig",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "11:00 AM \u2013 11:00 PM"
        }
      ],
      "events": [
        {
          "id": "twisted-pickles-special",
          "title": "Featured Item: Twisted Pickles",
          "time": "11:00 AM \u2013 11:00 PM",
          "category": "Food & Drinks \u2022 New Foods",
          "fee": "Menu pricing",
          "description": "Location: Twisted Pickles - Booth #1003"
        }
      ],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "New Foods"
      }
    },
    {
      "id": "funnel-cakes",
      "title": "Funnel Cakes",
      "lat": 51.036076,
      "lng": -114.055904,
      "x": 43.329,
      "y": 48.002,
      "placeTypes": [
        "New Foods"
      ],
      "categories": [
        "New Foods"
      ],
      "pinKind": "new-food",
      "description": "Location: Funnel Cakes - Booth #2100\nDeep Fried Cinnamon Buns: These soft, gooey cinnamon buns are deep-fried to a golden crisp, then dusted with icing sugar and drizzled with rich caramel sauce. It\u2019s a warm, sticky, and oh-so-delicious treat that\u2019s perfect for satisfying your Stampede dessert cravings.\n\nDubai Chocolate Funnel Cake: Satisfy your sweet tooth with the Dubai Chocolate Funnel Cake! This golden, crispy funnel cake is drizzled with rich, velvety chocolate sauce and sprinkled with crushed pistachios for a nutty crunch. Topped with a dollop of whipped cream, it\u2019s a decadent treat inspired by the viral Dubai chocolate trend\u2014perfect for a sweet Stampede indulgence!",
      "image": "https://cdn.craft.cloud/284c7dbf-9389-4754-b7ea-50312329b835/assets/contentful/Dubai-Chocolate-Funnel-Cake.png?fit=cover&format=webp&width=410&s=61yJUU_tydL6WmMdHk2IDkt57A-hxdvznorKE4YYu-0",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "11:00 AM \u2013 11:00 PM"
        }
      ],
      "events": [
        {
          "id": "funnel-cakes-special",
          "title": "Featured Item: Funnel Cakes",
          "time": "11:00 AM \u2013 11:00 PM",
          "category": "Food & Drinks \u2022 New Foods",
          "fee": "Menu pricing",
          "description": "Location: Funnel Cakes - Booth #2100"
        }
      ],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "New Foods"
      }
    },
    {
      "id": "taco-nori",
      "title": "Taco Nori",
      "lat": 51.036794,
      "lng": -114.055507,
      "x": 44.373,
      "y": 43.912,
      "placeTypes": [
        "New Foods"
      ],
      "categories": [
        "New Foods"
      ],
      "pinKind": "new-food",
      "description": "Location: Taco Nori - Booth #2066 \nSpicy Salmon Nori Taco: Everything you find in a sushi roll but in taco form. Our shell is made out of nori (japanese seaweed) deep fried in tempura batter. In the shell you'll find the traditional sushi rice and cucumbers and on top, your choice of fresh fish or other toppings.",
      "image": "https://cdn.craft.cloud/284c7dbf-9389-4754-b7ea-50312329b835/assets/contentful/LTC_0284.jpg.png?fit=cover&format=webp&width=410&s=jkWCn5poCJH8uklDl8qIZ5Q15ZTKLJoUN6OrAwnPS28",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "11:00 AM \u2013 11:00 PM"
        }
      ],
      "events": [
        {
          "id": "taco-nori-special",
          "title": "Featured Item: Taco Nori",
          "time": "11:00 AM \u2013 11:00 PM",
          "category": "Food & Drinks \u2022 New Foods",
          "fee": "Menu pricing",
          "description": "Location: Taco Nori - Booth #2066 "
        }
      ],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "New Foods"
      }
    },
    {
      "id": "wok-this-way",
      "title": "Wok This Way",
      "lat": 51.03685,
      "lng": -114.05562,
      "x": 44.076,
      "y": 43.595,
      "placeTypes": [
        "New Foods"
      ],
      "categories": [
        "New Foods"
      ],
      "pinKind": "new-food",
      "description": "Location: Wok This Way - Booth #2054\nFlamin' Hot OR Cheesy Cheeto Potsticker: Don't miss out on this delicious fusion, the bold, delicious twist your taste buds have been waiting for! These irresistible bites are glazed in a sweet and savoury teriyaki sauce, then coated in your choice of Flamin' Hot Cheetos for a fiery kick! OR go cheesy! Opt for the cheesy Cheetos coating for a creamy crunch. Perfectly crispy on the outside, tender on the inside, these pot stickers deliver a flavour explosion that will leave you craving more.",
      "image": "https://cdn.craft.cloud/284c7dbf-9389-4754-b7ea-50312329b835/assets/contentful/Cheesy_Cheeto_Potstickers_-_pic_2.jpg.png?fit=cover&format=webp&width=410&s=4cTQzHhT6ZofiIQmO2lusw5Qd7TuGBPW5xsX1FrSdaY",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "11:00 AM \u2013 11:00 PM"
        }
      ],
      "events": [
        {
          "id": "wok-this-way-special",
          "title": "Featured Item: Wok This Way",
          "time": "11:00 AM \u2013 11:00 PM",
          "category": "Food & Drinks \u2022 New Foods",
          "fee": "Menu pricing",
          "description": "Location: Wok This Way - Booth #2054"
        }
      ],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "New Foods"
      }
    },
    {
      "id": "drink-a-fruit-concessions-inc",
      "title": "Drink a Fruit, Concessions Inc.",
      "lat": 51.034535,
      "lng": -114.056492,
      "x": 41.785,
      "y": 56.767,
      "placeTypes": [
        "New Foods"
      ],
      "categories": [
        "New Foods"
      ],
      "pinKind": "new-food",
      "description": "Drink a Fruit - Booth #3011\nPickle Burger Watermelon Caesar: This burger tosses the bun and throws a perfectly sauced, wood-fired burger between an XXL giant pickle. Garnished with a custom watermelon pickle relish, red onion, creamy ranch, and fresh dill. Served ONTOP, of freshly blended watermelon juice with a ranch Tajin-spiced rim. Take a bite, take a sip!\nConcessions Inc. - Booth #3011\nPortuguese Tart Pineapple: Spinning off of the most popular Portuguese street food \"Pasteis de nata\" or the Portuguese Tart, this smooth buttery sweet tart soft serve garnished with cinnamon sugar and shortbread served on top of a cool fresh pineapple blend is sure to smash your sweet Stampede cravings!",
      "image": "https://cdn.craft.cloud/284c7dbf-9389-4754-b7ea-50312329b835/assets/contentful/Pickle-Burger-Ceasar-1-1.png?fit=cover&format=webp&width=410&s=4YCHVeJIGb0TCsK2Sq73MBrJJGyggHpOtvRYp3nJ9j4",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "11:00 AM \u2013 11:00 PM"
        }
      ],
      "events": [
        {
          "id": "drink-a-fruit-concessions-inc-special",
          "title": "Featured Item: Drink a Fruit, Concessions Inc.",
          "time": "11:00 AM \u2013 11:00 PM",
          "category": "Food & Drinks \u2022 New Foods",
          "fee": "Menu pricing",
          "description": "Drink a Fruit - Booth #3011"
        }
      ],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "New Foods"
      }
    },
    {
      "id": "empanada-queen",
      "title": "Empanada Queen",
      "lat": 51.036524,
      "lng": -114.057447,
      "x": 39.273,
      "y": 45.451,
      "placeTypes": [
        "New Foods"
      ],
      "categories": [
        "New Foods"
      ],
      "pinKind": "new-food",
      "description": "Location: Empanada Queen - Booth #2038\nSpicy Cowboy Empanada: Take your taste buds on a journey with this mozzarella, bacon, and jalape\u00f1o empanada! The gooey, melty cheese and crispy bacon bring rich, savoury flavours, while the jalape\u00f1os add just the right amount of heat. With every crispy bite, you'll taste the boldness of Stampede spirit, making it the ideal snack between all the action-packed moments.",
      "image": "https://cdn.craft.cloud/284c7dbf-9389-4754-b7ea-50312329b835/assets/contentful/Spc3_.jpg.png?fit=cover&format=webp&width=410&s=qvYzoVPquFXFDKJd81GMqYqUFbqYiUJq_lLoPx2Lapg",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "11:00 AM \u2013 11:00 PM"
        }
      ],
      "events": [
        {
          "id": "empanada-queen-special",
          "title": "Featured Item: Empanada Queen",
          "time": "11:00 AM \u2013 11:00 PM",
          "category": "Food & Drinks \u2022 New Foods",
          "fee": "Menu pricing",
          "description": "Location: Empanada Queen - Booth #2038"
        }
      ],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "New Foods"
      }
    },
    {
      "id": "burgers-wurst",
      "title": "Burgers & Wurst",
      "lat": 51.036632,
      "lng": -114.055505,
      "x": 44.377,
      "y": 44.837,
      "placeTypes": [
        "New Foods"
      ],
      "categories": [
        "New Foods"
      ],
      "pinKind": "new-food",
      "description": "Location: Burgers & Wurst - Booth #2078\nA high quality all beef hot dog made in house and infused with, yes you guessed right, Skittles. Sure to be a favourite with kids of all ages. No preservatives and naturally smoked.",
      "image": "",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "11:00 AM \u2013 11:00 PM"
        }
      ],
      "events": [
        {
          "id": "burgers-wurst-special",
          "title": "Featured Item: Burgers & Wurst",
          "time": "11:00 AM \u2013 11:00 PM",
          "category": "Food & Drinks \u2022 New Foods",
          "fee": "Menu pricing",
          "description": "Location: Burgers & Wurst - Booth #2078"
        }
      ],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "New Foods"
      }
    },
    {
      "id": "family-squeezed-lemonade-lava-flow-lemonade-crocodile-aid-buckets",
      "title": "Family Squeezed Lemonade, Lava Flow Lemonade, Crocodile-Aid Buckets",
      "lat": 51.034452,
      "lng": -114.056526,
      "x": 41.693,
      "y": 57.237,
      "placeTypes": [
        "New Foods"
      ],
      "categories": [
        "New Foods"
      ],
      "pinKind": "new-food",
      "description": "Family Squeezed Lemonade - Booth #3018\n\nLava Flow Lemonade: Dive into a wave of island flavour with a Lava Flow Lemonade, a refreshing, fruity twist on classic lemonade. Bursting with zesty fresh-squeezed lemons, this tropical treat swirls together coconut, juicy pineapple, smooth mango, and a cherry on top for that bold lava-like burst of colour and flavour. Each sip is like sipping a beach day; sunny, happy, and unforgettable.\n\nCrocodile-Aid Buckets: Swampy, sweet & totally wild: Step into the swamp with this over-the-top adventure straight from the heart of the bayou. Crocodile-Aid bucket is a jumbo-sized swampy sensation\u2014filled to the brim with ice-cold sweet tea mojito lemonade, bursting boba pearls, and swimming with chewy frogs and worms. Served in a clear bucket with a giant alligator, this drink is part refreshment, part candy treasure hunt, and full-on fun.",
      "image": "https://cdn.craft.cloud/284c7dbf-9389-4754-b7ea-50312329b835/assets/contentful/Crocodile-2.jpg?fit=cover&format=webp&width=410&s=PUXx_YzW3s1VGsW73eb3vGKqJfZmMUhIiyFCkdX67a4",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "11:00 AM \u2013 11:00 PM"
        }
      ],
      "events": [
        {
          "id": "family-squeezed-lemonade-lava-flow-lemonade-crocodile-aid-buckets-special",
          "title": "Featured Item: Family Squeezed Lemonade, Lava Flow Lemonade, Crocodile-Aid Buckets",
          "time": "11:00 AM \u2013 11:00 PM",
          "category": "Food & Drinks \u2022 New Foods",
          "fee": "Menu pricing",
          "description": "Family Squeezed Lemonade - Booth #3018"
        }
      ],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "New Foods"
      }
    },
    {
      "id": "granny-s-cheesecake",
      "title": "Granny\u2019s Cheesecake",
      "lat": 51.036946,
      "lng": -114.055593,
      "x": 44.147,
      "y": 43.048,
      "placeTypes": [
        "New Foods"
      ],
      "categories": [
        "New Foods"
      ],
      "pinKind": "new-food",
      "description": "Location: Granny\u2019s Cheesecake - Booth #2006\nChocolate Pretzel Caramel Cheesecake: Chocolate dipped cheesecake sprinkled with salted pretzels & coconut shavings drizzled with caramel sauce.",
      "image": "https://cdn.craft.cloud/284c7dbf-9389-4754-b7ea-50312329b835/assets/contentful/IMG_5888.jpeg.png?fit=cover&format=webp&width=410&s=4-TOS8Xg6znRo9Bvj7b8KWdBP8gZ9TEGMdjnMtIUO_I",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "11:00 AM \u2013 11:00 PM"
        }
      ],
      "events": [
        {
          "id": "granny-s-cheesecake-special",
          "title": "Featured Item: Granny\u2019s Cheesecake",
          "time": "11:00 AM \u2013 11:00 PM",
          "category": "Food & Drinks \u2022 New Foods",
          "fee": "Menu pricing",
          "description": "Location: Granny\u2019s Cheesecake - Booth #2006"
        }
      ],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "New Foods"
      }
    },
    {
      "id": "mini-donut-factory",
      "title": "Mini Donut Factory",
      "lat": 51.036759,
      "lng": -114.055027,
      "x": 45.635,
      "y": 44.111,
      "placeTypes": [
        "New Foods"
      ],
      "categories": [
        "New Foods"
      ],
      "pinKind": "new-food",
      "description": "Location: Mini Donut Factory - Booth #2063\nDill Pickle Mini Donuts: These hot, fresh mini donuts are dusted with a tangy pickle-infused sugar and sprinkled with just the right touch of dill. Sweet, salty, and a little bit sour, they\u2019re the ultimate mashup of comfort food and zesty goodness. A must try for the 2025 Calgary Stampede.",
      "image": "https://cdn.craft.cloud/284c7dbf-9389-4754-b7ea-50312329b835/assets/contentful/Dill_Pickle_Mini_Donuts.jpg.png?fit=cover&format=webp&width=410&s=4krhqRWmy0BBk0arKJEBGfHrQp4c9MMOVOtERvnUQw0",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "11:00 AM \u2013 11:00 PM"
        }
      ],
      "events": [
        {
          "id": "mini-donut-factory-special",
          "title": "Featured Item: Mini Donut Factory",
          "time": "11:00 AM \u2013 11:00 PM",
          "category": "Food & Drinks \u2022 New Foods",
          "fee": "Menu pricing",
          "description": "Location: Mini Donut Factory - Booth #2063"
        }
      ],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "New Foods"
      }
    },
    {
      "id": "bow-tie-pizza",
      "title": "Bow Tie Pizza",
      "lat": 51.036854,
      "lng": -114.054645,
      "x": 46.638,
      "y": 43.569,
      "placeTypes": [
        "New Foods"
      ],
      "categories": [
        "New Foods"
      ],
      "pinKind": "new-food",
      "description": "Location: Bow Tie Pizza - Booth #2060\nMaple Bacon Cheesecake:\nWe take our creamy and housemade cheesecake and top it off with real maple syrup and cooked bacon for a sweet and salty unique experience.",
      "image": "https://cdn.craft.cloud/284c7dbf-9389-4754-b7ea-50312329b835/assets/contentful/Bowtie_StampedeCheesecake-1.jpg?fit=cover&format=webp&width=410&s=wJuDcabhgEqGrLwK-wAf481wXYOj_KTL7ESpZMnS-KU",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "11:00 AM \u2013 11:00 PM"
        }
      ],
      "events": [
        {
          "id": "bow-tie-pizza-special",
          "title": "Featured Item: Bow Tie Pizza",
          "time": "11:00 AM \u2013 11:00 PM",
          "category": "Food & Drinks \u2022 New Foods",
          "fee": "Menu pricing",
          "description": "Location: Bow Tie Pizza - Booth #2060"
        }
      ],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "New Foods"
      }
    },
    {
      "id": "super-crunch-tanghulu",
      "title": "Super Crunch Tanghulu",
      "lat": 51.038662,
      "lng": -114.056661,
      "x": 41.339,
      "y": 33.285,
      "placeTypes": [
        "New Foods"
      ],
      "categories": [
        "New Foods"
      ],
      "pinKind": "new-food",
      "description": "Location: Super Crunch Tanghulu - Booth #FM006\nTanghulu Candy Fruits: Tanghulu is a well-known artisanal dessert product among youth, and is very popular in Asia with hundreds of years of history. Super Crunch Tanghulu innovates on the traditional Tanghulu by combining various fruit into a beautiful design. We have featured our unique Tanghulu at over 70 festivals in 2024, with fruits that are crunchy on the outside and juicy on the inside!",
      "image": "https://cdn.craft.cloud/284c7dbf-9389-4754-b7ea-50312329b835/assets/contentful/686A1207.JPG.png?fit=cover&format=webp&width=410&s=UopR3eBg6GKoVkf5xRWfY423XHB_pLy1yORO93HZgzo",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "11:00 AM \u2013 11:00 PM"
        }
      ],
      "events": [
        {
          "id": "super-crunch-tanghulu-special",
          "title": "Featured Item: Super Crunch Tanghulu",
          "time": "11:00 AM \u2013 11:00 PM",
          "category": "Food & Drinks \u2022 New Foods",
          "fee": "Menu pricing",
          "description": "Location: Super Crunch Tanghulu - Booth #FM006"
        }
      ],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "New Foods"
      }
    },
    {
      "id": "international-perogies",
      "title": "International Perogies",
      "lat": 51.036852,
      "lng": -114.055416,
      "x": 44.612,
      "y": 43.585,
      "placeTypes": [
        "New Foods"
      ],
      "categories": [
        "New Foods"
      ],
      "pinKind": "new-food",
      "description": "Location: International Perogies - Booth #2055\nApple Cinnamon Crumble Perogies: Potato and cheddar filled bite sized perogies are dusted with cinnamon sugar, topped with warm apple pie filling and drizzled with a smooth vanilla glaze. A sprinkle of apple crumble and Cinnamon Toast Crunch bits add the perfect snap. Served with a side of sweet cream to dip.",
      "image": "https://cdn.craft.cloud/284c7dbf-9389-4754-b7ea-50312329b835/assets/contentful/Apple.jpg.png?fit=cover&format=webp&width=410&s=n6W4uDK3qEa0zmdX17UwwrHZLN4T653BcxZSSsXhCIM",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "11:00 AM \u2013 11:00 PM"
        }
      ],
      "events": [
        {
          "id": "international-perogies-special",
          "title": "Featured Item: International Perogies",
          "time": "11:00 AM \u2013 11:00 PM",
          "category": "Food & Drinks \u2022 New Foods",
          "fee": "Menu pricing",
          "description": "Location: International Perogies - Booth #2055"
        }
      ],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "New Foods"
      }
    },
    {
      "id": "summerland-soft-serve",
      "title": "Summerland Soft Serve",
      "lat": 51.036962,
      "lng": -114.056432,
      "x": 41.941,
      "y": 42.959,
      "placeTypes": [
        "New Foods"
      ],
      "categories": [
        "New Foods"
      ],
      "pinKind": "new-food",
      "description": "Location: Summerland Soft Serve - Booth #2001\nCowboy Candy Mango Soft Serve: The union of sweet and spicy in each mouthful! Refreshing mango soft serve, rimmed with Tajin (chili/lime) topped with a touch of sweet heat - CANDIED JALAPENOS, otherwise known as COWBOY CANDY!",
      "image": "https://cdn.craft.cloud/284c7dbf-9389-4754-b7ea-50312329b835/assets/contentful/IMG_4101.JPG?fit=cover&format=webp&width=410&s=R3b-8LFCtAtEET0R7GMx11O0WBRnAhrjDFYrL5HdHuo",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "11:00 AM \u2013 11:00 PM"
        }
      ],
      "events": [
        {
          "id": "summerland-soft-serve-special",
          "title": "Featured Item: Summerland Soft Serve",
          "time": "11:00 AM \u2013 11:00 PM",
          "category": "Food & Drinks \u2022 New Foods",
          "fee": "Menu pricing",
          "description": "Location: Summerland Soft Serve - Booth #2001"
        }
      ],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "New Foods"
      }
    },
    {
      "id": "roasted-corn-turkey-lemonade",
      "title": "Roasted Corn/Turkey/Lemonade",
      "lat": 51.035257,
      "lng": -114.05616,
      "x": 42.657,
      "y": 52.66,
      "placeTypes": [
        "New Foods"
      ],
      "categories": [
        "New Foods"
      ],
      "pinKind": "new-food",
      "description": "Location: Roasted Corn/Turkey/Lemonade - Booth #3004\nDubai Chocolate Strawberries: Fresh strawberries drizzled with milk chocolate, kataifi and pistachio cream. Also available chocolate strawberries and crunchy chocolate strawberries.",
      "image": "https://cdn.craft.cloud/284c7dbf-9389-4754-b7ea-50312329b835/assets/contentful/PHOTO-2025-04-14-20-22-06.jpg.png?fit=cover&format=webp&width=410&s=1WQM-4or78xntyJD64hvWewivoAgJ_O79xS190jVPf4",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "11:00 AM \u2013 11:00 PM"
        }
      ],
      "events": [
        {
          "id": "roasted-corn-turkey-lemonade-special",
          "title": "Featured Item: Roasted Corn/Turkey/Lemonade",
          "time": "11:00 AM \u2013 11:00 PM",
          "category": "Food & Drinks \u2022 New Foods",
          "fee": "Menu pricing",
          "description": "Location: Roasted Corn/Turkey/Lemonade - Booth #3004"
        }
      ],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "New Foods"
      }
    },
    {
      "id": "melt-town-grilled-cheese",
      "title": "Melt Town Grilled Cheese",
      "lat": 51.036885,
      "lng": -114.055244,
      "x": 45.063,
      "y": 43.393,
      "placeTypes": [
        "New Foods"
      ],
      "categories": [
        "New Foods"
      ],
      "pinKind": "new-food",
      "description": "Location: Melt Town Grilled Cheese - Booth#2025\nMaple Glazed Donut Grilled Cheese: This delicious twist features a maple glazed donut sliced in half, filled with our ooey gooey four cheese blend and then toasted to perfection. To balance it all off pick from crispy bacon or tender pulled pork to accompany it for the perfect sweet and savoury taste.",
      "image": "https://cdn.craft.cloud/284c7dbf-9389-4754-b7ea-50312329b835/assets/contentful/Maple_Glazed_Donut_.JPG.png?fit=cover&format=webp&width=410&s=d6RSqGlV5cL6StVdRTylgU9MopkNuJHQvnQoDM2iBgU",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "11:00 AM \u2013 11:00 PM"
        }
      ],
      "events": [
        {
          "id": "melt-town-grilled-cheese-special",
          "title": "Featured Item: Melt Town Grilled Cheese",
          "time": "11:00 AM \u2013 11:00 PM",
          "category": "Food & Drinks \u2022 New Foods",
          "fee": "Menu pricing",
          "description": "Location: Melt Town Grilled Cheese - Booth#2025"
        }
      ],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "New Foods"
      }
    },
    {
      "id": "viet-2-go-ltd",
      "title": "Viet 2 Go Ltd",
      "lat": 51.036597,
      "lng": -114.058409,
      "x": 36.744,
      "y": 45.035,
      "placeTypes": [
        "New Foods"
      ],
      "categories": [
        "New Foods"
      ],
      "pinKind": "new-food",
      "description": "Location: Viet 2 Go Ltd - Booth #LB10\nLobster Tornado Roll: Embrace the essence of summer rolls with a contemporary flair and on an easy handheld stick. This dish combines the timeless flavours of lobster with a twist of flavour from our homemade sauce. The result is a delightful taste honouring the classic roots of Vietnamese cuisine, with layers of meat and veggies.",
      "image": "https://cdn.craft.cloud/284c7dbf-9389-4754-b7ea-50312329b835/assets/contentful/IMG_0048.jpeg.png?fit=cover&format=webp&width=410&s=iYhco31OCY8KFNCqiP6nv8IhsjfgETCSDRddTYQrLh4",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "11:00 AM \u2013 11:00 PM"
        }
      ],
      "events": [
        {
          "id": "viet-2-go-ltd-special",
          "title": "Featured Item: Viet 2 Go Ltd",
          "time": "11:00 AM \u2013 11:00 PM",
          "category": "Food & Drinks \u2022 New Foods",
          "fee": "Menu pricing",
          "description": "Location: Viet 2 Go Ltd - Booth #LB10"
        }
      ],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "New Foods"
      }
    },
    {
      "id": "street-dogs",
      "title": "Street Dogs",
      "lat": 51.036597,
      "lng": -114.052119,
      "x": 53.277,
      "y": 45.032,
      "placeTypes": [
        "New Foods"
      ],
      "categories": [
        "New Foods"
      ],
      "pinKind": "new-food",
      "description": "Location: Street Dogs - Booth #2010\nMopane Worm Poutine: Dive into a bold Stampede adventure with Mopane Worms Poutine! This unique twist features crispy, protein-rich mopane worms mixed with creamy cheese curds, all smothered in rich, savoury gravy. It\u2019s daringly delicious!",
      "image": "https://cdn.craft.cloud/284c7dbf-9389-4754-b7ea-50312329b835/assets/contentful/4y837Ckt5iYOWXQejGFdMp-bug_poutine__little_street.png?fit=cover&format=webp&width=410&s=2ri0E5ru7bE_g1N3hL9zsXU6WMTKuil1puGcVnEi6qo",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "11:00 AM \u2013 11:00 PM"
        }
      ],
      "events": [
        {
          "id": "street-dogs-special",
          "title": "Featured Item: Street Dogs",
          "time": "11:00 AM \u2013 11:00 PM",
          "category": "Food & Drinks \u2022 New Foods",
          "fee": "Menu pricing",
          "description": "Location: Street Dogs - Booth #2010"
        }
      ],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "New Foods"
      }
    },
    {
      "id": "saltspring-noodle-bar",
      "title": "SaltSpring Noodle Bar",
      "lat": 51.03687,
      "lng": -114.054816,
      "x": 46.189,
      "y": 43.483,
      "placeTypes": [
        "New Foods"
      ],
      "categories": [
        "New Foods"
      ],
      "pinKind": "new-food",
      "description": "Location: SaltSpring Noodle Bar - Booth #2023\nRamenrito:Cheesy ramen noodles tangled up with juicy chicken and fresh veggies, all hugged by a warm, grilled tortilla. It\u2019s creamy, savoury, and straight-up addictive. One bite and you\u2019re hooked! This ain\u2019t your average burrito.",
      "image": "https://cdn.craft.cloud/284c7dbf-9389-4754-b7ea-50312329b835/assets/contentful/05BB82FC-6083-4081-A65C-F128483E0780.jpg?fit=cover&format=webp&width=410&s=rZk9QaYNEr1pGTG4V_0NeR-x2aT_RoOaSotLn6nGHaM",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "11:00 AM \u2013 11:00 PM"
        }
      ],
      "events": [
        {
          "id": "saltspring-noodle-bar-special",
          "title": "Featured Item: SaltSpring Noodle Bar",
          "time": "11:00 AM \u2013 11:00 PM",
          "category": "Food & Drinks \u2022 New Foods",
          "fee": "Menu pricing",
          "description": "Location: SaltSpring Noodle Bar - Booth #2023"
        }
      ],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "New Foods"
      }
    },
    {
      "id": "the-superbooth",
      "title": "The Superbooth",
      "lat": 51.036607,
      "lng": -114.055338,
      "x": 44.817,
      "y": 44.974,
      "placeTypes": [
        "New Foods"
      ],
      "categories": [
        "New Foods"
      ],
      "pinKind": "new-food",
      "description": "Location: The Superbooth - Booth #2079\nSmoked Tongue on a Stick: Not for the faint of heart! A pork tongue cured & smoked to perfection in our on-site smokehouse. Served with a side of German mustard & Sauerkraut.",
      "image": "",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "11:00 AM \u2013 11:00 PM"
        }
      ],
      "events": [
        {
          "id": "the-superbooth-special",
          "title": "Featured Item: The Superbooth",
          "time": "11:00 AM \u2013 11:00 PM",
          "category": "Food & Drinks \u2022 New Foods",
          "fee": "Menu pricing",
          "description": "Location: The Superbooth - Booth #2079"
        }
      ],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "New Foods"
      }
    },
    {
      "id": "steve-o-s-homestyle-fried-chicken",
      "title": "Steve-o's Homestyle Fried Chicken",
      "lat": 51.036955,
      "lng": -114.054976,
      "x": 45.769,
      "y": 42.996,
      "placeTypes": [
        "New Foods"
      ],
      "categories": [
        "New Foods"
      ],
      "pinKind": "new-food",
      "description": "Location: Steve-o's Homestyle Fried Chicken - Booth #2013\nFruit Loops Chicken Burger: Calgary Stampede's favorite chicken burger and Canada's favourite cereal have come together to create this delicious sweet and savoury master piece of a chicken burger! The bun and chicken are drizzled with strawberry and then rolled in fruit loops.",
      "image": "https://cdn.craft.cloud/284c7dbf-9389-4754-b7ea-50312329b835/assets/contentful/Fruit-Loop-Chicken-Burger.jpg?fit=cover&format=webp&width=410&s=Q6G1cJ2QPV6rdRHUTt6gCshzUWcSFQPyEzWdbmLShb0",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "11:00 AM \u2013 11:00 PM"
        }
      ],
      "events": [
        {
          "id": "steve-o-s-homestyle-fried-chicken-special",
          "title": "Featured Item: Steve-o's Homestyle Fried Chicken",
          "time": "11:00 AM \u2013 11:00 PM",
          "category": "Food & Drinks \u2022 New Foods",
          "fee": "Menu pricing",
          "description": "Location: Steve-o's Homestyle Fried Chicken - Booth #2013"
        }
      ],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "New Foods"
      }
    },
    {
      "id": "happy-fish",
      "title": "Happy Fish",
      "lat": 51.036742,
      "lng": -114.055408,
      "x": 44.634,
      "y": 44.207,
      "placeTypes": [
        "New Foods"
      ],
      "categories": [
        "New Foods"
      ],
      "pinKind": "new-food",
      "description": "Location: Happy Fish - Booth #2065\nWalking tteokbokki cup: Tteokbokki is a beloved Korean street food made of rice cakes (tteok) simmered in a sweet and spicy sauce. The dish is rich and flavourful, and garnished with fish cakes, cabbage and green onions. Experience the Ultimate Korean culinary adventure with our walking tteokbokki and roselle flower drink.\n\nLobster Rangoon: Lobster Rangoon is a crispy, golden-fried appetizer consisting of delicate wonton wrappers stuffed with a creamy blend of lobster, shrimp, crab meat, cream cheese, scallions and seasonings, garnished with a sweet and tangy bang bang dipping sauce, it combines the rich, tender texture of lobster with the smoothness of cheese for a flavourful, indulgent bite.",
      "image": "https://cdn.craft.cloud/284c7dbf-9389-4754-b7ea-50312329b835/assets/contentful/IMG_9667.jpeg.png?fit=cover&format=webp&width=410&s=tRtU65cBd3ful--uFvPizoZFUEHVmnHK2L4hcb9N6Ao",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "11:00 AM \u2013 11:00 PM"
        }
      ],
      "events": [
        {
          "id": "happy-fish-special",
          "title": "Featured Item: Happy Fish",
          "time": "11:00 AM \u2013 11:00 PM",
          "category": "Food & Drinks \u2022 New Foods",
          "fee": "Menu pricing",
          "description": "Location: Happy Fish - Booth #2065"
        }
      ],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "New Foods"
      }
    },
    {
      "id": "bacon-nation",
      "title": "Bacon Nation",
      "lat": 51.036786,
      "lng": -114.055263,
      "x": 45.014,
      "y": 43.957,
      "placeTypes": [
        "New Foods"
      ],
      "categories": [
        "New Foods"
      ],
      "pinKind": "new-food",
      "description": "Location: Bacon Nation - Booth #2057\nFlamin' Hot Bacon Wrapped Grilled Cheese: Bacon lattice wrapped around Texas toast and stuffed cheddar cheese and Flamin' Hot Cheetos.\n\nBacon Wrapped Grilled Cheese-CAKE: Bacon lattice wrapped around Texas toast and stuffed with a NY style blueberry cheesecake and grilled to perfection. Creating the ultimate sweet and savoury experience.",
      "image": "https://cdn.craft.cloud/284c7dbf-9389-4754-b7ea-50312329b835/assets/contentful/BWGC_Cake_2.jpg.png?fit=cover&format=webp&width=410&s=zRel-eh3MvHqT6YjF02sLiXMarY0rC7RjS03U-iMUvY",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "11:00 AM \u2013 11:00 PM"
        }
      ],
      "events": [
        {
          "id": "bacon-nation-special",
          "title": "Featured Item: Bacon Nation",
          "time": "11:00 AM \u2013 11:00 PM",
          "category": "Food & Drinks \u2022 New Foods",
          "fee": "Menu pricing",
          "description": "Location: Bacon Nation - Booth #2057"
        }
      ],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "New Foods"
      }
    },
    {
      "id": "covet-sips-sweets",
      "title": "Covet Sips & Sweets",
      "lat": 51.036952,
      "lng": -114.056797,
      "x": 40.982,
      "y": 43.016,
      "placeTypes": [
        "New Foods"
      ],
      "categories": [
        "New Foods"
      ],
      "pinKind": "new-food",
      "description": "Location: Covet Sips & Sweets - Booth #2075\nDunkaroo Double Dipper: These dippers are the G.O.A.T. A honey graham cookie dipped into a cream cheese funfetti frosting is a slam dunk for all you 90\u2019s kids.\n\nExtreme Sour Lemon Double Dippers: Test your tastebuds with Covet and see if you can handle our extreme sour lemon frosting paired with adorable mini graham cracker cookies. Sweet and sour for the perfect pucker!\n\nProtein Core Coke: Finally, you can try the viral tik tok drink everyone is talking about with the Covet Protein Soda! Mixing a crisp Coke with a creamy vanilla Fairlife Core Shake will fuel your Stampede fun and get you those gains!\n\nFiery Dill Coke: Spice up your sip with a bold twist! Coke meets fiery pickled jalape\u00f1os and a tangy dill pickle spear for a flavour combo that'll make your taste buds line dance!",
      "image": "https://cdn.craft.cloud/284c7dbf-9389-4754-b7ea-50312329b835/assets/contentful/IMG_6180.jpg.png?fit=cover&format=webp&width=410&s=7-jR8YsUfChOYHgRWZyevTDQPmqkZlCpBwTDtL46kNk",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "11:00 AM \u2013 11:00 PM"
        }
      ],
      "events": [
        {
          "id": "covet-sips-sweets-special",
          "title": "Featured Item: Covet Sips & Sweets",
          "time": "11:00 AM \u2013 11:00 PM",
          "category": "Food & Drinks \u2022 New Foods",
          "fee": "Menu pricing",
          "description": "Location: Covet Sips & Sweets - Booth #2075"
        }
      ],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "New Foods"
      }
    },
    {
      "id": "corndog-king",
      "title": "Corndog King",
      "lat": 51.034702,
      "lng": -114.055985,
      "x": 43.117,
      "y": 55.817,
      "placeTypes": [
        "New Foods"
      ],
      "categories": [
        "New Foods"
      ],
      "pinKind": "new-food",
      "description": "Corndog King - Booth #3008\nUbe Corndog: Meet the Ube Corndog from the Corndog King! This twist on a classic features a hot dog coated in a crispy, golden batter blended with ube (purple yam) with a subtle sweet and nutty kick. Fried fresh and served on a stick, it\u2019s a delicious, Stampede-ready treat that\u2019s hard to resist.",
      "image": "https://cdn.craft.cloud/284c7dbf-9389-4754-b7ea-50312329b835/assets/contentful/UBE-CORNDOG.jpg?fit=cover&format=webp&width=410&s=vZOAylutssmzl_Zalf3T7hsD9sAUT5HtNLqawOsaWJM",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "11:00 AM \u2013 11:00 PM"
        }
      ],
      "events": [
        {
          "id": "corndog-king-special",
          "title": "Featured Item: Corndog King",
          "time": "11:00 AM \u2013 11:00 PM",
          "category": "Food & Drinks \u2022 New Foods",
          "fee": "Menu pricing",
          "description": "Corndog King - Booth #3008"
        }
      ],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "New Foods"
      }
    },
    {
      "id": "the-poutine-king",
      "title": "The Poutine King",
      "lat": 51.036702,
      "lng": -114.056288,
      "x": 42.32,
      "y": 44.438,
      "placeTypes": [
        "New Foods"
      ],
      "categories": [
        "New Foods"
      ],
      "pinKind": "new-food",
      "description": "Location: The Poutine King - Booth #2071\nWagyu Exquisite Poutine: Indulge in a luxurious twist on a classic favourite. Crispy, fresh-cut fries layered with rich cheese curds and smothered in a velvety Crown Royal peppercorn gravy. Succulent, perfectly cooked Wagyu takes center stage, topped with sweet caramelized onions, earthy oyster mushrooms, and a delicate quail egg. Finished with decadent black truffles, shimmering gold flakes, a drizzle of hot & sweet aioli, and a hint of fresh cilantro for the perfect balance of flavours. A poutine experience like no other.",
      "image": "https://cdn.craft.cloud/284c7dbf-9389-4754-b7ea-50312329b835/assets/contentful/Wagyu-Exquisite-Poutine2.jpg?fit=cover&format=webp&width=410&s=DlD2BymSwZ5_O7Wehmuad_JnESFVrlrqKV0OR4hjT3Y",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "11:00 AM \u2013 11:00 PM"
        }
      ],
      "events": [
        {
          "id": "the-poutine-king-special",
          "title": "Featured Item: The Poutine King",
          "time": "11:00 AM \u2013 11:00 PM",
          "category": "Food & Drinks \u2022 New Foods",
          "fee": "Menu pricing",
          "description": "Location: The Poutine King - Booth #2071"
        }
      ],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "New Foods"
      }
    },
    {
      "id": "korean-dogs",
      "title": "Korean Dogs",
      "lat": 51.036853,
      "lng": -114.05453,
      "x": 46.94,
      "y": 43.576,
      "placeTypes": [
        "New Foods"
      ],
      "categories": [
        "New Foods"
      ],
      "pinKind": "new-food",
      "description": "Location: Korean Dogs - Booth #2061\nFruity Pebble Korean Dog: Sweet. Savoury. Crunchy. Perfection. First bite, pure fireworks! It\u2019s like childhood nostalgia and late-night cravings had a baby...and that baby is the Fruity Pebble Korean Dog!",
      "image": "https://cdn.craft.cloud/284c7dbf-9389-4754-b7ea-50312329b835/assets/contentful/Korean-Dogs-New-Food.JPEG?fit=cover&format=webp&width=410&s=yHkIvd7GDwBN4LOzERac_Gr_Gnkxt-8RBc-PP3loBow",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "11:00 AM \u2013 11:00 PM"
        }
      ],
      "events": [
        {
          "id": "korean-dogs-special",
          "title": "Featured Item: Korean Dogs",
          "time": "11:00 AM \u2013 11:00 PM",
          "category": "Food & Drinks \u2022 New Foods",
          "fee": "Menu pricing",
          "description": "Location: Korean Dogs - Booth #2061"
        }
      ],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "New Foods"
      }
    },
    {
      "id": "handmade-burgers",
      "title": "Handmade Burgers",
      "lat": 51.036654,
      "lng": -114.054452,
      "x": 47.147,
      "y": 44.711,
      "placeTypes": [
        "New Foods"
      ],
      "categories": [
        "New Foods"
      ],
      "pinKind": "new-food",
      "description": "Handmade Burgers - Booth #2085\nMaple Bacon Cheesecake Burger: A traditional burger with cheesecake slices, grilled bacon and maple mayo sauce.",
      "image": "https://cdn.craft.cloud/284c7dbf-9389-4754-b7ea-50312329b835/assets/contentful/IMG_5925.jpeg?fit=cover&format=webp&width=410&s=1yRLRcxrqy5p_xT6eTdOe__AIaxn3XtjER-yqRw1rD0",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "11:00 AM \u2013 11:00 PM"
        }
      ],
      "events": [
        {
          "id": "handmade-burgers-special",
          "title": "Featured Item: Handmade Burgers",
          "time": "11:00 AM \u2013 11:00 PM",
          "category": "Food & Drinks \u2022 New Foods",
          "fee": "Menu pricing",
          "description": "Handmade Burgers - Booth #2085"
        }
      ],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "New Foods"
      }
    },
    {
      "id": "information-guest-services",
      "title": "Information Guest Services",
      "lat": 51.036567,
      "lng": -114.053122,
      "x": 50.641,
      "y": 45.205,
      "placeTypes": [
        "Guest Services"
      ],
      "categories": [],
      "pinKind": "guest-services",
      "description": "Visitor info, park maps, accessibility assistance, and ticketing support.",
      "image": "https://cdn.craft.cloud/284c7dbf-9389-4754-b7ea-50312329b835/assets/contentful/5928349609_684c93939a_o.jpg.jpg?fit=cover&format=webp&width=410&s=30_GJ4qi7Yfh0Y751dEah8f-qhAU71L5XHVzHMQI3pU",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "10:00 AM \u2013 11:00 PM"
        }
      ],
      "events": [],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "Guest Services"
      }
    },
    {
      "id": "guest-services",
      "title": "Guest Services",
      "lat": 51.037492,
      "lng": -114.055971,
      "x": 43.153,
      "y": 39.94,
      "placeTypes": [
        "Guest Services"
      ],
      "categories": [],
      "pinKind": "guest-services",
      "description": "Visitor info, park maps, accessibility assistance, and ticketing support.",
      "image": "https://cdn.craft.cloud/284c7dbf-9389-4754-b7ea-50312329b835/assets/contentful/5928349609_684c93939a_o.jpg.jpg?fit=cover&format=webp&width=410&s=30_GJ4qi7Yfh0Y751dEah8f-qhAU71L5XHVzHMQI3pU",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "10:00 AM \u2013 11:00 PM"
        }
      ],
      "events": [],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "Guest Services"
      }
    },
    {
      "id": "guest-services-2",
      "title": "Guest Services",
      "lat": 51.036746,
      "lng": -114.054424,
      "x": 47.218,
      "y": 44.183,
      "placeTypes": [
        "Guest Services"
      ],
      "categories": [],
      "pinKind": "guest-services",
      "description": "Visitor info, park maps, accessibility assistance, and ticketing support.",
      "image": "https://cdn.craft.cloud/284c7dbf-9389-4754-b7ea-50312329b835/assets/contentful/5928349609_684c93939a_o.jpg.jpg?fit=cover&format=webp&width=410&s=30_GJ4qi7Yfh0Y751dEah8f-qhAU71L5XHVzHMQI3pU",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "10:00 AM \u2013 11:00 PM"
        }
      ],
      "events": [],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "Guest Services"
      }
    },
    {
      "id": "guest-services-3",
      "title": "Guest Services",
      "lat": 51.033371,
      "lng": -114.056877,
      "x": 40.773,
      "y": 63.394,
      "placeTypes": [
        "Guest Services"
      ],
      "categories": [],
      "pinKind": "guest-services",
      "description": "Visitor info, park maps, accessibility assistance, and ticketing support.",
      "image": "https://cdn.craft.cloud/284c7dbf-9389-4754-b7ea-50312329b835/assets/contentful/5928349609_684c93939a_o.jpg.jpg?fit=cover&format=webp&width=410&s=30_GJ4qi7Yfh0Y751dEah8f-qhAU71L5XHVzHMQI3pU",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "10:00 AM \u2013 11:00 PM"
        }
      ],
      "events": [],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "Guest Services"
      }
    },
    {
      "id": "picnic-seating-area",
      "title": "Picnic/Seating Area",
      "lat": 51.036816,
      "lng": -114.054221,
      "x": 47.752,
      "y": 43.785,
      "placeTypes": [
        "Rest Areas"
      ],
      "categories": [],
      "pinKind": "rest-area",
      "description": "Shaded rest area, picnic seating, or ENMAX mobile charging station.",
      "image": "",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "10:00 AM \u2013 11:00 PM"
        }
      ],
      "events": [],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "Rest Areas"
      }
    },
    {
      "id": "wheelchair-stroller-locker-rentals",
      "title": "Wheelchair, stroller & locker rentals",
      "lat": 51.036747,
      "lng": -114.057412,
      "x": 39.366,
      "y": 44.181,
      "placeTypes": [
        "Lockers"
      ],
      "categories": [],
      "pinKind": "lockers",
      "description": "Rentals for lockers, strollers, wheelchairs, and wagons.",
      "image": "",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "10:00 AM \u2013 11:00 PM"
        }
      ],
      "events": [],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "Lockers"
      }
    },
    {
      "id": "wheelchair-stroller-locker-rentals-2",
      "title": "Wheelchair, stroller & locker rentals",
      "lat": 51.038416,
      "lng": -114.053826,
      "x": 48.792,
      "y": 34.684,
      "placeTypes": [
        "Lockers"
      ],
      "categories": [],
      "pinKind": "lockers",
      "description": "Rentals for lockers, strollers, wheelchairs, and wagons.",
      "image": "",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "10:00 AM \u2013 11:00 PM"
        }
      ],
      "events": [],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "Lockers"
      }
    },
    {
      "id": "wheelchair-stroller-locker-rentals-3",
      "title": "Wheelchair, stroller & locker rentals",
      "lat": 51.032422,
      "lng": -114.056738,
      "x": 41.138,
      "y": 68.789,
      "placeTypes": [
        "Lockers"
      ],
      "categories": [],
      "pinKind": "lockers",
      "description": "Rentals for lockers, strollers, wheelchairs, and wagons.",
      "image": "",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "10:00 AM \u2013 11:00 PM"
        }
      ],
      "events": [],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "Lockers"
      }
    },
    {
      "id": "stampede-lotteries-tent",
      "title": "Stampede Lotteries Tent",
      "lat": 51.036927,
      "lng": -114.055438,
      "x": 44.553,
      "y": 43.158,
      "placeTypes": [
        "Venue"
      ],
      "categories": [
        "Lotteries & Draws"
      ],
      "pinKind": "lottery",
      "description": "Each year, Lotteries proceeds directly contribute to our community through the Calgary Stampede and our service club partners: Kinsmen Club of Calgary, Rotary Club of Calgary at Stampede Park and the Calgary Marching Show Band Association",
      "image": "https://cdn.craft.cloud/284c7dbf-9389-4754-b7ea-50312329b835/assets/contentful/CSL_2023_HOME2_Proof_001.jpg.jpg?fit=cover&format=webp&width=410&s=329-bh4H5bFcuugCmSJ715ejb0Y0fn4jFosqhysVUmg",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "10:00 AM \u2013 10:00 PM"
        }
      ],
      "events": [
        {
          "id": "lotteries-draws",
          "title": "Rotary Dream Home & Stampede Lotteries",
          "time": "10:00 AM \u2013 10:00 PM",
          "category": "Lotteries & Draws",
          "fee": "Ticket Purchase",
          "description": "Enter to win the Rotary Dream Home, trucks, vacations, and 50/50 jackpots."
        }
      ],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "Lotteries & Draws"
      }
    },
    {
      "id": "bmo-centre-western-oasis",
      "title": "BMO Centre - Western Oasis",
      "lat": 51.039719,
      "lng": -114.055914,
      "x": 43.302,
      "y": 27.265,
      "placeTypes": [
        "Venue"
      ],
      "categories": [
        "Arts & Culture",
        "Shopping",
        "Music"
      ],
      "pinKind": "attraction",
      "description": "This feature destination showcases multiple disciplines of arts and culture. Meet artists from throughout North America and purchase original artwork and photographs.",
      "image": "https://cdn.craft.cloud/284c7dbf-9389-4754-b7ea-50312329b835/assets/contentful/western-pasos.jpg.jpg?fit=cover&format=webp&width=410&s=8ldiZvz-qQg2icVtMTom_akfudiAIcub7QyXkmORDYg",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "10:00 AM \u2013 9:00 PM"
        }
      ],
      "events": [
        {
          "id": "western-art",
          "title": "Western Art & Photography Show",
          "time": "10:00 AM \u2013 9:00 PM",
          "category": "Arts & Culture \u2022 Shopping",
          "fee": "Free with Park Admission",
          "description": "Browse fine Western paintings, sculptures, photography, and meet North American artists."
        },
        {
          "id": "artist-ranch",
          "title": "Artist Ranch Project Live Demos",
          "time": "12:00 PM \u2013 6:00 PM",
          "category": "Arts & Culture",
          "fee": "Free with Park Admission",
          "description": "Watch artists paint and sculpt live on the gallery floor."
        }
      ],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "Arts & Culture, Shopping, Music"
      }
    },
    {
      "id": "wine-garden",
      "title": "Wine Garden",
      "lat": 51.039674,
      "lng": -114.056762,
      "x": 41.073,
      "y": 27.521,
      "placeTypes": [
        "Venue"
      ],
      "categories": [
        "Food & Drinks",
        "Licensed Venues",
        "Music",
        "Arts & Culture",
        "Corporate Hosting"
      ],
      "pinKind": "food",
      "description": "Relax and cool off in this peaceful garden oasis located in the heart of the BMO Centre. Sip and swirl a full selection of Canadian and International wines paired perfectly with a selection of Canadian cheese, charcuterie, pasta, and made-to-order paninis.",
      "image": "https://cdn.craft.cloud/284c7dbf-9389-4754-b7ea-50312329b835/assets/contentful/20220714-BH-0163.jpg.jpg?fit=cover&format=webp&width=410&s=b5AbsO1MfSuVOFUaUJo_CJoph-BXn6Tb2CHacgApYjU",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "11:30 AM \u2013 9:00 PM"
        }
      ],
      "events": [
        {
          "id": "wine-pairing",
          "title": "Stampede Wine & Charcuterie Garden",
          "time": "12:00 PM \u2013 9:00 PM",
          "category": "Food & Drinks \u2022 Licensed Venues",
          "fee": "Menu / Tasting tokens",
          "description": "Canadian & international wines paired with artisan cheeses and live acoustic music."
        }
      ],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "Food & Drinks, Licensed Venues, Music, Arts & Culture, Corporate Hosting"
      }
    },
    {
      "id": "scotiabank-saddledome-steps",
      "title": "Scotiabank Saddledome Steps",
      "lat": 51.03709,
      "lng": -114.052981,
      "x": 51.011,
      "y": 42.229,
      "placeTypes": [
        "Venue"
      ],
      "categories": [
        "Main Events",
        "Music",
        "Shows",
        "Arts & Culture",
        "Indigenous Culture",
        "For Kids"
      ],
      "pinKind": "stage",
      "description": "Gather at the steps of the Saddledome for various performances from the Calgary Stampede Showband and other groups!",
      "image": "https://cdn.craft.cloud/284c7dbf-9389-4754-b7ea-50312329b835/assets/contentful/52224497802_f388e83115_k.jpg.jpg?fit=cover&format=webp&width=410&s=2dr3RvmUjygakYwdbV1r1ZAUSdrqPd4qPTPU5DKAb6I",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "11:30 AM \u2013 7:00 PM"
        }
      ],
      "events": [
        {
          "id": "showband-steps",
          "title": "Calgary Stampede Showband Live",
          "time": "12:00 PM, 3:30 PM, 6:15 PM",
          "category": "Music \u2022 Shows",
          "fee": "Free with Park Admission",
          "description": "World-champion marching band and guest ensembles performing on the Saddledome Steps."
        },
        {
          "id": "band-showcase",
          "title": "Guest Marching Band Showcase",
          "time": "2:00 PM \u2013 3:00 PM",
          "category": "Music \u2022 For Kids",
          "fee": "Free with Park Admission",
          "description": "High-energy outdoor brass and percussion sets for the whole family."
        }
      ],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "Main Events, Music, Shows, Arts & Culture, Indigenous Culture, For Kids"
      }
    },
    {
      "id": "coca-cola-stage",
      "title": "Coca-Cola Stage",
      "lat": 51.034438,
      "lng": -114.057527,
      "x": 39.064,
      "y": 57.318,
      "placeTypes": [
        "Venue"
      ],
      "categories": [
        "Music",
        "Main Events",
        "Shows"
      ],
      "pinKind": "stage",
      "description": "Enjoy the ultimate live music experience of the summer at the Coca-Cola Stage!",
      "image": "https://cdn.craft.cloud/284c7dbf-9389-4754-b7ea-50312329b835/assets/contentful/20220710-BD-0282-3.jpg.jpg?fit=cover&format=webp&width=410&s=5Z9FD0-At9PFnYudA9yU5TvCeVDfQXv4lrVhWR4g7EM",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "1:00 PM \u2013 11:00 PM"
        }
      ],
      "events": [
        {
          "id": "coke-afternoon",
          "title": "Afternoon Indie & Emerging Artists",
          "time": "2:00 PM \u2013 5:30 PM",
          "category": "Music",
          "fee": "Free with Park Admission",
          "description": "Live afternoon sets featuring rising Canadian and international artists."
        },
        {
          "id": "coke-opener",
          "title": "Evening Opening Act",
          "time": "7:30 PM \u2013 8:30 PM",
          "category": "Music",
          "fee": "Free with Park Admission",
          "description": "High-energy live warm-up ahead of the nightly Coca-Cola Stage headliner."
        },
        {
          "id": "concert",
          "title": "Stampede Concert Series Headliner",
          "time": "9:00 PM \u2013 10:45 PM",
          "category": "Main Events \u2022 Music",
          "fee": "Free with Park Admission",
          "description": "Full-production outdoor festival concert under the Stampede night sky.",
          "scheduleEventId": "concert"
        }
      ],
      "details": {
        "accessibility": "Dedicated accessible viewing platform near front-of-house sound booth.",
        "entryGate": "Erlton Entry or Victoria Park Entry",
        "highlights": "All concerts are FREE with Calgary Stampede park admission."
      }
    },
    {
      "id": "dog-bowl-arena-in-community-park-south",
      "title": "Dog Bowl Arena in Community Park South",
      "lat": 51.031723,
      "lng": -114.05606,
      "x": 42.918,
      "y": 72.771,
      "placeTypes": [
        "Venue"
      ],
      "categories": [
        "Shows",
        "For Kids"
      ],
      "pinKind": "attraction",
      "description": "At the new Dog Bowl Arena in Community Park South, these Canine Athletes are an elite troupe of highly-trained pupper athletes who are paws-down the most lovable performers around.",
      "image": "https://cdn.craft.cloud/284c7dbf-9389-4754-b7ea-50312329b835/assets/contentful/20220716-GM-0371.jpg.jpg?fit=cover&format=webp&width=410&s=YuumlFLf5cmblRUZYbwEJ0vctus7fGmzeGsCBar5MfI",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "10:30 AM \u2013 7:00 PM"
        }
      ],
      "events": [
        {
          "id": "dog-bowl",
          "title": "SuperDogs: Full Throttle!",
          "time": "11:00 AM \u2013 12:00 PM, 1:30 PM, 3:30 PM, 5:30 PM",
          "category": "Shows \u2022 For Kids",
          "fee": "Free with Park Admission",
          "description": "Elite canine athletes racing, leaping, and catching frisbees in a family-favourite show.",
          "scheduleEventId": "dog-bowl"
        }
      ],
      "details": {
        "accessibility": "Shaded bleacher seating and level park pathways near Erlton Entry.",
        "entryGate": "Erlton Entry",
        "highlights": "Home of the high-flying SuperDogs canine agility show."
      }
    },
    {
      "id": "victoria-pavilion",
      "title": "Victoria Pavilion",
      "lat": 51.03647,
      "lng": -114.053179,
      "x": 50.491,
      "y": 45.754,
      "placeTypes": [
        "Venue"
      ],
      "categories": [
        "For Kids",
        "Agriculture Zone"
      ],
      "pinKind": "attraction",
      "description": "Experience a combination of demonstrations, hands-on experiences and interaction with animals, agriculture and western events.",
      "image": "https://cdn.craft.cloud/284c7dbf-9389-4754-b7ea-50312329b835/assets/contentful/Victoria-Pavillion.jpg.jpg?fit=cover&format=webp&width=410&s=y0NpSTfYEu4dNVFbez8DWU3_DzEUTAe34Af5NF6J0i8",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "10:00 AM \u2013 8:00 PM"
        }
      ],
      "events": [
        {
          "id": "vic-pav-demos",
          "title": "Animal Demonstrations & Youth Ag Showcase",
          "time": "11:00 AM, 1:00 PM, 3:00 PM, 5:00 PM",
          "category": "Agriculture Zone \u2022 For Kids",
          "fee": "Free with Park Admission",
          "description": "Live livestock handling, sheep shearing, and hands-on rural demos."
        }
      ],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "For Kids, Agriculture Zone"
      }
    },
    {
      "id": "agriculture-building-in-the-agriculture-zone-presented-by-brandt",
      "title": "Agriculture Building in the Agriculture Zone Presented by Brandt",
      "lat": 51.036122,
      "lng": -114.053352,
      "x": 50.037,
      "y": 47.739,
      "placeTypes": [
        "Venue"
      ],
      "categories": [
        "For Kids",
        "Agriculture Zone"
      ],
      "pinKind": "attraction",
      "description": "Located on Stampede Park (For Kids, Agriculture Zone).",
      "image": "https://cdn.craft.cloud/284c7dbf-9389-4754-b7ea-50312329b835/assets/contentful/CS9H-02-0519.jpg.jpg?fit=cover&format=webp&width=410&s=Br-qDh9o6J-oKDvNZeUF-hWzRMq_BmoUYa7d0_Fata4",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "10:00 AM \u2013 8:00 PM"
        }
      ],
      "events": [
        {
          "id": "ag-exhibits",
          "title": "Interactive Farm & Food Exhibits",
          "time": "10:00 AM \u2013 8:00 PM",
          "category": "Agriculture Zone \u2022 For Kids",
          "fee": "Free with Park Admission",
          "description": "Hands-on Alberta farming displays, robotic milking, and family learning stations."
        }
      ],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "For Kids, Agriculture Zone"
      }
    },
    {
      "id": "northern-lights-arena-in-the-agriculture-zone-presented-by-brandt",
      "title": "Northern Lights Arena in the Agriculture Zone Presented by Brandt",
      "lat": 51.03592,
      "lng": -114.052544,
      "x": 52.16,
      "y": 48.885,
      "placeTypes": [
        "Venue"
      ],
      "categories": [
        "Agriculture Zone"
      ],
      "pinKind": "attraction",
      "description": "Located on Stampede Park (Agriculture Zone).",
      "image": "",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "10:00 AM \u2013 7:30 PM"
        }
      ],
      "events": [
        {
          "id": "nl-arena",
          "title": "4-H & Youth Livestock Competitions",
          "time": "11:00 AM \u2013 5:00 PM",
          "category": "Agriculture Zone",
          "fee": "Free with Park Admission",
          "description": "Daily livestock judging, beef showcases, and young farmer competitions."
        }
      ],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "Agriculture Zone"
      }
    },
    {
      "id": "country-trail-in-the-agriculture-zone-presented-by-brandt",
      "title": "Country Trail in the Agriculture Zone Presented by Brandt",
      "lat": 51.035778,
      "lng": -114.054072,
      "x": 48.145,
      "y": 49.697,
      "placeTypes": [
        "Venue"
      ],
      "categories": [
        "For Kids",
        "Agriculture Zone"
      ],
      "pinKind": "attraction",
      "description": "Located on Stampede Park (For Kids, Agriculture Zone).",
      "image": "https://cdn.craft.cloud/284c7dbf-9389-4754-b7ea-50312329b835/assets/contentful/BM17-36-1136.jpg.jpg?fit=cover&format=webp&width=410&s=i7iTxCVOxQSoHkMoOY35qi2A_RSOyF_Rg4hn61nIsbA",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "10:00 AM \u2013 8:00 PM"
        }
      ],
      "events": [
        {
          "id": "country-trail",
          "title": "Country Trail Farm Animals & Tractors",
          "time": "10:00 AM \u2013 8:00 PM",
          "category": "Agriculture Zone \u2022 For Kids",
          "fee": "Free with Park Admission",
          "description": "Stroll the Country Trail to meet barnyard animals and explore farm machinery."
        }
      ],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "For Kids, Agriculture Zone"
      }
    },
    {
      "id": "nutrien-western-event-centre",
      "title": "Nutrien Western Event Centre",
      "lat": 51.035464,
      "lng": -114.054598,
      "x": 46.763,
      "y": 51.482,
      "placeTypes": [
        "Venue"
      ],
      "categories": [
        "Shows",
        "Agriculture Zone"
      ],
      "pinKind": "venue",
      "description": "The Nutrien Western Event Centre is the heart and home of year-round western events and agricultural education on Stampede Park.",
      "image": "https://cdn.craft.cloud/284c7dbf-9389-4754-b7ea-50312329b835/assets/contentful/Nutrien-Western-Event-Centre-2.jpg.jpg?fit=cover&format=webp&width=410&s=6AxikWyHqXiM2GW_kKtx6qGgVFoQv--Wxv_ap4TI2Lw",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "9:30 AM \u2013 8:00 PM"
        }
      ],
      "events": [
        {
          "id": "heavy-horse",
          "title": "Heavy Horse Pull & Show",
          "time": "10:30 AM \u2013 1:00 PM",
          "category": "Agriculture Zone \u2022 Shows",
          "fee": "Free with Park Admission",
          "description": "Draft horse teams competing in strength and precision harness events."
        },
        {
          "id": "cow-horse",
          "title": "Working Cow Horse & Cutting Competition",
          "time": "2:30 PM \u2013 5:30 PM",
          "category": "Agriculture Zone \u2022 Shows",
          "fee": "Free with Park Admission",
          "description": "Skilled riders and quarter horses showcasing ranch heritage."
        }
      ],
      "details": {
        "accessibility": "Indoor climate-controlled arena with accessible seating and elevators.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "Equestrian competitions, Heavy Horse Pull, and working cow horse finals."
      }
    },
    {
      "id": "atco-lost-kids-centre",
      "title": "ATCO Lost Kids Centre",
      "lat": 51.035808,
      "lng": -114.057527,
      "x": 39.064,
      "y": 49.524,
      "placeTypes": [
        "Lost Kids Centre"
      ],
      "categories": [
        "For Kids"
      ],
      "pinKind": "lost-kids",
      "description": "Located on Stampede Park (For Kids).",
      "image": "",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "10:00 AM \u2013 11:00 PM"
        }
      ],
      "events": [],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "For Kids"
      }
    },
    {
      "id": "agriculture-barns",
      "title": "Agriculture Barns",
      "lat": 51.035866,
      "lng": -114.053553,
      "x": 49.509,
      "y": 49.192,
      "placeTypes": [
        "Venue"
      ],
      "categories": [],
      "pinKind": "attraction",
      "description": "Located on Stampede Park (Venue).",
      "image": "https://cdn.craft.cloud/284c7dbf-9389-4754-b7ea-50312329b835/assets/contentful/ag_2.jpg.jpg?fit=cover&format=webp&width=410&s=gBbnppOqJMz42G1n1956yxxN8BCcn_OqYbVCHJd0zTo",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "9:30 AM \u2013 8:00 PM"
        }
      ],
      "events": [
        {
          "id": "ag-barns-tour",
          "title": "Meet the Livestock & Stable Walk",
          "time": "10:00 AM \u2013 7:30 PM",
          "category": "Agriculture Zone",
          "fee": "Free with Park Admission",
          "description": "Walk through working Stampede barns to see cattle, horses, and champion stock."
        }
      ],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "Venue"
      }
    },
    {
      "id": "clubhouse-restaurant",
      "title": "Clubhouse Restaurant",
      "lat": 51.032923,
      "lng": -114.055292,
      "x": 44.938,
      "y": 65.941,
      "placeTypes": [
        "Venue"
      ],
      "categories": [
        "Corporate Hosting"
      ],
      "pinKind": "venue",
      "description": "The Clubhouse Rustic Kitchen overlooks the arena and track for the Calgary Stampede Rodeo or Evening Show, featuring the Rangeland Derby Chuckwagon Races. First opened at Stampede 1974, this exciting stepped and glass-enclosed restaurant beneath the graceful, cable-suspended roof was an architectural marvel at the time.",
      "image": "https://cdn.craft.cloud/284c7dbf-9389-4754-b7ea-50312329b835/assets/contentful/Clubhouse-12.jpg.jpg?fit=cover&format=webp&width=410&s=-knnEBhw_6t10NmneDcHFK7oLQIMqvKpFaIf_5rdIbY",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "11:30 AM \u2013 11:00 PM"
        }
      ],
      "events": [
        {
          "id": "clubhouse-dining",
          "title": "Clubhouse Rustic Kitchen Dining Experience",
          "time": "12:30 PM & 6:30 PM",
          "category": "Corporate Hosting \u2022 Food & Drinks",
          "fee": "Reservation / Pass",
          "description": "5th-level glass-enclosed dining overlooking the arena and chuckwagon track."
        }
      ],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "Corporate Hosting"
      }
    },
    {
      "id": "victoria-park-station",
      "title": "Victoria Park / Stampede Station",
      "x": 34.6,
      "y": 35.1,
      "placeTypes": [
        "Transportation",
        "Guest Services"
      ],
      "categories": [
        "Main Events"
      ],
      "pinKind": "transit",
      "description": "Calgary Transit CTrain Red Line station providing direct pedestrian bridge access into Victoria Park Entry.",
      "hours": [
        {
          "day": "CTrain Service",
          "hours": "4:30 AM \u2013 1:30 AM (24h during Stampede)"
        }
      ],
      "events": [
        {
          "id": "vp-ctrain",
          "title": "24-Hour Stampede CTrain Express",
          "time": "Every 5\u20137 mins",
          "category": "Transportation",
          "fee": "Calgary Transit Fare",
          "description": "Direct Red Line LRT access right to the main west entrance of Stampede Park."
        }
      ],
      "lat": 51.038343,
      "lng": -114.059225,
      "image": "",
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "Main Events"
      }
    },
    {
      "id": "erlton-station",
      "title": "Erlton / Stampede Station",
      "x": 33.1,
      "y": 68.8,
      "placeTypes": [
        "Transportation",
        "ATMs"
      ],
      "categories": [],
      "pinKind": "transit",
      "description": "Calgary Transit CTrain Red Line station serving the south end of Stampede Park near Erlton Entry, GMC Stadium, and Coca-Cola Stage.",
      "hours": [
        {
          "day": "CTrain Service",
          "hours": "4:30 AM \u2013 1:30 AM (24h during Stampede)"
        }
      ],
      "events": [
        {
          "id": "erlton-ctrain",
          "title": "24-Hour Stampede CTrain Service",
          "time": "Every 5\u20137 mins",
          "category": "Transportation",
          "fee": "Calgary Transit Fare",
          "description": "Convenient south-end transit stop steps from Erlton Entry & Dog Bowl."
        }
      ],
      "lat": 51.03242,
      "lng": -114.059796,
      "image": "",
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "Transportation, ATMs"
      }
    },
    {
      "id": "victoria-park-entry",
      "title": "Victoria Park Entry Gate",
      "x": 35.6,
      "y": 37.6,
      "placeTypes": [
        "Guest Services"
      ],
      "categories": [],
      "pinKind": "gate",
      "description": "Primary west pedestrian entrance connecting Victoria Park / Stampede CTrain Station to BMO Centre, The Big Four, and the Midway.",
      "hours": [
        {
          "day": "Park Gates",
          "hours": "7:30 AM \u2013 12:00 AM"
        }
      ],
      "events": [],
      "lat": 51.037903,
      "lng": -114.058845,
      "image": "",
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "Guest Services"
      }
    },
    {
      "id": "stampede-trail-entry",
      "title": "Stampede Trail Entry Gate",
      "x": 49.5,
      "y": 29.9,
      "placeTypes": [
        "Guest Services"
      ],
      "categories": [],
      "pinKind": "gate",
      "description": "North entrance along Stampede Trail between BMO Centre, Cowboys Casino, and Scotiabank Saddledome.",
      "hours": [
        {
          "day": "Park Gates",
          "hours": "9:00 AM \u2013 12:00 AM"
        }
      ],
      "events": [],
      "lat": 51.039256,
      "lng": -114.053556,
      "image": "",
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "Guest Services"
      }
    },
    {
      "id": "macdonald-ave-entry",
      "title": "MacDonald Ave. Entry Gate",
      "x": 67.3,
      "y": 33.8,
      "placeTypes": [
        "Guest Services"
      ],
      "categories": [
        "Indigenous Culture"
      ],
      "pinKind": "gate",
      "description": "East entrance leading directly into Elbow River Camp and across the Elbow River footbridge into the main grounds.",
      "hours": [
        {
          "day": "Park Gates",
          "hours": "9:30 AM \u2013 10:00 PM"
        }
      ],
      "events": [],
      "lat": 51.038571,
      "lng": -114.046784,
      "image": "",
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "Indigenous Culture"
      }
    },
    {
      "id": "erlton-entry",
      "title": "Erlton Entry Gate",
      "x": 40.3,
      "y": 72.1,
      "placeTypes": [
        "Guest Services"
      ],
      "categories": [],
      "pinKind": "gate",
      "description": "South entrance next to Dog Bowl Arena, Trailblazer Centre, GMC Stadium, and Coca-Cola Stage.",
      "hours": [
        {
          "day": "Park Gates",
          "hours": "9:00 AM \u2013 12:00 AM"
        }
      ],
      "events": [],
      "lat": 51.031841,
      "lng": -114.057056,
      "image": "",
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "Guest Services"
      }
    },
    {
      "id": "midway-rides-games",
      "title": "Midway Rides & Games",
      "x": 40.6,
      "y": 49.2,
      "placeTypes": [
        "Venue",
        "Entertainment",
        "Attractions"
      ],
      "categories": [
        "Rides & Attractions",
        "Food & Drinks",
        "For Kids"
      ],
      "pinKind": "attraction",
      "description": "North American Midway Entertainment thrill rides, classic carnival games, food booths, and the iconic Stampede Midway promenade.",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "11:00 AM \u2013 12:00 AM"
        }
      ],
      "events": [
        {
          "id": "midway-allday",
          "title": "Thrill Rides, Coasters & Carnival Games",
          "time": "11:00 AM \u2013 12:00 AM",
          "category": "Rides & Attractions \u2022 For Kids",
          "fee": "Ride Coupons / Ride-All-Day Pass",
          "description": "Dozens of thrill rides, midway games, and classic Stampede treats along the Midway."
        }
      ],
      "lat": 51.035865,
      "lng": -114.056942,
      "image": "",
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "Rides & Attractions, Food & Drinks, For Kids"
      }
    },
    {
      "id": "the-superwheel",
      "title": "The Superwheel",
      "x": 41.8,
      "y": 46.8,
      "placeTypes": [
        "Attractions"
      ],
      "categories": [
        "Rides & Attractions",
        "For Kids"
      ],
      "pinKind": "attraction",
      "description": "Soar 150 feet above Stampede Park with panoramic views from the Rocky Mountains across the Midway and downtown Calgary skyline.",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "11:00 AM \u2013 12:00 AM"
        }
      ],
      "events": [
        {
          "id": "superwheel-ride",
          "title": "150-ft Panoramic Ferris Wheel",
          "time": "11:00 AM \u2013 12:00 AM",
          "category": "Rides & Attractions",
          "fee": "Ride Coupons / Wristband",
          "description": "Climate-controlled gondolas offering stunning 360\u00b0 Stampede Park views."
        }
      ],
      "lat": 51.036287,
      "lng": -114.056486,
      "image": "",
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "Rides & Attractions, For Kids"
      }
    },
    {
      "id": "westjet-skyride",
      "title": "WestJet Skyride",
      "x": 44.6,
      "y": 43.9,
      "placeTypes": [
        "Attractions",
        "Transportation"
      ],
      "categories": [
        "Rides & Attractions",
        "For Kids"
      ],
      "pinKind": "attraction",
      "description": "Scenic aerial gondola stretching above the Midway between BMO Plaza and GMC Stadium / Coca-Cola Stage.",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "11:00 AM \u2013 11:30 PM"
        }
      ],
      "events": [
        {
          "id": "skyride-trip",
          "title": "Aerial Gondola Crossing Over the Midway",
          "time": "11:00 AM \u2013 11:30 PM",
          "category": "Rides & Attractions",
          "fee": "Ride Coupons / Wristband",
          "description": "Fly effortlessly over the crowds from north Midway to south grounds."
        }
      ],
      "lat": 51.036796,
      "lng": -114.05542,
      "image": "",
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "Rides & Attractions, For Kids"
      }
    },
    {
      "id": "weadickville",
      "title": "Weadickville",
      "x": 38.0,
      "y": 53.5,
      "placeTypes": [
        "Attractions",
        "Food & Drinks"
      ],
      "categories": [
        "Arts & Culture",
        "Food & Drinks",
        "For Kids",
        "Shopping"
      ],
      "pinKind": "attraction",
      "description": "Nostalgic 1912 western frontier town tucked beside Coca-Cola Stage with heritage storefronts, treats, and acoustic gazebo performances.",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "11:00 AM \u2013 10:00 PM"
        }
      ],
      "events": [
        {
          "id": "weadickville-music",
          "title": "Weadickville Gazebo Acoustic Music",
          "time": "12:00 PM \u2013 8:00 PM",
          "category": "Arts & Culture \u2022 Music",
          "fee": "Free with Park Admission",
          "description": "Relax on shaded benches with classic treats and acoustic Western entertainment."
        }
      ],
      "lat": 51.035109,
      "lng": -114.057932,
      "image": "",
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "Arts & Culture, Food & Drinks, For Kids, Shopping"
      }
    },
    {
      "id": "tunreef-foods",
      "title": "Tunreef Foods",
      "x": 45.64,
      "y": 44.75,
      "placeTypes": [
        "Food & Drinks",
        "Venue"
      ],
      "categories": [
        "Food & Drinks"
      ],
      "pinKind": "food",
      "description": "Midway Food Strip stall (below Mumbai Bites and bottom-left of Korean Dogs, across from the Agriculture Building & Nutrien Western Event Centre). 100% nut-free kitchen serving Loaded Fries, Allerton Poutine, Stampede Milkshakes, and Tomato Burgers.",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "11:00 AM \u2013 11:00 PM"
        }
      ],
      "events": [
        {
          "id": "tunreef-specials",
          "title": "Featured Menu: Loaded Fries & Allerton Poutine",
          "time": "11:00 AM \u2013 11:00 PM",
          "category": "Food & Drinks \u2022 Nut Free",
          "fee": "Menu pricing",
          "description": "Loaded fries, Allerton Poutine, Stampede milkshake, and Tomato Burger \u2014 all items are 100% nut free."
        }
      ],
      "lat": 51.036647,
      "lng": -114.055025,
      "image": "",
      "details": {
        "accessibility": "Ground-level Midway vendor stall near the roundabout plaza.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "Midway Food Strip \u2022 100% Nut Free",
        "vendorId": "tunreef"
      }
    },
    {
      "id": "big-ts-barbeque",
      "title": "Big T's Barbecue",
      "lat": 51.036567,
      "lng": -114.055192,
      "x": 45.2,
      "y": 45.2,
      "placeTypes": [
        "Food & Drinks",
        "Venue"
      ],
      "categories": [
        "Food & Drinks"
      ],
      "pinKind": "food",
      "description": "Midway vendor stall M12 serving slow-smoked brisket, pulled pork, and classic barbecue sides.",
      "image": "",
      "hours": [],
      "events": [],
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "Midway • Stall M12 • Barbecue",
        "vendorId": "big-ts-barbeque"
      }
    },
    {
      "id": "first-aid-bmo",
      "title": "First Aid (BMO Plaza)",
      "x": 45.2,
      "y": 39.6,
      "placeTypes": [
        "First Aid"
      ],
      "categories": [],
      "pinKind": "first-aid",
      "description": "Licensed emergency medical & first aid station staffed continuously during Stampede Park hours.",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "8:00 AM \u2013 12:30 AM"
        }
      ],
      "events": [],
      "lat": 51.037552,
      "lng": -114.055192,
      "image": "",
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "First Aid"
      }
    },
    {
      "id": "first-aid-midway",
      "title": "First Aid (Big Four / Midway)",
      "x": 39.1,
      "y": 47.5,
      "placeTypes": [
        "First Aid"
      ],
      "categories": [],
      "pinKind": "first-aid",
      "description": "Midway first aid post offering immediate medical support, hydration, and cooling assistance.",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "10:00 AM \u2013 12:30 AM"
        }
      ],
      "events": [],
      "lat": 51.036164,
      "lng": -114.057513,
      "image": "",
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "First Aid"
      }
    },
    {
      "id": "first-aid-gmc",
      "title": "First Aid (GMC Stadium)",
      "x": 44.5,
      "y": 60.2,
      "placeTypes": [
        "First Aid"
      ],
      "categories": [],
      "pinKind": "first-aid",
      "description": "GMC Stadium concourse medical clinic serving rodeo & grandstand spectators.",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "11:00 AM \u2013 11:30 PM"
        }
      ],
      "events": [],
      "lat": 51.033932,
      "lng": -114.055459,
      "image": "",
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "First Aid"
      }
    },
    {
      "id": "first-aid-elbow",
      "title": "First Aid (Elbow River Camp)",
      "x": 62.6,
      "y": 37.8,
      "placeTypes": [
        "First Aid"
      ],
      "categories": [],
      "pinKind": "first-aid",
      "description": "First aid post serving Elbow River Camp and eastern park grounds.",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "10:00 AM \u2013 9:30 PM"
        }
      ],
      "events": [],
      "lat": 51.037868,
      "lng": -114.048572,
      "image": "",
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "First Aid"
      }
    },
    {
      "id": "bmo-atm-victoria",
      "title": "BMO ATM (Victoria Park Entry)",
      "x": 36.2,
      "y": 37.9,
      "placeTypes": [
        "ATMs"
      ],
      "categories": [],
      "pinKind": "atm",
      "description": "24-hour BMO ATM cash dispenser just inside Victoria Park Entry.",
      "hours": [
        {
          "day": "Daily",
          "hours": "Park Hours"
        }
      ],
      "events": [],
      "lat": 51.037851,
      "lng": -114.058616,
      "image": "",
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "ATMs"
      }
    },
    {
      "id": "bmo-atm-bmo",
      "title": "BMO ATM (BMO Centre)",
      "x": 43.7,
      "y": 37.2,
      "placeTypes": [
        "ATMs"
      ],
      "categories": [],
      "pinKind": "atm",
      "description": "Indoor BMO ATM bank machines inside BMO Centre main concourse.",
      "hours": [
        {
          "day": "Daily",
          "hours": "10:00 AM \u2013 10:00 PM"
        }
      ],
      "events": [],
      "lat": 51.037974,
      "lng": -114.055763,
      "image": "",
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "ATMs"
      }
    },
    {
      "id": "bmo-atm-big4",
      "title": "BMO ATM (Big Four Roadhouse)",
      "x": 38.2,
      "y": 46.2,
      "placeTypes": [
        "ATMs"
      ],
      "categories": [],
      "pinKind": "atm",
      "description": "BMO ATM inside The Big Four Roadhouse lobby.",
      "hours": [
        {
          "day": "Daily",
          "hours": "11:00 AM \u2013 1:00 AM"
        }
      ],
      "events": [],
      "lat": 51.036392,
      "lng": -114.057855,
      "image": "",
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "ATMs"
      }
    },
    {
      "id": "bmo-atm-gmc",
      "title": "BMO ATM (GMC Stadium)",
      "x": 44.3,
      "y": 62.2,
      "placeTypes": [
        "ATMs"
      ],
      "categories": [],
      "pinKind": "atm",
      "description": "BMO ATM located on GMC Stadium main concourse.",
      "hours": [
        {
          "day": "Daily",
          "hours": "11:00 AM \u2013 11:00 PM"
        }
      ],
      "events": [],
      "lat": 51.03358,
      "lng": -114.055535,
      "image": "",
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "ATMs"
      }
    },
    {
      "id": "mothers-room-bmo",
      "title": "Mothers' Room (BMO Centre)",
      "x": 42.3,
      "y": 36.1,
      "placeTypes": [
        "Mothers' Rooms"
      ],
      "categories": [
        "For Kids"
      ],
      "pinKind": "mothers-room",
      "description": "Private, quiet, air-conditioned nursing and baby changing suite inside BMO Centre.",
      "hours": [
        {
          "day": "Daily",
          "hours": "10:00 AM \u2013 10:00 PM"
        }
      ],
      "events": [],
      "lat": 51.038167,
      "lng": -114.056296,
      "image": "",
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "For Kids"
      }
    },
    {
      "id": "mothers-room-nutrien",
      "title": "Mothers' Room (Nutrien Centre)",
      "x": 46.3,
      "y": 50.6,
      "placeTypes": [
        "Mothers' Rooms"
      ],
      "categories": [
        "For Kids"
      ],
      "pinKind": "mothers-room",
      "description": "Private nursing and family changing room inside Nutrien Western Event Centre.",
      "hours": [
        {
          "day": "Daily",
          "hours": "9:30 AM \u2013 8:00 PM"
        }
      ],
      "events": [],
      "lat": 51.035619,
      "lng": -114.054774,
      "image": "",
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "For Kids"
      }
    },
    {
      "id": "lost-and-found",
      "title": "Lost & Found",
      "x": 43.2,
      "y": 39.8,
      "placeTypes": [
        "Lost and Found",
        "Guest Services"
      ],
      "categories": [],
      "pinKind": "lost-found",
      "description": "Central Stampede Park Lost & Found and Guest Services desk at BMO Centre.",
      "hours": [
        {
          "day": "Daily (July 9\u201318)",
          "hours": "9:00 AM \u2013 11:00 PM"
        }
      ],
      "events": [],
      "lat": 51.037517,
      "lng": -114.055953,
      "image": "",
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "Lost and Found, Guest Services"
      }
    },
    {
      "id": "calgary-police-security",
      "title": "Calgary Police Service & Park Security",
      "x": 49.0,
      "y": 41.2,
      "placeTypes": [
        "Security"
      ],
      "categories": [],
      "pinKind": "security",
      "description": "24-hour Calgary Police Service and Stampede Park Security command station.",
      "hours": [
        {
          "day": "Daily",
          "hours": "24 Hours"
        }
      ],
      "events": [],
      "lat": 51.037271,
      "lng": -114.053746,
      "image": "",
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "Security"
      }
    },
    {
      "id": "smoking-area-north",
      "title": "Designated Smoking Area (North Midway)",
      "x": 41.2,
      "y": 41.8,
      "placeTypes": [
        "Smoking Area"
      ],
      "categories": [],
      "pinKind": "smoking",
      "description": "Outdoor designated smoking and vaping zone north of the Midway.",
      "hours": [
        {
          "day": "Daily",
          "hours": "Park Hours"
        }
      ],
      "events": [],
      "lat": 51.037165,
      "lng": -114.056714,
      "image": "",
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "Smoking Area"
      }
    },
    {
      "id": "smoking-area-south",
      "title": "Designated Smoking Area (GMC South)",
      "x": 42.4,
      "y": 64.5,
      "placeTypes": [
        "Smoking Area"
      ],
      "categories": [],
      "pinKind": "smoking",
      "description": "Outdoor designated smoking and vaping zone south of GMC Stadium.",
      "hours": [
        {
          "day": "Daily",
          "hours": "Park Hours"
        }
      ],
      "events": [],
      "lat": 51.033176,
      "lng": -114.056257,
      "image": "",
      "details": {
        "accessibility": "Accessible ground-level park access.",
        "entryGate": "Victoria Park Entry or Stampede Trail Entry",
        "highlights": "Smoking Area"
      }
    }
  ]
};
