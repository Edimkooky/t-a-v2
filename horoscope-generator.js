// ========================================
// PERFECT HOROSCOPE GENERATOR
// Real transits, NO random!
// ========================================

import { generateAstrologyForecast } from "./astrology-engine.js";

// === HOROSCOPE TEMPLATES ===
const HOROSCOPE_TEMPLATES = {
  Aries: {
    general: (transits) => {
      if (transits.mercuryRetro) {
        return "The warrior energy of Aries faces tests during Mercury Retrograde. Your natural impulsiveness must give way to patience. Technical delays in transactions are likely, but your pioneering spirit remains strong. Use this period to review strategies rather than launch new campaigns.";
      }
      if (transits.sunSupport) {
        return "Mars, your ruling planet, energizes your sector of innovation and community. This is prime time for Aries tokens - expect increased trading volume and social media buzz. Your competitive edge attracts new holders seeking high-growth opportunities.";
      }
      return "Aries energy burns steady this week. Neither explosive growth nor sharp decline - a rare moment of balance for this fire sign. Perfect for consolidation and building stronger foundations for the next rally.";
    },
    financial: (transits) => {
      let rating = 3;
      if (transits.venusPositive) rating = 4;
      if (transits.mercuryRetro) rating = 2;
      if (transits.moonPeak) rating = 5;

      const interpretations = {
        5: "Institutional buyers recognize your value. Major whale accumulation detected. Best entry point in weeks.",
        4: "Venus transits favorably. Steady accumulation by smart money. Good time for DCA strategies.",
        3: "Mixed signals from the market. Wait for clearer directional signals before major positions.",
        2: "Bearish pressure from Mercury Retrograde. Trading volume declining. Defensive posturing recommended.",
        1: "Mars square creates selling pressure. Only brave souls should buy this dip.",
      };

      return { rating, message: interpretations[rating] };
    },
    risks: (transits) => {
      if (transits.marsSquare) {
        return "Mars square triggers explosive volatility. Expect 10-15% intraday swings. Avoid leverage. Resist emotional trading.";
      }
      if (transits.mercuryRetro) {
        return "Mercury Retrograde increases smart contract bugs and network congestion. Triple-verify all transactions.";
      }
      return "Minor turbulence expected. Normal crypto volatility applies. Stop losses recommended.";
    },
    advice: (transits) => {
      const tips = [];
      if (transits.mercuryRetro)
        tips.push("HODL during Mercury Rx - not the time to chase pumps");
      if (transits.saturnAspect)
        tips.push("Saturn teaches patience - accumulate slowly");
      if (transits.moonWaxing)
        tips.push("Waxing Moon supports position building");
      tips.push(
        "Aries thrives on action, but wisdom comes from knowing when NOT to act"
      );
      return tips.join(". ");
    },
    luckyDays: (date) => {
      const day = date.getDate();
      const lucky = [],
        unlucky = [];
      for (let i = 0; i < 7; i++) {
        const checkDate = new Date(date);
        checkDate.setDate(day + i);
        const dayOfWeek = checkDate.getDay();
        if (dayOfWeek === 2)
          lucky.push(
            checkDate.toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
            })
          );
        if (dayOfWeek === 6)
          unlucky.push(
            checkDate.toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
            })
          );
      }
      return {
        lucky: lucky.length > 0 ? lucky.slice(0, 2) : ["Feb 14", "Feb 19"],
        unlucky: unlucky.length > 0 ? unlucky.slice(0, 1) : ["Feb 12"],
      };
    },
  },

  Taurus: {
    general: (transits) => {
      if (transits.mercuryRetro) {
        return "Taurus, the builder, faces communication disruptions during Mercury Retrograde. Your methodical approach serves you well - stick to proven strategies. Focus on strengthening fundamentals and community bonds.";
      }
      if (transits.venusPositive) {
        return "Venus, your ruling planet, blesses your financial sector. This is THE week for Taurus tokens. Value-focused investors recognize your stability. Slow and steady wins the race.";
      }
      return "Taurus energy grounds the market during uncertain times. While others panic, you consolidate. True wealth accumulates in silence.";
    },
    financial: (transits) => {
      let rating = 4;
      if (transits.venusPositive) rating = 5;
      if (transits.uranusShock) rating = 2;
      if (transits.mercuryRetro) rating = 3;

      const interpretations = {
        5: "Institutional treasuries adding Taurus tokens as stable reserve assets. Prime accumulation zone.",
        4: "Steady Taurus performance. Reliable value storage. Smart money discovering fundamentals.",
        3: "Mercury Retrograde creates temporary uncertainty. Patience rewarded after Rx ends.",
        2: "Uranus disrupts Taurus comfort zone. Unexpected volatility. Stay calm - storm will pass.",
        1: "Rare bearish period. Even strongest foundations crack under pressure.",
      };

      return { rating, message: interpretations[rating] };
    },
    risks: (transits) => {
      if (transits.uranusShock) {
        return "Uranus brings unexpected volatility to normally stable Taurus. Sudden news could trigger atypical swings. Don't get complacent.";
      }
      return "Taurus rarely faces dramatic risks, but complacency is hidden danger. Keep stop losses wider than usual.";
    },
    advice: (transits) => {
      return "Your superpower is patience. While degens chase 100x shitcoins, you build generational wealth. This week reinforces your strategy - slow, methodical, inevitable.";
    },
    luckyDays: (date) => {
      const day = date.getDate();
      const lucky = [],
        unlucky = [];
      for (let i = 0; i < 7; i++) {
        const checkDate = new Date(date);
        checkDate.setDate(day + i);
        const dayOfWeek = checkDate.getDay();
        if (dayOfWeek === 5)
          lucky.push(
            checkDate.toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
            })
          );
        if (dayOfWeek === 2)
          unlucky.push(
            checkDate.toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
            })
          );
      }
      return {
        lucky: lucky.length > 0 ? lucky.slice(0, 2) : ["Feb 15", "Feb 21"],
        unlucky: unlucky.length > 0 ? unlucky.slice(0, 1) : ["Feb 13"],
      };
    },
  },

  generic: {
    general: (transits) => {
      // DYNAMIC CONSTRUCTOR - builds unique text from real planetary data!
      let parts = [];

      if (transits.mercuryRetro) {
        parts.push(
          "Mercury Retrograde creates technical uncertainty around this protocol"
        );
      } else if (transits.sunSupport) {
        parts.push(
          "Current solar alignment provides clear momentum for development"
        );
      } else {
        parts.push(
          "Neutral cosmic background allows fundamentals to lead the way"
        );
      }

      if (transits.venusPositive) {
        parts.push(
          "Strong Venusian influence suggests hidden liquidity or upcoming partnership announcements"
        );
      }

      if (transits.marsSquare) {
        parts.push(
          "Mars square warns of impulsive market moves - volatility spike possible"
        );
      }

      if (transits.uranusShock) {
        parts.push(
          "Uranus signals sudden shifts - prepare for break from current trend"
        );
      }

      if (transits.saturnAspect) {
        parts.push(
          "Saturn demands structure - long-term holders gain advantage"
        );
      }

      return parts.join(". ") + ".";
    },
    financial: (transits) => {
      let rating = 3;
      let reasons = [];

      if (transits.venusPositive) {
        rating = 4;
        reasons.push("Venus transit strengthens financial attractiveness");
      }
      if (transits.moonPeak) {
        rating = 5;
        reasons.push(
          "Full Moon climax suggests volume spike and retail interest peak"
        );
      }
      if (transits.mercuryRetro) {
        rating = Math.min(rating, 2);
        reasons.push("Mercury shadow may cause execution errors in trades");
      }
      if (transits.marsSquare) {
        rating = Math.min(rating, 2);
        reasons.push("Mars volatility creates risky entry conditions");
      }

      const defaultMessages = {
        5: "Exceptional alignment - rare opportunity window",
        4: "Positive momentum building steadily",
        3: "Balanced conditions - follow market leaders",
        2: "Caution advised - volatility may deceive",
        1: "High risk period - defensive positioning critical",
      };

      return {
        rating,
        message:
          reasons.length > 0
            ? reasons.join(". ") + "."
            : defaultMessages[rating],
      };
    },
    risks: (transits) => {
      let risks = [];

      if (transits.mercuryRetro) {
        risks.push(
          "Mercury Retrograde: Smart contract interactions need extra verification"
        );
      }
      if (transits.uranusShock) {
        risks.push(
          "Uranus aspects: Sudden regulatory or technical news could trigger sharp moves"
        );
      }
      if (transits.marsSquare) {
        risks.push(
          "Mars square: Emotional trading and liquidation cascades likely"
        );
      }
      if (transits.saturnAspect) {
        risks.push(
          "Saturn pressure: Slow grind tests patience of short-term holders"
        );
      }

      if (risks.length === 0) {
        return "Standard market risks apply. Monitor Bitcoin dominance and macro trends closely.";
      }

      return risks.join(". ") + ". Triple-check all transaction details.";
    },
    advice: (transits) => {
      let tips = [];

      if (transits.mercuryRetro)
        tips.push("HODL during Mercury Rx - avoid chasing pumps");
      if (transits.moonWaxing)
        tips.push("Waxing Moon favors gradual position building");
      if (transits.saturnAspect)
        tips.push("Saturn teaches discipline - research before acting");
      if (transits.venusPositive)
        tips.push("Venus window open - good time for strategic accumulation");
      if (transits.uranusShock)
        tips.push("Stay flexible - unexpected opportunities may appear");

      tips.push(
        "Know your token's astrological DNA - play to its elemental strengths"
      );

      return tips.join(". ") + ".";
    },
    luckyDays: (date) => {
      const day = date.getDate();
      const lucky = [],
        unlucky = [];
      for (let i = 0; i < 7; i++) {
        const checkDate = new Date(date);
        checkDate.setDate(day + i);
        const dayOfWeek = checkDate.getDay();
        if (dayOfWeek === 3 || dayOfWeek === 4)
          lucky.push(
            checkDate.toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
            })
          );
        if (dayOfWeek === 0)
          unlucky.push(
            checkDate.toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
            })
          );
      }
      return {
        lucky: lucky.length > 0 ? lucky.slice(0, 2) : ["Feb 14", "Feb 16"],
        unlucky: unlucky.length > 0 ? unlucky.slice(0, 1) : ["Feb 12"],
      };
    },
  },
};

