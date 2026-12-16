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
<title>CreatorPilot AI</title>
<style>
*{box-sizing:border-box}
body{margin:0;background:#0b0d12;color:#f5f5f5;font-family:Arial,sans-serif}
header{padding:25px 20px;border-bottom:1px solid #252936}
.logo{font-size:23px;font-weight:800;letter-spacing:1px}
.logo span{color:#a78bfa}
.container{max-width:1100px;margin:auto;padding:25px 20px}
.welcome{margin:25px 0 30px}
.welcome h1{font-size:30px;margin-bottom:8px}
.welcome p{color:#9299a8}
.badge{display:inline-block;background:#211b35;color:#bba5ff;padding:7px 12px;border-radius:20px;font-size:12px}
.grid{display:grid;grid-template-columns:repeat(2,1fr);gap:15px}
.card{background:#151923;border:1px solid #252b38;border-radius:16px;padding:20px}
.label{color:#9299a8;font-size:13px}
.value{font-size:29px;font-weight:800;margin:13px 0}
.change{color:#70d6a0;font-size:13px}
.section{margin-top:30px}
.section h2{font-size:20px}
.panel{background:#151923;border:1px solid #252b38;border-radius:16px;padding:20px;margin-top:15px}
.panel p{color:#a5adbc;line-height:1.6}
.button{display:block;width:100%;border:0;border-radius:12px;padding:16px;background:#9875f5;color:white;font-size:15px;font-weight:bold;margin-top:18px}
footer{text-align:center;color:#646b79;padding:35px;font-size:12px}
@media(min-width:700px){.grid{grid-template-columns:repeat(4,1fr)}}
</style>
</head>
<body>
<header><div class="logo">CREATOR<span>PILOT</span> AI</div></header>
<main class="container">
<div class="welcome">
<span class="badge">AI CREATOR ASSISTANT</span>
<h1>Твоя площадка роста.</h1>
<p>Анализируй. Развивайся. Получай результат.</p>
</div>
<h2>Обзор аккаунта</h2>
<div class="grid">
<div class="card"><div class="label">Подписчики</div><div class="value">3 500</div><div class="change">Демо-данные</div></div>
<div class="card"><div class="label">Охват</div><div class="value">24.8K</div><div class="change">Демо-данные</div></div>
<div class="card"><div class="label">Просмотры Reels</div><div class="value">18.2K</div><div class="change">Демо-данные</div></div>
<div class="card"><div class="label">Вовлечённость</div><div class="value">5.8%</div><div class="change">Демо-данные</div></div>
</div>
<div class="section">
<h2>AI-ассистент</h2>
<div class="panel">
<h3>Твой следующий уровень начинается здесь.</h3>
<p>CreatorPilot AI поможет анализировать контент, находить точки роста и улучшать стратегию развития Instagram.</p>
<button class="button" onclick="alert('AI-анализ появится на следующем этапе разработки.')">Начать анализ</button>
</div>
</div>
<div class="section">
<h2>Инструменты</h2>
<div class="grid">
<div class="panel"><h3>Анализ Reels</h3><p>Оценивай эффективность своих видео.</p></div>
<div class="panel"><h3>Рост аккаунта</h3><p>Отслеживай динамику аудитории.</p></div>
<div class="panel"><h3>Идеи контента</h3><p>Находи новые темы для публикаций.</p></div>
<div class="panel"><h3>AI-рекомендации</h3><p>Получай подсказки для развития.</p></div>
</div>
</div>
</main>
<footer>CREATORPILOT AI · YOUR GROWTH STARTS HERE</footer>
</body>
</html>`;

    return new Response(html, {
      headers: {
        "Content-Type": "text/html; charset=UTF-8"
      }
    });
  }
};
