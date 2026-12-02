export interface TourEntry { time: string; title: string; description: string; }
export interface Tour { id: string; slug: string; title: string; category: string; duration: string; dates: string; image: string; alt: string; summary: string; intro: string; facts: string[][]; highlights: string[]; days: { title: string; entries: TourEntry[] }[]; included: string[]; notes: string[]; }
export const TOUR_PRICE = "text.price_to_be_added";
export const tours: Tour[] = [
  {
    "id": "DT-001",
    "slug": "zamky-transylvanii-therme",
    "title": "text.transylvania_s_castles_and_therme_bucharest",
    "category": "text.castles_and_spa",
    "duration": "text.2_days_travel_1_night",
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
    "included": [],
    "notes": [
      "text.all_times_are_approximate_the_itinerary_and",
      "text.please_confirm_what_the_price_includes_meals"
    ]
  },
  {
    "id": "DT-002",
    "slug": "mistychna-transylvaniia-vip",
    "title": "text.mystical_transylvania",
    "category": "text.bespoke_vip_tour",
    "duration": "text.tailored_duration",
    "dates": "text.dates_by_arrangement",
    "image": "/images/gallery/optimized/photo-24-full.webp",
    "alt": "text.traveller_beside_castle_walls_and_a_tower_af3ba1",
    "summary": "text.your_group_your_pace_and_a_personalised",
    "intro": "text.a_bespoke_journey_for_a_small_circle",
    "facts": [
      [
        "text.tour_creator",
        "text.alina_donchevska"
      ],
      [
        "text.format",
        "text.private_group"
      ],
      [
        "text.route",
        "text.tailored_to_your_preferences"
      ]
    ],
    "highlights": [
      "text.for_friends_and_small_groups",
      "text.for_women_s_clubs_and_communities",
      "text.for_teams_and_like_minded_travellers",
      "text.a_personalised_pace_atmosphere_and_itinerary"
    ],
    "days": [
      {
        "title": "text.how_we_create_your_journey",
        "entries": [
          {
            "time": "01",
            "title": "text.getting_to_know_your_group",
            "description": "text.we_discuss_your_interests_preferences_group_size"
          },
          {
            "time": "02",
            "title": "text.a_bespoke_itinerary",
            "description": "text.we_design_an_itinerary_combining_the_places"
          },
          {
            "time": "03",
            "title": "text.agreeing_the_details",
            "description": "text.we_confirm_the_duration_transport_accommodation_and"
          }
        ]
      }
    ],
    "included": [],
    "notes": [
      "text.this_is_a_tailored_programme_the_daily",
      "text.the_price_available_dates_and_included_services"
    ]
  },
  {
    "id": "DT-003",
    "slug": "rizdvo-v-brashovi",
    "title": "text.winter_transylvania_christmas_in_bra_ov",
    "category": "text.christmas_getaway",
    "duration": "text.duration_to_be_confirmed",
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
    "included": [],
    "notes": [
      "text.exact_dates_duration_daily_itinerary_transport_and",
      "text.market_visits_depend_on_the_official_opening",
      "text.this_photo_shows_bra_ov_winter_photos"
    ]
  },
  {
    "id": "DT-004",
    "slug": "novorichni-sviata-3-v-1",
    "title": "text.fairytale_transylvania_three_in_one_festive_getaway",
    "category": "text.markets_castles_mountains",
    "duration": "text.duration_to_be_confirmed",
    "dates": "text.festive_dates_to_be_confirmed",
    "image": "/images/gallery/optimized/photo-22-full.webp",
    "alt": "text.traveller_on_a_terrace_overlooking_the_mountains",
    "summary": "text.three_experiences_in_one_journey_european_christmas",
    "intro": "text.a_festive_journey_with_alina_donchevska_bringing",
    "facts": [
      [
        "text.tour_creator",
        "text.alina_donchevska"
      ],
      [
        "text.format",
        "text.festive_getaway"
      ],
      [
        "text.three_experiences",
        "text.markets_castles_and_mountains"
      ]
    ],
    "highlights": [
      "text.european_christmas_markets",
      "text.transylvania_s_castles_and_historic_architecture",
      "text.a_ski_resort_and_scenic_viewpoints",
      "text.carpathian_panoramas_and_a_festive_atmosphere"
    ],
    "days": [
      {
        "title": "text.three_parts_of_your_journey",
        "entries": [
          {
            "time": "01",
            "title": "text.christmas_markets",
            "description": "text.festive_lights_local_treats_and_walks"
          },
          {
            "time": "02",
            "title": "text.castles",
            "description": "text.discover_the_region_s_history_and_architecture"
          },
          {
            "time": "03",
            "title": "text.mountains",
            "description": "text.a_ski_resort_viewpoints_and_mountain_panoramas"
          }
        ]
      }
    ],
    "included": [],
    "notes": [
      "text.the_specific_towns_castles_resort_dates_and",
      "text.markets_lifts_and_winter_activities_depend_on",
      "text.this_photo_illustrates_the_mountain_scenery_it"
    ]
  },
  {
    "id": "DT-005",
    "slug": "spa-weekend-rumuniia",
    "title": "text.romania_spa_getaway",
    "category": "text.therme_bucharest_and_castles",
    "duration": "text.5_days_including_travel",
    "dates": "text.departure_dates_to_be_confirmed",
    "image": "/images/gallery/optimized/photo-10-full.webp",
    "alt": "text.historic_fa_ade_with_wooden_galleries",
    "summary": "text.bucharest_thermal_relaxation_pele_cantacuzino_bran_and",
    "intro": "text.combine_relaxation_at_therme_bucharest_with_visits",
    "facts": [
      [
        "text.return",
        "text.mohyliv_podilskyi"
      ],
      [
        "text.accommodation",
        "text.hotels_along_the_itinerary"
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
        "title": "text.day_1_journey_to_romania",
        "entries": [
          {
            "time": "20:00",
            "title": "text.departure_from_ukraine",
            "description": "text.the_meeting_point_will_be_confirmed_when"
          }
        ]
      },
      {
        "title": "text.day_2_bucharest_and_therme_bucharest",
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
        "title": "text.day_3_pele_and_cantacuzino",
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
        "title": "text.day_4_bran_and_bra_ov",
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
        "title": "text.day_5_return_home",
        "entries": [
          {
            "time": "06:00",
            "title": "text.arrival_in_mohyliv_podilskyi",
            "description": "text.approximate_time"
          }
        ]
      }
    ],
    "included": [],
    "notes": [
      "text.all_times_are_approximate_the_itinerary_and",
      "text.hotel_names_included_services_admission_fees_and"
    ]
  },
  {
    "id": "DT-006",
    "slug": "transylvaniia-na-smak",
    "title": "text.a_taste_of_transylvania",
    "category": "text.signature_food_tour",
    "duration": "text.2_days_4_stops",
    "dates": "text.departure_dates_to_be_confirmed",
    "image": "/images/gallery/optimized/photo-26-full.webp",
    "alt": "text.traveller_on_a_castle_gallery",
    "summary": "text.coffee_ciorb_papana_i_local_cheeses_and",
    "intro": "text.alina_donchevska_s_original_itinerary_brings_together",
    "facts": [
      [
        "text.tour_creator",
        "text.alina_donchevska"
      ],
      [
        "text.format",
        "text.culinary_journey"
      ],
      [
        "text.route",
        "text.bran_bra_ov_cheese_producer_sinaia"
      ]
    ],
    "highlights": [
      "text.turkish_style_coffee_near_bran",
      "text.romanian_ciorb_and_papana_i_in_bra",
      "text.an_introduction_to_local_cheesemaking",
      "text.pele_castle_and_grilled_mici"
    ],
    "days": [
      {
        "title": "text.day_1_bran_and_bra_ov",
        "entries": [
          {
            "time": "text.stop_1",
            "title": "text.bran_castle_coffee_with_a_story",
            "description": "text.explore_the_castle_then_taste_turkish_style"
          },
          {
            "time": "text.stop_2",
            "title": "text.bra_ov_ciorb_and_papana_i",
            "description": "text.traditional_sour_soup_and_a_cottage_cheese"
          }
        ]
      },
      {
        "title": "text.day_2_cheesemaking_and_royal_pele",
        "entries": [
          {
            "time": "text.stop_3",
            "title": "text.cheese_producer_local_traditions",
            "description": "text.meet_the_producer_learn_about_cheesemaking_and"
          },
          {
            "time": "text.stop_4",
            "title": "text.sinaia_and_pele_castle",
            "description": "text.explore_the_architecture_and_history_of_the"
          }
        ]
      }
    ],
    "included": [],
    "notes": [
      "text.visits_and_tastings_must_be_arranged_with",
      "text.travel_time_departure_point_accommodation_included_services",
      "text.please_tell_the_organiser_about_food_allergies"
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
    ]
  }
];
