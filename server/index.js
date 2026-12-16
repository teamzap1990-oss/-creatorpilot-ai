export default {
  async fetch(request) {
    const url = new URL(request.url);

    if (url.pathname === "/health") {
      return Response.json({ status: "ok" });
    }

    if (url.pathname !== "/") {
      return Response.json({ error: "Not found" }, { status: 404 });
    }

    const html = `<!DOCTYPE html>
<html lang="ru">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>CreatorPilot AI — Reels Analyzer</title>
<style>
*{box-sizing:border-box}
body{margin:0;background:#0b0d12;color:#f5f5f5;font-family:Arial,sans-serif}
header{padding:22px;border-bottom:1px solid #252936}
.logo{font-size:22px;font-weight:800;letter-spacing:1px}
.logo span{color:#a78bfa}
.container{max-width:760px;margin:auto;padding:25px 18px}
.badge{display:inline-block;background:#211b35;color:#bba5ff;padding:7px 12px;border-radius:20px;font-size:12px}
h1{font-size:30px;margin:20px 0 10px}
.subtitle{color:#a5adbc;line-height:1.6}
.panel{background:#151923;border:1px solid #252b38;border-radius:16px;padding:20px;margin-top:24px}
h2{font-size:20px;margin-top:0}
label{display:block;color:#a5adbc;font-size:13px;margin:15px 0 7px}
input{width:100%;padding:14px;background:#0b0d12;border:1px solid #303747;border-radius:10px;color:white;font-size:16px}
button{width:100%;padding:16px;background:#9875f5;color:white;border:0;border-radius:12px;font-size:16px;font-weight:bold;margin-top:22px}
button:active{opacity:.8}
.result{display:none;margin-top:22px}
.score{font-size:48px;font-weight:bold;color:#bba5ff;margin:10px 0}
.result p{color:#c2c8d3;line-height:1.6}
.note{font-size:12px;color:#777f90;line-height:1.5;margin-top:18px}
footer{text-align:center;color:#646b79;padding:30px;font-size:12px}
</style>
</head>
<body>
<header><div class="logo">CREATOR<span>PILOT</span> AI</div></header>
<main class="container">
<span class="badge">REELS ANALYZER</span>
<h1>Анализ твоих Reels</h1>
<p class="subtitle">Узнай, насколько эффективно работает твой ролик и какие показатели можно улучшить.</p>

<div class="panel">
<h2>Статистика ролика</h2>

<label>Ссылка на Reels (необязательно)</label>
<input id="link" type="url" placeholder="https://instagram.com/reel/...">

<label>Количество подписчиков</label>
<input id="followers" type="number" min="1" placeholder="Например, 3500">

<label>Просмотры</label>
<input id="views" type="number" min="0" placeholder="Например, 12000">

<label>Лайки</label>
<input id="likes" type="number" min="0" placeholder="Например, 650">

<label>Комментарии</label>
<input id="comments" type="number" min="0" placeholder="Например, 45">

<label>Сохранения</label>
<input id="saves" type="number" min="0" placeholder="Например, 80">

<label>Репосты</label>
<input id="shares" type="number" min="0" placeholder="Например, 35">

<button id="analyze">Анализировать Reels</button>

<div class="result" id="result">
<h2>Результат анализа</h2>
<div class="score" id="score"></div>
<p id="summary"></p>
<p id="details"></p>
<p id="recommendation"></p>
</div>

<p class="note">На данном этапе используется предварительная расчётная модель. Данные вводятся вручную. Подключение Instagram и полноценный AI-анализ будут добавлены отдельно.</p>
</div>
</main>
<footer>CREATORPILOT AI · YOUR GROWTH STARTS HERE</footer>

<script>
document.getElementById("analyze").addEventListener("click", function() {
  var names = ["followers","views","likes","comments","saves","shares"];
  var values = {};

  for (var i = 0; i < names.length; i++) {
    var field = document.getElementById(names[i]);
    if (field.value.trim() === "") {
      alert("Заполни все поля статистики.");
      field.focus();
      return;
    }
    values[names[i]] = Number(field.value);
    if (!Number.isFinite(values[names[i]]) || values[names[i]] < 0) {
      alert("Проверь введённые значения.");
      field.focus();
      return;
    }
  }

  if (values.followers <= 0) {
    alert("Количество подписчиков должно быть больше нуля.");
    return;
  }

  if (values.views <= 0) {
    alert("Количество просмотров должно быть больше нуля.");
    return;
  }

  var interactions = values.likes + values.comments + values.saves + values.shares;
  var engagementViews = interactions / values.views * 100;
  var engagementFollowers = interactions / values.followers * 100;
  var viewRate = values.views / values.followers * 100;
  var saveRate = values.saves / values.views * 100;
  var shareRate = values.shares / values.views * 100;

  var score = Math.round(
    Math.min(30, viewRate * 0.3) +
    Math.min(30, engagementViews * 5) +
    Math.min(20, saveRate * 20) +
    Math.min(20, shareRate * 40)
  );

  var summary = "Вовлечённость от просмотров: " + engagementViews.toFixed(2) + "%. ";
  summary += "Охват просмотрами относительно подписчиков: " + viewRate.toFixed(1) + "%. ";
  summary += "Вовлечённость относительно подписчиков: " + engagementFollowers.toFixed(2) + "%.";

  var details = "Всего взаимодействий: " + interactions +
    ". Сохранения: " + saveRate.toFixed(2) +
    "% от просмотров. Репосты: " + shareRate.toFixed(2) + "% от просмотров.";

  var recommendation = "";
  if (saveRate < 0.5) {
    recommendation += "Усиль ценность ролика: добавь мысль или пользу, к которой хочется вернуться. ";
  } else {
    recommendation += "Сохранения выглядят перспективно. Продолжай создавать контент, к которому хочется возвращаться. ";
  }

  if (shareRate < 0.3) {
    recommendation += "Попробуй сделать ролик более эмоциональным или узнаваемым, чтобы им хотелось поделиться. ";
  } else {
    recommendation += "Ролик вызывает желание делиться — это хороший сигнал. ";
  }

  if (viewRate < 20) {
    recommendation += "Проверь первые секунды и обложку: они должны сразу цеплять внимание.";
  } else {
    recommendation += "Продолжай тестировать сильные первые секунды и разные форматы подачи.";
  }

  document.getElementById("score").textContent = score + " / 100";
  document.getElementById("summary").textContent = summary;
  document.getElementById("details").textContent = details;
  document.getElementById("recommendation").textContent = recommendation;
  document.getElementById("result").style.display = "block";
});
</script>
</body>
</html>`;

    return new Response(html, {
      headers: {
        "Content-Type": "text/html; charset=UTF-8"
      }
    });
  }
};
