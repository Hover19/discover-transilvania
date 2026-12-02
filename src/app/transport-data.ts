export interface TransportPhoto { image: string; alt: string; width: number; height: number; }
export interface TransportGroup { slug: string; title: string; description: string; features: string[]; note: string; photos: TransportPhoto[]; }
export const transportGroups: TransportGroup[] = [
  {
    "slug": "minibuses",
    "title": "text.minibuses",
    "description": "text.explore_our_minibuses_and_their_interiors_the",
    "features": [
      "text.individual_passenger_seats_with_armrests",
      "text.overhead_shelves_for_belongings",
      "text.window_curtains",
      "text.interior_lighting_and_ventilation_panels"
    ],
    "note": "text.please_confirm_the_specific_vehicle_seating_capacity",
    "photos": [
      {
        "image": "/images/transport/minibuses/exterior.png",
        "alt": "text.blue_and_white_minibuses_beside_a_mountain",
        "width": 591,
        "height": 1280
      },
      {
        "image": "/images/transport/minibuses/interior-rear.jpg",
        "alt": "text.rear_of_the_minibus_interior_with_passenger",
        "width": 960,
        "height": 1280
      },
      {
        "image": "/images/transport/minibuses/interior-seats.jpg",
        "alt": "text.passenger_seats_with_armrests_beside_the_windows",
        "width": 720,
        "height": 1280
      },
      {
        "image": "/images/transport/minibuses/interior-aisle.jpg",
        "alt": "text.aisle_between_seat_rows_overhead_shelves_and",
        "width": 960,
        "height": 1280
      }
    ]
  },
  {
    "slug": "tourist-coach",
    "title": "text.touring_coach",
    "description": "text.a_coach_for_group_travel_the_photos",
    "features": [
      "text.paired_passenger_seats_with_armrests",
      "text.overhead_shelves_for_hand_luggage",
      "text.window_curtains",
      "text.lighting_and_ventilation_panels_above_the_seats"
    ],
    "note": "text.please_confirm_seating_capacity_facilities_and_whether",
    "photos": [
      {
        "image": "/images/transport/coach/exterior.jpg",
        "alt": "text.vdl_touring_coach_front_view",
        "width": 960,
        "height": 1280
      },
      {
        "image": "/images/transport/coach/interior-front.jpg",
        "alt": "text.coach_interior_with_rows_of_blue_seats",
        "width": 960,
        "height": 1280
      },
      {
        "image": "/images/transport/coach/interior-rear.jpg",
        "alt": "text.coach_aisle_passenger_seats_and_overhead_shelves",
        "width": 960,
        "height": 1280
      }
    ]
  },
  {
    "slug": "double-decker",
    "title": "text.double_decker_coach",
    "description": "text.a_red_double_decker_coach_for_group",
    "features": [
      "text.paired_passenger_seats_with_armrests",
      "text.central_aisle_between_seat_rows",
      "text.overhead_shelves_for_hand_luggage",
      "text.large_side_windows"
    ],
    "note": "text.please_confirm_seating_capacity_facilities_and_whether",
    "photos": [
      {
        "image": "/images/transport/double-decker/exterior.jpg",
        "alt": "text.red_double_decker_touring_coach_near_the",
        "width": 1024,
        "height": 1280
      },
      {
        "image": "/images/transport/double-decker/interior.jpg",
        "alt": "text.coach_interior_with_red_and_cream_seats",
        "width": 1280,
        "height": 960
      }
    ]
  }
];
