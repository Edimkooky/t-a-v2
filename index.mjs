import "./styles.css";
import { generateAstrologyForecast } from "./astrology-engine.js";
import { generateHoroscope } from './horoscope-generator.js';  // ← ДОБАВЬ ЭТУ СТРОКУ!

const TOKENS = [
  {
    id: "bitcoin",
    symbol: "BTC",
    name: "Bitcoin",
    tgeDate: "2009-01-03",
    logo: "https://cryptologos.cc/logos/bitcoin-btc-logo.png",
  },
  {
    id: "ethereum",
    symbol: "ETH",
    name: "Ethereum",
    tgeDate: "2015-07-30",
    logo: "https://cryptologos.cc/logos/ethereum-eth-logo.png",
  },
  {
    id: "solana",
    symbol: "SOL",
    name: "Solana",
    tgeDate: "2020-03-16",
    logo: "https://cryptologos.cc/logos/solana-sol-logo.png",
  },
  {
    id: "avalanche",
    symbol: "AVAX",
    name: "Avalanche",
    tgeDate: "2020-09-22",
    logo: "https://cryptologos.cc/logos/avalanche-avax-logo.png",
  },
  {
    id: "polygon",
    symbol: "MATIC",
    name: "Polygon",
    tgeDate: "2019-04-26",
    logo: "https://cryptologos.cc/logos/polygon-matic-logo.png",
  },
  {
    id: "binancecoin",
    symbol: "BNB",
    name: "BNB",
    tgeDate: "2017-07-25",
    logo: "https://cryptologos.cc/logos/bnb-bnb-logo.png",
  },
  {
    id: "cardano",
    symbol: "ADA",
    name: "Cardano",
    tgeDate: "2017-10-01",
    logo: "https://cryptologos.cc/logos/cardano-ada-logo.png",
  },
  {
    id: "polkadot",
    symbol: "DOT",
    name: "Polkadot",
    tgeDate: "2020-08-19",
    logo: "https://cryptologos.cc/logos/polkadot-new-dot-logo.png",
  },
  {
    id: "chainlink",
    symbol: "LINK",
    name: "Chainlink",
    tgeDate: "2017-09-19",
    logo: "https://cryptologos.cc/logos/chainlink-link-logo.png",
  },
  {
    id: "uniswap",
    symbol: "UNI",
    name: "Uniswap",
    tgeDate: "2020-09-17",
    logo: "https://cryptologos.cc/logos/uniswap-uni-logo.png",
  },
  {
    id: "arbitrum",
    symbol: "ARB",
    name: "Arbitrum",
    tgeDate: "2023-03-23",
    logo: "https://cryptologos.cc/logos/arbitrum-arb-logo.png",
  },
  {
    id: "optimism",
    symbol: "OP",
    name: "Optimism",
    tgeDate: "2022-05-31",
    logo: "https://cryptologos.cc/logos/optimism-ethereum-op-logo.png",
  },
];

const ZODIAC = {
  capricorn: {
    name: "Capricorn ♑",
    dates: [
      [12, 22],
      [1, 19],
    ],
    element: "Earth",
  },
  aquarius: {
    name: "Aquarius ♒",
    dates: [
      [1, 20],
      [2, 18],
    ],
    element: "Air",
  },
  pisces: {
    name: "Pisces ♓",
    dates: [
      [2, 19],
      [3, 20],
    ],
    element: "Water",
  },
  aries: {
    name: "Aries ♈",
    dates: [
      [3, 21],
      [4, 19],
    ],
    element: "Fire",
  },
  taurus: {
    name: "Taurus ♉",
    dates: [
      [4, 20],
      [5, 20],
    ],
    element: "Earth",
  },
  gemini: {
    name: "Gemini ♊",
    dates: [
      [5, 21],
      [6, 20],
    ],
    element: "Air",
  },
  cancer: {
    name: "Cancer ♋",
    dates: [
      [6, 21],
      [7, 22],
    ],
    element: "Water",
  },
  leo: {
    name: "Leo ♌",
    dates: [
      [7, 23],
      [8, 22],
    ],
    element: "Fire",
  },
  virgo: {
    name: "Virgo ♍",
    dates: [
      [8, 23],
      [9, 22],
    ],
    element: "Earth",
  },
  libra: {
    name: "Libra ♎",
    dates: [
      [9, 23],
      [10, 22],
    ],
    element: "Air",
  },
  scorpio: {
    name: "Scorpio ♏",
    dates: [
      [10, 23],
      [11, 21],
    ],
    element: "Water",
  },
  sagittarius: {
    name: "Sagittarius ♐",
    dates: [
      [11, 22],
      [12, 21],
    ],
    element: "Fire",
  },
};

