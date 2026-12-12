import "server-only";

// Adresses des fichiers video, par titre ("slug") ou par episode ("slug/s1e2").
// Ce module ne doit jamais etre importe cote client.

export type Source = { q: number; src: string };

export const media: Record<string, Source[]> = {
  "big-buck-bunny": [
    {
      "q": 240,
      "src": "https://upload.wikimedia.org/wikipedia/commons/transcoded/c/c0/Big_Buck_Bunny_4K.webm/Big_Buck_Bunny_4K.webm.240p.vp9.webm"
    },
    {
      "q": 480,
      "src": "https://upload.wikimedia.org/wikipedia/commons/transcoded/c/c0/Big_Buck_Bunny_4K.webm/Big_Buck_Bunny_4K.webm.480p.vp9.webm"
    },
    {
      "q": 1080,
      "src": "https://upload.wikimedia.org/wikipedia/commons/transcoded/c/c0/Big_Buck_Bunny_4K.webm/Big_Buck_Bunny_4K.webm.1080p.vp9.webm"
    }
  ],
  "sintel": [
    {
      "q": 240,
      "src": "https://upload.wikimedia.org/wikipedia/commons/transcoded/f/f1/Sintel_movie_4K.webm/Sintel_movie_4K.webm.240p.vp9.webm"
    },
    {
      "q": 480,
      "src": "https://upload.wikimedia.org/wikipedia/commons/transcoded/f/f1/Sintel_movie_4K.webm/Sintel_movie_4K.webm.480p.vp9.webm"
    },
    {
      "q": 1080,
      "src": "https://upload.wikimedia.org/wikipedia/commons/transcoded/f/f1/Sintel_movie_4K.webm/Sintel_movie_4K.webm.1080p.vp9.webm"
    }
  ],
  "tears-of-steel": [
    {
      "q": 240,
      "src": "https://upload.wikimedia.org/wikipedia/commons/transcoded/1/10/Tears_of_Steel_in_4k_-_Official_Blender_Foundation_release.webm/Tears_of_Steel_in_4k_-_Official_Blender_Foundation_release.webm.240p.vp9.webm"
    },
    {
      "q": 480,
      "src": "https://upload.wikimedia.org/wikipedia/commons/transcoded/1/10/Tears_of_Steel_in_4k_-_Official_Blender_Foundation_release.webm/Tears_of_Steel_in_4k_-_Official_Blender_Foundation_release.webm.480p.vp9.webm"
    },
    {
      "q": 1080,
      "src": "https://upload.wikimedia.org/wikipedia/commons/transcoded/1/10/Tears_of_Steel_in_4k_-_Official_Blender_Foundation_release.webm/Tears_of_Steel_in_4k_-_Official_Blender_Foundation_release.webm.1080p.vp9.webm"
    }
  ],
  "elephants-dream": [
    {
      "q": 240,
      "src": "https://upload.wikimedia.org/wikipedia/commons/transcoded/a/a2/Elephants_Dream_%282006%29.webm/Elephants_Dream_%282006%29.webm.240p.vp9.webm"
    },
    {
      "q": 480,
      "src": "https://upload.wikimedia.org/wikipedia/commons/transcoded/a/a2/Elephants_Dream_%282006%29.webm/Elephants_Dream_%282006%29.webm.480p.vp9.webm"
    },
    {
      "q": 1080,
      "src": "https://upload.wikimedia.org/wikipedia/commons/transcoded/a/a2/Elephants_Dream_%282006%29.webm/Elephants_Dream_%282006%29.webm.1080p.vp9.webm"
    }
  ],
  "spring": [
    {
      "q": 240,
      "src": "https://upload.wikimedia.org/wikipedia/commons/transcoded/a/a5/Spring_-_Blender_Open_Movie.webm/Spring_-_Blender_Open_Movie.webm.240p.vp9.webm"
    },
    {
      "q": 480,
      "src": "https://upload.wikimedia.org/wikipedia/commons/transcoded/a/a5/Spring_-_Blender_Open_Movie.webm/Spring_-_Blender_Open_Movie.webm.480p.vp9.webm"
    },
    {
      "q": 1080,
      "src": "https://upload.wikimedia.org/wikipedia/commons/transcoded/a/a5/Spring_-_Blender_Open_Movie.webm/Spring_-_Blender_Open_Movie.webm.1080p.vp9.webm"
    }
  ],
  "cosmos-laundromat": [
    {
      "q": 240,
      "src": "https://upload.wikimedia.org/wikipedia/commons/transcoded/3/36/Cosmos_Laundromat_-_First_Cycle_-_Official_Blender_Foundation_release.webm/Cosmos_Laundromat_-_First_Cycle_-_Official_Blender_Foundation_release.webm.240p.vp9.webm"
    },
    {
      "q": 480,
      "src": "https://upload.wikimedia.org/wikipedia/commons/transcoded/3/36/Cosmos_Laundromat_-_First_Cycle_-_Official_Blender_Foundation_release.webm/Cosmos_Laundromat_-_First_Cycle_-_Official_Blender_Foundation_release.webm.480p.vp9.webm"
    },
    {
      "q": 1080,
      "src": "https://upload.wikimedia.org/wikipedia/commons/transcoded/3/36/Cosmos_Laundromat_-_First_Cycle_-_Official_Blender_Foundation_release.webm/Cosmos_Laundromat_-_First_Cycle_-_Official_Blender_Foundation_release.webm.1080p.vp9.webm"
    }
  ],
  "sprite-fright": [
    {
      "q": 240,
      "src": "https://upload.wikimedia.org/wikipedia/commons/transcoded/7/76/Sprite_Fright_-_Blender_Open_Movie-full_movie.webm/Sprite_Fright_-_Blender_Open_Movie-full_movie.webm.240p.vp9.webm"
    },
    {
      "q": 480,
      "src": "https://upload.wikimedia.org/wikipedia/commons/transcoded/7/76/Sprite_Fright_-_Blender_Open_Movie-full_movie.webm/Sprite_Fright_-_Blender_Open_Movie-full_movie.webm.480p.vp9.webm"
    },
    {
      "q": 1080,
      "src": "https://upload.wikimedia.org/wikipedia/commons/transcoded/7/76/Sprite_Fright_-_Blender_Open_Movie-full_movie.webm/Sprite_Fright_-_Blender_Open_Movie-full_movie.webm.1080p.vp9.webm"
    }
  ],
  "nosferatu": [
    {
      "q": 240,
      "src": "https://upload.wikimedia.org/wikipedia/commons/transcoded/7/78/Nosferatu_%281922%29.webm/Nosferatu_%281922%29.webm.240p.vp9.webm"
    },
    {
      "q": 480,
      "src": "https://upload.wikimedia.org/wikipedia/commons/transcoded/7/78/Nosferatu_%281922%29.webm/Nosferatu_%281922%29.webm.480p.vp9.webm"
    },
    {
      "q": 1080,
      "src": "https://upload.wikimedia.org/wikipedia/commons/transcoded/7/78/Nosferatu_%281922%29.webm/Nosferatu_%281922%29.webm.1080p.vp9.webm"
    }
  ],
  "night-of-the-living-dead": [
    {
      "q": 240,
      "src": "https://upload.wikimedia.org/wikipedia/commons/transcoded/2/24/Night_of_the_Living_Dead_%281968%29.webm/Night_of_the_Living_Dead_%281968%29.webm.240p.vp9.webm"
    },
    {
      "q": 480,
      "src": "https://upload.wikimedia.org/wikipedia/commons/transcoded/2/24/Night_of_the_Living_Dead_%281968%29.webm/Night_of_the_Living_Dead_%281968%29.webm.480p.vp9.webm"
    },
    {
      "q": 1080,
      "src": "https://upload.wikimedia.org/wikipedia/commons/transcoded/2/24/Night_of_the_Living_Dead_%281968%29.webm/Night_of_the_Living_Dead_%281968%29.webm.1080p.vp9.webm"
    }
  ],
  "sherlock-jr": [
    {
      "q": 240,
      "src": "https://upload.wikimedia.org/wikipedia/commons/transcoded/9/95/Sherlock_Jr._%281924%29.webm/Sherlock_Jr._%281924%29.webm.240p.vp9.webm"
    },
    {
      "q": 480,
      "src": "https://upload.wikimedia.org/wikipedia/commons/transcoded/9/95/Sherlock_Jr._%281924%29.webm/Sherlock_Jr._%281924%29.webm.480p.vp9.webm"
    },
    {
      "q": 1080,
      "src": "https://upload.wikimedia.org/wikipedia/commons/transcoded/9/95/Sherlock_Jr._%281924%29.webm/Sherlock_Jr._%281924%29.webm.1080p.vp9.webm"
    }
  ],
  "the-general": [
    {
      "q": 240,
      "src": "https://upload.wikimedia.org/wikipedia/commons/transcoded/e/ee/The_General_%281926%29.webm/The_General_%281926%29.webm.240p.vp9.webm"
    },
    {
      "q": 480,
      "src": "https://upload.wikimedia.org/wikipedia/commons/transcoded/e/ee/The_General_%281926%29.webm/The_General_%281926%29.webm.480p.vp9.webm"
    },
    {
      "q": 1080,
      "src": "https://upload.wikimedia.org/wikipedia/commons/transcoded/e/ee/The_General_%281926%29.webm/The_General_%281926%29.webm.1080p.vp9.webm"
    }
  ],
  "the-kid": [
    {
      "q": 240,
      "src": "https://upload.wikimedia.org/wikipedia/commons/transcoded/e/ea/The_Kid_%281921%29.webm/The_Kid_%281921%29.webm.240p.vp9.webm"
    },
    {
      "q": 480,
      "src": "https://upload.wikimedia.org/wikipedia/commons/transcoded/e/ea/The_Kid_%281921%29.webm/The_Kid_%281921%29.webm.480p.vp9.webm"
    },
    {
      "q": 1080,
      "src": "https://upload.wikimedia.org/wikipedia/commons/transcoded/e/ea/The_Kid_%281921%29.webm/The_Kid_%281921%29.webm.1080p.vp9.webm"
    }
  ],
  "voyage-dans-la-lune": [
    {
      "q": 240,
      "src": "https://upload.wikimedia.org/wikipedia/commons/transcoded/b/b5/Le_Voyage_dans_la_Lune_%281902%2C_color%29.webm/Le_Voyage_dans_la_Lune_%281902%2C_color%29.webm.240p.vp9.webm"
    },
    {
      "q": 480,
      "src": "https://upload.wikimedia.org/wikipedia/commons/transcoded/b/b5/Le_Voyage_dans_la_Lune_%281902%2C_color%29.webm/Le_Voyage_dans_la_Lune_%281902%2C_color%29.webm.480p.vp9.webm"
    },
    {
      "q": 1080,
      "src": "https://upload.wikimedia.org/wikipedia/commons/transcoded/b/b5/Le_Voyage_dans_la_Lune_%281902%2C_color%29.webm/Le_Voyage_dans_la_Lune_%281902%2C_color%29.webm.1080p.vp9.webm"
    }
  ],
  "charade": [
    {
      "q": 240,
      "src": "https://upload.wikimedia.org/wikipedia/commons/transcoded/d/dc/Charade_%281963%29.webm/Charade_%281963%29.webm.240p.vp9.webm"
    },
    {
      "q": 480,
      "src": "https://upload.wikimedia.org/wikipedia/commons/transcoded/d/dc/Charade_%281963%29.webm/Charade_%281963%29.webm.480p.vp9.webm"
    }
  ],
  "caligari": [
    {
      "q": 240,
      "src": "https://upload.wikimedia.org/wikipedia/commons/transcoded/8/88/The_Cabinet_of_Dr._Caligari_%281920%29.webm/The_Cabinet_of_Dr._Caligari_%281920%29.webm.240p.vp9.webm"
    },
    {
      "q": 480,
      "src": "https://upload.wikimedia.org/wikipedia/commons/transcoded/8/88/The_Cabinet_of_Dr._Caligari_%281920%29.webm/The_Cabinet_of_Dr._Caligari_%281920%29.webm.480p.vp9.webm"
    },
    {
      "q": 1080,
      "src": "https://upload.wikimedia.org/wikipedia/commons/transcoded/8/88/The_Cabinet_of_Dr._Caligari_%281920%29.webm/The_Cabinet_of_Dr._Caligari_%281920%29.webm.1080p.vp9.webm"
    }
  ],
  "caminandes/s1e1": [
    {
      "q": 240,
      "src": "https://upload.wikimedia.org/wikipedia/commons/transcoded/d/d0/Caminandes-_Llama_Drama_-_Short_Movie.ogv/Caminandes-_Llama_Drama_-_Short_Movie.ogv.240p.vp9.webm"
    },
    {
      "q": 480,
      "src": "https://upload.wikimedia.org/wikipedia/commons/transcoded/d/d0/Caminandes-_Llama_Drama_-_Short_Movie.ogv/Caminandes-_Llama_Drama_-_Short_Movie.ogv.480p.vp9.webm"
    },
    {
      "q": 1080,
      "src": "https://upload.wikimedia.org/wikipedia/commons/transcoded/d/d0/Caminandes-_Llama_Drama_-_Short_Movie.ogv/Caminandes-_Llama_Drama_-_Short_Movie.ogv.1080p.vp9.webm"
    }
  ],
  "caminandes/s1e2": [
    {
      "q": 240,
      "src": "https://upload.wikimedia.org/wikipedia/commons/transcoded/7/7c/Caminandes_-_Gran_Dillama_-_Blender_Foundation%27s_new_Open_Movie.webm/Caminandes_-_Gran_Dillama_-_Blender_Foundation%27s_new_Open_Movie.webm.240p.vp9.webm"
    },
    {
      "q": 480,
      "src": "https://upload.wikimedia.org/wikipedia/commons/transcoded/7/7c/Caminandes_-_Gran_Dillama_-_Blender_Foundation%27s_new_Open_Movie.webm/Caminandes_-_Gran_Dillama_-_Blender_Foundation%27s_new_Open_Movie.webm.480p.vp9.webm"
    },
    {
      "q": 1080,
      "src": "https://upload.wikimedia.org/wikipedia/commons/transcoded/7/7c/Caminandes_-_Gran_Dillama_-_Blender_Foundation%27s_new_Open_Movie.webm/Caminandes_-_Gran_Dillama_-_Blender_Foundation%27s_new_Open_Movie.webm.1080p.vp9.webm"
    }
  ],
  "caminandes/s1e3": [
    {
      "q": 240,
      "src": "https://upload.wikimedia.org/wikipedia/commons/transcoded/a/ab/Caminandes_3_-_Llamigos_-_Blender_Animated_Short.webm/Caminandes_3_-_Llamigos_-_Blender_Animated_Short.webm.240p.vp9.webm"
    },
    {
      "q": 480,
      "src": "https://upload.wikimedia.org/wikipedia/commons/transcoded/a/ab/Caminandes_3_-_Llamigos_-_Blender_Animated_Short.webm/Caminandes_3_-_Llamigos_-_Blender_Animated_Short.webm.480p.vp9.webm"
    },
    {
      "q": 1080,
      "src": "https://upload.wikimedia.org/wikipedia/commons/transcoded/a/ab/Caminandes_3_-_Llamigos_-_Blender_Animated_Short.webm/Caminandes_3_-_Llamigos_-_Blender_Animated_Short.webm.1080p.vp9.webm"
    }
  ],
  "keaton-courts-metrages/s1e1": [
    {
      "q": 240,
      "src": "https://upload.wikimedia.org/wikipedia/commons/transcoded/f/f0/One_Week_%281920%29.webm/One_Week_%281920%29.webm.240p.vp9.webm"
    },
    {
      "q": 480,
      "src": "https://upload.wikimedia.org/wikipedia/commons/transcoded/f/f0/One_Week_%281920%29.webm/One_Week_%281920%29.webm.480p.vp9.webm"
    }
  ],
  "keaton-courts-metrages/s1e2": [
    {
      "q": 240,
      "src": "https://upload.wikimedia.org/wikipedia/commons/transcoded/7/75/The_Scarecrow_%281920%29.webm/The_Scarecrow_%281920%29.webm.240p.vp9.webm"
    },
    {
      "q": 480,
      "src": "https://upload.wikimedia.org/wikipedia/commons/transcoded/7/75/The_Scarecrow_%281920%29.webm/The_Scarecrow_%281920%29.webm.480p.vp9.webm"
    }
  ],
  "keaton-courts-metrages/s1e3": [
    {
      "q": 240,
      "src": "https://upload.wikimedia.org/wikipedia/commons/transcoded/9/94/The_Play_House_%281921%29_by_Buster_Keaton_and_Edward_F._Cline.webm/The_Play_House_%281921%29_by_Buster_Keaton_and_Edward_F._Cline.webm.240p.vp9.webm"
    },
    {
      "q": 480,
      "src": "https://upload.wikimedia.org/wikipedia/commons/transcoded/9/94/The_Play_House_%281921%29_by_Buster_Keaton_and_Edward_F._Cline.webm/The_Play_House_%281921%29_by_Buster_Keaton_and_Edward_F._Cline.webm.480p.vp9.webm"
    },
    {
      "q": 1080,
      "src": "https://upload.wikimedia.org/wikipedia/commons/transcoded/9/94/The_Play_House_%281921%29_by_Buster_Keaton_and_Edward_F._Cline.webm/The_Play_House_%281921%29_by_Buster_Keaton_and_Edward_F._Cline.webm.1080p.vp9.webm"
    }
  ],
  "keaton-courts-metrages/s1e4": [
    {
      "q": 240,
      "src": "https://upload.wikimedia.org/wikipedia/commons/transcoded/9/97/Cops_%281922%29.webm/Cops_%281922%29.webm.240p.vp9.webm"
    },
    {
      "q": 480,
      "src": "https://upload.wikimedia.org/wikipedia/commons/transcoded/9/97/Cops_%281922%29.webm/Cops_%281922%29.webm.480p.vp9.webm"
    }
  ]
};
