export interface GuideCertificate { owner: string; title: string; detail: string; date: string; number: string; image: string; }
export interface Guide { slug: string; name: string; role: string; image: string; alt: string; summary: string; paragraphs: string[]; quote: string; certificates: GuideCertificate[]; }
export const guides: Guide[] = [
  {
    "slug": "alina-donchevska",
    "name": "text.alina_donchevska",
    "role": "text.tour_guide_historian_and_creator_of_bespoke",
    "image": "/images/gallery/optimized/photo-09-full.webp",
    "alt": "text.alina_donchevska_beside_the_carved_doors_of",
    "summary": "text.original_itineraries_and_quest_tours_across_ukraine",
    "paragraphs": [
      "text.i_am_a_certified_tour_guide_a",
      "text.my_speciality_is_turning_ordinary_excursions_into",
      "text.my_aim_is_not_simply_to_show"
    ],
    "quote": "text.travel_with_me_discover_the_world_its",
    "certificates": [
      {
        "owner": "text.alina_donchevska_3d9028",
        "title": "text.tourist_guide_qualification",
        "detail": "text.guide_training_and_qualification_programme_in_accordance",
        "date": "text.2024_valid_until_1_june_2027",
        "number": "GV/007/2024",
        "image": "/images/guides/alina/guide-qualification.jpg"
      },
      {
        "owner": "text.alina_donchevska_3d9028",
        "title": "text.tour_guides",
        "detail": "text.training_and_assessment_through_an_online_course",
        "date": "text.july_2025_5_5_training_hours",
        "number": "226-25",
        "image": "/images/guides/alina/tour-guides.jpg"
      },
      {
        "owner": "text.alina_donchevska_3d9028",
        "title": "text.city_tourism",
        "detail": "text.training_and_assessment_through_an_online_course",
        "date": "text.july_2025_5_5_training_hours",
        "number": "225-25",
        "image": "/images/guides/alina/city-tourism.jpg"
      }
    ]
  },
  {
    "slug": "evelina-lazebna",
    "name": "text.evelina_lazebna",
    "role": "text.certified_tour_guide_and_travel_organiser",
    "image": "/images/guides/evelina/portrait.jpg",
    "alt": "text.evelina_lazebna_on_stone_steps_with_a",
    "summary": "text.thoughtfully_organised_journeys_with_attention_to_people",
    "paragraphs": [
      "text.evelina_has_been_alina_donchevska_s_trusted",
      "text.she_holds_a_tour_guides_course_certificate",
      "text.responsible_approachable_and_attentive_to_people_and",
      "text.evelina_is_part_of_a_team_that"
    ],
    "quote": "",
    "certificates": [
      {
        "owner": "text.evelina_lazebna_05e6b1",
        "title": "text.tour_guides",
        "detail": "text.training_and_assessment_through_an_online_course_65e843",
        "date": "text.july_2025_5_5_training_hours",
        "number": "227-25",
        "image": "/images/guides/evelina/tour-guides.jpg"
      }
    ]
  },
  {
    "slug": "viktor-donchevskyi",
    "name": "text.viktor_donchevskyi",
    "role": "text.historical_expert_history_teacher_researcher_of_the",
    "image": "/images/guides/viktor/portrait.jpg",
    "alt": "text.viktor_donchevskyi_beside_a_sculpture_outside_a",
    "summary": "text.historical_context_in_depth_knowledge_and_engaging",
    "paragraphs": [
      "text.viktor_mykolaiovych_donchevskyi_is_an_experienced_educator",
      "text.his_professional_work_brings_together_a_deep",
      "text.as_a_historical_expert_on_our_tours",
      "text.his_goal_is_to_make_history_vivid"
    ],
    "quote": "text.the_past_is_not_silent_we_simply",
    "certificates": []
  }
];