let selectedToken = null;

function getZodiacSign(dateStr) {
  const date = new Date(dateStr);
  const month = date.getMonth() + 1;
  const day = date.getDate();
  for (const key in ZODIAC) {
    const sign = ZODIAC[key];
    const m1 = sign.dates[0][0];
    const d1 = sign.dates[0][1];
    const m2 = sign.dates[1][0];
    const d2 = sign.dates[1][1];
    if ((month === m1 && day >= d1) || (month === m2 && day <= d2)) return sign;
  }
  return ZODIAC.capricorn;
}

window.selectToken = (id) => {
  selectedToken = TOKENS.find((t) => t.id === id) || selectedToken;
  render();
};

window.searchToken = async () => {
  const input = document.getElementById("searchInput");
  const query = input.value.trim().toLowerCase();
  if (!query) return alert("Enter token name! 👠");

  const btn = document.querySelector(".search-btn");
  btn.disabled = true;
  btn.textContent = "⏳...";

  try {
    const res = await fetch(
      "https://api.coingecko.com/api/v3/search?query=" + query
    );
    const data = await res.json();
    if (!data.coins || data.coins.length === 0) throw new Error("Not found");

    const coinId = data.coins[0].id;
    const infoRes = await fetch(
      "https://api.coingecko.com/api/v3/coins/" +
        coinId +
        "?localization=false&tickers=false"
    );
    const info = await infoRes.json();

    let date =
      info.genesis_date ||
      (info.market_data && info.market_data.ath_date
        ? info.market_data.ath_date.usd.split("T")[0]
        : "2022-01-01");

    selectedToken = {
      id: info.id,
      symbol: info.symbol.toUpperCase(),
      name: info.name,
      tgeDate: date,
      logo: info.image.large,
    };
    render();
  } catch (e) {
    alert('API limit reached or Token not found. Try "pepe"');
  } finally {
    btn.disabled = false;
    btn.textContent = "🔍 Search";
  }
};

window.showPrediction = () => {
  const zodiac = getZodiacSign(selectedToken.tgeDate);
  const app = document.getElementById("app");
  const modal = `
    <div class="modal-overlay" id="modal" onclick="this.remove()">
      <div class="modal" onclick="event.stopPropagation()">
        <h2>✨ ${selectedToken.name} Destiny</h2>
        <p>Zodiac: <strong>${zodiac.name}</strong></p>
        <p>Element: <strong>${zodiac.element}</strong></p>
        <p style="font-style:italic; margin-top:15px;">"The stars align for this token. To the moon and beyond! 🚀"</p>
        <button class="btn" style="margin-top:20px;" onclick="document.getElementById('modal').remove()">Close</button>
      </div>
    </div>`;
  app.insertAdjacentHTML("beforeend", modal);
};

function render() {
  const app = document.getElementById("app");
  if (!app) return;

  const tokenCards = TOKENS.map(
    (t) => `
    <div class="token ${
      selectedToken && selectedToken.id === t.id ? "selected" : ""
    }" onclick="window.selectToken('${t.id}')">
      <img src="${t.logo}">
      <span class="token-symbol">${t.symbol}</span>
    </div>
  `
  ).join("");

  app.innerHTML = `
    <div class="content">
      <h1 class="title">✨ Token Astrology ✨</h1>
      <div class="search-box">
        <input type="text" id="searchInput" class="search-input" placeholder="Search (e.g. doge)">
        <button onclick="window.searchToken()" class="search-btn">🔍 Search</button>
      </div>
      <div class="tokens">${tokenCards}</div>
      ${
        selectedToken
          ? `
        <div class="selection-info">
          <img src="${selectedToken.logo}" width="60">
          <h3>Selected: ${selectedToken.name}</h3>
          <p>TGE Date: ${selectedToken.tgeDate}</p>
          <button class="btn" onclick="window.showPrediction()">🌟 Get Prediction</button>
        </div>
      `
          : ""
      }
    </div>
    <footer>Made with 💜 by Vault3</footer>
  `;
}
window.showPrediction = () => {
  const app = document.getElementById("app");
  const disclaimer = `
    <div class="modal-overlay" id="disclaimer">
      <div class="modal warning">
        <h2 style="color: #ffcc00;">⚠️ Disclaimer</h2>
        <p>Remember: <strong>DYOR! 👠</strong></p>
        <p style="font-size: 0.85rem; opacity: 0.9; line-height: 1.4;">
          This prediction is for entertainment purposes only and should not be considered financial advice. 
          Cryptocurrency investments are highly volatile and risky. Always do your own research. 
          By proceeding, you acknowledge that this is a fun tool by Vault3 👠
        </p>
        <div style="margin-top:20px; display:flex; gap:10px; justify-content:center;">
          <button class="btn" style="background: #444;" onclick="document.getElementById('disclaimer').remove()">Cancel</button>
          <button class="btn" onclick="window.confirmPrediction()">I Understand, Continue</button>
        </div>
      </div>
    </div>`;
  app.insertAdjacentHTML("beforeend", disclaimer);
};

