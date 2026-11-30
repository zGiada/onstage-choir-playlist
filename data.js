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
      nota: "Scaletta di esempio — da aggiornare",
      canzoni: ["her-mercy", "o-holy-night", "june", "moved", "christmas", "mama"]
    },
    {
      data: "2026-12-22",
      titolo: "Concerto di Natale",
      nota: "Scaletta di esempio — da aggiornare",
      canzoni: ["oh-happy-day", "everywhere", "youre-so-vain", "we-are-the-world", "silent-night", "spirito-nel-buio", "christmas"]
    }
  ],

  /* -----------------------------------------------------------------------
     PERSONE — ognuno sceglie il proprio nome all'ingresso (niente password).
     voce: la sezione di default.
     eccezioni: canzoni in cui la persona canta un'altra parte.
       Si può indicare una sezione ("contralti") oppure l'id esatto di una traccia.
     ⚠️ Nomi di ESEMPIO: sostituiscili con la lista vera del coro.
     ----------------------------------------------------------------------- */
  persone: [
    { nome: "Esempio Mezzo",     voce: "mezzi",     eccezioni: { "mama": "contralti", "everywhere": "contralti" } },
    { nome: "Esempio Soprano",   voce: "soprani" },
    { nome: "Esempio Contralto", voce: "contralti" },
    { nome: "Esempio Tenore",    voce: "tenori" },
    { nome: "Esempio Basso",     voce: "bassi" }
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
    }
  }
};
