export interface TourEntry { time: string; title: string; description: string; }
export interface Tour { id: string; hidden?: boolean; excluded: string[]; priceFrom?: number; priceNote?: string; slug: string; title: string; category: string; duration: string; dates: string; image: string; alt: string; summary: string; intro: string; facts: string[][]; highlights: string[]; days: { title: string; entries: TourEntry[] }[]; included: string[]; notes: string[]; }
export const TOUR_PRICE = "text.price_to_be_added";
export const tours: Tour[] = [
  {
    "id": "DT-001",
    "priceFrom": 250,
    "priceNote": "pricing.groupSize",
    "slug": "zamky-transylvanii-therme",
    "title": "text.transylvania_s_castles_and_therme_bucharest",
    "category": "text.castles_and_spa",
    "duration": "programmes.duration2",
    "dates": "text.departure_dates_to_be_confirmed",
    "image": "/images/gallery/optimized/photo-07-full.webp",
    "alt": "text.palace_with_towers_beneath_a_cloudy_sky",
    "summary": "text.bran_bra_ov_cantacuzino_and_pele_explore",
    "intro": "text.an_activity_packed_weekend_combining_castles_a",
    "facts": [
      [
        "text.departure",
        "text.mohyliv_podilskyi"
      ],
      [
        "text.accommodation",
        "text.1_night_at_hotel_crocus"
      ],
      [
        "text.format",
        "text.group_tour"
      ]
    ],
    "highlights": [
      "text.bran_castle_and_free_time",
      "text.guided_sightseeing_tour_of_bra_ov",
      "text.cantacuzino_and_pele_castles",
      "text.pools_saunas_and_relaxation_areas_at_therme"
    ],
    "days": [
      {
        "title": "text.outward_journey_friday_saturday",
        "entries": [
          {
            "time": "22:00",
            "title": "text.departure_from_mohyliv_podilskyi",
            "description": "text.we_set_off_on_friday_evening"
          },
          {
            "time": "00:00–02:00",
            "title": "text.border_crossing",
            "description": "text.approximate_time"
          },
          {
            "time": "02:00–08:00",
            "title": "text.travel_through_romania",
            "description": "text.journey_to_our_first_stop"
          }
        ]
      },
      {
        "title": "text.day_1_saturday_bran_and_bra_ov",
        "entries": [
          {
            "time": "10:00",
            "title": "text.bran_castle",
            "description": "text.guided_tour_and_free_time"
          },
          {
            "time": "16:00",
            "title": "text.guided_sightseeing_tour_of_bra_ov",
            "description": "text.an_introduction_to_the_town"
          },
          {
            "time": "18:00",
            "title": "text.check_in_at_crocus",
            "description": "text.free_time_dinner_and_an_overnight_stay"
          }
        ]
      },
      {
        "title": "text.day_2_sunday_castles_and_thermal_relaxation",
        "entries": [
          {
            "time": "08:00–09:00",
            "title": "text.breakfast_at_the_hotel",
            "description": "text.get_ready_for_a_new_day"
          },
          {
            "time": "09:00",
            "title": "text.departure_from_the_hotel",
            "description": "text.we_continue_our_itinerary"
          },
          {
            "time": "10:00",
            "title": "text.cantacuzino_castle",
            "description": "text.a_tour_of_the_castle_associated_with"
          },
          {
            "time": "12:00",
            "title": "text.pele_castle",
            "description": "text.discover_king_carol_i_s_royal_residence"
          },
          {
            "time": "16:00",
            "title": "Therme Bucharest",
            "description": "text.pools_saunas_and_relaxation_areas"
          },
          {
            "time": "19:00",
            "title": "text.departure_for_ukraine",
            "description": "text.overnight_journey"
          }
        ]
      },
      {
        "title": "text.return_journey_monday",
        "entries": [
          {
            "time": "02:00–04:00",
            "title": "text.border_crossing",
            "description": "text.approximate_time"
          },
          {
            "time": "06:00",
            "title": "text.arrival_in_mohyliv_podilskyi",
            "description": "text.arrival_time_depends_on_road_conditions_and"
          }
        ]
      }
    ],
    "included": [
      "programmes.transfer",
      "programmes.insurance",
      "programmes.hotel1",
      "programmes.breakfast1",
      "programmes.brasovTour",
      "programmes.leader"
    ],
    "notes": [
      "text.all_times_are_approximate_the_itinerary_and"
    ],
    "excluded": [
      "programmes.castleSpaTickets"
    ]
  },
  {
    "id": "DT-002",
    "slug": "mistychna-transylvaniia",
    "title": "text.mystical_transylvania",
    "category": "programmes.mysticalCategory",
    "duration": "programmes.duration3",
    "dates": "text.departure_dates_to_be_confirmed",
    "image": "/images/gallery/optimized/photo-24-full.webp",
    "alt": "text.traveller_beside_castle_walls_and_a_tower_af3ba1",
    "summary": "programmes.mysticalSummary",
    "intro": "programmes.mysticalIntro",
    "facts": [
      [
        "text.accommodation",
        "programmes.hotel2"
      ],
      [
        "text.format",
        "text.group_tour"
      ]
    ],
    "highlights": [
      "text.bran_castle_and_free_time",
      "text.cantacuzino_and_pele_castles",
      "programmes.brasovTour"
    ],
    "days": [
      {
        "title": "programmes.mysticalCastles",
        "entries": [
          {
            "time": "",
            "title": "text.bran_castle",
            "description": "programmes.branDescription"
          },
          {
            "time": "",
            "title": "text.cantacuzino_castle",
            "description": "programmes.cantacuzinoDescription"
          },
          {
            "time": "",
            "title": "text.pele_castle",
            "description": "programmes.pelesDescription"
          }
        ]
      },
      {
        "title": "programmes.brasovWalk",
        "entries": [
          {
            "time": "",
            "title": "programmes.brasovTour",
            "description": "programmes.brasovDescription"
          }
        ]
      }
    ],
    "included": [
      "programmes.transfer",
      "programmes.insurance",
      "programmes.hotel2",
      "programmes.breakfast2",
      "programmes.brasovTour",
      "programmes.leader",
      "programmes.castleGrounds"
    ],
    "notes": [
      "programmes.schedule"
    ],
    "excluded": [
      "programmes.castleTickets"
    ],
    "priceFrom": 350,
    "priceNote": "pricing.groupSize"
  },
  {
    "id": "DT-003",
    "priceFrom": 250,
    "slug": "rizdvo-v-brashovi",
    "title": "text.winter_transylvania_christmas_in_bra_ov",
    "category": "text.christmas_getaway",
    "duration": "programmes.duration2",
    "dates": "text.winter_dates_to_be_confirmed",
    "image": "/images/brasov.webp",
    "alt": "text.panorama_of_bra_ov",
    "summary": "text.festive_lights_a_christmas_market_and_walks",
    "intro": "text.experience_the_winter_atmosphere_of_bra_ov",
    "facts": [
      [
        "text.tour_creator",
        "text.alina_donchevska"
      ],
      [
        "text.main_destination",
        "text.bra_ov"
      ],
      [
        "text.season",
        "text.winter"
      ],
      [
        "text.accommodation",
        "programmes.hotel1"
      ]
    ],
    "highlights": [
      "text.walks_through_medieval_bra_ov",
      "text.a_christmas_market_with_gifts_festive_lights",
      "text.winter_views_of_the_carpathians",
      "text.hot_chocolate_mulled_wine_and_romanian_cuisine",
      "text.scenic_spots_for_winter_photographs"
    ],
    "days": [
      {
        "title": "text.highlights_of_your_journey",
        "entries": [
          {
            "time": "",
            "title": "text.old_town",
            "description": "text.explore_bra_ov_s_streets_and_squares"
          },
          {
            "time": "",
            "title": "text.festive_market",
            "description": "text.lights_music_gifts_and_local_treats"
          },
          {
            "time": "",
            "title": "text.winter_scenery",
            "description": "text.time_for_photos_and_walks"
          }
        ]
      }
    ],
    "included": [
      "programmes.transfer",
      "programmes.insurance",
      "programmes.hotel1",
      "programmes.breakfast1",
      "programmes.brasovTour",
      "programmes.leader"
    ],
    "notes": [
      "programmes.schedule",
      "text.market_visits_depend_on_the_official_opening",
      "text.this_photo_shows_bra_ov_winter_photos"
    ],
    "excluded": []
  },
  {
    "id": "DT-004",
    "priceFrom": 350,
    "slug": "novorichni-sviata-3-v-1",
    "title": "text.fairytale_transylvania_three_in_one_festive_getaway",
    "category": "text.markets_castles_mountains",
    "duration": "programmes.duration3",
    "dates": "text.festive_dates_to_be_confirmed",
    "image": "/images/gallery/optimized/photo-22-full.webp",
    "alt": "text.traveller_on_a_terrace_overlooking_the_mountains",
    "summary": "text.three_experiences_in_one_journey_european_christmas",
    "intro": "programmes.festiveIntro",
    "facts": [
      [
        "text.tour_creator",
        "text.alina_donchevska"
      ],
      [
        "text.accommodation",
        "programmes.hotel2"
      ],
      [
        "text.three_experiences",
        "text.markets_castles_and_mountains"
      ]
    ],
    "highlights": [
      "programmes.festiveCastles",
      "programmes.festiveBrasov",
      "programmes.winterAttractions"
    ],
    "days": [
      {
        "title": "text.three_parts_of_your_journey",
        "entries": [
          {
            "time": "",
            "title": "text.castles",
            "description": "programmes.festiveCastleVisits"
          },
          {
            "time": "",
            "title": "text.christmas_markets",
            "description": "programmes.festiveTown"
          },
          {
            "time": "",
            "title": "text.winter_activities",
            "description": "programmes.festiveActivities"
          }
        ]
      }
    ],
    "included": [
      "programmes.transfer",
      "programmes.insurance",
      "programmes.hotel2",
      "programmes.breakfast2",
      "programmes.brasovTour",
      "programmes.leader",
      "programmes.castleGrounds",
      "programmes.winterVisits"
    ],
    "notes": [
      "programmes.schedule",
      "programmes.winterConditions",
      "programmes.winterParticipation",
      "text.this_photo_illustrates_the_mountain_scenery_it"
    ],
    "excluded": [
      "programmes.castleTickets"
    ]
  },
  {
    "id": "DT-005",
    "priceFrom": 350,
    "slug": "spa-weekend-rumuniia",
    "title": "text.romania_spa_getaway",
    "category": "text.therme_bucharest_and_castles",
    "duration": "programmes.duration3",
    "dates": "text.departure_dates_to_be_confirmed",
    "image": "/images/gallery/optimized/photo-10-full.webp",
    "alt": "text.historic_fa_ade_with_wooden_galleries",
    "summary": "text.bucharest_thermal_relaxation_pele_cantacuzino_bran_and",
    "intro": "programmes.spaIntro",
    "facts": [
      [
        "text.return",
        "text.mohyliv_podilskyi"
      ],
      [
        "text.accommodation",
        "programmes.hotel2"
      ],
      [
        "text.format",
        "text.sightseeing_and_spa_relaxation"
      ]
    ],
    "highlights": [
      "text.guided_sightseeing_tour_of_bucharest",
      "text.thermal_pools_at_therme_bucharest",
      "text.royal_pele_and_cantacuzino",
      "text.bran_castle_and_a_walk_through_bra"
    ],
    "days": [
      {
        "title": "programmes.spaOutward",
        "entries": [
          {
            "time": "20:00",
            "title": "text.departure_from_ukraine",
            "description": "text.the_meeting_point_will_be_confirmed_when"
          }
        ]
      },
      {
        "title": "programmes.spaDay1",
        "entries": [
          {
            "time": "10:00",
            "title": "text.arrival_in_bucharest",
            "description": "text.our_first_introduction_to_the_capital"
          },
          {
            "time": "11:00",
            "title": "text.guided_sightseeing_tour",
            "description": "text.the_city_s_architecture_history_and_character"
          },
          {
            "time": "13:00",
            "title": "Therme Bucharest",
            "description": "text.thermal_pools_tropical_greenery_and_water_attractions"
          },
          {
            "time": "18:00",
            "title": "text.hotel_check_in",
            "description": "text.rest_after_an_eventful_day"
          }
        ]
      },
      {
        "title": "programmes.spaDay2",
        "entries": [
          {
            "time": "08:30",
            "title": "text.breakfast_at_the_hotel",
            "description": "text.start_of_the_day"
          },
          {
            "time": "09:30",
            "title": "text.departure_towards_transylvania",
            "description": "text.travel_to_the_castles"
          },
          {
            "time": "12:30",
            "title": "text.pele_castle",
            "description": "text.a_royal_residence_architecture_and_stories"
          },
          {
            "time": "16:00",
            "title": "text.cantacuzino_castle",
            "description": "text.explore_the_palace_and_mountain_views"
          },
          {
            "time": "18:00",
            "title": "text.hotel_check_in",
            "description": "text.a_free_evening_to_relax"
          }
        ]
      },
      {
        "title": "programmes.spaDay3",
        "entries": [
          {
            "time": "08:30",
            "title": "text.breakfast_at_the_hotel",
            "description": "text.get_ready_for_sightseeing"
          },
          {
            "time": "09:30",
            "title": "text.departure_for_bran_castle",
            "description": "text.travel_along_the_itinerary"
          },
          {
            "time": "10:30",
            "title": "text.guided_tour_of_bran_castle",
            "description": "text.towers_corridors_history_and_legends"
          },
          {
            "time": "14:00",
            "title": "text.guided_sightseeing_tour_of_bra_ov",
            "description": "text.a_walk_through_the_old_town_photos"
          },
          {
            "time": "18:00",
            "title": "text.departure_for_ukraine",
            "description": "text.journey_home"
          }
        ]
      },
      {
        "title": "programmes.spaReturn",
        "entries": [
          {
            "time": "06:00",
            "title": "text.arrival_in_mohyliv_podilskyi",
            "description": "text.approximate_time"
          }
        ]
      }
    ],
    "included": [
      "programmes.transfer",
      "programmes.insurance",
      "programmes.hotel2",
      "programmes.breakfast2",
      "programmes.brasovTour",
      "programmes.leader",
      "text.guided_sightseeing_tour_of_bucharest"
    ],
    "notes": [
      "text.all_times_are_approximate_the_itinerary_and"
    ],
    "excluded": [
      "programmes.castleSpaTickets"
    ]
  },
  {
    "id": "DT-006",
    "priceFrom": 250,
    "priceNote": "pricing.groupSize",
    "slug": "transylvaniia-na-smak",
    "title": "text.a_taste_of_transylvania",
    "category": "text.signature_food_tour",
    "duration": "programmes.duration2",
    "dates": "text.departure_dates_to_be_confirmed",
    "image": "/images/gallery/optimized/photo-26-full.webp",
    "alt": "text.traveller_on_a_castle_gallery",
    "summary": "programmes.foodSummary",
    "intro": "programmes.foodIntro",
    "facts": [
      [
        "text.tour_creator",
        "text.alina_donchevska"
      ],
      [
        "text.accommodation",
        "programmes.hotel1"
      ],
      [
        "text.route",
        "programmes.foodRoute"
      ]
    ],
    "highlights": [
      "text.bran_castle",
      "programmes.cantacuzinoPark",
      "text.pele_castle",
      "programmes.brasovTour",
      "programmes.foodGuide"
    ],
    "days": [
      {
        "title": "programmes.foodPlaces",
        "entries": [
          {
            "time": "",
            "title": "text.bran_castle",
            "description": "programmes.foodBran"
          },
          {
            "time": "",
            "title": "text.cantacuzino_castle",
            "description": "programmes.foodCantacuzino"
          },
          {
            "time": "",
            "title": "text.pele_castle",
            "description": "programmes.foodPeles"
          },
          {
            "time": "",
            "title": "text.bra_ov",
            "description": "programmes.foodBrasov"
          }
        ]
      },
      {
        "title": "programmes.foodTraditions",
        "entries": [
          {
            "time": "",
            "title": "programmes.foodGuide",
            "description": "programmes.foodStories"
          }
        ]
      }
    ],
    "included": [
      "programmes.transfer",
      "programmes.insurance",
      "programmes.hotel1",
      "programmes.breakfast1",
      "programmes.brasovTour",
      "programmes.leader",
      "programmes.foodBranIncluded",
      "programmes.foodCantacuzinoIncluded",
      "programmes.foodPelesIncluded",
      "programmes.foodGuide"
    ],
    "notes": [
      "programmes.schedule",
      "text.please_tell_the_organiser_about_food_allergies"
    ],
    "excluded": [
      "programmes.castleTickets",
      "programmes.foodExtras"
    ]
  },
  {
    "id": "DT-007",
    "slug": "zymovyi-draiv-2027",
    "title": "text.winter_adventure_fairytale_transylvania",
    "category": "text.children_s_winter_holidays",
    "duration": "text.7_days",
    "dates": "text.4_10_january_2027",
    "image": "/images/brasov.webp",
    "alt": "text.panorama_of_the_city_of_bra_ov",
    "summary": "text.winter_bra_ov_bran_castle_a_water",
    "intro": "text.a_winter_programme_for_children_with_team",
    "facts": [
      [
        "text.dates",
        "text.4_10_january_2027"
      ],
      [
        "text.who_it_is_for",
        "text.children_age_range_to_be_confirmed"
      ],
      [
        "text.format",
        "text.winter_holiday_programme"
      ]
    ],
    "highlights": [
      "text.walks_through_bra_ov_and_festive_markets",
      "text.cable_car_ride_up_mount_t_mpa",
      "text.bran_castle_and_its_legends",
      "text.aquatic_paradise_water_park",
      "text.snow_tubing_sledging_and_a_conveyor_lift",
      "text.themed_parties_quests_and_challenges",
      "text.gifts_and_surprises_throughout_the_programme"
    ],
    "days": [
      {
        "title": "text.excursions_and_discoveries",
        "entries": [
          {
            "time": "",
            "title": "text.winter_bra_ov",
            "description": "text.walk_through_historic_streets_and_discover_the"
          },
          {
            "time": "",
            "title": "text.mount_t_mpa",
            "description": "text.a_ride_on_telecabina_t_mpa_and"
          },
          {
            "time": "",
            "title": "text.bran_castle",
            "description": "text.discover_the_castle_s_history_and_legends"
          }
        ]
      },
      {
        "title": "text.activities_and_team_adventures",
        "entries": [
          {
            "time": "",
            "title": "Aquatic Paradise",
            "description": "text.water_activities_and_relaxation_at_the_water"
          },
          {
            "time": "",
            "title": "text.winter_activities",
            "description": "text.snow_tubing_sledging_and_a_conveyor_lift_c101dc"
          },
          {
            "time": "",
            "title": "text.evenings_together",
            "description": "text.themed_parties_quests_team_challenges_and_surprises"
          }
        ]
      }
    ],
    "included": [
      "text.transfers",
      "text.accommodation",
      "text.three_meals_a_day",
      "text.excursions_in_winter_bra_ov",
      "text.team_adventures_and_surprises",
      "text.winter_activity_programme"
    ],
    "notes": [
      "text.the_hourly_schedule_for_each_of_the",
      "text.please_confirm_whether_admission_tickets_and_individual",
      "text.minimum_age_supervision_accommodation_transfer_arrangements_and",
      "text.markets_the_cable_car_and_winter_activities",
      "text.this_photo_shows_bra_ov_winter_photos"
    ],
    "excluded": [],
    "hidden": true
  }
];

export const publishedTours = tours.filter(tour => !tour.hidden);
