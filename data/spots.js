window.AGENT_SPOTS = [
  {
    id: "msc-ningbo-20gp-2026-11-19",
    carrierId: "msc",
    carrierName: "MSC",
    originKey: "NINGBO",
    originHe: "נינגבו",
    originEn: "Ningbo",
    dests: ["ASHDOD", "HAIFA"],
    destOnly: false,
    source: "מסוכן",
    agentName: "",
    received: "2026-11-19",
    ft: 14,
    tt: 25,
    cutoff: "2026-11-23",
    noMsdsBattery: true,
    weightLimit: null,
    ows: { amount: 300, ccy: "USD", typ: "20DV", minTons: 23 },
    cancelFee: null,
    sailings: [
      {
        of: 4000,
        ccy: "USD",
        typ: "20GP",
        etd: "2026-11-14",
        etdDelayed: "2026-11-26",
        availability: [
          { dest: "ASHDOD", typ: "20GP", qty: 3 },
          { dest: "HAIFA", typ: "20GP", qty: 1 }
        ]
      }
    ]
  },
  {
    id: "msc-shanghai-20gp-2026-11-19",
    carrierId: "msc",
    carrierName: "MSC",
    originKey: "SHANGHAI",
    originHe: "שנחאי",
    originEn: "Shanghai",
    dests: ["ASHDOD"],
    destOnly: true,
    source: "מסוכן",
    agentName: "",
    received: "2026-11-19",
    ft: 14,
    tt: 25,
    cutoff: "2026-11-24",
    noMsdsBattery: true,
    weightLimit: null,
    ows: { amount: 300, ccy: "USD", typ: "20DV", minTons: 23 },
    cancelFee: null,
    sailings: [
      {
        of: 4700,
        ccy: "USD",
        typ: "20GP",
        etd: "2026-11-18",
        etdDelayed: "2026-11-28",
        availability: [
          { dest: "ASHDOD", typ: "20GP", qty: 2 }
        ]
      }
    ]
  },
  {
    id: "hpl-yantian-40hq-2026-11-19",
    carrierId: "hpl",
    carrierName: "HPL SPOT",
    originKey: "YANTIAN",
    originHe: "יאנטיאן",
    originEn: "Yantian",
    dests: ["ASHDOD", "HAIFA"],
    destOnly: false,
    source: "מסוכן",
    agentName: "",
    received: "2026-11-19",
    ft: 7,
    tt: 30,
    cutoff: null,
    noMsdsBattery: true,
    weightLimit: { typ: "40HQ", maxTons: 18 },
    ows: null,
    cancelFee: { amount: 600, ccy: "USD", typ: "40HQ" },
    sailings: [
      {
        of: 5300,
        ccy: "USD",
        typ: "40HQ",
        etd: "2026-11-30",
        etdDelayed: "2026-12-06",
        availability: [
          { dest: "ASHDOD", typ: "40HQ", qty: 1 },
          { dest: "HAIFA", typ: "40HQ", qty: 3 }
        ]
      }
    ]
  },
  {
    id: "one-ningbo-haifa-40hq-2026-11-19",
    carrierId: "one",
    carrierName: "ONE",
    originKey: "NINGBO",
    originHe: "נינגבו",
    originEn: "Ningbo",
    dests: ["HAIFA"],
    destOnly: false,
    source: "מסוכן",
    agentName: "",
    received: "2026-11-19",
    ft: 14,
    tt: 40,
    cutoff: null,
    noMsdsBattery: true,
    weightLimit: { typ: "40HQ", maxTons: 18 },
    ows: null,
    cancelFee: null,
    sailings: [
      {
        of: 5700,
        ccy: "USD",
        typ: "40HQ",
        etd: "2026-11-30",
        etdDelayed: "2026-12-10",
        availability: []
      }
    ]
  },
  {
    id: "one-ningbo-ashdod-20gp-2026-11-19",
    carrierId: "one",
    carrierName: "ONE",
    originKey: "NINGBO",
    originHe: "נינגבו",
    originEn: "Ningbo",
    dests: ["ASHDOD"],
    destOnly: false,
    source: "מסוכן",
    agentName: "",
    received: "2026-11-19",
    ft: 14,
    tt: 35,
    cutoff: null,
    noMsdsBattery: true,
    weightLimit: { typ: "20GP", maxTons: 10 },
    ows: null,
    cancelFee: null,
    sailings: [
      {
        of: 3650,
        ccy: "USD",
        typ: "20GP",
        etd: "2026-11-25",
        etdDelayed: "2026-11-28",
        availability: [
          { dest: "ASHDOD", typ: "20GP", qty: 3, inHand: true }
        ]
      }
    ]
  },
  {
    id: "hpl-shanghai-40hq-2026-11-19",
    carrierId: "hpl",
    carrierName: "HPL SPOT",
    originKey: "SHANGHAI",
    originHe: "שנחאי",
    originEn: "Shanghai",
    dests: ["ASHDOD", "HAIFA"],
    destOnly: false,
    source: "מסוכן",
    agentName: "",
    received: "2026-11-19",
    ft: 7,
    tt: 35,
    cutoff: null,
    noMsdsBattery: true,
    weightLimit: { typ: "40HQ", maxTons: 18 },
    ows: null,
    cancelFee: { amount: 600, ccy: "USD", typ: "40HQ" },
    sailings: [
      {
        of: 5500,
        ccy: "USD",
        typ: "40HQ",
        etd: "2026-11-29",
        etdDelayed: null,
        availability: [
          { dest: "ASHDOD", typ: "40HQ", qty: 5 },
          { dest: "HAIFA", typ: "40HQ", qty: 3 }
        ]
      },
      {
        of: 6000,
        ccy: "USD",
        typ: "40HQ",
        etd: "2026-12-01",
        etdDelayed: null,
        availability: []
      }
    ]
  },
  {
    id: "hpl-ningbo-40hq-2026-11-19",
    carrierId: "hpl",
    carrierName: "HPL SPOT",
    originKey: "NINGBO",
    originHe: "נינגבו",
    originEn: "Ningbo",
    dests: ["ASHDOD", "HAIFA"],
    destOnly: false,
    source: "מסוכן",
    agentName: "",
    received: "2026-11-19",
    ft: 7,
    tt: 35,
    cutoff: null,
    noMsdsBattery: true,
    weightLimit: { typ: "40HQ", maxTons: 18 },
    ows: null,
    cancelFee: { amount: 600, ccy: "USD", typ: "40HQ" },
    sailings: [
      {
        of: 6000,
        ccy: "USD",
        typ: "40HQ",
        etd: "2026-12-03",
        etdDelayed: null,
        availability: []
      }
    ]
  },
  {
    id: "msk-ningbo-haifa-40hq-2026-11-25",
    carrierId: "msk",
    carrierName: "MSK (Maersk)",
    originKey: "NINGBO",
    originHe: "נינגבו",
    originEn: "Ningbo",
    dests: ["HAIFA"],
    destOnly: false,
    source: "מסוכן",
    agentName: "",
    received: "2026-11-25",
    issuedApprox: true,
    ft: 7,
    tt: 35,
    cutoff: null,
    noMsdsBattery: true,
    weightLimit: null,
    ows: null,
    cancelFee: { amount: 600, ccy: "USD", typ: "40HQ" },
    notesHe: [
      "תוקף להפלגת ETD 8.12.2026 בלבד.",
      "זמינות לפי ההודעה וטבלת ההקצאה: 3 מכולות 40'HQ לחיפה.",
      "מקום ב־MSK לדצמבר מלא יתר על המידה (overbooked). כרגע יש ביד רק את המקום שלהלן. ההצעה כפופה למקום ולמספר היחידות המוגבל.",
      "שירותים שצוינו באותה הודעה: MSC — ים סוף בשירות ישיר; MD1 (YML/ONE/HMM) — ים סוף דרך DAM; Gemini (MSK+HPL) — ים סוף דרך פורט סעיד.",
      "הודעה חשובה על עומס בנמלים: עיכובים גדולים בכל הנמלים. YML/ONE — כ־10 ימים או יותר; MSC — כ־5 ימים או יותר; HPL+MSK — כ־5 ימים או יותר, ושם האונייה/ההפלגה (V/V) עשוי להשתנות בכל עת.",
      "תאריך הנפקה לא צוין במקור (טקסט מודבק, בלי תאריך מייל). סומן בקירוב לפי יום הקבלה 25.11.2026."
    ],
    original: "MSK space is overbooked in Dec.\nWe only have below space in hands by now.\nPls check if any order we can get?\n\nMSK SPOT\nNINGBO-HAIFA\nOF:USD6100/40HQ for ETD:8-DEC--only 3*40HQ\n7FT\n35TT\nNO MSDS/BATTERY\ncancellation fee：USD600/40HQ\n\nMSK SPOT\nTIANJIN-ASHDOD/HAIFA\nOF:USD4900/20GP for ETD:19-DEC--only 1*20GP+1*20GP\n7FT\n45TT\n20GP OWS FEE: USD 400/20 DV for cargo ≥ 21 tons\nNO MSDS/BATTERY  MSC RED-SEA direct service\nMD1(YML/ONE/HMM) RED-SEA via DAM service\nGemini（MSK+HPL) RED-SEA via PORT SAID\n\nImportant notice\nDue to terrible port congestion, all the port have huge delay\nYML/ONE(Around 10 days or even more）\nMSC(Around 5 days or even more）\nHPL+MSK(Aroudn 5 days or even more and change the V/V name in any time）\n\ncancellation fee：USD600/40HQ",
    sailings: [
      {
        of: 6100,
        ccy: "USD",
        typ: "40HQ",
        etd: "2026-12-08",
        etdDelayed: null,
        availability: [
          { dest: "HAIFA", typ: "40HQ", qty: 3 }
        ]
      }
    ]
  },
  {
    id: "msk-tianjin-20gp-2026-11-25",
    carrierId: "msk",
    carrierName: "MSK (Maersk)",
    originKey: "XINGANG",
    originAliases: ["TIANJIN", "TIANJIN XINGANG PT"],
    originHe: "טיאנג'ין",
    originEn: "Tianjin / Xingang",
    dests: ["ASHDOD", "HAIFA"],
    destOnly: false,
    source: "מסוכן",
    agentName: "",
    received: "2026-11-25",
    issuedApprox: true,
    ft: 7,
    tt: 45,
    cutoff: null,
    noMsdsBattery: true,
    weightLimit: null,
    ows: { amount: 400, ccy: "USD", typ: "20DV", minTons: 21 },
    cancelFee: { amount: 600, ccy: "USD", typ: "40HQ" },
    notesHe: [
      "בטקסט: TIANJIN. בטבלת ההקצאה: Xingang (נמל טיאנג'ין) — אותה נקודת מוצא.",
      "תוקף להפלגת ETD 19.12.2026 בלבד.",
      "זמינות: מכולת 20'GP אחת לאשדוד ומכולת 20'GP אחת לחיפה (בטבלה צוין 20'DV). לפי הטבלה, 25 טון לכל יחידה.",
      "תוספת OWS: 400 USD למכולת 20'DV למטען במשקל 21 טון ומעלה. 25 טון הוא בגובה או מעל הסף, ולכן התוספת חלה על היחידות האלה. הסכום לא נוסף אוטומטית למחיר ההובלה (4,900 USD).",
      "דמי ביטול צוינו כ־600 USD למכולת 40'HQ בלבד. לא צוין סכום למכולת 20'GP, ולא הומצא.",
      "מקום ב־MSK לדצמבר מלא יתר על המידה (overbooked). כרגע יש ביד רק את המקום שלהלן. ההצעה כפופה למקום ולמספר היחידות המוגבל.",
      "שירותים שצוינו באותה הודעה: MSC — ים סוף בשירות ישיר; MD1 (YML/ONE/HMM) — ים סוף דרך DAM; Gemini (MSK+HPL) — ים סוף דרך פורט סעיד.",
      "הודעה חשובה על עומס בנמלים: עיכובים גדולים בכל הנמלים. YML/ONE — כ־10 ימים או יותר; MSC — כ־5 ימים או יותר; HPL+MSK — כ־5 ימים או יותר, ושם האונייה/ההפלגה (V/V) עשוי להשתנות בכל עת.",
      "תאריך הנפקה לא צוין במקור (טקסט מודבק, בלי תאריך מייל). סומן בקירוב לפי יום הקבלה 25.11.2026."
    ],
    original: "MSK space is overbooked in Dec.\nWe only have below space in hands by now.\nPls check if any order we can get?\n\nMSK SPOT\nNINGBO-HAIFA\nOF:USD6100/40HQ for ETD:8-DEC--only 3*40HQ\n7FT\n35TT\nNO MSDS/BATTERY\ncancellation fee：USD600/40HQ\n\nMSK SPOT\nTIANJIN-ASHDOD/HAIFA\nOF:USD4900/20GP for ETD:19-DEC--only 1*20GP+1*20GP\n7FT\n45TT\n20GP OWS FEE: USD 400/20 DV for cargo ≥ 21 tons\nNO MSDS/BATTERY  MSC RED-SEA direct service\nMD1(YML/ONE/HMM) RED-SEA via DAM service\nGemini（MSK+HPL) RED-SEA via PORT SAID\n\nImportant notice\nDue to terrible port congestion, all the port have huge delay\nYML/ONE(Around 10 days or even more）\nMSC(Around 5 days or even more）\nHPL+MSK(Aroudn 5 days or even more and change the V/V name in any time）\n\ncancellation fee：USD600/40HQ",
    sailings: [
      {
        of: 4900,
        ccy: "USD",
        typ: "20GP",
        etd: "2026-12-19",
        etdDelayed: null,
        availability: [
          { dest: "ASHDOD", typ: "20GP", qty: 1 },
          { dest: "HAIFA", typ: "20GP", qty: 1 }
        ]
      }
    ]
  },
  {
    id: "utrust-one-ningbo-haifa-40hq-2026-12-01",
    carrierId: "one",
    carrierName: "ONE",
    originKey: "NINGBO",
    originHe: "נינגבו",
    originEn: "Ningbo",
    dests: ["HAIFA"],
    destOnly: true,
    source: "מסוכן",
    agentName: "UTRUST",
    received: "2026-12-01",
    issuedApprox: true,
    ft: 14,
    tt: null,
    cutoff: "2026-12-02",
    cutoffKind: "si",
    cutoffLabelHe: "חתך SI (SI cut off)",
    noMsdsBattery: false,
    weightLimit: null,
    ows: null,
    cancelFee: {"amount": 400, "ccy": "USD", "typ": "40HQ"},
    notesHe: [
      "יעד חיפה בלבד. ETD 07.12.2026. חתך SI (SI cut off): 02.12.2026. ההפלגה מוצגת כשתאריך ה-BL הוא עד החתך (כולל) ועד ה-ETD (כולל).",
      "זמינות: 5*40HQ.",
      "14 ימי שהייה חופשיים. לא צוין זמן טרנזיט.",
      "המחיר החדש חל על הזמנות חדשות בלבד, מהיום. לא צוין תאריך מייל; התקבל 01.12.2026 (תאריך הנפקה בקירוב).",
      "דמי ביטול: USD400/40HQ (לא נוספו לסה״כ).",
      "המקום המאושר משתנה מהר מאוד; אם צריך, יש לבקש מהסוכן שיריין מקום מיד.",
      "הסכום המוצג הוא הובלה ימית (OF) בלבד. לא צוינה עמלת סוכן במייל זה, ולא נוספה."
    ],
    original: "Dear All,\n\nGood day.\nWe have also got some spaces in hands, the rate is very good, if you have any request can match the sailing, let us know~\n\nCarrier | POL | POD | Volume | OF | ETD | SI cut off date | free days\nONE | NINGBO | HAIFA | 5*40HQ | 6200 | 12.07 | 12.02 | 14\nMSK | XINGANG | ASHDOD | lots of 40HQ | 5950 | 12.05 | 12.01 | 14\nMSK | XINGANG | ASHDOD | lots of 20GP | 4500 + OWS if has | 12.05 | 12.01 | 14\nMSK | ZHAOQING | ASHDOD | lots of 20GP | 4600 + OWS if has | 12.05 | 12.03 | 14\nPA | ZHAOQING | ASHDOD | lots of 20GP | 5100 include OWS | 12.07 | 12.05 | 14\nPA | SANSHUI | ASHDOD | lots of 20GP | 5100 include OWS | 12.06 | 12.04 | 14\nONE (fabric cargo) | Shanghai | ASHDOD | 2*40HQ | 6000 | 12.12 | 12.07 | 14\nONE (fabric cargo) | Ningbo | ASHDOD | 1*40HQ | 6000 | 12.12 | 12.07 | 14\n\nRemark:\n1, this new price only effective for new bookings from today!\n2, Cancellation fee USD400/40HQ\n3, Confirmed space change very fast, if you need it, pls let us make space reservation in the first time!\n\nDates in the table (12.07, 12.02, …, 12.12) are read as December 2026: SI cut off is always before ETD in the same month, and the screenshot was added on 01.12.2026. No email date was shown. No delayed ETD was given.",
    sailings: [
      {
        of: 6200,
        ccy: "USD",
        typ: "40HQ",
        etd: "2026-12-07",
        etdDelayed: null,
        availability: [
          { dest: "HAIFA", typ: "40HQ", qty: 5 }
        ]
      }
    ]
  },
  {
    id: "utrust-msk-xingang-ashdod-40hq-2026-12-01",
    carrierId: "msk",
    carrierName: "MSK",
    originKey: "XINGANG",
    originAliases: ["TIANJIN", "TIANJIN XINGANG PT"],
    originHe: "טיאנג'ין",
    originEn: "Tianjin / Xingang",
    dests: ["ASHDOD"],
    destOnly: true,
    source: "מסוכן",
    agentName: "UTRUST",
    received: "2026-12-01",
    issuedApprox: true,
    ft: 14,
    tt: null,
    cutoff: "2026-12-01",
    cutoffKind: "si",
    cutoffLabelHe: "חתך SI (SI cut off)",
    noMsdsBattery: false,
    weightLimit: null,
    ows: null,
    cancelFee: {"amount": 400, "ccy": "USD", "typ": "40HQ"},
    notesHe: [
      "יעד אשדוד בלבד. ETD 05.12.2026. חתך SI (SI cut off): 01.12.2026. ההפלגה מוצגת כשתאריך ה-BL הוא עד החתך (כולל) ועד ה-ETD (כולל).",
      "זמינות: lots of 40HQ (לא צוין מספר יחידות, ולא הומצא).",
      "14 ימי שהייה חופשיים. לא צוין זמן טרנזיט.",
      "המחיר החדש חל על הזמנות חדשות בלבד, מהיום. לא צוין תאריך מייל; התקבל 01.12.2026 (תאריך הנפקה בקירוב).",
      "דמי ביטול: USD400/40HQ (לא נוספו לסה״כ).",
      "המקום המאושר משתנה מהר מאוד; אם צריך, יש לבקש מהסוכן שיריין מקום מיד.",
      "הסכום המוצג הוא הובלה ימית (OF) בלבד. לא צוינה עמלת סוכן במייל זה, ולא נוספה."
    ],
    original: "Dear All,\n\nGood day.\nWe have also got some spaces in hands, the rate is very good, if you have any request can match the sailing, let us know~\n\nCarrier | POL | POD | Volume | OF | ETD | SI cut off date | free days\nONE | NINGBO | HAIFA | 5*40HQ | 6200 | 12.07 | 12.02 | 14\nMSK | XINGANG | ASHDOD | lots of 40HQ | 5950 | 12.05 | 12.01 | 14\nMSK | XINGANG | ASHDOD | lots of 20GP | 4500 + OWS if has | 12.05 | 12.01 | 14\nMSK | ZHAOQING | ASHDOD | lots of 20GP | 4600 + OWS if has | 12.05 | 12.03 | 14\nPA | ZHAOQING | ASHDOD | lots of 20GP | 5100 include OWS | 12.07 | 12.05 | 14\nPA | SANSHUI | ASHDOD | lots of 20GP | 5100 include OWS | 12.06 | 12.04 | 14\nONE (fabric cargo) | Shanghai | ASHDOD | 2*40HQ | 6000 | 12.12 | 12.07 | 14\nONE (fabric cargo) | Ningbo | ASHDOD | 1*40HQ | 6000 | 12.12 | 12.07 | 14\n\nRemark:\n1, this new price only effective for new bookings from today!\n2, Cancellation fee USD400/40HQ\n3, Confirmed space change very fast, if you need it, pls let us make space reservation in the first time!\n\nDates in the table (12.07, 12.02, …, 12.12) are read as December 2026: SI cut off is always before ETD in the same month, and the screenshot was added on 01.12.2026. No email date was shown. No delayed ETD was given.",
    sailings: [
      {
        of: 5950,
        ccy: "USD",
        typ: "40HQ",
        etd: "2026-12-05",
        etdDelayed: null,
        availability: [
          { dest: "ASHDOD", typ: "40HQ", text: "lots of 40HQ" }
        ]
      }
    ]
  },
  {
    id: "utrust-msk-xingang-ashdod-20gp-2026-12-01",
    carrierId: "msk",
    carrierName: "MSK",
    originKey: "XINGANG",
    originAliases: ["TIANJIN", "TIANJIN XINGANG PT"],
    originHe: "טיאנג'ין",
    originEn: "Tianjin / Xingang",
    dests: ["ASHDOD"],
    destOnly: true,
    source: "מסוכן",
    agentName: "UTRUST",
    received: "2026-12-01",
    issuedApprox: true,
    ft: 14,
    tt: null,
    cutoff: "2026-12-01",
    cutoffKind: "si",
    cutoffLabelHe: "חתך SI (SI cut off)",
    noMsdsBattery: false,
    weightLimit: null,
    ows: null,
    owsNoteHe: "בגיליון: 4500 + OWS if has. תוספת OWS חלה אם יש OWS, אך לא צוין סכום, ולכן לא נוסף לסה״כ.",
    cancelFee: null,
    notesHe: [
      "יעד אשדוד בלבד. ETD 05.12.2026. חתך SI (SI cut off): 01.12.2026. ההפלגה מוצגת כשתאריך ה-BL הוא עד החתך (כולל) ועד ה-ETD (כולל).",
      "זמינות: lots of 20GP (לא צוין מספר יחידות, ולא הומצא).",
      "ההובלה 4,500 USD. בגיליון נכתב + OWS if has — תוספת OWS חלה אם יש OWS, אך לא צוין סכום, ולכן לא נוסף לסה״כ.",
      "דמי הביטול בגיליון צוינו כ-USD400/40HQ בלבד. לא צוין סכום למכולת 20GP, ולא הומצא.",
      "14 ימי שהייה חופשיים. לא צוין זמן טרנזיט.",
      "המחיר החדש חל על הזמנות חדשות בלבד, מהיום. לא צוין תאריך מייל; התקבל 01.12.2026 (תאריך הנפקה בקירוב).",
      "דמי ביטול: USD400/40HQ (לא נוספו לסה״כ).",
      "המקום המאושר משתנה מהר מאוד; אם צריך, יש לבקש מהסוכן שיריין מקום מיד.",
      "הסכום המוצג הוא הובלה ימית (OF) בלבד. לא צוינה עמלת סוכן במייל זה, ולא נוספה."
    ],
    original: "Dear All,\n\nGood day.\nWe have also got some spaces in hands, the rate is very good, if you have any request can match the sailing, let us know~\n\nCarrier | POL | POD | Volume | OF | ETD | SI cut off date | free days\nONE | NINGBO | HAIFA | 5*40HQ | 6200 | 12.07 | 12.02 | 14\nMSK | XINGANG | ASHDOD | lots of 40HQ | 5950 | 12.05 | 12.01 | 14\nMSK | XINGANG | ASHDOD | lots of 20GP | 4500 + OWS if has | 12.05 | 12.01 | 14\nMSK | ZHAOQING | ASHDOD | lots of 20GP | 4600 + OWS if has | 12.05 | 12.03 | 14\nPA | ZHAOQING | ASHDOD | lots of 20GP | 5100 include OWS | 12.07 | 12.05 | 14\nPA | SANSHUI | ASHDOD | lots of 20GP | 5100 include OWS | 12.06 | 12.04 | 14\nONE (fabric cargo) | Shanghai | ASHDOD | 2*40HQ | 6000 | 12.12 | 12.07 | 14\nONE (fabric cargo) | Ningbo | ASHDOD | 1*40HQ | 6000 | 12.12 | 12.07 | 14\n\nRemark:\n1, this new price only effective for new bookings from today!\n2, Cancellation fee USD400/40HQ\n3, Confirmed space change very fast, if you need it, pls let us make space reservation in the first time!\n\nDates in the table (12.07, 12.02, …, 12.12) are read as December 2026: SI cut off is always before ETD in the same month, and the screenshot was added on 01.12.2026. No email date was shown. No delayed ETD was given.",
    sailings: [
      {
        of: 4500,
        ccy: "USD",
        typ: "20GP",
        etd: "2026-12-05",
        etdDelayed: null,
        availability: [
          { dest: "ASHDOD", typ: "20GP", text: "lots of 20GP" }
        ]
      }
    ]
  },
  {
    id: "utrust-msk-zhaoqing-ashdod-20gp-2026-12-01",
    carrierId: "msk",
    carrierName: "MSK",
    originKey: "ZHAOQING (GD), CN",
    originHe: "",
    originEn: "Zhaoqing",
    dests: ["ASHDOD"],
    destOnly: true,
    source: "מסוכן",
    agentName: "UTRUST",
    received: "2026-12-01",
    issuedApprox: true,
    ft: 14,
    tt: null,
    cutoff: "2026-12-03",
    cutoffKind: "si",
    cutoffLabelHe: "חתך SI (SI cut off)",
    noMsdsBattery: false,
    weightLimit: null,
    ows: null,
    owsNoteHe: "בגיליון: 4600 + OWS if has. תוספת OWS חלה אם יש OWS, אך לא צוין סכום, ולכן לא נוסף לסה״כ.",
    cancelFee: null,
    notesHe: [
      "יעד אשדוד בלבד. ETD 05.12.2026. חתך SI (SI cut off): 03.12.2026. ההפלגה מוצגת כשתאריך ה-BL הוא עד החתך (כולל) ועד ה-ETD (כולל).",
      "זמינות: lots of 20GP (לא צוין מספר יחידות, ולא הומצא).",
      "ההובלה 4,600 USD. בגיליון נכתב + OWS if has — תוספת OWS חלה אם יש OWS, אך לא צוין סכום, ולכן לא נוסף לסה״כ.",
      "דמי הביטול בגיליון צוינו כ-USD400/40HQ בלבד. לא צוין סכום למכולת 20GP, ולא הומצא.",
      "14 ימי שהייה חופשיים. לא צוין זמן טרנזיט.",
      "המחיר החדש חל על הזמנות חדשות בלבד, מהיום. לא צוין תאריך מייל; התקבל 01.12.2026 (תאריך הנפקה בקירוב).",
      "דמי ביטול: USD400/40HQ (לא נוספו לסה״כ).",
      "המקום המאושר משתנה מהר מאוד; אם צריך, יש לבקש מהסוכן שיריין מקום מיד.",
      "הסכום המוצג הוא הובלה ימית (OF) בלבד. לא צוינה עמלת סוכן במייל זה, ולא נוספה."
    ],
    original: "Dear All,\n\nGood day.\nWe have also got some spaces in hands, the rate is very good, if you have any request can match the sailing, let us know~\n\nCarrier | POL | POD | Volume | OF | ETD | SI cut off date | free days\nONE | NINGBO | HAIFA | 5*40HQ | 6200 | 12.07 | 12.02 | 14\nMSK | XINGANG | ASHDOD | lots of 40HQ | 5950 | 12.05 | 12.01 | 14\nMSK | XINGANG | ASHDOD | lots of 20GP | 4500 + OWS if has | 12.05 | 12.01 | 14\nMSK | ZHAOQING | ASHDOD | lots of 20GP | 4600 + OWS if has | 12.05 | 12.03 | 14\nPA | ZHAOQING | ASHDOD | lots of 20GP | 5100 include OWS | 12.07 | 12.05 | 14\nPA | SANSHUI | ASHDOD | lots of 20GP | 5100 include OWS | 12.06 | 12.04 | 14\nONE (fabric cargo) | Shanghai | ASHDOD | 2*40HQ | 6000 | 12.12 | 12.07 | 14\nONE (fabric cargo) | Ningbo | ASHDOD | 1*40HQ | 6000 | 12.12 | 12.07 | 14\n\nRemark:\n1, this new price only effective for new bookings from today!\n2, Cancellation fee USD400/40HQ\n3, Confirmed space change very fast, if you need it, pls let us make space reservation in the first time!\n\nDates in the table (12.07, 12.02, …, 12.12) are read as December 2026: SI cut off is always before ETD in the same month, and the screenshot was added on 01.12.2026. No email date was shown. No delayed ETD was given.",
    sailings: [
      {
        of: 4600,
        ccy: "USD",
        typ: "20GP",
        etd: "2026-12-05",
        etdDelayed: null,
        availability: [
          { dest: "ASHDOD", typ: "20GP", text: "lots of 20GP" }
        ]
      }
    ]
  },
  {
    id: "utrust-pa-zhaoqing-ashdod-20gp-2026-12-01",
    carrierId: "pa",
    carrierName: "PA",
    originKey: "ZHAOQING (GD), CN",
    originHe: "",
    originEn: "Zhaoqing",
    dests: ["ASHDOD"],
    destOnly: true,
    source: "מסוכן",
    agentName: "UTRUST",
    received: "2026-12-01",
    issuedApprox: true,
    ft: 14,
    tt: null,
    cutoff: "2026-12-05",
    cutoffKind: "si",
    cutoffLabelHe: "חתך SI (SI cut off)",
    noMsdsBattery: false,
    weightLimit: null,
    ows: null,
    owsNoteHe: "בגיליון: 5100 include OWS. ה-OWS כלול במחיר, ולא נוסף דבר לסה״כ.",
    cancelFee: null,
    notesHe: [
      "יעד אשדוד בלבד. ETD 07.12.2026. חתך SI (SI cut off): 05.12.2026. ההפלגה מוצגת כשתאריך ה-BL הוא עד החתך (כולל) ועד ה-ETD (כולל).",
      "זמינות: lots of 20GP (לא צוין מספר יחידות, ולא הומצא).",
      "ההובלה 5,100 USD. בגיליון נכתב 5100 include OWS — ה-OWS כלול במחיר, ולא נוסף דבר לסה״כ.",
      "דמי הביטול בגיליון צוינו כ-USD400/40HQ בלבד. לא צוין סכום למכולת 20GP, ולא הומצא.",
      "14 ימי שהייה חופשיים. לא צוין זמן טרנזיט.",
      "המחיר החדש חל על הזמנות חדשות בלבד, מהיום. לא צוין תאריך מייל; התקבל 01.12.2026 (תאריך הנפקה בקירוב).",
      "דמי ביטול: USD400/40HQ (לא נוספו לסה״כ).",
      "המקום המאושר משתנה מהר מאוד; אם צריך, יש לבקש מהסוכן שיריין מקום מיד.",
      "הסכום המוצג הוא הובלה ימית (OF) בלבד. לא צוינה עמלת סוכן במייל זה, ולא נוספה."
    ],
    original: "Dear All,\n\nGood day.\nWe have also got some spaces in hands, the rate is very good, if you have any request can match the sailing, let us know~\n\nCarrier | POL | POD | Volume | OF | ETD | SI cut off date | free days\nONE | NINGBO | HAIFA | 5*40HQ | 6200 | 12.07 | 12.02 | 14\nMSK | XINGANG | ASHDOD | lots of 40HQ | 5950 | 12.05 | 12.01 | 14\nMSK | XINGANG | ASHDOD | lots of 20GP | 4500 + OWS if has | 12.05 | 12.01 | 14\nMSK | ZHAOQING | ASHDOD | lots of 20GP | 4600 + OWS if has | 12.05 | 12.03 | 14\nPA | ZHAOQING | ASHDOD | lots of 20GP | 5100 include OWS | 12.07 | 12.05 | 14\nPA | SANSHUI | ASHDOD | lots of 20GP | 5100 include OWS | 12.06 | 12.04 | 14\nONE (fabric cargo) | Shanghai | ASHDOD | 2*40HQ | 6000 | 12.12 | 12.07 | 14\nONE (fabric cargo) | Ningbo | ASHDOD | 1*40HQ | 6000 | 12.12 | 12.07 | 14\n\nRemark:\n1, this new price only effective for new bookings from today!\n2, Cancellation fee USD400/40HQ\n3, Confirmed space change very fast, if you need it, pls let us make space reservation in the first time!\n\nDates in the table (12.07, 12.02, …, 12.12) are read as December 2026: SI cut off is always before ETD in the same month, and the screenshot was added on 01.12.2026. No email date was shown. No delayed ETD was given.",
    sailings: [
      {
        of: 5100,
        ccy: "USD",
        typ: "20GP",
        etd: "2026-12-07",
        etdDelayed: null,
        availability: [
          { dest: "ASHDOD", typ: "20GP", text: "lots of 20GP" }
        ]
      }
    ]
  },
  {
    id: "utrust-pa-sanshui-ashdod-20gp-2026-12-01",
    carrierId: "pa",
    carrierName: "PA",
    originKey: "SANSHUI (GD), CN",
    originHe: "",
    originEn: "Sanshui",
    dests: ["ASHDOD"],
    destOnly: true,
    source: "מסוכן",
    agentName: "UTRUST",
    received: "2026-12-01",
    issuedApprox: true,
    ft: 14,
    tt: null,
    cutoff: "2026-12-04",
    cutoffKind: "si",
    cutoffLabelHe: "חתך SI (SI cut off)",
    noMsdsBattery: false,
    weightLimit: null,
    ows: null,
    owsNoteHe: "בגיליון: 5100 include OWS. ה-OWS כלול במחיר, ולא נוסף דבר לסה״כ.",
    cancelFee: null,
    notesHe: [
      "יעד אשדוד בלבד. ETD 06.12.2026. חתך SI (SI cut off): 04.12.2026. ההפלגה מוצגת כשתאריך ה-BL הוא עד החתך (כולל) ועד ה-ETD (כולל).",
      "זמינות: lots of 20GP (לא צוין מספר יחידות, ולא הומצא).",
      "ההובלה 5,100 USD. בגיליון נכתב 5100 include OWS — ה-OWS כלול במחיר, ולא נוסף דבר לסה״כ.",
      "דמי הביטול בגיליון צוינו כ-USD400/40HQ בלבד. לא צוין סכום למכולת 20GP, ולא הומצא.",
      "14 ימי שהייה חופשיים. לא צוין זמן טרנזיט.",
      "המחיר החדש חל על הזמנות חדשות בלבד, מהיום. לא צוין תאריך מייל; התקבל 01.12.2026 (תאריך הנפקה בקירוב).",
      "דמי ביטול: USD400/40HQ (לא נוספו לסה״כ).",
      "המקום המאושר משתנה מהר מאוד; אם צריך, יש לבקש מהסוכן שיריין מקום מיד.",
      "הסכום המוצג הוא הובלה ימית (OF) בלבד. לא צוינה עמלת סוכן במייל זה, ולא נוספה."
    ],
    original: "Dear All,\n\nGood day.\nWe have also got some spaces in hands, the rate is very good, if you have any request can match the sailing, let us know~\n\nCarrier | POL | POD | Volume | OF | ETD | SI cut off date | free days\nONE | NINGBO | HAIFA | 5*40HQ | 6200 | 12.07 | 12.02 | 14\nMSK | XINGANG | ASHDOD | lots of 40HQ | 5950 | 12.05 | 12.01 | 14\nMSK | XINGANG | ASHDOD | lots of 20GP | 4500 + OWS if has | 12.05 | 12.01 | 14\nMSK | ZHAOQING | ASHDOD | lots of 20GP | 4600 + OWS if has | 12.05 | 12.03 | 14\nPA | ZHAOQING | ASHDOD | lots of 20GP | 5100 include OWS | 12.07 | 12.05 | 14\nPA | SANSHUI | ASHDOD | lots of 20GP | 5100 include OWS | 12.06 | 12.04 | 14\nONE (fabric cargo) | Shanghai | ASHDOD | 2*40HQ | 6000 | 12.12 | 12.07 | 14\nONE (fabric cargo) | Ningbo | ASHDOD | 1*40HQ | 6000 | 12.12 | 12.07 | 14\n\nRemark:\n1, this new price only effective for new bookings from today!\n2, Cancellation fee USD400/40HQ\n3, Confirmed space change very fast, if you need it, pls let us make space reservation in the first time!\n\nDates in the table (12.07, 12.02, …, 12.12) are read as December 2026: SI cut off is always before ETD in the same month, and the screenshot was added on 01.12.2026. No email date was shown. No delayed ETD was given.",
    sailings: [
      {
        of: 5100,
        ccy: "USD",
        typ: "20GP",
        etd: "2026-12-06",
        etdDelayed: null,
        availability: [
          { dest: "ASHDOD", typ: "20GP", text: "lots of 20GP" }
        ]
      }
    ]
  },
  {
    id: "utrust-one-fabric-shanghai-ashdod-40hq-2026-12-01",
    carrierId: "one",
    carrierName: "ONE (fabric cargo)",
    originKey: "SHANGHAI",
    originHe: "שנחאי",
    originEn: "Shanghai",
    dests: ["ASHDOD"],
    destOnly: true,
    source: "מסוכן",
    agentName: "UTRUST",
    received: "2026-12-01",
    issuedApprox: true,
    ft: 14,
    tt: null,
    cutoff: "2026-12-07",
    cutoffKind: "si",
    cutoffLabelHe: "חתך SI (SI cut off)",
    noMsdsBattery: false,
    weightLimit: null,
    ows: null,
    cancelFee: {"amount": 400, "ccy": "USD", "typ": "40HQ"},
    notesHe: [
      "ONE (fabric cargo) — צוין בגיליון כמטען בד. יעד אשדוד בלבד. ETD 12.12.2026. חתך SI (SI cut off): 07.12.2026. ההפלגה מוצגת כשתאריך ה-BL הוא עד החתך (כולל) ועד ה-ETD (כולל).",
      "זמינות: 2*40HQ.",
      "14 ימי שהייה חופשיים. לא צוין זמן טרנזיט.",
      "המחיר החדש חל על הזמנות חדשות בלבד, מהיום. לא צוין תאריך מייל; התקבל 01.12.2026 (תאריך הנפקה בקירוב).",
      "דמי ביטול: USD400/40HQ (לא נוספו לסה״כ).",
      "המקום המאושר משתנה מהר מאוד; אם צריך, יש לבקש מהסוכן שיריין מקום מיד.",
      "הסכום המוצג הוא הובלה ימית (OF) בלבד. לא צוינה עמלת סוכן במייל זה, ולא נוספה."
    ],
    original: "Dear All,\n\nGood day.\nWe have also got some spaces in hands, the rate is very good, if you have any request can match the sailing, let us know~\n\nCarrier | POL | POD | Volume | OF | ETD | SI cut off date | free days\nONE | NINGBO | HAIFA | 5*40HQ | 6200 | 12.07 | 12.02 | 14\nMSK | XINGANG | ASHDOD | lots of 40HQ | 5950 | 12.05 | 12.01 | 14\nMSK | XINGANG | ASHDOD | lots of 20GP | 4500 + OWS if has | 12.05 | 12.01 | 14\nMSK | ZHAOQING | ASHDOD | lots of 20GP | 4600 + OWS if has | 12.05 | 12.03 | 14\nPA | ZHAOQING | ASHDOD | lots of 20GP | 5100 include OWS | 12.07 | 12.05 | 14\nPA | SANSHUI | ASHDOD | lots of 20GP | 5100 include OWS | 12.06 | 12.04 | 14\nONE (fabric cargo) | Shanghai | ASHDOD | 2*40HQ | 6000 | 12.12 | 12.07 | 14\nONE (fabric cargo) | Ningbo | ASHDOD | 1*40HQ | 6000 | 12.12 | 12.07 | 14\n\nRemark:\n1, this new price only effective for new bookings from today!\n2, Cancellation fee USD400/40HQ\n3, Confirmed space change very fast, if you need it, pls let us make space reservation in the first time!\n\nDates in the table (12.07, 12.02, …, 12.12) are read as December 2026: SI cut off is always before ETD in the same month, and the screenshot was added on 01.12.2026. No email date was shown. No delayed ETD was given.",
    sailings: [
      {
        of: 6000,
        ccy: "USD",
        typ: "40HQ",
        etd: "2026-12-12",
        etdDelayed: null,
        availability: [
          { dest: "ASHDOD", typ: "40HQ", qty: 2 }
        ]
      }
    ]
  },
  {
    id: "utrust-one-fabric-ningbo-ashdod-40hq-2026-12-01",
    carrierId: "one",
    carrierName: "ONE (fabric cargo)",
    originKey: "NINGBO",
    originHe: "נינגבו",
    originEn: "Ningbo",
    dests: ["ASHDOD"],
    destOnly: true,
    source: "מסוכן",
    agentName: "UTRUST",
    received: "2026-12-01",
    issuedApprox: true,
    ft: 14,
    tt: null,
    cutoff: "2026-12-07",
    cutoffKind: "si",
    cutoffLabelHe: "חתך SI (SI cut off)",
    noMsdsBattery: false,
    weightLimit: null,
    ows: null,
    cancelFee: {"amount": 400, "ccy": "USD", "typ": "40HQ"},
    notesHe: [
      "ONE (fabric cargo) — צוין בגיליון כמטען בד. יעד אשדוד בלבד. ETD 12.12.2026. חתך SI (SI cut off): 07.12.2026. ההפלגה מוצגת כשתאריך ה-BL הוא עד החתך (כולל) ועד ה-ETD (כולל).",
      "זמינות: 1*40HQ.",
      "14 ימי שהייה חופשיים. לא צוין זמן טרנזיט.",
      "המחיר החדש חל על הזמנות חדשות בלבד, מהיום. לא צוין תאריך מייל; התקבל 01.12.2026 (תאריך הנפקה בקירוב).",
      "דמי ביטול: USD400/40HQ (לא נוספו לסה״כ).",
      "המקום המאושר משתנה מהר מאוד; אם צריך, יש לבקש מהסוכן שיריין מקום מיד.",
      "הסכום המוצג הוא הובלה ימית (OF) בלבד. לא צוינה עמלת סוכן במייל זה, ולא נוספה."
    ],
    original: "Dear All,\n\nGood day.\nWe have also got some spaces in hands, the rate is very good, if you have any request can match the sailing, let us know~\n\nCarrier | POL | POD | Volume | OF | ETD | SI cut off date | free days\nONE | NINGBO | HAIFA | 5*40HQ | 6200 | 12.07 | 12.02 | 14\nMSK | XINGANG | ASHDOD | lots of 40HQ | 5950 | 12.05 | 12.01 | 14\nMSK | XINGANG | ASHDOD | lots of 20GP | 4500 + OWS if has | 12.05 | 12.01 | 14\nMSK | ZHAOQING | ASHDOD | lots of 20GP | 4600 + OWS if has | 12.05 | 12.03 | 14\nPA | ZHAOQING | ASHDOD | lots of 20GP | 5100 include OWS | 12.07 | 12.05 | 14\nPA | SANSHUI | ASHDOD | lots of 20GP | 5100 include OWS | 12.06 | 12.04 | 14\nONE (fabric cargo) | Shanghai | ASHDOD | 2*40HQ | 6000 | 12.12 | 12.07 | 14\nONE (fabric cargo) | Ningbo | ASHDOD | 1*40HQ | 6000 | 12.12 | 12.07 | 14\n\nRemark:\n1, this new price only effective for new bookings from today!\n2, Cancellation fee USD400/40HQ\n3, Confirmed space change very fast, if you need it, pls let us make space reservation in the first time!\n\nDates in the table (12.07, 12.02, …, 12.12) are read as December 2026: SI cut off is always before ETD in the same month, and the screenshot was added on 01.12.2026. No email date was shown. No delayed ETD was given.",
    sailings: [
      {
        of: 6000,
        ccy: "USD",
        typ: "40HQ",
        etd: "2026-12-12",
        etdDelayed: null,
        availability: [
          { dest: "ASHDOD", typ: "40HQ", qty: 1 }
        ]
      }
    ]
  }
  ,
  {
    id: "unitex-phoenix-shekou-ashdod-2026-12-01",
    carrierId: "phoenix",
    carrierName: "PHOENIX",
    originKey: "SHEKOU",
    originHe: "",
    originEn: "Shekou",
    dests: ["ASHDOD"],
    destOnly: true,
    source: "מסוכן",
    agentName: "UNITEX",
    received: "2026-12-01",
    issuedApprox: true,
    ft: null,
    tt: null,
    cutoff: "2026-12-04",
    cutoffKind: "si",
    cutoffLabelHe: "חתך SI (SI cut off)",
    noMsdsBattery: false,
    weightLimit: null,
    ows: null,
    cancelFee: null,
    notesHe: [
      "יעד אשדוד בלבד. מוביל: PHOENIX (השם כפי שנכתב, בלי לשייך לקו). אונייה: MSC STELLA M X/ QX647W. S/O #: TBA. CLS 04.12.2026, ETD 06.12.2026, חתך SI (SI cut off): 04.12.2026. ETA (subject to actual routing): 27.12.2026. ההפלגה מוצגת כשתאריך ה-BL הוא עד החתך (כולל) ועד ה-ETD (כולל). CLS מוצג ואינו משמש ככלל הסתרה.",
      "זמינות: 1*40HQ+2*20GP. O/F 20GP 4500$ / 40HQ 5740$ (עמודת 20/40).",
      "לא צוינו ימים חופשיים (FT) ולא צוין זמן טרנזיט (TT).",
      "עמודת המחיר היא O/F cost בלבד, בלי including OWS; לא נוסף OWS.",
      "הסכום המוצג הוא הובלה ימית (OF) בלבד. לא צוינה עמלת סוכן, ולא נוספה.",
      "המקום מוגבל, כל הקודם זוכה (space is limit, first come first served).",
      "לא צוין תאריך מייל; התקבל 01.12.2026 (תאריך הנפקה בקירוב)."
    ],
    original: "Good day!\n\nI have some on hand space on below sailing, do you have any pending shpt to utilize it ?\nSpace is limit,first come first served , kindly check and advice as earlier if you cfin to move. Tks.\n\nCarrier | S/O # | M/V | Shekou | Ashdod | O/F cost | On hand space\n |  | CLS | ETD | SI | ETA(subject to actual routing) | 20/40 |\nPHOENIX | TBA | MSC STELLA M X/ QX647W | 4-Dec | 6-Dec | 4-Dec | 27-Dec | USD4500/5740 | 1*40HQ+2*20GP\n\nCarrier | S/O # | M/V | Yantian | Ashdod | O/F cost(including OWS) | On hand space\n |  | CLS | ETD | SI | ETA(subject to actual routing) | 20GP SOC | Subject to cancel fee $300/box to any cancellation\n |  |  |  |  |  | Valid for weight:21-23tons/20GP |\nHPL SOC | TBA | EVELYN MAERSK 649W | 6-Dec | 9-Dec | 5-Dec | 4-Jan | USD 4700 | 4*20GP\nHPL SOC | TBA | EUGEN MAERSK 650W | 12-Dec | 15-Dec | 11-Dec | 11-Jan | USD 4800 | 5*20GP\n\nCarrier | S/O # | M/V | Yantian | Ashdod | O/F cost | On hand space\n |  | CLS | ETD | SI | ETA(subject to actual routing) | Valid for weight: 11-23tons/40HQ | Subject to cancel fee $300/box to any cancellation\nHPL | TBA | EUGEN MAERSK 650W | 12-Dec | 15-Dec | 11-Dec | 4-Jan | USD 5800 | 1*40HQ",
    sailings: [
      {
        of: 4500,
        ccy: "USD",
        typ: "20GP",
        etd: "2026-12-06",
        etdDelayed: null,
        vessel: "MSC STELLA M X/ QX647W",
        so: "TBA",
        cls: "2026-12-04",
        eta: "2026-12-27",
        availability: [
          { dest: "ASHDOD", typ: "20GP", qty: 2 }
        ]
      },
      {
        of: 5740,
        ccy: "USD",
        typ: "40HQ",
        etd: "2026-12-06",
        etdDelayed: null,
        vessel: "MSC STELLA M X/ QX647W",
        so: "TBA",
        cls: "2026-12-04",
        eta: "2026-12-27",
        availability: [
          { dest: "ASHDOD", typ: "40HQ", qty: 1 }
        ]
      }
    ]
  },
  {
    id: "unitex-hpl-soc-yantian-ashdod-20gp-evelyn-2026-12-01",
    carrierId: "hpl",
    carrierName: "HPL SOC",
    originKey: "YANTIAN",
    originHe: "יאנטיאן",
    originEn: "Yantian",
    dests: ["ASHDOD"],
    destOnly: true,
    source: "מסוכן",
    agentName: "UNITEX",
    received: "2026-12-01",
    issuedApprox: true,
    ft: null,
    tt: null,
    cutoff: "2026-12-05",
    cutoffKind: "si",
    cutoffLabelHe: "חתך SI (SI cut off)",
    noMsdsBattery: false,
    weightLimit: null,
    ows: null,
    owsNoteHe: "כולל OWS (including OWS). לא צוין סכום OWS נפרד, ולא נוסף.",
    cancelFee: {"amount": 300, "ccy": "USD", "typ": "box"},
    notesHe: [
      "HPL SOC (20GP SOC) — כפי שנכתב. יעד אשדוד בלבד. אונייה: EVELYN MAERSK 649W. S/O #: TBA. CLS 06.12.2026, ETD 09.12.2026, חתך SI (SI cut off): 05.12.2026. ETA (subject to actual routing): 04.01.2027. ההפלגה מוצגת כשתאריך ה-BL הוא עד החתך (כולל) ועד ה-ETD (כולל). CLS מוצג ואינו משמש ככלל הסתרה.",
      "זמינות: 4*20GP. O/F 4700$. Valid for weight: 21-23tons/20GP.",
      "לא צוינו ימים חופשיים (FT) ולא צוין זמן טרנזיט (TT).",
      "עמודת המחיר: O/F cost (including OWS). לא נוסף סכום OWS נפרד.",
      "דמי ביטול: USD300/box to any cancellation (לא נוספו לסה״כ).",
      "הסכום המוצג הוא הובלה ימית (OF) בלבד. לא צוינה עמלת סוכן, ולא נוספה.",
      "המקום מוגבל, כל הקודם זוכה (space is limit, first come first served).",
      "לא צוין תאריך מייל; התקבל 01.12.2026 (תאריך הנפקה בקירוב)."
    ],
    original: "Good day!\n\nI have some on hand space on below sailing, do you have any pending shpt to utilize it ?\nSpace is limit,first come first served , kindly check and advice as earlier if you cfin to move. Tks.\n\nCarrier | S/O # | M/V | Shekou | Ashdod | O/F cost | On hand space\n |  | CLS | ETD | SI | ETA(subject to actual routing) | 20/40 |\nPHOENIX | TBA | MSC STELLA M X/ QX647W | 4-Dec | 6-Dec | 4-Dec | 27-Dec | USD4500/5740 | 1*40HQ+2*20GP\n\nCarrier | S/O # | M/V | Yantian | Ashdod | O/F cost(including OWS) | On hand space\n |  | CLS | ETD | SI | ETA(subject to actual routing) | 20GP SOC | Subject to cancel fee $300/box to any cancellation\n |  |  |  |  |  | Valid for weight:21-23tons/20GP |\nHPL SOC | TBA | EVELYN MAERSK 649W | 6-Dec | 9-Dec | 5-Dec | 4-Jan | USD 4700 | 4*20GP\nHPL SOC | TBA | EUGEN MAERSK 650W | 12-Dec | 15-Dec | 11-Dec | 11-Jan | USD 4800 | 5*20GP\n\nCarrier | S/O # | M/V | Yantian | Ashdod | O/F cost | On hand space\n |  | CLS | ETD | SI | ETA(subject to actual routing) | Valid for weight: 11-23tons/40HQ | Subject to cancel fee $300/box to any cancellation\nHPL | TBA | EUGEN MAERSK 650W | 12-Dec | 15-Dec | 11-Dec | 4-Jan | USD 5800 | 1*40HQ",
    sailings: [
      {
        of: 4700,
        ccy: "USD",
        typ: "20GP",
        etd: "2026-12-09",
        etdDelayed: null,
        vessel: "EVELYN MAERSK 649W",
        so: "TBA",
        cls: "2026-12-06",
        eta: "2027-01-04",
        availability: [
          { dest: "ASHDOD", typ: "20GP", qty: 4 }
        ]
      }
    ]
  },
  {
    id: "unitex-hpl-soc-yantian-ashdod-20gp-eugen-2026-12-01",
    carrierId: "hpl",
    carrierName: "HPL SOC",
    originKey: "YANTIAN",
    originHe: "יאנטיאן",
    originEn: "Yantian",
    dests: ["ASHDOD"],
    destOnly: true,
    source: "מסוכן",
    agentName: "UNITEX",
    received: "2026-12-01",
    issuedApprox: true,
    ft: null,
    tt: null,
    cutoff: "2026-12-11",
    cutoffKind: "si",
    cutoffLabelHe: "חתך SI (SI cut off)",
    noMsdsBattery: false,
    weightLimit: null,
    ows: null,
    owsNoteHe: "כולל OWS (including OWS). לא צוין סכום OWS נפרד, ולא נוסף.",
    cancelFee: {"amount": 300, "ccy": "USD", "typ": "box"},
    notesHe: [
      "HPL SOC (20GP SOC) — כפי שנכתב. יעד אשדוד בלבד. אונייה: EUGEN MAERSK 650W. S/O #: TBA. CLS 12.12.2026, ETD 15.12.2026, חתך SI (SI cut off): 11.12.2026. ETA (subject to actual routing): 11.01.2027. ההפלגה מוצגת כשתאריך ה-BL הוא עד החתך (כולל) ועד ה-ETD (כולל). CLS מוצג ואינו משמש ככלל הסתרה.",
      "זמינות: 5*20GP. O/F 4800$. Valid for weight: 21-23tons/20GP.",
      "לא צוינו ימים חופשיים (FT) ולא צוין זמן טרנזיט (TT).",
      "עמודת המחיר: O/F cost (including OWS). לא נוסף סכום OWS נפרד.",
      "דמי ביטול: USD300/box to any cancellation (לא נוספו לסה״כ).",
      "הסכום המוצג הוא הובלה ימית (OF) בלבד. לא צוינה עמלת סוכן, ולא נוספה.",
      "המקום מוגבל, כל הקודם זוכה (space is limit, first come first served).",
      "לא צוין תאריך מייל; התקבל 01.12.2026 (תאריך הנפקה בקירוב)."
    ],
    original: "Good day!\n\nI have some on hand space on below sailing, do you have any pending shpt to utilize it ?\nSpace is limit,first come first served , kindly check and advice as earlier if you cfin to move. Tks.\n\nCarrier | S/O # | M/V | Shekou | Ashdod | O/F cost | On hand space\n |  | CLS | ETD | SI | ETA(subject to actual routing) | 20/40 |\nPHOENIX | TBA | MSC STELLA M X/ QX647W | 4-Dec | 6-Dec | 4-Dec | 27-Dec | USD4500/5740 | 1*40HQ+2*20GP\n\nCarrier | S/O # | M/V | Yantian | Ashdod | O/F cost(including OWS) | On hand space\n |  | CLS | ETD | SI | ETA(subject to actual routing) | 20GP SOC | Subject to cancel fee $300/box to any cancellation\n |  |  |  |  |  | Valid for weight:21-23tons/20GP |\nHPL SOC | TBA | EVELYN MAERSK 649W | 6-Dec | 9-Dec | 5-Dec | 4-Jan | USD 4700 | 4*20GP\nHPL SOC | TBA | EUGEN MAERSK 650W | 12-Dec | 15-Dec | 11-Dec | 11-Jan | USD 4800 | 5*20GP\n\nCarrier | S/O # | M/V | Yantian | Ashdod | O/F cost | On hand space\n |  | CLS | ETD | SI | ETA(subject to actual routing) | Valid for weight: 11-23tons/40HQ | Subject to cancel fee $300/box to any cancellation\nHPL | TBA | EUGEN MAERSK 650W | 12-Dec | 15-Dec | 11-Dec | 4-Jan | USD 5800 | 1*40HQ",
    sailings: [
      {
        of: 4800,
        ccy: "USD",
        typ: "20GP",
        etd: "2026-12-15",
        etdDelayed: null,
        vessel: "EUGEN MAERSK 650W",
        so: "TBA",
        cls: "2026-12-12",
        eta: "2027-01-11",
        availability: [
          { dest: "ASHDOD", typ: "20GP", qty: 5 }
        ]
      }
    ]
  },
  {
    id: "unitex-hpl-yantian-ashdod-40hq-eugen-2026-12-01",
    carrierId: "hpl",
    carrierName: "HPL",
    originKey: "YANTIAN",
    originHe: "יאנטיאן",
    originEn: "Yantian",
    dests: ["ASHDOD"],
    destOnly: true,
    source: "מסוכן",
    agentName: "UNITEX",
    received: "2026-12-01",
    issuedApprox: true,
    ft: null,
    tt: null,
    cutoff: "2026-12-11",
    cutoffKind: "si",
    cutoffLabelHe: "חתך SI (SI cut off)",
    noMsdsBattery: false,
    weightLimit: null,
    ows: null,
    cancelFee: {"amount": 300, "ccy": "USD", "typ": "box"},
    notesHe: [
      "HPL (לא SOC) — 40HQ. יעד אשדוד בלבד. אונייה: EUGEN MAERSK 650W. S/O #: TBA. CLS 12.12.2026, ETD 15.12.2026, חתך SI (SI cut off): 11.12.2026. ETA (subject to actual routing): 04.01.2027. ההפלגה מוצגת כשתאריך ה-BL הוא עד החתך (כולל) ועד ה-ETD (כולל). CLS מוצג ואינו משמש ככלל הסתרה.",
      "זמינות: 1*40HQ. O/F 5800$. Valid for weight: 11-23tons/40HQ.",
      "לא צוינו ימים חופשיים (FT) ולא צוין זמן טרנזיט (TT).",
      "עמודת המחיר היא O/F cost בלבד, בלי including OWS; לא נוסף OWS.",
      "דמי ביטול: USD300/box to any cancellation (לא נוספו לסה״כ).",
      "הסכום המוצג הוא הובלה ימית (OF) בלבד. לא צוינה עמלת סוכן, ולא נוספה.",
      "המקום מוגבל, כל הקודם זוכה (space is limit, first come first served).",
      "לא צוין תאריך מייל; התקבל 01.12.2026 (תאריך הנפקה בקירוב)."
    ],
    original: "Good day!\n\nI have some on hand space on below sailing, do you have any pending shpt to utilize it ?\nSpace is limit,first come first served , kindly check and advice as earlier if you cfin to move. Tks.\n\nCarrier | S/O # | M/V | Shekou | Ashdod | O/F cost | On hand space\n |  | CLS | ETD | SI | ETA(subject to actual routing) | 20/40 |\nPHOENIX | TBA | MSC STELLA M X/ QX647W | 4-Dec | 6-Dec | 4-Dec | 27-Dec | USD4500/5740 | 1*40HQ+2*20GP\n\nCarrier | S/O # | M/V | Yantian | Ashdod | O/F cost(including OWS) | On hand space\n |  | CLS | ETD | SI | ETA(subject to actual routing) | 20GP SOC | Subject to cancel fee $300/box to any cancellation\n |  |  |  |  |  | Valid for weight:21-23tons/20GP |\nHPL SOC | TBA | EVELYN MAERSK 649W | 6-Dec | 9-Dec | 5-Dec | 4-Jan | USD 4700 | 4*20GP\nHPL SOC | TBA | EUGEN MAERSK 650W | 12-Dec | 15-Dec | 11-Dec | 11-Jan | USD 4800 | 5*20GP\n\nCarrier | S/O # | M/V | Yantian | Ashdod | O/F cost | On hand space\n |  | CLS | ETD | SI | ETA(subject to actual routing) | Valid for weight: 11-23tons/40HQ | Subject to cancel fee $300/box to any cancellation\nHPL | TBA | EUGEN MAERSK 650W | 12-Dec | 15-Dec | 11-Dec | 4-Jan | USD 5800 | 1*40HQ",
    sailings: [
      {
        of: 5800,
        ccy: "USD",
        typ: "40HQ",
        etd: "2026-12-15",
        etdDelayed: null,
        vessel: "EUGEN MAERSK 650W",
        so: "TBA",
        cls: "2026-12-12",
        eta: "2027-01-04",
        availability: [
          { dest: "ASHDOD", typ: "40HQ", qty: 1 }
        ]
      }
    ]
  }

];
