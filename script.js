/* 
    The Apology Generator — Logic
*/

// --- STATE ---
let selections = {
    mistake: '',
    recipient: '',
    tone: '',
    poet: ''
};

let apologyHistory = JSON.parse(localStorage.getItem('apology_history') || '[]');
let totalComposed = parseInt(localStorage.getItem('apology_total') || '0');
let audioContext = null;
let musicNode = null;
let isMuted = false;

// --- ELEMENTS ---
const mistakeCards = document.querySelectorAll('.mistake-card');
const customMistakeInput = document.getElementById('custom-mistake');
const recipientPills = document.querySelectorAll('#recipient-pills .pill');
const tonePills = document.querySelectorAll('#tone-pills .pill');
const poetCards = document.querySelectorAll('.poet-card');
const generateBtn = document.getElementById('generate-btn');
const writingArea = document.getElementById('writing-area');
const resultArea = document.getElementById('result-area');
const apologyText = document.getElementById('apology-text');
const powerScore = document.getElementById('power-score');
const apologyCountDisplay = document.getElementById('apology-count');
const historyList = document.getElementById('history-list');
const toggleHistoryBtn = document.getElementById('toggle-history');
const muteBtn = document.getElementById('mute-btn');

const apiModal = document.getElementById('api-modal');
const apiKeyInput = document.getElementById('api-key-input');
const saveKeyBtn = document.getElementById('save-key-btn');
const closeModalBtn = document.getElementById('close-modal-btn');

// --- INITIALIZATION ---
document.addEventListener('DOMContentLoaded', () => {
    updateCount();
    renderHistory();
    checkValentine();
});

function updateCount() {
    apologyCountDisplay.textContent = totalComposed;
}

function checkValentine() {
    const today = new Date();
    const month = today.getMonth(); // 1 = Feb
    const day = today.getDate();
    if (month === 1 && day >= 7 && day <= 21) {
        // Neruda default for Valentine season
        const nerudaCard = document.querySelector('[data-poet="Pablo Neruda"]');
        if (nerudaCard) selectPoet(nerudaCard);
    }
}

// --- SELECTION LOGIC ---
mistakeCards.forEach(card => {
    card.addEventListener('click', () => {
        mistakeCards.forEach(c => c.classList.remove('selected'));
        card.classList.add('selected');
        selections.mistake = card.dataset.mistake;
        validateForm();
    });
});

customMistakeInput.addEventListener('input', () => {
    mistakeCards.forEach(c => c.classList.remove('selected'));
    document.querySelector('.custom-card').classList.add('selected');
    selections.mistake = customMistakeInput.value;
    validateForm();
});

recipientPills.forEach(pill => {
    pill.addEventListener('click', () => {
        recipientPills.forEach(p => p.classList.remove('selected'));
        pill.classList.add('selected');
        selections.recipient = pill.dataset.value;
        validateForm();
    });
});

tonePills.forEach(pill => {
    pill.addEventListener('click', () => {
        tonePills.forEach(p => p.classList.remove('selected'));
        pill.classList.add('selected');
        selections.tone = pill.dataset.value;
        validateForm();
    });
});

poetCards.forEach(card => {
    card.addEventListener('click', () => selectPoet(card));
});

function selectPoet(card) {
    poetCards.forEach(c => c.classList.remove('selected'));
    card.classList.add('selected');
    selections.poet = card.dataset.poet;
    validateForm();
}

function validateForm() {
    const isMistakeDone = selections.mistake.length > 0;
    const isRecipientDone = selections.recipient.length > 0;
    const isToneDone = selections.tone.length > 0;
    const isPoetDone = selections.poet.length > 0;

    generateBtn.disabled = !(isMistakeDone && isRecipientDone && isToneDone && isPoetDone);
}

// --- GENERATION LOGIC ---
generateBtn.addEventListener('click', () => {
    const apiKey = localStorage.getItem('hf_api_token');
    if (!apiKey) {
        apiModal.classList.remove('hidden');
    } else {
        startGeneration(apiKey);
    }
});

