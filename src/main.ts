import './style.css'
import { Character } from './Character';

const player = new Character("Hero", 100, 100, 15);
const enemy = new Character("Monster", 80, 80, 10);

const playerHpText = document.querySelector('#player-hp-text') as HTMLDivElement;
const enemyHpText = document.querySelector('#enemy-hp-text') as HTMLDivElement;
const playerFill = document.querySelector('#player-hp-fill') as HTMLDivElement;
const enemyFill = document.querySelector('#enemy-hp-fill') as HTMLDivElement;
const playerAvatar = document.querySelector('#player-avatar') as HTMLImageElement;
const enemyAvatar = document.querySelector('#enemy-avatar') as HTMLImageElement;
const logDisplay = document.querySelector('#battle-log') as HTMLDivElement;
const attackBtn = document.querySelector('#attack-btn') as HTMLButtonElement;
const resetBtn = document.querySelector('#reset-btn') as HTMLButtonElement;
const difficultySelect = document.querySelector('#difficulty') as HTMLSelectElement;

const speak = (text: string, forceStop: boolean = false) => {
    if (forceStop) {
        window.speechSynthesis.cancel();
    }
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    utterance.rate = 0.9; 
    window.speechSynthesis.speak(utterance);
};

const applyEffect = (element: HTMLElement, effectClass: string) => {
    element.classList.add(effectClass);
    setTimeout(() => element.classList.remove(effectClass), 400);
};

const getGameImage = (type: 'hero' | 'monster'): string => {
    return type === 'hero' 
        ? "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/6.png"
        : "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/150.png";
};

const updateUI = () => {
    playerHpText.innerText = `${player.hp}/${player.maxHp}`;
    enemyHpText.innerText = `${enemy.hp}/${enemy.maxHp}`;
    const pPct = (player.hp / player.maxHp) * 100;
    const ePct = (enemy.hp / enemy.maxHp) * 100;
    playerFill.style.width = `${pPct}%`;
    enemyFill.style.width = `${ePct}%`;
    playerFill.style.backgroundColor = pPct <= 25 ? '#ff4444' : '#4caf50';
    enemyFill.style.backgroundColor = ePct <= 25 ? '#ff4444' : '#4caf50';
};

const applyDifficulty = (shouldSpeak: boolean = true) => {
    const mult = parseFloat(difficultySelect.value);
    enemy.maxHp = Math.floor(80 * mult);
    enemy.hp = enemy.maxHp;
    enemy.attackPower = Math.floor(10 * mult);
    updateUI();
    enemyAvatar.src = getGameImage('monster');
    if (shouldSpeak) {
        const msg = `Difficulty: ${difficultySelect.options[difficultySelect.selectedIndex].text}`;
        logDisplay.innerHTML = msg;
        speak(msg, true);
    }
};

attackBtn.addEventListener('click', () => {
    attackBtn.disabled = true;
    difficultySelect.disabled = true;

    let dmg = Math.floor(Math.random() * player.attackPower) + 5;
    enemy.takeDamage(dmg);
    applyEffect(enemyAvatar, 'animate-shake');
    applyEffect(enemyAvatar, 'animate-flash');
    updateUI();
    
    const hMsg = `Hero dealt ${dmg} damage`;
    logDisplay.innerHTML = hMsg;
    speak(hMsg, true); 

    if (enemy.isAlive) {
        setTimeout(() => {
            const eDmg = Math.floor(Math.random() * enemy.attackPower);
            player.takeDamage(eDmg);
            applyEffect(playerAvatar, 'animate-shake');
            applyEffect(playerAvatar, 'animate-flash');
            updateUI();
            
            const mMsg = `Monster hits back for ${eDmg} damage`;
            logDisplay.innerHTML += `<br>${mMsg}`;
            speak(mMsg, false); 
            if (!player.isAlive) {
                setTimeout(() => {
                    logDisplay.innerHTML = "GAME OVER";
                    speak("You have been defeated", false);
                    attackBtn.classList.add('hidden');
                    resetBtn.classList.remove('hidden');
                }, 1000);
            } else {
                attackBtn.disabled = false;
            }
        }, 2000); 
    } else {
        setTimeout(() => {
            logDisplay.innerHTML = "VICTORY";
            speak("Victory! The monster is dead", false);
            attackBtn.classList.add('hidden');
            resetBtn.classList.remove('hidden');
        }, 800);
    }
});

const resetGame = () => {
    player.hp = player.maxHp;
    applyDifficulty(true);
    playerAvatar.src = getGameImage('hero');
    attackBtn.classList.remove('hidden');
    attackBtn.disabled = false;
    resetBtn.classList.add('hidden');
    difficultySelect.disabled = false;
};

window.onload = () => {
    resetBtn.addEventListener('click', resetGame);
    difficultySelect.addEventListener('change', () => applyDifficulty(true));
    playerAvatar.src = getGameImage('hero');
    applyDifficulty(false);
};