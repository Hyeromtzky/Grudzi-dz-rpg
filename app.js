let player = { hp: 100, xp: 0, level: 1 };
let enemy = null;
let locations = [
  { name: "Centrum", enemies: 3, eventChance: 0.3 },
  { name: "Różanka", enemies: 2, eventChance: 0.2 },
  { name: "Lotnisko", enemies: 4, eventChance: 0.4 },
  { name: "Stare Miasto", enemies: 5, eventChance: 0.5 }
];
let currentLocation = 0;

// --- Start gry ---
document.getElementById('startBtn').addEventListener('click', () => {
  document.getElementById('startScreen').style.display = 'none';
  document.getElementById('battleScreen').style.display = 'block';
  nextLocation();
});

// --- Animacje ---
function playerAttackAnimation() {
  const elem = document.querySelector('.player');
  elem.classList.add('attack');
  setTimeout(() => elem.classList.remove('attack'), 300);
}

function enemyHitAnimation() {
  const elem = document.querySelector('.enemy');
  elem.classList.add('hit');
  setTimeout(() => elem.classList.remove('hit'), 300);
}

// --- Eventy losowe ---
function generateEvent() {
  const events = [
    { text: "Pijak zgubił portfel. Oddać czy zabrać?", choices: ["Oddać", "Zabrać"] },
    { text: "Menel wyzywa cię na pojedynek!", choices: ["Walcz", "Uciekaj"] },
    { text: "Pies kradnie twoją bułkę!", choices: ["Oddać", "Oddać z humorem"] }
  ];
  return events[Math.floor(Math.random()*events.length)];
}

function handleEvent(choice) {
  switch(choice) {
    case "Oddać": player.xp += 5; log("Oddałeś portfel. +5 XP"); break;
    case "Zabrać": player.xp += 10; log("Zabrałeś portfel. +10 XP"); break;
    case "Walcz": player.xp += 2; log("Pokonałeś menelem. +2 XP"); break;
    case "Uciekaj": log("Uciekasz sprytnie."); break;
    case "Oddać z humorem": player.xp += 3; log("Pies patrzy z podziwem. +3 XP"); break;
  }
  levelUpCheck();
}

// --- Level Up ---
function levelUpCheck() {
  if (player.xp >= player.level * 10) {
    player.level++;
    log(`Awansowałeś na poziom ${player.level}!`);
  }
  updateStats();
}

// --- Aktualizacja statystyk ---
function updateStats() {
  document.getElementById('playerStats').textContent = `Gracz HP: ${player.hp} | XP: ${player.xp} | Level: ${player.level}`;
  if (enemy) document.getElementById('enemyStats').textContent = `Przeciwnik HP: ${enemy.hp}`;
}

// --- Losowy przeciwnik ---
function generateEnemy() {
  return { name: "Menel", hp: 20 + currentLocation*5, attackPower: 5 + currentLocation*2 };
}

// --- Walka ---
document.getElementById('attackBtn').addEventListener('click', () => {
  if (!enemy) return;
  playerAttackAnimation();
  enemy.hp -= 5 + player.level;
  enemyHitAnimation();
  log(`Atakujesz ${enemy.name} - HP przeciwnika: ${enemy.hp}`);
  if (enemy.hp <= 0) {
    log(`Pokonałeś ${enemy.name}!`);
    player.xp += 5;
    enemy = null;
    levelUpCheck();
  }
  updateStats();
});

document.getElementById('healBtn').addEventListener('click', () => {
  player.hp += 10;
  log("Leczysz się +10 HP");
  updateStats();
});

// --- Przejście do nowej dzielnicy ---
document.getElementById('nextLocationBtn').addEventListener('click', nextLocation);
function nextLocation() {
  if (currentLocation >= locations.length) {
    endCampaign();
    return;
  }
  log(`Przechodzisz do dzielnicy: ${locations[currentLocation].name}`);
  enemy = generateEnemy();
  updateStats();
  if (Math.random() < locations[currentLocation].eventChance) {
    const event = generateEvent();
    log(`Event: ${event.text} Wybierz: ${event.choices.join(" / ")}`);
  }
  currentLocation++;
}

// --- Log ---
function log(msg) {
  const logEl = document.getElementById('log');
  logEl.innerHTML += msg + "<br>";
  logEl.scrollTop = logEl.scrollHeight;
}

// --- Koniec gry ---
function endCampaign() {
  document.getElementById('battleScreen').style.display = 'none';
  document.getElementById('endScreen').style.display = 'block';
  document.getElementById('endMessage').textContent = "Kampania zakończona! 🎉";
}