async function startGeneration(token) {
    // UI Feedback
    generateBtn.disabled = true;
    writingArea.classList.remove('hidden');
    resultArea.classList.add('hidden');
    document.getElementById('writing-status').textContent = `Composing your apology in the spirit of ${selections.poet}...`;
    
    startMusic();

    let extraDrama = "";
    if (selections.mistake.toLowerCase().includes('cheated')) {
        extraDrama = "(Takes a deep breath...) ";
    }

    const systemPrompt = `You are a master poet in the style of ${selections.poet}. Write a sincere and poetic apology letter for this situation: '${selections.mistake}', directed to a ${selections.recipient}, in a ${selections.tone} tone. Write in the authentic style and language structure of ${selections.poet}. For Ghalib: use ghazal structure with Urdu phrases. For Rupi Kaur: lowercase, short lines, raw. For Neruda: ocean/nature metaphors. For Rumi: spiritual imagery. For Shakespeare: iambic pentameter, archaic language. Length: 80-120 words. End with a poetic signature. Reply as plain text — just the poem/letter, no extra chatter.`;

    const modelUrl = "https://api-inference.huggingface.co/models/mistralai/Mistral-7B-Instruct-v0.2";

    try {
        const response = await fetch(modelUrl, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                inputs: `[INST] ${systemPrompt} [/INST]`,
                parameters: {
                    max_new_tokens: 400,
                    temperature: 0.7,
                    return_full_text: false
                }
            })
        });

        if (!response.ok) {
            const errData = await response.json();
            throw new Error(errData.error || 'Failed to connect to Hugging Face');
        }

        const data = await response.json();
        // HF returns an array with one object { generated_text: "..." }
        const poem = data[0].generated_text;
        
        displayResult(extraDrama + poem);
    } catch (err) {
        alert("Error: " + err.message);
        if (err.message.includes('token') || err.message.includes('Authorization')) {
            localStorage.removeItem('hf_api_token');
            apiModal.classList.remove('hidden');
        }
    } finally {
        writingArea.classList.add('hidden');
        generateBtn.disabled = false;
    }
}

function displayResult(poem) {
    apologyText.textContent = poem;
    resultArea.classList.remove('hidden');
    
    // Power Score
    const score = Math.floor(Math.random() * 3) + 7; // 7-10 for dramatic effect
    powerScore.textContent = score;

    // Scroll effect
    const parchment = document.querySelector('.parchment-scroll');
    parchment.style.height = '0px';
    setTimeout(() => {
        parchment.style.height = 'auto';
    }, 100);

    // Save to history
    saveToHistory(poem);
    
    // Update counter
    totalComposed++;
    localStorage.setItem('apology_total', totalComposed);
    updateCount();
}

// --- HISTORY ---
function saveToHistory(poem) {
    const item = {
        id: Date.now(),
        mistake: selections.mistake,
        poet: selections.poet,
        text: poem
    };
    apologyHistory.unshift(item);
    if (apologyHistory.length > 5) apologyHistory.pop();
    localStorage.setItem('apology_history', JSON.stringify(apologyHistory));
    renderHistory();
}

function renderHistory() {
    historyList.innerHTML = '';
    apologyHistory.forEach(item => {
        const div = document.createElement('div');
        div.className = 'history-item';
        div.innerHTML = `
            <div>
                <div class="history-mistake">${item.mistake.substring(0, 30)}...</div>
                <div class="history-poet">Style: ${item.poet}</div>
            </div>
            <span class="history-arrow">➡️</span>
        `;
        div.addEventListener('click', () => {
            apologyText.textContent = item.text;
            resultArea.classList.remove('hidden');
            window.scrollTo({ top: resultArea.offsetTop - 100, behavior: 'smooth' });
        });
        historyList.appendChild(div);
    });
}

toggleHistoryBtn.addEventListener('click', () => {
    historyList.classList.toggle('hidden');
});

// --- API MODAL ---
saveKeyBtn.addEventListener('click', () => {
    const key = apiKeyInput.value.trim();
    if (key.startsWith('hf_')) {
        localStorage.setItem('hf_api_token', key);
        apiModal.classList.add('hidden');
    } else {
        alert('Please enter a valid Hugging Face Token (starting with hf_).');
    }
});

closeModalBtn.addEventListener('click', () => {
    apiModal.classList.add('hidden');
});

