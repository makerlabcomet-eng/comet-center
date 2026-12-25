/* =====================================================================
   COMET CENTER · PRICES AND COST ESTIMATOR
   ---------------------------------------------------------------------
   Every number the cost estimator uses lives in this file.

   The website tells users the final price is confirmed at the desk.

   HOW THE PRICE IS WORKED OUT (from Dec 2026)
     Internal price = the IITH rate for the machine (see RATES below).
     External users, and anyone who needs a GST invoice, pay
     gstMultiplier × the internal price (taxes included).
     3D printers: price per gram, with the time-band rates below.
     Waterjet, wire EDM: per hour, with a minimum charge.
     Laser cutter: per 3-hour session.
     CNC mill, lathe, router: per 3-hour session, quoted by staff
       (machining time can't be worked out from the file).
     Material is included in every machine's rate.

   HOW TO EDIT (no coding needed)
   • Only change numbers, or text between "double quotes".
   • Use a dot for decimals (2.5, not 2,5). No ₹ signs, no commas in numbers.
   • Keep every comma, colon, bracket [ ] and brace { } where it is.
   • Lines starting with // are notes. The website ignores them.
   • See config/README.md for step-by-step help.
===================================================================== */

window.COMET_PRICING = {

  /* -------------------------------------------------------------------
     WHO PAYS WHAT
     gstMultiplier:   external users, and IITH users who need a GST invoice,
                      pay this many times the internal price (taxes included).
     externalMinimum: smallest external / GST-invoice order the lab accepts,
                      in rupees, on machines marked externalMinimum: true.
     ------------------------------------------------------------------- */
  gstMultiplier: 2,
  externalMinimum: 5000,

  /* -------------------------------------------------------------------
     3D PRINTING · PRICE PER GRAM (internal)
     The weight is spread evenly over the print time. The grams printed in
     each time band are charged at rate × the per-gram price below.
     Example: 7 h, 70 g PLA = 60 g × 1 × 1 + 10 g × 1 × 1.5 = 75.
     The last band uses null, meaning "anything longer".
     ------------------------------------------------------------------- */
  printBands: [
    { upToHours: 6, label: "First 6 h", rate: 1 },
    { upToHours: 12, label: "6 – 12 h", rate: 1.5 },
    { upToHours: 24, label: "12 – 24 h", rate: 2 },
    { upToHours: null, label: "Over 24 h", rate: 3 },
  ],
  pricePerGram: {
    "PLA": 1, "PETG": 1, "TPU": 1, "PLA pellets": 1,
    "ABS": 1.2, "ASA": 1.2, "PC": 1.2, "PA nylon": 1.2, "PVA": 1.2, "PLA-CF": 1.2,
    "ABS pellets": 1.2, "PETG pellets": 1.2, "HIPS pellets": 1.2, "PPGF pellets": 1.2, "PPCF pellets": 1.2,
    "Standard resin": 1.5, "ABS-like resin": 1.5, "Water-washable resin": 1.5,
    "B9 Onyx": 1.5, "B9 Transparent": 1.5, "B9 HD Slate": 1.5, "B9 HD Clear": 1.5, "B9 Robust ABS/PC": 1.5,
  },

  /* -------------------------------------------------------------------
     RATES FOR THE OTHER MACHINES (internal, material included)
     hourly:  perHour × job time, but never less than minimum.
     session: perSession for every started block of sessionHours.
     staffQuote: true = the website can't time the job, so it shows the
                 rate and asks the user to see staff. No job is generated.
     externalMinimum: true = external / GST-invoice jobs under the
                 externalMinimum above are refused.
     Only machine run time is charged. Setup and warm-up are not.
     ------------------------------------------------------------------- */
  rates: {
    edm:      { type: "hourly", perHour: 500, minimum: 500, externalMinimum: true },
    waterjet: { type: "hourly", perHour: 3000, minimum: 500, externalMinimum: true },
    laser:    { type: "session", sessionHours: 3, perSession: 600, externalMinimum: true },
    mill:     { type: "session", sessionHours: 3, perSession: 600, externalMinimum: true, staffQuote: true },
    lathe:    { type: "session", sessionHours: 3, perSession: 600, externalMinimum: true, staffQuote: true },
    router:   { type: "session", sessionHours: 3, perSession: 600, externalMinimum: true, staffQuote: true },
  },

  // Old pricing (until Dec 2026), kept for reference. Not used.
  //   /* -------------------------------------------------------------------
  //      MULTIPLIERS BY JOB LENGTH
  //      upToHours: the band covers jobs up to this many hours.
  //                 The last band uses null, meaning "anything longer".
  //      iith / external: the multiplier for each kind of user.
  //      ------------------------------------------------------------------- */
  //   multipliers: [
  //     { upToHours: 6, label: "Up to 6 h", iith: 1, external: 3 },
  //     { upToHours: 12, label: "6 – 12 h", iith: 1.5, external: 3.5 },
  //     { upToHours: 24, label: "12 – 24 h", iith: 2, external: 4 },
  //     { upToHours: null, label: "Over 24 h", iith: 3, external: 5 },
  //   ],

  /* -------------------------------------------------------------------
     MATERIALS
     pricePerKg: old per-kg price, no longer charged (kept for reference)
     density:    grams per cm³. Used to turn volume into weight.
                 Only change this if the material itself changes.
     A material name here must match the name used in "materials" lists
     further down, letter for letter.
     ------------------------------------------------------------------- */
  materials: {
    "PLA": { pricePerKg: 1200, density: 1.24 },
    "PETG": { pricePerKg: 1400, density: 1.27 },
    "TPU": { pricePerKg: 2500, density: 1.21 },
    "PVA": { pricePerKg: 6000, density: 1.23 },
    "ASA": { pricePerKg: 1800, density: 1.07 },
    "ABS": { pricePerKg: 1600, density: 1.04 },
    "PC": { pricePerKg: 3000, density: 1.2 },
    "PA nylon": { pricePerKg: 4000, density: 1.14 },
    "PLA-CF": { pricePerKg: 3500, density: 1.3 },
    "PLA pellets": { pricePerKg: 350, density: 1.24 },
    "ABS pellets": { pricePerKg: 400, density: 1.04 },
    "PETG pellets": { pricePerKg: 400, density: 1.27 },
    "HIPS pellets": { pricePerKg: 350, density: 1.04 },
    "PPGF pellets": { pricePerKg: 800, density: 1.12 },
    "PPCF pellets": { pricePerKg: 1200, density: 1.05 },
    "Standard resin": { pricePerKg: 3500, density: 1.12 },
    "ABS-like resin": { pricePerKg: 4500, density: 1.12 },
    "Water-washable resin": { pricePerKg: 4000, density: 1.1 },
    "B9 Onyx": { pricePerKg: 25000, density: 1.12 },
    "B9 Transparent": { pricePerKg: 25000, density: 1.12 },
    "B9 HD Slate": { pricePerKg: 25000, density: 1.12 },
    "B9 HD Clear": { pricePerKg: 27000, density: 1.12 },
    "B9 Robust ABS/PC": { pricePerKg: 30000, density: 1.15 },
    "Aluminium 6061": { pricePerKg: 450, density: 2.7 },
    "Mild steel": { pricePerKg: 90, density: 7.85 },
    "Stainless steel": { pricePerKg: 300, density: 8 },
    "Brass": { pricePerKg: 800, density: 8.5 },
    "Copper": { pricePerKg: 1000, density: 8.96 },
    "Tool steel (D2)": { pricePerKg: 400, density: 7.7 },
    "Delrin (POM)": { pricePerKg: 600, density: 1.41 },
    "Cast iron": { pricePerKg: 120, density: 7.2 },
    "Titanium (Ti-6Al-4V)": { pricePerKg: 4000, density: 4.43 },
    "Tungsten": { pricePerKg: 0, density: 19.3 },
    "Cast acrylic": { pricePerKg: 350, density: 1.19 },
    "Plywood": { pricePerKg: 80, density: 0.6 },
    "MDF": { pricePerKg: 50, density: 0.75 },
    "HDPE": { pricePerKg: 300, density: 0.95 },
    "Glass": { pricePerKg: 50, density: 2.5 },
    "Granite": { pricePerKg: 40, density: 2.7 },
    "Carbon fibre sheet": { pricePerKg: 3000, density: 1.6 },
    "Basswood": { pricePerKg: 400, density: 0.42 },
    "Coloured acrylic": { pricePerKg: 400, density: 1.19 },
    "Cardboard": { pricePerKg: 60, density: 0.5 },
    "Leather": { pricePerKg: 1500, density: 0.86 },
  },

  // Consumables were charged until Dec 2026. Now included in the rates. Not used.
  //   /* -------------------------------------------------------------------
  //      CONSUMABLES (rupees)
  //      ------------------------------------------------------------------- */
  //   consumables: {
  //     cutterPerMinute: 3,     // cutter and insert wear, per cutting minute (mill, lathe, router)
  //     abrasivePerMinute: 12,  // garnet abrasive, per minute the waterjet is cutting
  //     edmWirePerMetre: 0.45,     // 0.25 mm brass wire, per metre used
  //     laserPerMinute: 2,      // laser cutter: purifier filters and module wear, per minute the laser runs
  //   },

  /* -------------------------------------------------------------------
     ESTIMATOR SETTINGS PER MACHINE
     kind      How the job is estimated. Don't change it.
     capacity  The biggest job the machine takes. Parts bigger than this
               show "Too big" in red. (Lathe and router sizes are
               placeholders until confirmed.)
     materials The materials students can pick, in order. Each name must
               exist in MATERIALS above.
     The other numbers are typical machine speeds. Change them only if
     estimates keep coming out too long or too short.
     ------------------------------------------------------------------- */
  estimator: {
    a1: {   // P-01 · Bambu Lab A1
      kind: "fdm",
      capacity: [256, 256, 256],   // build volume X × Y × Z (mm)
      materials: ["PLA", "PETG", "TPU", "PVA"],
      flowRate: 18.5,          // mm³ of plastic per second at the default layer height (before tuning: 9)
      nozzle: 0.4,          // nozzle size in mm
      layerHeights: [0.12, 0.2, 0.28],   // choices offered, mm
      defaultLayerHeight: 0.2,
      wallThickness: 0.88,   // mm of solid wall and skin the slicer adds around the part
      secondsPerLayer: 5.5,  // extra seconds per layer (travel, slow outer wall, layer change)
      // Layer-by-layer model, tuned 22 Dec 2026 to Bambu Studio (A1, PLA, 0.4 nozzle) on 44 test parts.
      // When present it replaces flowRate / wallThickness / secondsPerLayer above.
      // Supports, tuned 25 Dec 2026 to Bambu Studio, tree(auto) supports on 40 parts with overhangs (retuned 26 Dec for tree routing).
      // Some = supports from the build plate only, Lots = supports everywhere. The website finds overhangs
      // steeper than `angle` (degrees from horizontal) and measures the gap below each one.
      supportModel: {
        angle: 30,
        treeReachesPlate: true,   // tree branches bend around the part, so "build plate only" still supports every overhang (seen in 39 of 40 test parts)
        grams: [3.5e-05, 0.002191, 0],      // per mm³ of gap below overhangs, per mm² of overhang, per mm of support height
        minutes: [0.000154, 0.010799, 0],   // same three measures, in minutes
      },
      layerModel: {
        lineWidth: 0.42, firstLineWidth: 0.5, walls: 2,
        topLayers: 5, topThickness: 1.0, bottomLayers: 3,
        maxFlow: 21,          // mm³/s the hot end can melt (Bambu PLA Basic)
        minLayerTime: 6,      // s: small layers are slowed down to cool
        speeds: { outerWall: 200, innerWall: 300, solid: 250, sparse: 270, top: 200, bridge: 50, firstLayer: 50, firstLayerInfill: 105 },  // mm/s
        overhangSpeeds: [50, 30, 10, 10],   // mm/s for walls stepping out 25-50%, 50-75%, 75-100%, over 100% of a line (Bambu Studio overhang speeds: 2/4 50, 3/4 30, 4/4 and totally 10)
        factors: { walls: 1.4, skin: 1.44, infill: 0.98, top: 1.54, bridge: 2.68, overhang: 0.6 },   // real time ÷ ideal time (acceleration, travel)
        perLayer: 3.62,       // s per layer: layer change, travel, retraction
        fixed: 73,            // s per print
      },
    },
    core: {   // P-02 · Prusa Core One+
      kind: "fdm",
      capacity: [250, 220, 270],   // build volume X × Y × Z (mm)
      materials: ["PLA", "PETG", "ASA", "ABS", "PC", "PA nylon", "PLA-CF"],
      flowRate: 10.25,          // mm³ of plastic per second at the default layer height. Only used if layerModel is removed (XL values)
      nozzle: 0.4,          // nozzle size in mm
      layerHeights: [0.1, 0.2, 0.3],   // choices offered, mm
      defaultLayerHeight: 0.2,
      wallThickness: 0.94,   // mm of solid wall and skin the slicer adds around the part (XL values, see flowRate)
      secondsPerLayer: 5.1,  // extra seconds per layer (travel, slow outer wall, layer change)
      // Layer-by-layer model, tuned 24 Dec 2026 to PrusaSlicer 2.9.6 (CORE One HF0.4, 0.20mm BALANCED, Generic PLA)
      // on 66 parts. Replaces flowRate / wallThickness / secondsPerLayer above.
      // Supports, tuned 25 Dec 2026 to PrusaSlicer, snug supports on 40 parts with overhangs.
      // Some = supports from the build plate only, Lots = supports everywhere. The website finds overhangs
      // steeper than `angle` (degrees from horizontal) and measures the gap below each one.
      supportModel: {
        angle: 35,
        grams: [0.000181, 0.00091, 0.025347],      // per mm³ of gap below overhangs, per mm² of overhang, per mm of support height
        minutes: [0.000162, 0.005022, 0.0],   // same three measures, in minutes
      },
      layerModel: {
        lineWidth: 0.45, firstLineWidth: 0.5, walls: 2,
        topLayers: 5, topThickness: 0.7, bottomLayers: 3, bottomThickness: 0.5,
        maxFlow: 21,          // mm³/s (Generic PLA, HF nozzle)
        minLayerTime: 8,      // s: small layers are slowed down to cool
        speeds: { outerWall: 200, innerWall: 150, solid: 150, sparse: 150, top: 100, bridge: 50, firstLayer: 45, firstLayerInfill: 100 },  // mm/s
        accel: { sparse: 5000, solid: 5000, top: 2000, bridge: 1500 },   // mm/s²
        lineFactor: 2,        // typical infill line length = 2 × area ÷ outline length
        overhangSpeeds: [140, 50, 25, 15],   // mm/s for walls stepping out 25-50%, 50-75%, 75-100%, over 100% of a line (PrusaSlicer dynamic overhang speeds: 70% of 200, 50, 25, 15)
        factors: { walls: 1.09, skin: 1.19, infill: 1.09, top: 1.32, bridge: 2.13, overhang: 2.7 },
        perLayer: 2.04,       // s per layer: layer change, travel, retraction
        fixed: -11,            // s per print
      },
    },
    xl: {   // P-03 · Prusa XL
      kind: "fdm",
      capacity: [360, 360, 360],   // build volume X × Y × Z (mm)
      materials: ["PLA", "PETG", "ASA", "PC", "PA nylon", "PVA"],
      flowRate: 10.25,          // mm³ of plastic per second at the default layer height (22 Dec: refitted with a 2.25 kg PrusaSlicer part; first tuning 13.5, before tuning 9)
      nozzle: 0.4,          // nozzle size in mm
      layerHeights: [0.1, 0.2, 0.3],   // choices offered, mm
      defaultLayerHeight: 0.2,
      wallThickness: 0.94,   // mm of solid wall and skin the slicer adds around the part
      secondsPerLayer: 5.1,  // extra seconds per layer (travel, slow outer wall, layer change)
      // Layer-by-layer model, tuned 23 Dec 2026 to PrusaSlicer 2.9.6 (XL 5T IS 0.4, 0.20mm SPEED, Generic PLA)
      // on 69 parts from 20 mm to 300 mm. Replaces flowRate / wallThickness / secondsPerLayer above.
      // Supports, tuned 25 Dec 2026 to PrusaSlicer, snug supports on 40 parts with overhangs.
      // Some = supports from the build plate only, Lots = supports everywhere. The website finds overhangs
      // steeper than `angle` (degrees from horizontal) and measures the gap below each one.
      supportModel: {
        angle: 40,
        grams: [0.000183, 0.000874, 0.022548],      // per mm³ of gap below overhangs, per mm² of overhang, per mm of support height
        minutes: [0.000174, 0.00513, 0.0],   // same three measures, in minutes
      },
      layerModel: {
        lineWidth: 0.45, firstLineWidth: 0.5, walls: 2,
        topLayers: 5, topThickness: 0.7, bottomLayers: 3, bottomThickness: 0.5,
        maxFlow: 15,          // mm³/s (Generic PLA on the XL)
        minLayerTime: 10,     // s: small layers are slowed down to cool
        speeds: { outerWall: 170, innerWall: 170, solid: 200, sparse: 200, top: 100, bridge: 50, firstLayer: 40, firstLayerInfill: 100 },  // mm/s
        accel: { sparse: 4000, solid: 4000, top: 1500, bridge: 1500 },   // mm/s², so short infill lines in thin walls take longer
        lineFactor: 3,        // typical infill line length = 3 × area ÷ outline length
        overhangSpeeds: [136, 30, 25, 15],   // mm/s for walls stepping out 25-50%, 50-75%, 75-100%, over 100% of a line (PrusaSlicer dynamic overhang speeds: 80% of 170, 30, 25, 15)
        factors: { walls: 1.3, skin: 1.11, infill: 1.04, top: 1.34, bridge: 2.74, overhang: 2.9 },
        perLayer: 2.43,       // s per layer: layer change, travel, retraction
        fixed: 44,           // s per print (start-up: probing, purge)
      },
    },
    giga: {   // P-04 · ELEGOO OrangeStorm Giga
      kind: "fdm",
      capacity: [800, 800, 1000],   // build volume X × Y × Z (mm)
      materials: ["PLA", "PETG", "TPU"],
      flowRate: 29.5,          // mm³ of plastic per second at the default layer height (before tuning: 20)
      nozzle: 0.4,          // nozzle size in mm (was 0.6; the lab confirmed 0.4, 22 Dec 2026)
      layerHeights: [0.16, 0.2, 0.24, 0.28],   // choices offered, mm (0.4 mm nozzle; was 0.2 / 0.3 / 0.4 for a 0.6 nozzle)
      defaultLayerHeight: 0.2,
      heads: 4,            // print heads that can run copies at once
      tileSize: 410,       // mm of bed per head
      wallThickness: 0.82,   // mm of solid wall and skin the slicer adds around the part
      secondsPerLayer: 7.25,  // extra seconds per layer (travel, slow outer wall, layer change)
      // Layer-by-layer model, tuned 24 Dec 2026 to ElegooSlicer (OrangeStorm Giga 0.4 nozzle, 0.20mm Standard,
      // Elegoo PLA) on 71 parts from 20 mm to 300 mm. Replaces flowRate / wallThickness / secondsPerLayer above.
      // Supports, tuned 25 Dec 2026 to ElegooSlicer, normal(auto) supports on 40 parts with overhangs.
      // Some = supports from the build plate only, Lots = supports everywhere. The website finds overhangs
      // steeper than `angle` (degrees from horizontal) and measures the gap below each one.
      supportModel: {
        angle: 30,
        grams: [0.000161, 0.001014, 0.059997],      // per mm³ of gap below overhangs, per mm² of overhang, per mm of support height
        minutes: [0.000105, 0.003407, 0.027491],   // same three measures, in minutes
      },
      layerModel: {
        lineWidth: 0.45, firstLineWidth: 0.5, walls: 2,
        topLayers: 5, topThickness: 1.0, bottomLayers: 4, bottomThickness: 0.8,
        maxFlow: 30,          // mm³/s (Elegoo PLA)
        minLayerTime: 8,      // s: small layers are slowed down to cool
        speeds: { outerWall: 160, innerWall: 200, solid: 250, sparse: 200, top: 200, bridge: 50, firstLayer: 50, firstLayerInfill: 105 },  // mm/s
        accel: { sparse: 3000, solid: 3000, top: 2000, bridge: 3000 },   // mm/s²
        lineFactor: 2,        // typical infill line length = 2 × area ÷ outline length
        infillExponent: 1.2,  // cubic infill: time grows a little faster than the infill %
        overhangSpeeds: [50, 30, 10, 10],   // mm/s for walls stepping out 25-50%, 50-75%, 75-100%, over 100% of a line (ElegooSlicer overhang speeds: 2/4 50, 3/4 30, 4/4 10)
        factors: { walls: 1.0, skin: 0.86, infill: 0.87, top: 1.87, bridge: 3.59, overhang: 0.5 },
        perLayer: 4.12,       // s per layer: layer change, travel, retraction
        fixed: 29,          // s per print
      },
    },
    garuda: {   // P-05 · Garuda3D GF500
      kind: "fdm",
      capacity: [500, 500, 500],   // build volume X × Y × Z (mm)
      materials: ["PLA pellets", "ABS pellets", "PETG pellets", "HIPS pellets", "PPGF pellets", "PPCF pellets"],
      flowRate: 35,          // mm³ of plastic per second at the default layer height. Not measured yet (before tuning: 35)
      nozzle: 1,          // nozzle size in mm
      layerHeights: [0.5, 0.8],   // choices offered, mm
      defaultLayerHeight: 0.5,
      wallThickness: 2.2,   // mm of solid wall and skin the slicer adds around the part (not measured yet)
      secondsPerLayer: 5.5,  // extra seconds per layer (travel, slow outer wall, layer change)
    },
    saturn: {   // P-06 · ELEGOO Saturn 4 Ultra 16K
      kind: "resin",
      capacity: [211.68, 118.37, 220],   // build volume X × Y × Z (mm)
      materials: ["Standard resin", "ABS-like resin", "Water-washable resin"],
      layerHeights: [0.03, 0.05],   // choices offered, mm
      defaultLayerHeight: 0.05,
      secondsPerLayer: 5.5,
    },
    b9: {   // P-07 · B9 Elite Micro
      kind: "resin",
      capacity: [38.4, 21.6, 127],   // build volume X × Y × Z (mm)
      materials: ["B9 Onyx", "B9 Transparent", "B9 HD Slate", "B9 HD Clear", "B9 Robust ABS/PC"],
      layerHeights: [0.01, 0.02],   // choices offered, mm
      defaultLayerHeight: 0.01,
      secondsPerLayer: 9,
    },
    mill: {   // M-01 · CNC milling machine (BFW XTRON 544)
      kind: "mill",
      capacity: [500, 400, 400],   // machine travel X × Y × Z (mm), XTRON 544 SOP
      // Only the materials the XTRON 544 SOP lists. Steel and titanium need staff-approved cutting data.
      materials: ["Aluminium 6061", "Cast iron", "Mild steel", "Titanium (Ti-6Al-4V)"],
      roughingRate: {   // cm³ of material removed per minute
        "Aluminium 6061": 60,
        "Cast iron": 3,
        "Mild steel": 23.5,
        "Titanium (Ti-6Al-4V)": 0.8,
      },
      finishingRate: {   // mm² of surface finished per minute
        "Aluminium 6061": 450,
        "Cast iron": 300,
        "Mild steel": 200,
        "Titanium (Ti-6Al-4V)": 100,
      },
    },
    lathe: {   // M-05 · CNC lathe (BFW NEO 2050)
      kind: "lathe",
      capacity: [300, 465],   // max turning diameter, max length from chuck jaws to tailstock (mm), NEO 2050 SOP
      materials: ["Aluminium 6061", "Brass", "Mild steel", "Delrin (POM)"],
      roughingRate: {   // cm³ of material removed per minute
        "Aluminium 6061": 15,
        "Brass": 34,
        "Mild steel": 5,
        "Delrin (POM)": 20,
      },
      finishingRate: {   // mm² of surface finished per minute
        "Aluminium 6061": 900,
        "Brass": 700,
        "Mild steel": 400,
        "Delrin (POM)": 1200,
      },
    },
    router: {   // M-04 · CNC router
      kind: "sheet",
      capacity: [900, 600, 25],   // bed X × Y, max thickness (mm)
      materials: ["Cast acrylic", "Plywood", "MDF", "HDPE", "Aluminium 6061"],
      feedRate: {   // mm per minute
        "Cast acrylic": 270,
        "Plywood": 2000,
        "MDF": 2500,
        "HDPE": 1800,
        "Aluminium 6061": 600,
      },
      depthPerPass: {   // mm cut per pass
        "Cast acrylic": 3,
        "Plywood": 4,
        "MDF": 5,
        "HDPE": 3,
        "Aluminium 6061": 0.5,
      },
      defaultThickness: 6,   // mm
    },
    laser: {   // M-09 · Laser cutter (Creality Falcon2 Pro 60W)
      kind: "sheet",
      capacity: [400, 400, 10],   // bed X × Y, max thickness (mm)
      // Clear acrylic is left out on purpose: this blue laser can't cut it.
      materials: ["Plywood", "Basswood", "Coloured acrylic", "Cardboard", "Leather"],
      feedRate: {   // cutting speed, mm per minute (PLACEHOLDER until the lab's material chart is in)
        "Plywood": 400,
        "Basswood": 600,
        "Coloured acrylic": 150,
        "Cardboard": 1500,
        "Leather": 900,
      },
      depthPerPass: {   // mm cut per pass
        "Plywood": 3,
        "Basswood": 3,
        "Coloured acrylic": 3,
        "Cardboard": 3,
        "Leather": 2,
      },
      defaultThickness: 3,   // mm
    },
    waterjet: {   // M-03 · Waterjet cutter
      kind: "sheet",
      capacity: [304, 304, 25],   // bed X × Y, max thickness (mm)
      materials: ["Aluminium 6061", "Mild steel", "Stainless steel", "Titanium (Ti-6Al-4V)", "Tool steel (D2)", "Brass", "Cast acrylic", "Glass", "Granite", "Carbon fibre sheet"],
      speedAt6mm: {   // cutting speed in 6 mm stock, mm per minute (thicker is slower), high-quality finish
        // Tuned 22 Dec 2026 to the lab's timed cuts (mild steel, aluminium, titanium/tool steel,
        // composite, granite). Stainless, brass, acrylic and glass are scaled guesses until timed.
        // Before tuning: Al 300, mild steel 140, stainless 120, brass 190, acrylic 900, glass 500, granite 300, carbon fibre 400
        "Aluminium 6061": 60,
        "Mild steel": 23.5,
        "Stainless steel": 20,
        "Brass": 34,
        "Cast acrylic": 270,
        "Glass": 150,
        "Granite": 47.5,
        "Carbon fibre sheet": 180,
        "Titanium (Ti-6Al-4V)": 19,
        "Tool steel (D2)": 19,
      },
      pierceSeconds: 10,      // per outline: pierce and lead-in, plus
      pierceSecondsPerMm: 5,  // seconds per mm of thickness (before tuning: 4 + 1.2 per mm)
      defaultThickness: 6,   // mm
    },
    edm: {   // M-06 · Wire EDM
      kind: "edm",
      capacity: [300, 400, 200],   // travel X × Y, max job height (mm)
      materials: ["Tool steel (D2)", "Mild steel", "Stainless steel", "Aluminium 6061", "Copper", "Brass", "Titanium (Ti-6Al-4V)", "Tungsten"],
      cutRate: {   // mm² of cut face per minute, in 10 mm stock (cut length × thickness)
        // Tuned 22 Dec 2026 to the lab's timed cuts (mild steel, aluminium, titanium/tungsten).
        // Tool steel, stainless, copper and brass are scaled guesses until timed.
        // Retuned 22 Dec 2026 with thicknessExponent (held-out error 2.5%, max 10%).
        // First tuning: D2 14.3, mild steel 19, stainless 15.8, aluminium 28, copper 12.7, brass 22, titanium/tungsten 12.75.
        // Before tuning: D2 45, mild steel 60, stainless 50, aluminium 120, copper 40, brass 70
        "Tool steel (D2)": 14.6,
        "Mild steel": 19.4,
        "Stainless steel": 16.1,
        "Aluminium 6061": 27.8,
        "Copper": 13,
        "Brass": 22.5,
        "Titanium (Ti-6Al-4V)": 13.6,
        "Tungsten": 13.6,
      },
      thicknessExponent: {   // how cut time grows with thickness: 1 = in proportion; titanium slows less in thick stock
        "Tool steel (D2)": 0.84, "Mild steel": 0.84, "Stainless steel": 0.84, "Aluminium 6061": 1, "Copper": 1, "Brass": 1,
        "Titanium (Ti-6Al-4V)": 0.6, "Tungsten": 0.6,
      },
      insideFactor: 1.12,   // a cut that starts inside the plate (start hole, threading) takes this much longer
      minutesPerOutline: 4.5,   // threading and start per outline (before tuning: 3)
      defaultThickness: 20,   // mm
    },
  },
};
