// ===== 質問データ =====
const questions = [
  {
    q: "困っている仲間を見つけたらどうする？",
    options: [
      { text: "自分を犠牲にしても助ける", house: "gryffindor" },
      { text: "利用価値があるなら助ける", house: "slytherin" },
      { text: "とりあえず声をかける", house: "hufflepuff" },
      { text: "状況を分析して動く", house: "ravenclaw" },
      { text: "混乱に乗じて力を示す", house: "azkaban" },
    ]
  },
  {
    q: "一番大事なのは？",
    options: [
      { text: "勇気", house: "gryffindor" },
      { text: "野心", house: "slytherin" },
      { text: "忠誠心", house: "hufflepuff" },
      { text: "知識", house: "ravenclaw" },
      { text: "恐怖で支配する力", house: "azkaban" },
    ]
  },
  {
    q: "あなたの一番の弱点は？",
    options: [
      { text: "衝動的すぎる", house: "gryffindor" },
      { text: "完璧主義すぎる", house: "slytherin" },
      { text: "優しすぎて損をする", house: "hufflepuff" },
      { text: "欲深すぎる", house: "ravenclaw" },
      { text: "道を踏み外す", house: "azkaban" },
    ]
  },
];

// ===== 寮情報 =====
const houseInfo = {
  gryffindor: { name: "グリフィンドール", desc:"勇気と仲間思いの心を持つあなたはグリフィンドール！", color:"#ef4444", img:"images/G.jpg" },
  slytherin: { name: "スリザリン", desc:"野心と策略に優れたあなたはスリザリン！", color:"#22c55e", img:"images/S.jpg" },
  hufflepuff: { name: "ハッフルパフ", desc:"誠実で努力を惜しまないあなたはハッフルパフ！", color:"#eab308", img:"images/H.jpg" },
  ravenclaw: { name: "レイブンクロー", desc:"知識を愛し探求心旺盛なあなたはレイブンクロー！", color:"#3b82f6", img:"images/R.jpg" },
  azkaban: { name: "デスイーター", desc:"闇の力を求めるあなたはデスイーター…！", color:"#6b21a8", img:"images/A.jpg" }
};

// ===== 状態 =====
let current = 0;
let answers = [];

// ===== 要素取得 =====
const startBtn = document.getElementById("startBtn");
const resetBtn = document.getElementById("resetBtn");
const nextBtn = document.getElementById("nextBtn");
const prevBtn = document.getElementById("prevBtn");
const retryBtn = document.getElementById("retryBtn");
const copyBtn = document.getElementById("copyBtn");

const questionView = document.getElementById("questionView");
const questionArea = document.getElementById("questionArea");
const qCount = document.getElementById("qCount");
const progressBar = document.getElementById("progressBar");
const resultView = document.getElementById("resultView");
const houseName = document.getElementById("houseName");
const houseDesc = document.getElementById("houseDesc");
const badge = document.getElementById("badge");
const scoreList = document.getElementById("scoreList");
const img = document.getElementById("houseImage");

// ===== イベント =====
startBtn.addEventListener("click", startQuiz);
resetBtn.addEventListener("click", ()=>location.reload());
nextBtn.addEventListener("click", nextQuestion);
prevBtn.addEventListener("click", prevQuestion);
retryBtn.addEventListener("click", ()=>location.reload());
copyBtn.addEventListener("click", copyResult);

// ===== 関数 =====
function startQuiz() {
  document.getElementById("startView").style.display = "none";
  questionView.style.display = "block";
  current = 0;
  answers = [];
  showQuestion();
}

function showQuestion() {
  const q = questions[current];
  questionArea.innerHTML = `<h2>${q.q}</h2>` +
    q.options.map(o => `<button class="btn" onclick="selectAnswer('${o.house}')">${o.text}</button>`).join("");
  qCount.textContent = `${current+1} / ${questions.length}`;
  progressBar.style.width = `${(current+1)/questions.length*100}%`;
  prevBtn.disabled = current===0;
}

function selectAnswer(house) {
  answers[current] = house;
}

function nextQuestion() {
  if(!answers[current]) return alert("答えを選んでね！");
  current++;
  if(current>=questions.length) showResult();
  else showQuestion();
}

function prevQuestion() {
  if(current>0){ current--; showQuestion(); }
}

function showResult() {
  questionView.style.display = "none";
  resultView.style.display = "block";

  // スコア集計
  const tally = {};
  answers.forEach(h => tally[h]=(tally[h]||0)+1);

  // 一番多い寮
  let winner = Object.keys(tally).reduce((a,b)=>tally[a]>=tally[b]?a:b);
  const info = houseInfo[winner];

  houseName.textContent = `あなたは ${info.name}！`;
  houseDesc.textContent = info.desc;
  badge.style.background = info.color;

  // スコア一覧
  scoreList.innerHTML = Object.entries(tally).map(([k,v])=>`${houseInfo[k].name}: ${v}`).join(" / ");

  // 画像表示＆フェードイン
  img.src = info.img;
  img.style.display = "block";
  img.classList.remove("fade-in");
  void img.offsetWidth;
  img.classList.add("fade-in");
}

function copyResult() {
  navigator.clipboard.writeText(`${houseName.textContent} に診断されました！`).then(()=>alert("コピーしました！"));
}