// --- ACTIONS ---
document.getElementById('edit-btn').addEventListener('click', () => {
    const isEditing = apologyText.contentEditable === 'true';
    apologyText.contentEditable = !isEditing;
    document.getElementById('edit-btn').textContent = isEditing ? '✏️ Edit Letter' : '✅ Save Changes';
    if (!isEditing) apologyText.focus();
});

document.getElementById('copy-btn').addEventListener('click', () => {
    navigator.clipboard.writeText(apologyText.textContent).then(() => {
        const originalText = document.getElementById('copy-btn').textContent;
        document.getElementById('copy-btn').textContent = '📋 Copied!';
        setTimeout(() => {
            document.getElementById('copy-btn').textContent = originalText;
        }, 2000);
    });
});

document.getElementById('share-btn').addEventListener('click', generateShareCard);

function generateShareCard() {
    const canvas = document.getElementById('share-canvas');
    const ctx = canvas.getContext('2d');
    canvas.width = 600;
    canvas.height = 400;

    // Background
    ctx.fillStyle = '#fdf8f0';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Parchment texture (simulated)
    ctx.strokeStyle = '#e0d0b0';
    ctx.lineWidth = 2;
    ctx.strokeRect(10, 10, canvas.width - 20, canvas.height - 20);

    // Content
    ctx.fillStyle = '#4b3621';
    ctx.font = 'italic 18px serif';
    const snippet = `"${apologyText.textContent.substring(0, 150)}..."`;
    wrapText(ctx, snippet, 50, 80, 500, 24);

    // Poet Badge
    ctx.fillStyle = '#9d174d';
    ctx.font = 'bold 16px sans-serif';
    ctx.fillText(`In the style of ${selections.poet}`, 50, 320);

    // Watermark
    ctx.fillStyle = 'rgba(0,0,0,0.3)';
    ctx.font = '12px sans-serif';
    ctx.fillText('Generated by The Apology Generator 🪶', 50, 370);

    // Download
    const link = document.createElement('a');
    link.download = 'apology-card.png';
    link.href = canvas.toDataURL();
    link.click();
}

function wrapText(context, text, x, y, maxWidth, lineHeight) {
    const words = text.split(' ');
    let line = '';

    for (let n = 0; n < words.length; n++) {
        let testLine = line + words[n] + ' ';
        let metrics = context.measureText(testLine);
        let testWidth = metrics.width;
        if (testWidth > maxWidth && n > 0) {
            context.fillText(line, x, y);
            line = words[n] + ' ';
            y += lineHeight;
        } else {
            line = testLine;
        }
    }
    context.fillText(line, x, y);
}

// --- AUDIO ---
function startMusic() {
    if (audioContext) return;
    
    audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const masterGain = audioContext.createGain();
    masterGain.gain.setValueAtTime(0.1, audioContext.currentTime);
    masterGain.connect(audioContext.destination);

    // Cello-like tone
    function playNote(freq, startTime, duration) {
        const osc = audioContext.createOscillator();
        const g = audioContext.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(freq, startTime);
        
        // Lowpass filter for cello tone
        const filter = audioContext.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(800, startTime);
        
        g.gain.setValueAtTime(0, startTime);
        g.gain.linearRampToValueAtTime(0.5, startTime + 0.5); // slow attack
        g.gain.linearRampToValueAtTime(0, startTime + duration);
        
        osc.connect(filter).connect(g).connect(masterGain);
        osc.start(startTime);
        osc.stop(startTime + duration);
    }

    // Melancholic arpeggio (D minor)
    const dMinor = [146.83, 174.61, 220.00, 261.63]; // D3, F3, A3, C4
    let time = audioContext.currentTime;
    
    function scheduleLoop() {
        dMinor.forEach((f, i) => {
            playNote(f, time + i * 1.5, 2);
        });
        time += 6;
        setTimeout(scheduleLoop, 5000);
    }
    
    scheduleLoop();
    musicNode = masterGain;
}

muteBtn.addEventListener('click', () => {
    isMuted = !isMuted;
    if (musicNode) {
        musicNode.gain.setValueAtTime(isMuted ? 0 : 0.1, audioContext.currentTime);
    }
    muteBtn.textContent = isMuted ? '🔇' : '🪶';
});