window.confirmPrediction = () => {
  const d = document.getElementById("disclaimer");
  if (d) d.remove();

  // ✨ ВЫЗЫВАЕМ РЕАЛЬНУЮ АСТРОЛОГИЮ!
  const horoscope = generateHoroscope(selectedToken.tgeDate, 'week');
  
  // Формируем прогноз на основе реальных планет
  const app = document.getElementById("app");
  

  // === НОВАЯ МОДАЛКА С ГОРОСКОПОМ ===
  
  // Звёздочки для рейтинга
  const stars = (rating) => {
    return '⭐'.repeat(rating) + '☆'.repeat(5 - rating);
  };
  
  const horoscopeModal = `
    <div class="modal-overlay" id="prediction" onclick="this.remove()">
      <div class="modal prediction-modal" onclick="event.stopPropagation()" style="max-width: 650px;">
        
        <!-- Header -->
        <div style="text-align: center; margin-bottom: 1.5rem; border-bottom: 2px solid rgba(102, 126, 234, 0.3); padding-bottom: 1rem;">
          <img src="${selectedToken.logo}" width="60" style="margin-bottom: 0.5rem;">
          <h2 style="color: #667eea; margin: 0; font-size: 1.3rem;">🔮 Token Horoscope</h2>
          <h3 style="color: #e0e7ff; margin: 0.3rem 0; font-size: 1.1rem;">${selectedToken.name} (${selectedToken.symbol})</h3>
          <p style="font-size: 0.75rem; color: #a78bfa; margin: 0.2rem 0;">${horoscope.sign} • ${horoscope.element} Element</p>
          <p style="font-size: 0.7rem; color: #94a3b8; margin: 0.3rem 0;">${horoscope.period}</p>
        </div>
        
        <!-- GENERAL FORECAST -->
        <div style="background: linear-gradient(135deg, rgba(102, 126, 234, 0.15), rgba(118, 75, 162, 0.15)); padding: 1.2rem; border-radius: 12px; border-left: 4px solid #667eea; margin-bottom: 1.2rem;">
          <h4 style="color: #667eea; margin: 0 0 0.7rem 0; font-size: 1rem; display: flex; align-items: center; gap: 0.5rem;">
            📅 <span>General Forecast</span>
          </h4>
          <p style="color: #e0e7ff; line-height: 1.6; margin: 0; font-size: 0.9rem; text-align: justify;">
            ${horoscope.general}
          </p>
        </div>
        
        <!-- FINANCIAL OUTLOOK -->
        <div style="background: rgba(34, 197, 94, 0.1); padding: 1.2rem; border-radius: 12px; border-left: 4px solid #22c55e; margin-bottom: 1.2rem;">
          <h4 style="color: #22c55e; margin: 0 0 0.5rem 0; font-size: 1rem; display: flex; align-items: center; gap: 0.5rem;">
            💰 <span>Financial Outlook</span>
          </h4>
          <div style="margin-bottom: 0.5rem;">
            <span style="font-size: 1.2rem;">${stars(horoscope.financial.rating)}</span>
            <span style="color: #94a3b8; font-size: 0.85rem; margin-left: 0.5rem;">(${horoscope.financial.rating}/5)</span>
          </div>
          <p style="color: #cbd5e1; line-height: 1.5; margin: 0; font-size: 0.88rem; text-align: justify;">
            ${horoscope.financial.message}
          </p>
        </div>
        
        <!-- RISKS -->
        <div style="background: rgba(239, 68, 68, 0.1); padding: 1.2rem; border-radius: 12px; border-left: 4px solid #ef4444; margin-bottom: 1.2rem;">
          <h4 style="color: #ef4444; margin: 0 0 0.7rem 0; font-size: 1rem; display: flex; align-items: center; gap: 0.5rem;">
            ⚠️ <span>Risks & Challenges</span>
          </h4>
          <p style="color: #cbd5e1; line-height: 1.5; margin: 0; font-size: 0.88rem; text-align: justify;">
            ${horoscope.risks}
          </p>
        </div>
        
        <!-- ASTROLOGER'S ADVICE -->
        <div style="background: rgba(168, 85, 247, 0.1); padding: 1.2rem; border-radius: 12px; border-left: 4px solid #a855f7; margin-bottom: 1.2rem;">
          <h4 style="color: #a855f7; margin: 0 0 0.7rem 0; font-size: 1rem; display: flex; align-items: center; gap: 0.5rem;">
            🌟 <span>Astrologer's Advice</span>
          </h4>
          <p style="color: #cbd5e1; line-height: 1.5; margin: 0; font-size: 0.88rem; font-style: italic; text-align: justify;">
            "${horoscope.advice}"
          </p>
        </div>
        
        <!-- LUCKY DAYS -->
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-bottom: 1.2rem;">
          <div style="background: rgba(34, 197, 94, 0.1); padding: 1rem; border-radius: 10px; text-align: center;">
            <h5 style="color: #22c55e; margin: 0 0 0.5rem 0; font-size: 0.9rem;">💎 Lucky Days</h5>
            <p style="color: #cbd5e1; margin: 0; font-size: 0.85rem; line-height: 1.4;">
              ${horoscope.luckyDays.lucky.join('<br>')}
            </p>
          </div>
          <div style="background: rgba(239, 68, 68, 0.1); padding: 1rem; border-radius: 10px; text-align: center;">
            <h5 style="color: #ef4444; margin: 0 0 0.5rem 0; font-size: 0.9rem;">⚠️ Unfavorable</h5>
            <p style="color: #cbd5e1; margin: 0; font-size: 0.85rem; line-height: 1.4;">
              ${horoscope.luckyDays.unlucky.length > 0 ? horoscope.luckyDays.unlucky.join('<br>') : 'None this week'}
            </p>
          </div>
        </div>
        
        <!-- Technical Data (collapsible) -->
        <details style="background: rgba(0,0,0,0.2); padding: 1rem; border-radius: 10px; margin-bottom: 1rem;">
          <summary style="color: #94a3b8; cursor: pointer; font-size: 0.85rem; user-select: none;">
            📊 Technical Astrology Data (click to expand)
          </summary>
          <div style="margin-top: 0.8rem; font-size: 0.8rem; color: #cbd5e1; line-height: 1.6;">
            <p style="margin: 0.3rem 0;"><strong>Current Planets:</strong></p>
            <p style="margin: 0.2rem 0; padding-left: 1rem;">☀️ Sun: ${horoscope.technicalData.currentPlanets.sun}</p>
            <p style="margin: 0.2rem 0; padding-left: 1rem;">🌙 Moon: ${horoscope.technicalData.currentPlanets.moon}</p>
            <p style="margin: 0.2rem 0; padding-left: 1rem;">☿ Mercury: ${horoscope.technicalData.currentPlanets.mercury} ${horoscope.technicalData.currentPlanets.mercuryRetrograde ? '♅ RX' : ''}</p>
            <p style="margin: 0.5rem 0 0.2rem 0;"><strong>Moon Phase:</strong> ${horoscope.technicalData.moonPhase.phase}</p>
            <p style="margin: 0.2rem 0;"><strong>Forecast Confidence:</strong> ${horoscope.technicalData.confidence}%</p>
          </div>
        </details>
        
        <!-- Footer -->
        <div style="text-align: center; padding-top: 1rem; border-top: 1px solid rgba(255,255,255,0.1);">
          <p style="font-size: 0.75rem; color: #94a3b8; margin-bottom: 0.8rem;">
            Remember: The stars incline, they do not compel. DYOR! 👠
          </p>
          <p style="font-size: 0.7rem; color: #64748b; margin-bottom: 0.8rem;">Made with 💜 by Vault3</p>
          <button class="btn" style="font-size: 0.9rem; padding: 0.8rem 2.5rem;" onclick="this.closest('.modal-overlay').remove()">Close</button>
        </div>
        
      </div>
    </div>`;
  
  app.insertAdjacentHTML("beforeend", horoscopeModal);
};

render();
