(function () {
  window.AGENT_PACK = window.AGENT_PACK || {};

  var POL = {
    SHANGHAI: { originKey: "SHANGHAI", originName: "SHANGHAI, CN", originHe: "שנחאי", originEn: "Shanghai" },
    YANTIAN: { originKey: "YANTIAN", originName: "YANTIAN, CN", originHe: "יאנטיאן", originEn: "Yantian" },
    NINGBO: { originKey: "NINGBO", originName: "NINGBO, CN", originHe: "נינגבו", originEn: "Ningbo" },
    QINGDAO: { originKey: "QINGDAO", originName: "QINGDAO, CN", originHe: "צ'ינגדאו", originEn: "Qingdao" }
  };
  var BOTH = ["ASHDOD, IL", "HAIFA, IL"];

  function ratesFor(polIds, dests, of20, of40gp, of40hq) {
    var out = [];
    (polIds || []).forEach(function (id) {
      var p = POL[id];
      (dests || []).forEach(function (dest) {
        function add(typ, of) {
          if (of == null) return;
          out.push(Object.assign({ typ: typ, of: of, dest: dest }, p));
        }
        add("DV20", of20);
        add("DV40", of40gp);
        add("HC40", of40hq);
      });
    });
    return out;
  }

  var BASIS_FRT_HE = "הובלה בלבד (לא כולל מקומיים)";

  window.AGENT_PACK["unitex-2026-12-01"] = {
    versionId: "unitex-2026-12-01",
    agentId: "unitex",
    agentName: "UNITEX",
    received: "2026-12-01",
    issued: "2026-12-01",
    issuedApprox: true,
    agencyFee: 0,
    originalEn:
      "UNITEX email (screenshot). Received 01.12.2026 (date the screenshot was added to the calculator). Issue date approximate (screenshot, no email date shown).\n" +
      "No agency fee was stated in the email.\n\n" +
      "Dear Team,\n" +
      "Update HPL price as below\n\n" +
      "HPL is RED-SEA via PORT SAID service like MSK\n" +
      "But only for 40HQ LESS THAN 18TONS NO MSDS/BATTERY CARGO\n" +
      "And have cancellation fee:USD600/40HQ\n\n" +
      "For the client who need low price, HPL is a good option.\n\n" +
      "Table:\n" +
      "CARRIER: HPL VIA RED-SEA. POD: ASHDOD/HAIFA. Free time: 7DAYS. VALIDITY: 1-15 Dec. OWS column empty.\n" +
      "REMARK: price subject to ETD and cancellation fee: USD600/40HQ and 40HQ LESS THAN 18TONS NO MSDS/BATTERY CARGO.\n" +
      "POL SHANGHAI/YANTIAN: 20GP / (no rate) · 40GP 5800 · 40HQ 5800.\n" +
      "POL NINGBO/QINGDAO: 20GP / (no rate) · 40GP 5900 · 40HQ 5900.",
    offers: [
      {
        id: "hpl",
        carrierId: "hpl",
        carrierName: "HPL",
        vf: "2026-12-01",
        vt: "2026-12-15",
        dests: BOTH.slice(),
        serviceHe: "HPL VIA RED-SEA — RED-SEA דרך PORT SAID (כמו MSK)",
        serviceEn: "HPL VIA RED-SEA (RED-SEA via PORT SAID, like MSK)",
        freeDaysHe: "7 ימי שהייה חופשיים",
        basisHe: BASIS_FRT_HE,
        basisShortHe: "הובלה בלבד",
        owsNoteHe: "למכולת 40HQ בלבד: פחות מ־18 טון, אין מטען MSDS/סוללות. דמי ביטול 600 USD ל־40HQ (לא נוספו לסה״כ). עמודת OWS בטבלה הייתה ריקה.",
        owsNoteEn: "40HQ LESS THAN 18TONS NO MSDS/BATTERY CARGO. cancellation fee: USD600/40HQ (not added to the total). OWS column empty.",
        remarksEn: "price subject to ETD and cancellation fee: USD600/40HQ and 40HQ LESS THAN 18TONS NO MSDS/BATTERY CARGO",
        notesHe:
          "HPL VIA RED-SEA — RED-SEA דרך PORT SAID (כמו MSK). 7 ימי שהייה חופשיים. אין הצעת 20GP. " +
          "דמי ביטול 600 USD ל־40HQ (לא נוספו לסה״כ). הגבלת 40HQ בלבד: LESS THAN 18TONS, אין מטען MSDS/סוללות (לא צוין שזה חל על 40GP). " +
          "המחיר כפוף ל־ETD; לא צוין ETD בגיליון. הסכום המוצג הוא הובלה בלבד (לא כולל מקומיים). לא צוינה עמלת סוכן.",
        rates: []
          .concat(ratesFor(["SHANGHAI", "YANTIAN"], BOTH, null, 5800, 5800))
          .concat(ratesFor(["NINGBO", "QINGDAO"], BOTH, null, 5900, 5900))
      }
    ]
  };
})();
