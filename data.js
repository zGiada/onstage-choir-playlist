/* =========================================================================
   OnStage Choir Playlist — DATI
   Questo è l'unico file da modificare per aggiornare scalette, canzoni e persone.
   Gli "id" sono gli ID dei file su Google Drive (la parte dopo /d/ nel link).
   ========================================================================= */

window.OMC_DATA = {
  coro: "On Stage Modern Choir",

  sezioni: [
    { id: "bassi",     nome: "Bassi",          colore: "#6f8dff" },
    { id: "tenori",    nome: "Tenori",         colore: "#2fc1a8" },
    { id: "contralti", nome: "Contralti",      colore: "#f0a63a" },
    { id: "mezzi",     nome: "Mezzi soprani",  colore: "#ef6a8a" },
    { id: "soprani",   nome: "Soprani",        colore: "#b38cff" }
  ],

  // Se una canzone non ha la traccia della tua voce, si prova con queste (in ordine).
  ripiego: {
    bassi: ["tenori"],
    tenori: ["bassi"],
    contralti: ["mezzi", "soprani"],
    mezzi: ["soprani", "contralti"],
    soprani: ["mezzi", "contralti"]
  },

  /* -----------------------------------------------------------------------
     SCALETTE — comuni a tutti. Data in formato AAAA-MM-GG.
     "canzoni" è la lista degli id definiti più sotto, nell'ordine di studio.
     ⚠️ Sono di ESEMPIO: sostituiscile con le scalette vere.
     ----------------------------------------------------------------------- */
  scalette: [
    {
      data: "2026-12-12",
      titolo: "Concerto del 12 dicembre",
      canzoni: [
        "spirito-nel-buio", "you-raise-me-up", "you-are-the-reason", "nothing-real-but-love",
        "santa-claus", "o-holy-night", "moved", "her-mercy", "oh-happy-day", "dreamer",
        "silent-night", "rockin-around", "next-to-me", "strange", "we-are-the-world",
        "christmas"
      ]
    },
    {
      data: "2026-12-22",
      titolo: "Concerto del 22 dicembre",
      canzoni: [
        "june", "her-mercy", "moved", "christmas", "youre-so-vain",
        "everywhere", "tanti-auguri", "mama", "come-together"
      ]
    }
  ],

  /* -----------------------------------------------------------------------
     PERSONE — ognuno sceglie il proprio nome all'ingresso (niente password).
     voce: la sezione di default.
     eccezioni: canzoni in cui la persona canta un'altra parte.
       Si può indicare una sezione ("contralti") oppure l'id esatto di una traccia.
     Esempio con eccezione: { nome: "Giada", voce: "mezzi", eccezioni: { "mama": "contralti" } }
     ----------------------------------------------------------------------- */
  persone: [
    { nome: "Ale", voce: "bassi" },
    { nome: "Nicolò", voce: "bassi" },
    { nome: "Samu", voce: "bassi" },
    { nome: "Alberto", voce: "bassi" },
    { nome: "Edo", voce: "bassi" },
    { nome: "Matteo", voce: "tenori" },
    { nome: "Francesco", voce: "tenori" },
    { nome: "Luca", voce: "tenori" },
    { nome: "Sm", voce: "tenori" },
    { nome: "Leslye", voce: "contralti" },
    { nome: "Franci", voce: "contralti" },
    { nome: "Grazia", voce: "contralti" },
    { nome: "Maria Grazia", voce: "contralti" },
    { nome: "Ilaria", voce: "contralti" },
    { nome: "Patrizia", voce: "contralti" },
    { nome: "Giada", voce: "mezzi" },
    { nome: "Silvia", voce: "mezzi" },
    { nome: "Clarissa", voce: "mezzi" },
    { nome: "Chantal", voce: "mezzi" },
    { nome: "Arianna", voce: "mezzi" },
    { nome: "Sandra", voce: "mezzi" },
    { nome: "Rosy", voce: "mezzi" },
    { nome: "Emma", voce: "soprani" },
    { nome: "Monica M", voce: "soprani" },
    { nome: "Bea", voce: "soprani" }
  ],

  /* -----------------------------------------------------------------------
     CANZONI — tracce e materiali presi dalla cartella Drive "On Stage Modern Choir (OMC)".
     voci: per quali sezioni vale la traccia ([] = traccia generica: coro intero, base, solista…)
     ----------------------------------------------------------------------- */
  canzoni: {
    "everywhere": {
      titolo: "Everywhere",
      cartella: "11UqcQTMGZ9nbcSDgKZ2qbD2X7rF8Rhq6",
      tracce: [
        { nome: "Contralti + finale",        id: "1rV6wFnnUAXmpLyEqXOpupxKCtltq5RYs", voci: ["contralti"] },
        { nome: "Mezzi e Soprani + finale",  id: "1kUYP-G7wMjvIXT3BLLVfhdCWaW8JDnpr", voci: ["mezzi", "soprani"] }
      ],
      materiali: [{ nome: "Testo", id: "15m1Zjhd4AQyRivUUVyTvvW4zbN13R8w3" }]
    },

    "mama": {
      titolo: "Mama",
      cartella: "1-nNf7-rAYXbj_yY6TOPLfKzkry3kks-_",
      tracce: [
        { nome: "Uomini",    id: "1i8DPAM20QFOZ6QKv148Ogd1LuCNKzK5B", voci: ["bassi", "tenori"] },
        { nome: "Contralti", id: "1D0J0-yBsFMT898ykN8rmVyWKKmuCjnpZ", voci: ["contralti"] },
        { nome: "Mezzi",     id: "1_gPcXMXGA7_WL70Lb_o09Y2Ib-sFRxbw", voci: ["mezzi"] },
        { nome: "Soprani",   id: "1yyrg82A2sLh6jQJwfFbL2iBKDzC4H2W5", voci: ["soprani"] }
      ],
      materiali: [{ nome: "Accordi", id: "1sWA9DYE75jqTFukHmWSbi-zbBf5zPeey" }]
    },

    "oh-happy-day": {
      titolo: "Oh Happy Day",
      cartella: "1KGCSW4zz-F2E4IcYC7DWtnqvx0ffaziK",
      tracce: [
        { nome: "Uomini",     id: "1btkfm9vbY2-vl7Q2DUXrbiP-zDrayf1n", voci: ["bassi", "tenori"] },
        { nome: "Contralti",  id: "11WZjJMaq7OEidgevKlKf1_SG68rywnAq", voci: ["contralti"] },
        { nome: "Mezzi",      id: "1TlmNJD_Y1AsYXubYW6RlG7aT_Ov3onnC", voci: ["mezzi"] },
        { nome: "Soprani",    id: "1HiLDw0GbxnLFpZCi8DQUg0f7W6OlXdaQ", voci: ["soprani"] },
        { nome: "Reference",  id: "18Fo9HGaesEDyFBkm1IbRdG7uBEi-zkbD", voci: [] }
      ],
      materiali: [{ nome: "Testo", id: "1ToEmfcIeysJU3wsOwROnS_WSw5GGSkV5" }]
    },

    "her-mercy": {
      titolo: "Her Mercy",
      cartella: "1qcEOjkfsMgfz_8cIm5_LJslHWPkkT0sP",
      tracce: [
        { nome: "Bassi",     id: "1kPIg8b3Ewo7CVgg8X3-QPcm1ho2nVEpE", voci: ["bassi"] },
        { nome: "Tenori",    id: "1nhGJv0qhARknsQUdUasWBq0egB4-KqsI", voci: ["tenori"] },
        { nome: "Contralti", id: "1jhogB09MebADmtbwrqnBYJHaMAyxs8qQ", voci: ["contralti"] },
        { nome: "Mezzi",     id: "1F_H-AjDjiMdRrzePP7-15TcD299yz6pH", voci: ["mezzi"] },
        { nome: "Soprani",   id: "1k0cx_f2PO7hx5jSISxkv4kKdsQL3Qlws", voci: ["soprani"] }
      ],
      materiali: [{ nome: "Testo", id: "1y6l0XtcI-asAcovGNDtYTKe3ZTj-GeVe" }]
    },

    "june": {
      titolo: "June",
      cartella: "18RHqFHcz0w6mY_4B0_pJuoOvG6E9UtD_",
      tracce: [
        { nome: "Bassi",     id: "1u0t4Pmg4vKJvc7mK-2qqE8lKRVFZGDyR", voci: ["bassi"] },
        { nome: "Tenori",    id: "1QY5jt_WvzlRuuv-xMEKdtVmH733dnVQ4", voci: ["tenori"] },
        { nome: "Contralti", id: "1nM-6z05YjmHha5Wh1zm26d8EgDlvekw0", voci: ["contralti"] },
        { nome: "Mezzi",     id: "1t0jx5duVUKoT5_sKd5mupKYeCukYbGt3", voci: ["mezzi"] },
        { nome: "Soprani",   id: "1eA187uJPk794QxZpB8DXmIAXjQjVxQH3", voci: ["soprani"] },
        { nome: "Completa",  id: "1K983Fssrx0AJM26gOBhpXTkqgpdeOOs6", voci: [] }
      ],
      materiali: []
    },

    "youre-so-vain": {
      titolo: "You're So Vain",
      cartella: "1jmDI0p3NJ4BLRoDfeBlOZ6uYrv4M1O_a",
      tracce: [
        { nome: "Contralti", id: "12J8pg2qp3rDvSnczE-82OXaEc3ZTwx2J", voci: ["contralti"] },
        { nome: "Mezzi",     id: "1tJeUQWLxwNlHe8GhC_rwnBUslbPd97D_", voci: ["mezzi"] },
        { nome: "Soprani",   id: "1pzkUrbhA9WKRLI14PO72RRMvn1jnWaM_", voci: ["soprani"] }
      ],
      materiali: [{ nome: "Testo", id: "1T3eLENY9ZTw1l67mJmA1RVUsnLNQ6lsh" }]
    },

    "christmas": {
      titolo: "Christmas (Baby Please Come Home)",
      cartella: "1r-GMkpHLgLND5n0vOhgz9eoCBxhKnF28",
      tracce: [
        { nome: "Bassi",     id: "1JGg4s4kZMMs_LgbYBrAS5s6B01M4RjgS", voci: ["bassi"] },
        { nome: "Tenori",    id: "18PObpTFVHy3910u9O9VnzcZtPrK4YJOP", voci: ["tenori"] },
        { nome: "Contralti", id: "10NwJAYgISaWYu6B63xtFD5mRxqCwyP1z", voci: ["contralti"] },
        { nome: "Mezzi",     id: "1uYb0IeGpyDuEKMWAQ5tdGQ3VND--O1x4", voci: ["mezzi"] },
        { nome: "Soprani",   id: "1XvaAti-UZE5k606QudtRWMzvcqouc_md", voci: ["soprani"] }
      ],
      materiali: [{ nome: "Testo", id: "1_SyIdBODw3yfuhnaoCT98ejh2UaRsOXE" }]
    },

    "we-are-the-world": {
      titolo: "We Are the World",
      cartella: "1RIT_LyAUuAbMU2ZBU_0zO5ZfbsH2kHkl",
      tracce: [
        { nome: "Bassi",      id: "1oWVN3R1o_l7MbVmDDVexvLV8j9kfFNGF", voci: ["bassi"] },
        { nome: "Contralti",  id: "1jXQrWmAfvtWfXcrUaxJ44Tz-95zELYj2", voci: ["contralti"] },
        { nome: "Soprani #1", id: "1H_sfyI9jLzQwux379sH_NWPqOMYsY4Q7", voci: ["soprani"] },
        { nome: "Soprani #2", id: "17Nslha2aY0wGGMCFTk7upJN0UVoTQS3f", voci: ["soprani"] },
        { nome: "Bambini",    id: "1IyuCX3vTNjlcuipTOUTAu2PWItFMzknd", voci: [] },
        { nome: "Solista",    id: "1h0UjJbrKR-vLkgjmDM56fIjJxwB_1ifC", voci: [] }
      ],
      materiali: []
    },

    "o-holy-night": {
      titolo: "O Holy Night",
      cartella: "1znghM8P7TjXDi4IKFEwLtKKiAAhpDT-D",
      tracce: [
        { nome: "Bassi",       id: "1ZpOsT3mQbBlNCwsb6pIBMYMmDtr11BiT", voci: ["bassi"] },
        { nome: "Tenori",      id: "1dVYCd_6IOkmkRrqoeHAAhtgAYT6qv3aE", voci: ["tenori"] },
        { nome: "Contralti 1", id: "1KpAhRzKqnCWvwhqqMtJ6a7qGDZYugK5b", voci: ["contralti"] },
        { nome: "Contralti 2", id: "1xivmzP0mvWjKjrtTOVHCsThopFNSdokH", voci: ["contralti"] },
        { nome: "Mezzi",       id: "1-qVWtOpLp6nEKVsWpojqrbZPikpYsh7_", voci: ["mezzi"] },
        { nome: "Soprani",     id: "1HkI7ce2YRiXpw-2RvLUyuMbDMC9swDDX", voci: ["soprani"] },
        { nome: "Coro",        id: "1QKO3jSb6p5LQX9bXMfw3D8dWUSlYXk1B", voci: [] }
      ],
      materiali: [{ nome: "Partitura", id: "12UI7fN_Nm7RLgJEPFbYAfouNnVl2U9cq" }]
    },

    "moved": {
      titolo: "Moved",
      cartella: "1Clnc9CTYfhU7-vwRIPNwUK8tCxEtPRmQ",
      tracce: [
        { nome: "Bassi",       id: "1Heq_5XSfM0AUTDi1ITo-XM_gAocL3enr", voci: ["bassi"] },
        { nome: "Tenori",      id: "1D2-c6VdPuJOGgDTkflzU6i8YGVyBOR5L", voci: ["tenori"] },
        { nome: "Contralti",   id: "1DS72i5QLeDvgklHjFIj7fydsSAimDlkv", voci: ["contralti"] },
        { nome: "Mezzi",       id: "1I0JqNeF5scs-K0UmDDeKCrAKTDT11qbl", voci: ["mezzi"] },
        { nome: "Soprani",     id: "1BeMj7xMkzKV3YIR4W7uzMd7i9hRazhIj", voci: ["soprani"] },
        { nome: "Base (no vox)", id: "1nD1VoxQQpoKZyBMO-iW-rHgMmG-qupgo", voci: [] }
      ],
      materiali: [{ nome: "Testo", id: "1WXnWuC5ohxy7PfvBmiI6XoBOKoZRKQdJ" }]
    },

    "silent-night": {
      titolo: "Silent Night",
      cartella: "1iN0Go9AyQ16c9bYWuQXGnzicqko_iCbQ",
      tracce: [
        { nome: "Vox #1", id: "1MFxQoRfpUQjvi-nstG2hfD2W2evxNoM6", voci: [] },
        { nome: "Vox #2", id: "1r7eiF_qK5D2zSrKG4-zaVYg3ismqYSk2", voci: [] },
        { nome: "Base",   id: "1CuQPkhP1Yb_194S9mt4MeV8Xf13P3EbQ", voci: [] }
      ],
      materiali: [{ nome: "Spartito", id: "1Qn__OILtnMsve1AFjYmWUToeEtPEJ6J9" }]
    },

    "spirito-nel-buio": {
      titolo: "Spirito nel buio",
      cartella: "1u6Nr5LrugXlImmjiOgFAiMDkE5Tqc3jf",
      tracce: [
        { nome: "Bassi",          id: "1uaCnXhkjsXxRrwnj20v_4-Kl_b0wykoO", voci: ["bassi"] },
        { nome: "Tenori",         id: "12hWRXkHBsQ9Nudel1u2kAiRSzGA61Jn-", voci: ["tenori"] },
        { nome: "Contralti",      id: "1oBvw5LDgMPWWkvxNHbOt-69qh1EFI-An", voci: ["contralti"] },
        { nome: "Mezzi",          id: "14n8VrtokzUhKNy7hi4rYem8gZtDSfvPW", voci: ["mezzi"] },
        { nome: "Soprani",        id: "1SA18uN6DehYYeizpYjx4K1VsAtHsBjLu", voci: ["soprani"] },
        { nome: "Solista",        id: "1CoUhQc2duUhGWzopoi4QecVFoFyYE98A", voci: [] },
        { nome: "Base",           id: "1R0qrWCuITdk89C3vpRPV8yyoCV96FQlM", voci: [] },
        { nome: "Base −3 (Ale)",  id: "14kFYBvYWkoE8sGViaHBspolfnR_qWx6I", voci: [] }
      ],
      materiali: [{ nome: "Testo", id: "1tom3-a1kHruuNLwtnRqbtLxTmhY4GYkw" }]
    },

    "you-raise-me-up": {
      titolo: "You Raise Me Up",
      cartella: "1curi4uoDYHYAdamPeJbPFnIOQd5_0MyU",
      tracce: [
        { nome: "Bassi",          id: "1hQlQi60EgSxl9E2xxcFiG7SlC9zEMj8V", voci: ["bassi"] },
        { nome: "Tenori",         id: "146t4YVbeZZiRoi8HpnEternCWV6Y3JA8", voci: ["tenori"] },
        { nome: "Contralti",      id: "1KvFsdj5EUzhp-Znbkn7gb0bh9vtZomtC", voci: ["contralti"] },
        { nome: "Mezzi",          id: "1rypjJ6eQfSnxG18iFBHlZTzTbVNd5P8r", voci: ["mezzi"] },
        { nome: "Soprani",        id: "1ES3_Q6D1potGtE0aqBXOYArrEUVdQoNZ", voci: ["soprani"] },
        { nome: "Bassi (soli)",     id: "13YLRrkCxfCPWvwzTW3jO72Vrrf-coXya", voci: [] },
        { nome: "Tenori (soli)",    id: "1OcZlFsRhuO4ywoyjBbNEb2RzaQkvIHJ8", voci: [] },
        { nome: "Contralti (soli)", id: "1NTpL6x6EhCbxwuSj9gQxmrjGt9DJuRuu", voci: [] },
        { nome: "Mezzi (soli)",     id: "1M74LeMLWW5UMvrJowJllMER2ZKazFGlS", voci: [] },
        { nome: "Soprani (soli)",   id: "1LzEq9lW785PrkX2n4ItnJicSFnhDM0M_", voci: [] },
        { nome: "Solista",        id: "12ngVUnMKZ8-R35nIKdZjl7RTiXhUUTUr", voci: [] },
        { nome: "Base",           id: "1z3AUJMnsXi1IJq6_5cFjNdc5DCnAcjQL", voci: [] }
      ],
      materiali: [{ nome: "Testo", id: "1L_iixaWeMt9_dJdcMgUR-nUKI3HbZr3f" }]
    },

    "you-are-the-reason": {
      titolo: "You Are the Reason",
      cartella: "1lgZKZAvQExYEXPs11kGpXBztuk_heHzl",
      tracce: [
        { nome: "Bassi",     id: "1e_YhrYKjlWHe8l7KVbwOLWHtjAw5W0rZ", voci: ["bassi"] },
        { nome: "Tenori",    id: "1kM9ca8KYJkTZdXcZ2JNOkxI3Uc5bKjz-", voci: ["tenori"] },
        { nome: "Contralti", id: "1yavi1D8oW5P8yueAOuQbIzfXeK9dT97h", voci: ["contralti"] },
        { nome: "Mezzi",     id: "1oOHnksyekNZ_TKCrVPPGqAGGVffE7w0S", voci: ["mezzi"] },
        { nome: "Soprani",   id: "1mJENKd44CzZqCjzMWaSHx10xO9ujYb_I", voci: ["soprani"] },
        { nome: "Base",            id: "1vMgV6ehoBUYhcvunT6OQ7QJkPkojQGIm", voci: [] },
        { nome: "Base donna +1",   id: "1c325eyaSW1vyBbnCYRW0pZ672QRr3XUI", voci: [] }
      ],
      materiali: [{ nome: "Testo", id: "1FJIXg2JEsMYoe_TzpvrLNxuCL40FbBtj" }]
    },

    "nothing-real-but-love": {
      titolo: "Nothing's Real but Love",
      cartella: "1VRapVx0VE-Bw8RbIl8vH4yIHboQwzMyi",
      tracce: [
        { nome: "Bassi",     id: "1uiua1Kc-YTYU4hMAg2kE5lEVeGA1oS11", voci: ["bassi"] },
        { nome: "Tenori",    id: "1s114w39yRC3exooIfuvWCLBioJ9wcQX7", voci: ["tenori"] },
        { nome: "Contralti", id: "1k1-qc-SwNlcadr6G64xAeVJ4qyzGIxeK", voci: ["contralti"] },
        { nome: "Mezzi",     id: "11TRLlTXpxz3yg-iA137sIkvSdtUXtPe9", voci: ["mezzi"] },
        { nome: "Soprani",   id: "1NG0zQkEMtiqFh96EVzqeCI2moYCjdDQ4", voci: ["soprani"] },
        { nome: "Base",      id: "1DlKi_wwG79Mbf6ozCMQNOcAsKr47kauK", voci: [] }
      ],
      materiali: [
        { nome: "Testo", id: "14R_SYBlmwkvJ85AkXVPrqdQjNiS0Unvo" },
        { nome: "Video", id: "1vkilhvIdAoNhRy469AdCJtuBu8VtTMNO" }
      ]
    },

    "santa-claus": {
      titolo: "Santa Claus Is Coming to Town",
      cartella: "1hqXLu8I46aj6xisET-F6Sg_LiuQePpVE",
      tracce: [
        { nome: "Uomini",        id: "1VHCSzgTf0fg0vrkbKLewO4WVLhE_6HEB", voci: ["bassi", "tenori"] },
        { nome: "Contralti",     id: "11h8VYLT-QQ7ljZq0-pYND0QZCZvBEz03", voci: ["contralti"] },
        { nome: "Mezzi",         id: "1YvR1dwIMQ_8Fxx7jFnV8P7AlGio1rbt3", voci: ["mezzi"] },
        { nome: "Soprani",       id: "1Pq6cxa_dxqzBOe2-rf3jxH8tdpJz-lUq", voci: ["soprani"] },
        { nome: "Demo",          id: "1wUB1yiOsoEbpuWgckv8CHBr7D2ObcyyD", voci: [] },
        { nome: "Base per coro", id: "1PyCsvjBXozpLbik_UYksA0w5Xf6czMjh", voci: [] },
        { nome: "Base",          id: "1sR5zqfcM62HDt9h-YQASCQ8hSqTgO2Tt", voci: [] }
      ],
      materiali: [{ nome: "Testo", id: "1NlQY6aCbugKrdvQ5J8jfemrk65kIPPrL" }]
    },

    "dreamer": {
      titolo: "Dreamer",
      cartella: "1yOzFKwu-tjH-Slxz5K0f8fMdUejZNAbx",
      tracce: [
        { nome: "Uomini",    id: "1HtsmIIpZyQCl1h_rpnp9mRXenMQ4JL8S", voci: ["bassi", "tenori"] },
        { nome: "Contralti", id: "1acPsmHUhD3Yecxlaa3nZ0IkeKnIIW8m4", voci: ["contralti"] },
        { nome: "Mezzi",     id: "1ZQaszS1y1cbo2IzvJNLTfVTF_cIwsKUl", voci: ["mezzi"] },
        { nome: "Soprani",   id: "1MOMYIN9s-Tju7reASdivDAa74412un7d", voci: ["soprani"] }
      ],
      materiali: [{ nome: "Testo", id: "1sys7jKtrqTX6AwjwPWmnqR_DWeAfQz0t" }]
    },

    "rockin-around": {
      titolo: "Rockin' Around the Christmas Tree",
      cartella: "11sZpnrrudbdvu6XJoQkOfqN1LvmxobY9",
      tracce: [
        { nome: "Uomini",    id: "1Rple__kmTdD4QAZMyZJ6tgHwvlmq5OuR", voci: ["bassi", "tenori"] },
        { nome: "Contralti", id: "1W1VuuUFhMDcpzct1439ALT-G6FRLvfUY", voci: ["contralti"] },
        { nome: "Mezzi",     id: "1Oy8K2hKpzlSEATWsW1ceK25wnRQk9Em0", voci: ["mezzi"] },
        { nome: "Soprani",   id: "1NFGDSRKuYgeA-vpD8_Jvb3dUCMVdMSGy", voci: ["soprani"] }
      ],
      materiali: [{ nome: "Testo", id: "1cmLI2akX0BMPXc9n2I7ESCfkii9RtsxU" }]
    },

    "next-to-me": {
      titolo: "Next to Me",
      cartella: "1w-kiS-ETN0rf6Fq895tVkX0wsFSRft1o",
      tracce: [
        { nome: "Bassi",     id: "18usfO-sKiVGaD3b4WG60mCmcto1P0HPO", voci: ["bassi"] },
        { nome: "Tenori",    id: "1oVYhgcphXEuuH-a1URWMOjT2Fclft8It", voci: ["tenori"] },
        { nome: "Contralti", id: "1s0dyDC6V2MCo6ceW3quUP5rxgGcwpDsx", voci: ["contralti"] },
        { nome: "Mezzi",     id: "1tAG3Mcn9IyZy5ZQYzXU5NswBGTr4THVE", voci: ["mezzi"] },
        { nome: "Soprani",   id: "108uC7jeYyUr1p_1lLI-rbLTbDl47rNwn", voci: ["soprani"] },
        { nome: "Base −2",   id: "19meuj854-jHRSeq6_RFsKz186G7W7VfG", voci: [] }
      ],
      materiali: [{ nome: "Testo", id: "1OlTKsT76kD9gB9cTQM6_HYF0a5vekkGS" }]
    },

    "strange": {
      titolo: "Strange",
      cartella: "1f8VZ85rCV-Mlc7tQrk8u5x6gT_6-Dfa3",
      tracce: [
        { nome: "Bassi",             id: "19j09Dvur96sUzxNhXigMNs-edriysGLP", voci: ["bassi"] },
        { nome: "Contralti + Tenori", id: "1EHUA-utqK6bkqXZtrgtTSoSssi49TqrY", voci: ["contralti", "tenori"] },
        { nome: "Mezzi",             id: "1dt24HUJs4EsM2X0sMqQ23B17zCmLKYM4", voci: ["mezzi"] },
        { nome: "Soprani",           id: "1tNEQcwWSPAiVHz6nS2nehpq2d7wSG-nT", voci: ["soprani"] },
        { nome: "Base",              id: "1S1LnT8y6rjuY17OMtyh-dkDPO9jrXsQj", voci: [] }
      ],
      materiali: [{ nome: "Testo", id: "18_5Phdh44DwV0hoRdMJ1bNNDHevMfyM4" }]
    },

    "come-together": {
      titolo: "Come Together",
      cartella: "1BuFSJDXXH-clYYnQ8Swrlaivy_TRPHDl",
      tracce: [],
      materiali: [{ nome: "Testo", id: "1ablwmnBlbOIdEOL6PMzA_A2UCNls_Vbw" }]
    },

    "tanti-auguri": {
      titolo: "Tanti auguri a tutto il mondo",
      cartella: "",
      tracce: [],
      materiali: []
    }
  }
};
