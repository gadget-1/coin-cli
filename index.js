const API_URL =
  'https://api.coingecko.com/api/v3/coins/markets' +
  '?vs_currency=usd&order=market_cap_desc&per_page=5&page=1&price_change_percentage=24h';

async function fetchTopCoins() {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error(`CoinGecko API request failed: ${response.status} ${response.statusText}`);
  }

  return response.json();
}

function formatUsd(value) {
  return value.toLocaleString('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 6,
  });
}

function formatChange(value) {
  const sign = value >= 0 ? '+' : '';
  return `${sign}${value.toFixed(2)}%`;
}

function printTable(coins) {
  const rows = coins.map((coin) => ({
    Name: `${coin.name} (${coin.symbol.toUpperCase()})`,
    'Price (USD)': formatUsd(coin.current_price),
    '24h Change': formatChange(coin.price_change_percentage_24h ?? 0),
  }));

  console.table(rows);
}

async function main() {
  try {
    const coins = await fetchTopCoins();
    printTable(coins);
  } catch (error) {
    console.error('Failed to fetch crypto prices:', error.message);
    process.exitCode = 1;
  }
}

main();
