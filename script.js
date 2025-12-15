document.addEventListener('DOMContentLoaded', () => {
    const logList = document.getElementById('log-list');
    
    // Функция за добавяне на нови съобщения в лога
    function addLogMessage(text) {
        if(!logList) return;
        const now = new Date();
        const time = `[${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}:${now.getSeconds().toString().padStart(2, '0')}]`;
        const li = document.createElement('li');
        li.textContent = `${time} ${text}`;
        logList.appendChild(li);
        
        // Махане на стари съобщения, за да не препълваме
        if (logList.children.length > 10) {
            logList.removeChild(logList.firstChild);
        }
    }

    // Симулиране на съобщения
    setInterval(() => {
        const events = [
            "Сканиране на околното пространство...",
            "Оптимизиране на енергийния разход.",
            "Микро-метеоритен дъжд избегнат.",
            "Системите работят в нормален режим."
        ];
        const randomEvent = events[Math.floor(Math.random() * events.length)];
        addLogMessage(randomEvent);
    }, 5000);
});
// Функция за генериране на случайни логове
function updateLogs() {
    const logs = document.getElementById('matrix-logs');
    if(!logs) return;
    
    const hexCodes = ["0x4F", "ERR_9", "SYS_OK", "NAV_DATA", "BIO_READ"];
    const newLine = document.createElement('div');
    newLine.className = 'log-line';
    newLine.innerHTML = `> ${hexCodes[Math.floor(Math.random()*hexCodes.length)]}: ${Math.random().toString(36).substring(7)}`;
    
    logs.prepend(newLine);
    if(logs.children.length > 15) logs.lastChild.remove();
}

// Функция за промяна на случайни числа
function randomizeNumbers() {
    const numbers = document.querySelectorAll('.random-number');
    numbers.forEach(num => {
        let current = parseInt(num.innerText);
        let change = Math.floor(Math.random() * 20) - 10;
        num.innerText = current + change;
    });
}

