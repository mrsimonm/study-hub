/* Rock ID, "Exam sample" mode: the right answers for minerals, texture and type of each rock, taken from the rock cards in
   rocks.js (slides: lectures 3 to 5). In the exam you write four things about a real rock: minerals, texture, type, name
   (said in the practical on 22 October, no slide).
   m = main minerals, ok = also accepted (the "±" and "often" ones), t = textures that count, bad = clearly wrong textures to offer. */
(function () {
  var VIS = "Phaneritic: crystals you can see", FIN = "Aphanitic: too fine to see the crystals", POR = "Porphyritic: larger crystals in a fine mass",
    PEG = "Pegmatitic: huge crystals", SLA = "Slaty cleavage: thin flat sheets", PHY = "Phyllitic sheen: silky shine", SCH = "Schistosity: layers of visible mica",
    GNE = "Gneissic banding: light and dark bands", GRA = "Granoblastic: grown-together grains, no layers", WEA = "Foliated or weakly banded, dark",
    RND = "Coarse, rounded pieces over 2 mm", ANG = "Coarse, angular pieces over 2 mm", SND = "Sand-sized grains, gritty", MUD = "Very fine and smooth, no grains to see",
    SIL = "Fine, slightly gritty, no grains to see", LIM = "Compact, may hold fossils", CRY = "Crystalline, made from water", POU = "Porous, with holes and bands", CON = "Dense, breaks with curved surfaces", COA = "Layered, dull to shiny, black";
  window.ROCK_EXAM = {
    types: ["Igneous, plutonic", "Igneous, volcanic", "Metamorphic, foliated", "Metamorphic, non-foliated", "Sedimentary, clastic", "Sedimentary, chemical", "Sedimentary, biogenic"],
    typeOf: { plutonic: 0, volcanic: 1, foliated: 2, nonfoliated: 3, clastic: 4, chemical: 5, biogenic: 6 },
    extraType: { limestone: [6] }, /* limestone with shells is biogenic (lecture 4, slide 54) */
    minerals: ["Quartz", "K-feldspar", "Plagioclase", "Biotite", "Muscovite", "Amphibole", "Pyroxene", "Olivine", "Garnet", "Chlorite", "Epidote", "Calcite", "Dolomite", "Clay minerals", "Silica", "Halite", "Gypsum", "Plant carbon"],
    /* mix-ups the teacher accepts */
    near: [["granite", "granodiorite"], ["gabbro", "diorite"]],
    rocks: {
      granite: { m: ["Quartz", "K-feldspar", "Plagioclase", "Biotite"], ok: ["Muscovite"], t: [VIS], bad: [FIN, GNE, SND] },
      granodiorite: { m: ["Plagioclase", "Quartz", "Biotite", "Amphibole"], ok: ["K-feldspar"], t: [VIS], bad: [FIN, GNE, SND] },
      diorite: { m: ["Plagioclase", "Amphibole", "Biotite"], ok: ["Pyroxene", "Quartz"], t: [VIS], bad: [FIN, GNE, SND] },
      gabbro: { m: ["Plagioclase", "Pyroxene"], ok: ["Olivine", "Amphibole"], t: [VIS], bad: [FIN, SCH, SND] },
      peridotite: { m: ["Olivine", "Pyroxene"], ok: ["Amphibole", "Garnet"], t: [VIS], bad: [FIN, SCH, SND] },
      pegmatite: { m: ["Quartz", "K-feldspar", "Plagioclase"], ok: ["Muscovite", "Biotite"], t: [PEG], bad: [FIN, GNE, RND] },
      rhyolite: { m: ["Quartz", "K-feldspar", "Plagioclase", "Biotite"], ok: ["Muscovite"], t: [FIN, POR], bad: [VIS, SCH] },
      dacite: { m: ["Plagioclase", "Quartz", "Biotite", "Amphibole"], ok: ["K-feldspar"], t: [FIN, POR], bad: [VIS, SCH] },
      andesite: { m: ["Plagioclase", "Amphibole", "Biotite"], ok: ["Pyroxene"], t: [FIN, POR], bad: [VIS, SCH] },
      basalt: { m: ["Plagioclase", "Pyroxene"], ok: ["Olivine", "Amphibole"], t: [FIN, POR], bad: [VIS, SLA] },
      slate: { m: ["Muscovite", "Chlorite", "Quartz"], ok: ["Biotite", "K-feldspar", "Plagioclase"], mica: true, t: [SLA], bad: [GNE, GRA, SCH] },
      phyllite: { m: ["Muscovite", "Chlorite", "Quartz"], ok: ["Biotite", "K-feldspar", "Plagioclase"], mica: true, t: [PHY], bad: [GNE, GRA, VIS] },
      schist: { m: ["Muscovite", "Quartz"], ok: ["Biotite", "K-feldspar", "Plagioclase", "Garnet"], mica: true, t: [SCH], bad: [SLA, GRA, VIS] },
      paragneiss: { m: ["Quartz", "K-feldspar", "Biotite"], ok: ["Plagioclase", "Muscovite", "Amphibole"], mica: true, t: [GNE], bad: [SLA, GRA, VIS] },
      orthogneiss: { m: ["Quartz", "K-feldspar", "Biotite"], ok: ["Plagioclase", "Muscovite", "Amphibole"], mica: true, t: [GNE], bad: [SLA, GRA, VIS] },
      greenschist: { m: ["Chlorite", "Epidote"], ok: ["Amphibole", "Plagioclase"], t: [SCH, SLA], bad: [GNE, GRA] },
      amphibolite: { m: ["Amphibole", "Plagioclase"], ok: ["Epidote", "Garnet"], t: [WEA], bad: [SLA, PHY, FIN] },
      quartzite: { m: ["Quartz"], ok: ["Muscovite", "Biotite", "K-feldspar", "Plagioclase"], t: [GRA], bad: [GNE, SLA, ANG] },
      marble: { m: ["Calcite"], ok: ["Dolomite"], t: [GRA], bad: [GNE, SLA, SND] },
      eclogite: { m: ["Garnet", "Pyroxene"], ok: ["Quartz"], t: [GRA], bad: [GNE, SLA, FIN] },
      conglomerate: { m: ["Quartz"], ok: ["Calcite", "K-feldspar", "Plagioclase"], t: [RND], bad: [ANG, SND, GRA] },
      breccia: { m: ["Quartz"], ok: ["Calcite", "K-feldspar", "Plagioclase"], t: [ANG], bad: [RND, SND, GRA] },
      sandstone: { m: ["Quartz"], ok: ["K-feldspar", "Plagioclase", "Calcite"], t: [SND], bad: [MUD, RND, GRA] },
      siltstone: { m: ["Quartz", "Clay minerals"], ok: ["K-feldspar", "Plagioclase", "Calcite"], t: [SIL], bad: [SND, RND, SLA] },
      claystone: { m: ["Clay minerals"], ok: ["Quartz"], t: [MUD], bad: [SND, RND, SLA] },
      mudstone: { m: ["Quartz", "Clay minerals"], ok: ["K-feldspar", "Plagioclase", "Calcite"], t: [MUD], bad: [SND, RND, GNE] },
      limestone: { m: ["Calcite"], ok: [], t: [LIM], bad: [GNE, RND, SLA] },
      dolostone: { m: ["Dolomite"], ok: ["Calcite"], t: [CRY], bad: [GNE, RND, SLA] },
      travertine: { m: ["Calcite"], ok: [], t: [POU], bad: [GNE, RND, SLA] },
      chert: { m: ["Silica"], ok: ["Quartz"], t: [CON], bad: [SND, GNE, VIS] },
      evaporite: { m: ["Halite", "Gypsum"], ok: [], one: true, t: [CRY], bad: [GNE, RND, SLA] },
      coal: { m: ["Plant carbon"], ok: [], t: [COA], bad: [GNE, VIS, RND] }
    }
  };
})();