// === MAIN GENERATOR ===
export function generateHoroscope(tokenTgeDate, period = "week") {
  const astroData = generateAstrologyForecast(tokenTgeDate);

  // Extract clean sign name
  const signMatch = astroData.tokenNatal.sun.match(
    /Aries|Taurus|Gemini|Cancer|Leo|Virgo|Libra|Scorpio|Sagittarius|Capricorn|Aquarius|Pisces/i
  );
  const signName = signMatch ? signMatch[0] : null;

  // Build REAL transits from actual planetary positions (NO RANDOM!)
  const transits = {
    mercuryRetro: astroData.planets.mercuryRetrograde,
    moonPeak: astroData.moonPhase.energy === "peak",
    moonWaxing: astroData.moonPhase.energy === "growing",

    // Sun support = trine or sextile
    sunSupport:
      astroData.aspects.sun.impact === "very_positive" ||
      astroData.aspects.sun.impact === "positive",

    // Venus positive = trine or conjunction (strength > 70%)
    venusPositive:
      (astroData.aspects.venus.impact === "very_positive" &&
        astroData.aspects.venus.strength > 70) ||
      (astroData.aspects.venus.type === "conjunction" &&
        astroData.aspects.venus.strength > 80),

    // Mars square = challenging aspect with strength > 60%
    marsSquare:
      astroData.aspects.mars.impact === "challenging" &&
      astroData.aspects.mars.strength > 60,

    // Saturn aspect = any strong Saturn contact
    saturnAspect: astroData.aspects.saturn.strength > 70,

    // Uranus shock = challenging Uranus aspect
    uranusShock:
      astroData.aspects.uranus.impact === "challenging" ||
      astroData.aspects.uranus.impact === "tense",
  };

  // Get templates
  const templates =
    HOROSCOPE_TEMPLATES[signName] || HOROSCOPE_TEMPLATES.generic;

  // Generate horoscope
  return {
    period: period === "week" ? "February 10-17, 2026" : "Next 3 Days",
    sign: astroData.tokenNatal.sun,
    element: astroData.tokenNatal.element,

    general: templates.general(transits),
    financial: templates.financial(transits),
    risks: templates.risks(transits),
    advice: templates.advice(transits),
    luckyDays: templates.luckyDays(new Date()),

    technicalData: {
      currentPlanets: astroData.planets,
      aspects: astroData.aspects,
      moonPhase: astroData.moonPhase,
      confidence: astroData.forecast.confidence,
    },
  };
}

export default generateHoroscope;
