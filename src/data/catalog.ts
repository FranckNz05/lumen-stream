// Catalogue public : ce que tout le monde peut voir (fiches, affiches).
// Les adresses des fichiers video sont a part, dans media.server.ts, et ne
// sont servies qu'aux abonnes par /api/stream.
// Uniquement des oeuvres sous licence libre ou entrees dans le domaine public.

export type Episode = {
  number: number;
  title: string;
  synopsis: string;
  /** duree en secondes */
  duration: number;
  poster: string;
  qualities: number[];
  sourcePage: string;
};

export type Season = { number: number; episodes: Episode[] };

export type Title = {
  slug: string;
  kind: "film" | "serie";
  title: string;
  year: number;
  genres: string[];
  director: string;
  license: string;
  synopsis: string;
  /** duree en secondes (somme des episodes pour une serie) */
  duration: number;
  poster: string;
  sourcePage: string;
  /** qualites disponibles, en lignes (240, 480, 1080) */
  qualities: number[];
  seasons?: Season[];
};

export const catalog: Title[] = [
  {
    "slug": "big-buck-bunny",
    "kind": "film",
    "title": "Big Buck Bunny",
    "year": 2008,
    "genres": [
      "Animation",
      "Comédie"
    ],
    "director": "Sacha Goedegebure",
    "license": "CC BY 3.0 — Blender Foundation",
    "synopsis": "Un lapin géant au grand cœur voit sa tranquillité troublée par trois rongeurs farceurs. Il décide de leur donner une leçon qu'ils ne sont pas près d'oublier.",
    "duration": 635,
    "poster": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c0/Big_Buck_Bunny_4K.webm/960px-Big_Buck_Bunny_4K.webm.jpg",
    "sourcePage": "https://commons.wikimedia.org/wiki/File:Big_Buck_Bunny_4K.webm",
    "qualities": [
      240,
      480,
      1080
    ]
  },
  {
    "slug": "sintel",
    "kind": "film",
    "title": "Sintel",
    "year": 2010,
    "genres": [
      "Animation",
      "Aventure",
      "Fantastique"
    ],
    "director": "Colin Levy",
    "license": "CC BY 3.0 — Blender Foundation",
    "synopsis": "Une jeune femme solitaire parcourt des terres hostiles à la recherche du bébé dragon qu'elle avait recueilli et qu'on lui a arraché.",
    "duration": 888,
    "poster": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f1/Sintel_movie_4K.webm/960px-Sintel_movie_4K.webm.jpg",
    "sourcePage": "https://commons.wikimedia.org/wiki/File:Sintel_movie_4K.webm",
    "qualities": [
      240,
      480,
      1080
    ]
  },
  {
    "slug": "tears-of-steel",
    "kind": "film",
    "title": "Tears of Steel",
    "year": 2012,
    "genres": [
      "Science-fiction",
      "Action"
    ],
    "director": "Ian Hubert",
    "license": "CC BY 3.0 — Blender Foundation",
    "synopsis": "Dans un Amsterdam futuriste, un groupe de scientifiques tente de sauver le monde d'une invasion de robots en rejouant une rupture amoureuse.",
    "duration": 734,
    "poster": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/10/Tears_of_Steel_in_4k_-_Official_Blender_Foundation_release.webm/960px-Tears_of_Steel_in_4k_-_Official_Blender_Foundation_release.webm.jpg",
    "sourcePage": "https://commons.wikimedia.org/wiki/File:Tears_of_Steel_in_4k_-_Official_Blender_Foundation_release.webm",
    "qualities": [
      240,
      480,
      1080
    ]
  },
  {
    "slug": "elephants-dream",
    "kind": "film",
    "title": "Elephants Dream",
    "year": 2006,
    "genres": [
      "Animation",
      "Science-fiction"
    ],
    "director": "Bassam Kurdali",
    "license": "CC BY 2.5 — Blender Foundation",
    "synopsis": "Deux hommes, Emo et Proog, explorent une machine infinie et étrange. Chacun en a une vision radicalement différente.",
    "duration": 658,
    "poster": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a2/Elephants_Dream_%282006%29.webm/960px-Elephants_Dream_%282006%29.webm.jpg",
    "sourcePage": "https://commons.wikimedia.org/wiki/File:Elephants_Dream_(2006).webm",
    "qualities": [
      240,
      480,
      1080
    ]
  },
  {
    "slug": "spring",
    "kind": "film",
    "title": "Spring",
    "year": 2019,
    "genres": [
      "Animation",
      "Fantastique"
    ],
    "director": "Andy Goralczyk",
    "license": "CC BY 4.0 — Blender Foundation",
    "synopsis": "Une bergère et son chien affrontent les esprits anciens de la montagne pour que le cycle de la vie puisse continuer.",
    "duration": 464,
    "poster": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a5/Spring_-_Blender_Open_Movie.webm/960px-Spring_-_Blender_Open_Movie.webm.jpg",
    "sourcePage": "https://commons.wikimedia.org/wiki/File:Spring_-_Blender_Open_Movie.webm",
    "qualities": [
      240,
      480,
      1080
    ]
  },
  {
    "slug": "cosmos-laundromat",
    "kind": "film",
    "title": "Cosmos Laundromat",
    "year": 2015,
    "genres": [
      "Animation",
      "Comédie",
      "Fantastique"
    ],
    "director": "Mathieu Auvray",
    "license": "CC BY 4.0 — Blender Foundation",
    "synopsis": "Franck, un mouton désabusé, rencontre un mystérieux vendeur qui lui propose une vie nouvelle, puis une autre, puis encore une autre.",
    "duration": 731,
    "poster": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/36/Cosmos_Laundromat_-_First_Cycle_-_Official_Blender_Foundation_release.webm/960px-Cosmos_Laundromat_-_First_Cycle_-_Official_Blender_Foundation_release.webm.jpg",
    "sourcePage": "https://commons.wikimedia.org/wiki/File:Cosmos_Laundromat_-_First_Cycle_-_Official_Blender_Foundation_release.webm",
    "qualities": [
      240,
      480,
      1080
    ]
  },
  {
    "slug": "caminandes",
    "kind": "serie",
    "title": "Caminandes",
    "year": 2013,
    "genres": [
      "Animation",
      "Comédie"
    ],
    "director": "Pablo Vazquez",
    "license": "CC BY 3.0 — Blender Foundation",
    "synopsis": "Les aventures de Koro, un lama têtu de Patagonie, prêt à tout pour obtenir ce qu'il veut. Une série de courts métrages de la Blender Foundation.",
    "duration": 386,
    "poster": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d0/Caminandes-_Llama_Drama_-_Short_Movie.ogv/960px-Caminandes-_Llama_Drama_-_Short_Movie.ogv.jpg",
    "sourcePage": "https://commons.wikimedia.org/wiki/File:Caminandes-_Llama_Drama_-_Short_Movie.ogv",
    "qualities": [
      240,
      480,
      1080
    ],
    "seasons": [
      {
        "number": 1,
        "episodes": [
          {
            "number": 1,
            "title": "Llama Drama",
            "synopsis": "Koro veut traverser la route. Une clôture électrique a d'autres projets.",
            "duration": 90,
            "poster": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d0/Caminandes-_Llama_Drama_-_Short_Movie.ogv/960px-Caminandes-_Llama_Drama_-_Short_Movie.ogv.jpg",
            "qualities": [
              240,
              480,
              1080
            ],
            "sourcePage": "https://commons.wikimedia.org/wiki/File:Caminandes-_Llama_Drama_-_Short_Movie.ogv"
          },
          {
            "number": 2,
            "title": "Gran Dillama",
            "synopsis": "Koro lorgne l'herbe, plus verte de l'autre côté de la clôture. Tous les moyens sont bons pour l'atteindre.",
            "duration": 146,
            "poster": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7c/Caminandes_-_Gran_Dillama_-_Blender_Foundation%27s_new_Open_Movie.webm/960px-Caminandes_-_Gran_Dillama_-_Blender_Foundation%27s_new_Open_Movie.webm.jpg",
            "qualities": [
              240,
              480,
              1080
            ],
            "sourcePage": "https://commons.wikimedia.org/wiki/File:Caminandes_-_Gran_Dillama_-_Blender_Foundation%27s_new_Open_Movie.webm"
          },
          {
            "number": 3,
            "title": "Llamigos",
            "synopsis": "En plein hiver, Koro croise un manchot affamé. Leur rivalité pour une baie se transforme en amitié.",
            "duration": 150,
            "poster": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ab/Caminandes_3_-_Llamigos_-_Blender_Animated_Short.webm/960px-Caminandes_3_-_Llamigos_-_Blender_Animated_Short.webm.jpg",
            "qualities": [
              240,
              480,
              1080
            ],
            "sourcePage": "https://commons.wikimedia.org/wiki/File:Caminandes_3_-_Llamigos_-_Blender_Animated_Short.webm"
          }
        ]
      }
    ]
  },
  {
    "slug": "sprite-fright",
    "kind": "film",
    "title": "Sprite Fright",
    "year": 2021,
    "genres": [
      "Animation",
      "Horreur",
      "Comédie"
    ],
    "director": "Matthew Luhn",
    "license": "CC BY 4.0 — Blender Foundation",
    "synopsis": "Une bande d'adolescents en week-end en forêt découvre que les adorables lutins de la mousse ont très mauvais caractère.",
    "duration": 630,
    "poster": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/76/Sprite_Fright_-_Blender_Open_Movie-full_movie.webm/960px-Sprite_Fright_-_Blender_Open_Movie-full_movie.webm.jpg",
    "sourcePage": "https://commons.wikimedia.org/wiki/File:Sprite_Fright_-_Blender_Open_Movie-full_movie.webm",
    "qualities": [
      240,
      480,
      1080
    ]
  },
  {
    "slug": "nosferatu",
    "kind": "film",
    "title": "Nosferatu",
    "year": 1922,
    "genres": [
      "Horreur",
      "Classique"
    ],
    "director": "F. W. Murnau",
    "license": "Domaine public",
    "synopsis": "L'agent immobilier Hutter se rend dans les Carpates pour vendre une maison au comte Orlok, sans savoir qu'il ramène la peste avec lui.",
    "duration": 5519,
    "poster": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/78/Nosferatu_%281922%29.webm/960px-Nosferatu_%281922%29.webm.jpg",
    "sourcePage": "https://commons.wikimedia.org/wiki/File:Nosferatu_(1922).webm",
    "qualities": [
      240,
      480,
      1080
    ]
  },
  {
    "slug": "night-of-the-living-dead",
    "kind": "film",
    "title": "La Nuit des morts-vivants",
    "year": 1968,
    "genres": [
      "Horreur",
      "Classique"
    ],
    "director": "George A. Romero",
    "license": "Domaine public",
    "synopsis": "Un groupe d'inconnus se barricade dans une ferme isolée alors que les morts se relèvent et encerclent la maison.",
    "duration": 5753,
    "poster": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/24/Night_of_the_Living_Dead_%281968%29.webm/960px-Night_of_the_Living_Dead_%281968%29.webm.jpg",
    "sourcePage": "https://commons.wikimedia.org/wiki/File:Night_of_the_Living_Dead_(1968).webm",
    "qualities": [
      240,
      480,
      1080
    ]
  },
  {
    "slug": "sherlock-jr",
    "kind": "film",
    "title": "Sherlock Junior",
    "year": 1924,
    "genres": [
      "Comédie",
      "Classique"
    ],
    "director": "Buster Keaton",
    "license": "Domaine public",
    "synopsis": "Un projectionniste qui rêve d'être détective s'endort pendant la séance et se retrouve à l'intérieur du film.",
    "duration": 2646,
    "poster": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/95/Sherlock_Jr._%281924%29.webm/960px-Sherlock_Jr._%281924%29.webm.jpg",
    "sourcePage": "https://commons.wikimedia.org/wiki/File:Sherlock_Jr._(1924).webm",
    "qualities": [
      240,
      480,
      1080
    ]
  },
  {
    "slug": "the-general",
    "kind": "film",
    "title": "Le Mécano de la General",
    "year": 1926,
    "genres": [
      "Comédie",
      "Action",
      "Classique"
    ],
    "director": "Buster Keaton, Clyde Bruckman",
    "license": "Domaine public",
    "synopsis": "Pendant la guerre de Sécession, un mécanicien poursuit seul les espions qui lui ont volé sa locomotive et sa fiancée.",
    "duration": 4552,
    "poster": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ee/The_General_%281926%29.webm/960px-The_General_%281926%29.webm.jpg",
    "sourcePage": "https://commons.wikimedia.org/wiki/File:The_General_(1926).webm",
    "qualities": [
      240,
      480,
      1080
    ]
  },
  {
    "slug": "the-kid",
    "kind": "film",
    "title": "Le Kid",
    "year": 1921,
    "genres": [
      "Comédie",
      "Drame",
      "Classique"
    ],
    "director": "Charlie Chaplin",
    "license": "Domaine public",
    "synopsis": "Charlot recueille un bébé abandonné et l'élève comme son fils, jusqu'au jour où les services sociaux s'en mêlent.",
    "duration": 4196,
    "poster": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ea/The_Kid_%281921%29.webm/960px-The_Kid_%281921%29.webm.jpg",
    "sourcePage": "https://commons.wikimedia.org/wiki/File:The_Kid_(1921).webm",
    "qualities": [
      240,
      480,
      1080
    ]
  },
  {
    "slug": "voyage-dans-la-lune",
    "kind": "film",
    "title": "Le Voyage dans la Lune",
    "year": 1902,
    "genres": [
      "Science-fiction",
      "Classique"
    ],
    "director": "Georges Melies",
    "license": "Domaine public",
    "synopsis": "Des astronomes embarquent dans un obus tiré par un canon géant et atterrissent dans l'œil de la Lune. Version coloriée.",
    "duration": 872,
    "poster": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b5/Le_Voyage_dans_la_Lune_%281902%2C_color%29.webm/960px-Le_Voyage_dans_la_Lune_%281902%2C_color%29.webm.jpg",
    "sourcePage": "https://commons.wikimedia.org/wiki/File:Le_Voyage_dans_la_Lune_(1902,_color).webm",
    "qualities": [
      240,
      480,
      1080
    ]
  },
  {
    "slug": "charade",
    "kind": "film",
    "title": "Charade",
    "year": 1963,
    "genres": [
      "Thriller",
      "Comédie",
      "Classique"
    ],
    "director": "Stanley Donen",
    "license": "Domaine public",
    "synopsis": "À Paris, une jeune veuve est traquée par les complices de son mari, qui cherchent un butin disparu. Avec Audrey Hepburn et Cary Grant.",
    "duration": 6804,
    "poster": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dc/Charade_%281963%29.webm/960px-Charade_%281963%29.webm.jpg",
    "sourcePage": "https://commons.wikimedia.org/wiki/File:Charade_(1963).webm",
    "qualities": [
      240,
      480
    ]
  },
  {
    "slug": "caligari",
    "kind": "film",
    "title": "Le Cabinet du docteur Caligari",
    "year": 1920,
    "genres": [
      "Horreur",
      "Thriller",
      "Classique"
    ],
    "director": "Robert Wiene",
    "license": "Domaine public",
    "synopsis": "Un hypnotiseur forain exhibe un somnambule capable de prédire l'avenir. Peu après, les meurtres commencent.",
    "duration": 4527,
    "poster": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/88/The_Cabinet_of_Dr._Caligari_%281920%29.webm/960px-The_Cabinet_of_Dr._Caligari_%281920%29.webm.jpg",
    "sourcePage": "https://commons.wikimedia.org/wiki/File:The_Cabinet_of_Dr._Caligari_(1920).webm",
    "qualities": [
      240,
      480,
      1080
    ]
  },
  {
    "slug": "keaton-courts-metrages",
    "kind": "serie",
    "title": "Buster Keaton : les courts métrages",
    "year": 1920,
    "genres": [
      "Comédie",
      "Classique"
    ],
    "director": "Buster Keaton, Edward F. Cline",
    "license": "Domaine public",
    "synopsis": "Les meilleurs courts métrages burlesques de Buster Keaton, l'homme qui ne souriait jamais : cascades, inventions et poursuites folles.",
    "duration": 5089,
    "poster": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f0/One_Week_%281920%29.webm/500px-One_Week_%281920%29.webm.jpg",
    "sourcePage": "https://commons.wikimedia.org/wiki/File:One_Week_(1920).webm",
    "qualities": [
      240,
      480,
      1080
    ],
    "seasons": [
      {
        "number": 1,
        "episodes": [
          {
            "number": 1,
            "title": "La Maison démontable",
            "synopsis": "Deux jeunes mariés reçoivent une maison en kit. Un rival a échangé les numéros des caisses.",
            "duration": 1466,
            "poster": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f0/One_Week_%281920%29.webm/500px-One_Week_%281920%29.webm.jpg",
            "qualities": [
              240,
              480
            ],
            "sourcePage": "https://commons.wikimedia.org/wiki/File:One_Week_(1920).webm"
          },
          {
            "number": 2,
            "title": "L'Épouvantail",
            "synopsis": "Deux colocataires rivalisent pour le cœur de la fille d'un fermier, dans une maison truffée d'inventions.",
            "duration": 1073,
            "poster": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/75/The_Scarecrow_%281920%29.webm/960px-The_Scarecrow_%281920%29.webm.jpg",
            "qualities": [
              240,
              480
            ],
            "sourcePage": "https://commons.wikimedia.org/wiki/File:The_Scarecrow_(1920).webm"
          },
          {
            "number": 3,
            "title": "Malec chez les fantômes",
            "synopsis": "Keaton joue tous les rôles d'un spectacle de music-hall : musiciens, spectateurs et danseurs.",
            "duration": 1455,
            "poster": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/94/The_Play_House_%281921%29_by_Buster_Keaton_and_Edward_F._Cline.webm/960px-The_Play_House_%281921%29_by_Buster_Keaton_and_Edward_F._Cline.webm.jpg",
            "qualities": [
              240,
              480,
              1080
            ],
            "sourcePage": "https://commons.wikimedia.org/wiki/File:The_Play_House_(1921)_by_Buster_Keaton_and_Edward_F._Cline.webm"
          },
          {
            "number": 4,
            "title": "Frigo déménageur",
            "synopsis": "Pour prouver sa valeur, un jeune homme se lance dans les affaires et finit poursuivi par toute la police de la ville.",
            "duration": 1095,
            "poster": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/97/Cops_%281922%29.webm/960px-Cops_%281922%29.webm.jpg",
            "qualities": [
              240,
              480
            ],
            "sourcePage": "https://commons.wikimedia.org/wiki/File:Cops_(1922).webm"
          }
        ]
      }
    ]
  }
];