setInterval(updateLogs, 200);      // Много бързи логове
setInterval(randomizeNumbers, 1000); // Числата се сменят всяка секунда
document.addEventListener('DOMContentLoaded', () => {
    // Генериране на 10 реда за таблицата със системи
    const tableBody = document.getElementById('subsystem-table');
    if(tableBody) {
        const systems = ["Навигация", "Оксиген", "Реактор", "Щитове", "Комуникация", "Гравитация", "Хидропоника", "Сензори", "Охлаждане", "Двигател B"];
        
        systems.forEach((sys, index) => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>ID-0${index + 100}</td>
                <td>${sys}</td>
                <td class="status-cell">ОНЛАЙН</td>
                <td>${Math.floor(Math.random() * 100)}%</td>
                <td>AUTO</td>
            `;
            tableBody.appendChild(row);
        });
    }

    // Динамична промяна на статусите
    setInterval(() => {
        const statuses = document.querySelectorAll('.status-cell');
        statuses.forEach(s => {
            if(Math.random() > 0.95) {
                s.innerText = "ПРОВЕРКА";
                s.style.color = "orange";
            } else {
                s.innerText = "ОНЛАЙН";
                s.style.color = "#0f0";
            }
        });
    }, 3000);
});
function updateNavTime() {
    const timeDisplay = document.getElementById('nav-time');
    if (timeDisplay) {
        const now = new Date();
        timeDisplay.innerText = now.toLocaleTimeString('bg-BG', { hour12: false });
    }
}
setInterval(updateNavTime, 1000);
updateNavTime();
document.addEventListener('DOMContentLoaded', () => {
    const crewGrid = document.getElementById('crew-grid');
    if (!crewGrid) return;

    const crewMembers = [
        { name: "Алекс Нова", rank: "Капитан", role: "Командване", status: "Active" },
        { name: "Елена Торн", rank: "Лейтенант", role: "Навигация", status: "Active" },
        { name: "Виктор Грей", rank: "Сержант", role: "Главен Инженер", status: "Active" },
        { name: "Сара Лумис", rank: "Д-р", role: "Медицински Офицер", status: "Active" },
        { name: "Марк Зет", rank: "Кадет", role: "Системни Връзки", status: "Hibernation" },
        { name: "Кайро Уес", rank: "Офицер", role: "Тактическа Сигурност", status: "Active" },
        { name: "Нина Вокс", rank: "Специалист", role: "Екзо-Биолог", status: "Hibernation" },
        { name: "Орлин Соло", rank: "Пилот", role: "Транспортен Отсек", status: "Active" },
        { name: "Ева Прайм", rank: "AI-01", role: "Квантов Анализ", status: "Active" },
        { name: "Джак Рийд", rank: "Техник", role: "Хидравлична Поддръжка", status: "Hibernation" },
      
    ];

    crewMembers.forEach(member => {
        const hp = Math.floor(Math.random() * 20) + 80; // Здраве между 80-100%
        
        const card = document.createElement('div');
        card.className = 'crew-member-card';
        card.style.cursor = 'pointer';
        
        // Линк към детайлите
        card.onclick = () => {
            window.location.href = `member-details.html?name=${encodeURIComponent(member.name)}`;
        };

        card.innerHTML = `
            ${member.status === 'Active' ? '<div class="status-tag">ACTIVE</div>' : '<div class="status-tag hibernation" style="background:#555">SLEEP</div>'}
            <div class="card-header">
                <span class="rank" style="color:var(--neon-pink); font-size:0.7rem;">${member.rank}</span>
            </div>
            <span class="name" style="font-family:Orbitron, sans-serif; display:block; font-size:1.1rem; color:var(--neon-blue);">${member.name}</span>
            <span class="role" style="font-size:0.8rem; opacity:0.8; height: 35px; display: block;">${member.role}</span>
            <div class="bio-data" style="margin-top:10px;">
                <div style="display:flex; justify-content:space-between; font-size:0.7rem; color: #aaa;">
                    <span>VITALS</span><span>${hp}%</span>
                </div>
                <div style="background:#111; height:4px; width:100%; margin:4px 0; border: 1px solid #222;">
                    <div style="background:var(--neon-blue); width:${hp}%; height:100%; box-shadow: 0 0 5px var(--neon-blue);"></div>
                </div>
            </div>
        `;
        crewGrid.appendChild(card);
    });
});
const bootStrings = [
    "> ИНИЦИАЛИЗИРАНЕ НА СИСТЕМАТА...",
    "> ПРОВЕРКА НА ЯДРЕНИЯ РЕАКТОР: OK",
    "> ЗАРЕЖДАНЕ НА КВАНТОВИ ПРОТОКОЛИ...",
    "> ДОСТЪП ДО ASTRAEA-V МРЕЖА: РАЗРЕШЕН",
    "> ПРИВЕТСТВИЕ, КАПИТАНЕ."
];

function runBoot() {
    const bootScreen = document.getElementById('boot-screen');
    const bootText = document.getElementById('boot-text');
    
    // ПРОВЕРКА: Ако един от двата елемента липсва, скриваме екрана веднага, за да не пречи
    if (!bootScreen || !bootText) {
        if (bootScreen) bootScreen.style.display = 'none';
        return;
    }

    let i = 0;
    const interval = setInterval(() => {
        if (i < bootStrings.length) {
            const p = document.createElement('p');
            p.textContent = bootStrings[i];
            bootText.appendChild(p);
            i++;
        } else {
            clearInterval(interval);
            setTimeout(() => {
                bootScreen.style.opacity = '0';
                setTimeout(() => bootScreen.remove(), 1000);
            }, 1000);
        }
    }, 500);
}

// По-сигурен начин за стартиране:
document.addEventListener('DOMContentLoaded', () => {
    // Стартираме буут екрана само ако сме на началната страница
    if(window.location.pathname.endsWith('index.html') || window.location.pathname.endsWith('/') || window.location.pathname === '') {
        runBoot();
    }

    // Терминал логикаиф
    const terminalInput = document.getElementById('terminal-input');
    if (terminalInput) {
        terminalInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                const cmd = terminalInput.value.toLowerCase().trim();
                // Увери се, че функцията executeCommand е дефинирана някъде в твоя скрипт!
                if (typeof executeCommand === "function") {
                    executeCommand(cmd);
                } else {
                    console.error("Грешка: Функцията executeCommand не е намерена!");
                }
                terminalInput.value = ""; 
            }
        });
    }
});

function executeCommand(cmd) {
    switch (cmd) {

        case 'help':
            alert(
                "ДОСТЪПНИ КОМАНДИ:\n" +
                "> alert - Активира Бойна Тревога\n" +
                "> safe - Деактивира Тревога\n" +
                "> scan - Стартира дълбоко сканиране\n" +
                "> crew - Списък на екипажа\n" +
                "> warp - Warp скок\n" +
                "> stealth - Stealth режим\n" +
                "> logs - Тайни логове\n" +
                "> self-destruct - !!! ОПАСНО !!!\n" +
                "> clear - Изчиства конзолата"
            );
            break;

        case 'override':
            document.body.innerHTML =
                "<h1 style='color:#0f0; text-align:center; margin-top:20%; font-family:monospace;'>" +
                "SYSTEM OVERRIDDEN BY EXTERNAL SOURCE...<br>[ACCESSING CONFIDENTIAL FILES]" +
                "</h1>";
            setTimeout(() => location.reload(), 3000);
            break;

        case 'alert':
            toggleRedAlert(true);
            break;

        case 'safe':
            toggleRedAlert(false);
            break;

        case 'scan':
            runSystemScan();
            break;

        case 'self-destruct':
            initiateSelfDestruct();
            break;

        case 'crew':
            window.location.href = 'crew.html';
            break;

        case 'warp':
            activateWarpDrive();
            break;

        case 'stealth':
            toggleStealthMode();
            break;

        case 'logs':
            showSecretLogs();
            break;

        default:
            const terminalInput = document.getElementById('terminal-input');
            if (terminalInput) {
                terminalInput.style.color = "red";
                setTimeout(() => {
                    terminalInput.style.color = "var(--neon-blue)";
                }, 1000);
            }
    }
}


function playBeep(frequency = 440, duration = 0.1) {
    const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioCtx.destination);

    oscillator.frequency.value = frequency;
    oscillator.type = 'square'; // По-ретро звук

    gainNode.gain.setValueAtTime(0.05, audioCtx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + duration);

    oscillator.start();
    oscillator.stop(audioCtx.currentTime + duration);
}
function runSystemScan() {
    let progress = 0;
    const originalText = document.querySelector('.ticker-content').innerHTML;
    const ticker = document.querySelector('.ticker-content');

    const interval = setInterval(() => {
        progress += 5;
        ticker.innerHTML = `<span>СКАНИРАНЕ НА СЕКТОР ЗА АНОМАЛИИ: ${progress}%</span>`;
        playBeep(1000, 0.02); // Кратък импулсен звук

        if (progress >= 100) {
            clearInterval(interval);
            ticker.innerHTML = "<span>СКАНИРАНЕТО ЗАВЪРШЕНО: НЕ СА ОТКРИТИ ВРАЖДЕБНИ ОБЪЕКТИ</span>";
            setTimeout(() => ticker.innerHTML = originalText, 5000);
        }
    }, 100);
}
function initiateSelfDestruct() {
    let count = 5;
    document.body.style.transition = "all 0.1s";
    
    const countdown = setInterval(() => {
        if (count > 0) {
            document.body.style.backgroundColor = (count % 2 === 0) ? "red" : "black";
            console.log("SELF DESTRUCT IN: " + count);
            playBeep(200, 0.2);
            count--;
        } else {
            clearInterval(countdown);
            document.body.innerHTML = "<h1 style='color:white; text-align:center; margin-top:20%; font-family:Orbitron;'>ВРЪЗКАТА ПРEKЪСНАТА...<br>КОРАБЪТ Е УНИЩОЖЕН.</h1>";
            setTimeout(() => location.reload(), 3000);
        }
    }, 1000);
}
// WARP DRIVE - Ефект на размиване на екрана
function activateWarpDrive() {
    document.body.style.transition = "filter 2s ease-in";
    document.body.style.filter = "blur(10px) brightness(2)";
    setTimeout(() => {
        document.body.style.filter = "none";
    }, 3000);
    alert("WARP DRIVE АКТИВИРАН. Пътуване през хиперпространството...");
}

// STEALTH MODE - Корабът става "невидим" (прозрачен интерфейс)
function toggleStealthMode() {
    const isStealth = document.body.style.opacity === "0.4";
    document.body.style.transition = "all 1s";
    document.body.style.opacity = isStealth ? "1" : "0.4";
    document.body.style.filter = isStealth ? "none" : "grayscale(100%)";
    console.log(isStealth ? "Stealth Deactivated" : "Stealth Activated");
}
// 1. WARP DRIVE - Ефект на свръхсветлинна скорост
function activateWarpDrive() {
    playBeep(800, 0.5);
    document.body.classList.add('warp-active');
    
    // Създаваме "тунелен" ефект с филтър
    setTimeout(() => {
        document.body.classList.remove('warp-active');
        alert("СКОКЪТ ЗАВЪРШЕН. Текуща позиция: Сектор Делта-9.");
    }, 2000);
}

// 2. STEALTH MODE - Корабът става труден за засичане
let stealthOn = false;
function toggleStealthMode() {
    stealthOn = !stealthOn;
    document.body.style.transition = "all 1.5s ease";
    
    if (stealthOn) {
        document.body.style.opacity = "0.3";
        document.body.style.filter = "grayscale(100%) brightness(0.7)";
        console.log("STEALTH MODE: АКТИВИРАН");
    } else {
        document.body.style.opacity = "1";
        document.body.style.filter = "none";
        console.log("STEALTH MODE: ДЕАКТИВИРАН");
    }
}

// 3. LOGS - Извличане на данни
function showSecretLogs() {
    const logs = [
        "[02:14] Засечен неидентифициран обект в обсега на радара.",
        "[04:45] Критичен спад в налягането в Сектор С (Коригирано).",
        "[07:12] Екипажът преминава в състояние на дълбок сън.",
        "[08:00] Системен доклад: Всички системи са в норма."
    ];
    alert("ИЗВЛИЧАНЕ НА ДАННИ ОТ ЧЕРНАТА КУТИЯ:\n\n" + logs.join("\n"));
}

// 4. SELF-DESTRUCT - Фатална команда
function initiateSelfDestruct() {
    let countdown = 5;
    const overlay = document.createElement('div');
    overlay.className = 'destruct-overlay';
    document.body.appendChild(overlay);

    const timer = setInterval(() => {
        if (countdown > 0) {
            playBeep(200, 0.3);
            overlay.innerHTML = `<h1 style="font-size:5rem;">${countdown}</h1>`;
            countdown--;
        } else {
            clearInterval(timer);
            document.body.innerHTML = `
                <div style="background:#000; color:#f00; height:100vh; display:flex; align-items:center; justify-content:center; flex-direction:column; font-family:Orbitron;">
                    <h1>СИСТЕМАТА Е УНИЩОЖЕНА</h1>
                    <p>ВРЪЗКАТА С ASTRAEA-V Е ПРЕКЪСНАТА ПОСТОЯННО</p>
                    <button onclick="location.reload()" style="background:#f00; color:#fff; border:none; padding:10px 20px; cursor:pointer; margin-top:20px;">РЕСТАРТИРАЙ ТЕРМИНАЛА</button>
                </div>`;
        }
    }, 1000);
}
// SECRET LOGS - Показва скрито съобщение
function showSecretLogs() {
    alert("--- ЛОГОВЕ НА КОРАБА ---\n[02:14] Засечена аномалия в сектор 7\n[05:30] Екипажът е в хибернация\n[08:12] ВНИМАНИЕ: Неидентифициран сигнал от черната дупка...");
}
// Добави звук към всички линкове и бутони
document.querySelectorAll('a, button').forEach(el => {
    el.addEventListener('mouseenter', () => playBeep(600, 0.05));
    el.addEventListener('click', () => playBeep(800, 0.1));
});
let isRedAlert = false;

function toggleRedAlert() {
    isRedAlert = !isRedAlert;
    const body = document.body;
    
    if (isRedAlert) {
        body.classList.add('red-alert-active');
        playBeep(200, 0.5); // Нискочестотен звук за тревога
        updateTickerForAlert(true);
    } else {
        body.classList.remove('red-alert-active');
        updateTickerForAlert(false);
    }
}

function updateTickerForAlert(active) {
    const ticker = document.querySelector('.ticker-content');
    if (active) {
        ticker.innerHTML = "<span>⚠ КРИТИЧНА ГРЕШКА В РЕАКТОРА</span> • <span>⚠ ВСИЧКИ СЕКТОРИ ПОД БЛОКАДА</span> • <span>⚠ ЕВАКУАЦИЯ ПОДГОТОВЕНА</span>";
    } else {
        ticker.innerHTML = "<span>СИСТЕМЕН АНАЛИЗ: Завършен (100%)</span> • <span>ТЕМПЕРАТУРА: -240°C</span>";
    }
}
function simulateData() {
    const fuelElement = document.querySelector('.highlight-fuel'); // Трябва да добавиш този клас в HTML
    const speedElement = document.querySelector('.highlight-speed');

    setInterval(() => {
        if (fuelElement) {
            let currentFuel = parseFloat(fuelElement.innerText);
            fuelElement.innerText = (currentFuel - 0.001).toFixed(3) + "%";
        }
        if (speedElement) {
            let randomSpeed = Math.floor(Math.random() * 50) + 299792; // Близо до скоростта на светлината
            speedElement.innerText = randomSpeed.toLocaleString() + " km/s";
        }
    }, 1000);
}
simulateData();

function simulateLiveStatus() {
    const fuelElement = document.getElementById('stat-fuel');
    const speedElement = document.getElementById('stat-speed');

    setInterval(() => {
        // Симулация на гориво (намалява много бавно)
        if (fuelElement) {
            let fuel = parseFloat(fuelElement.innerText);
            fuelElement.innerText = (fuel - 0.0001).toFixed(4) + "%";
        }
        
        // Симулация на скорост (леко трептене)
        if (speedElement) {
            let baseSpeed = 299792;
            let flicker = Math.floor(Math.random() * 10);
            speedElement.innerText = (baseSpeed - flicker).toLocaleString() + " km/s";
        }
    }, 2000);
}
simulateLiveStatus();
function toggleWeapons() {
    const btn = document.getElementById('weapon-btn');
    const statusText = document.getElementById('weapon-status');
    
    if (btn.classList.contains('offline')) {
        // Превключване към ONLINE
        btn.classList.remove('offline');
        btn.classList.add('online');
        statusText.innerText = 'ONLINE';
        alert("⚠️ СИСТЕМНО ПРЕДУПРЕЖДЕНИЕ: Оръжейните системи са активирани!");
    } else {
        // Връщане към OFFLINE
        btn.classList.remove('online');
        btn.classList.add('offline');
        statusText.innerText = 'OFFLINE';
    }
}
