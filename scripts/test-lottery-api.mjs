
const games = [
  {
    name: "大樂透",
    endpoint: "Lotto649Result",
    key: "lotto649Res"
  },
  {
    name: "今彩539",
    endpoint: "Daily539Result",
    key: "daily539Res"
  },
  {
    name: "威力彩",
    endpoint: "SuperLotto638Result",
    key: "superLotto638Res"
  }
];

for (const game of games) {
  const url =
    `https://api.taiwanlottery.com/TLCAPIWeB/Lottery/${game.endpoint}` +
    `?period=&month=2026-11&pageNum=1&pageSize=50`;

  console.log(`\n========== ${game.name} ==========`);

  try {
    const response = await fetch(url, {
      headers: {
        "Accept": "application/json, text/plain, */*",
        "User-Agent": "Mozilla/5.0",
        "Referer": "https://www.taiwanlottery.com/",
        "Origin": "https://www.taiwanlottery.com"
      },
      signal: AbortSignal.timeout(30000)
    });

    console.log("HTTP 狀態：", response.status);

    const body = await response.text();

    if (response.ok) {
      const result = JSON.parse(body);
      const records = result.content?.[game.key];

      console.log(
        "資料筆數：",
        Array.isArray(records) ? records.length : "格式不符"
      );
    } else {
      console.log("錯誤內容：", body.slice(0, 300));
    }
  } catch (error) {
    console.log("測試錯誤：", error.message);
  }
}
