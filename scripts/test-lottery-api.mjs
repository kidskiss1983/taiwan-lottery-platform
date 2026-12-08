
const month = "2026-11";
const endpoint = "Lotto649Result";

const url =
  `https://api.taiwanlottery.com/TLCAPIWeB/Lottery/${endpoint}` +
  `?month=${month}&pageSize=31`;

console.log("測試網址：", url);

try {
  const response = await fetch(url, {
    headers: {
      "Accept": "application/json, text/plain, */*",
      "User-Agent": "Mozilla/5.0",
      "Referer": "https://www.taiwanlottery.com/"
    },
    signal: AbortSignal.timeout(30000)
  });

  console.log("HTTP 狀態：", response.status);

  const body = await response.text();
  console.log("回應內容：", body.slice(0, 1000));

} catch (error) {
  console.error("測試失敗：", error.message);
  process.exitCode = 1;
}
