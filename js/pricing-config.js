/* Scope planner pricing (studio.html, Step 4).

   NO PRICES ARE PUBLISHED for the agency services yet, so everything below is null
   and the planner shows an itemised scope with "quoted in writing" instead of a number.

   To show an indicative estimate:
   1. Replace null with your real price for that line.
        - a number          -> a fixed unit price, for example 1500
        - [min, max]        -> a range per unit, for example [1500, 2500]
   2. Set enabled to true.
   Unit prices are per item (social, poster, video, reel), per project (branding)
   and per month (metaMonthly, googleMonthly). Ad spend paid to Meta or Google is never included.
   Lines you leave as null are listed as "quoted on request" and are not added to the total. */
window.SS_PRICING = {
  enabled: false,
  currency: "\u20B9",
  prices: {
    social: null,        // per social media creative
    poster: null,        // per poster or banner
    video: null,         // per video advertisement
    reel: null,          // per reel or motion graphic
    brandingLogo: null,  // logo only (per project)
    brandingKit: null,   // logo with colours and fonts (per project)
    brandingFull: null,  // full identity (per project)
    metaMonthly: null,   // Meta Ads management, per month
    googleMonthly: null  // Google Ads management, per month
  },
  /* Shown under every estimate. Edit the wording if your terms change. */
  disclaimer: "This is an indicative guide only. The final quotation depends on your project requirements, the number of revisions, any filming or photography, and your timeline. Money spent on Meta or Google ads is separate from our fee."
};
