const habitInput = document.getElementById('habitInput');
const habitList = document.getElementById('habitList');
const dayLabels = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

// Initialize habits with defaults if empty
let habits = JSON.parse(localStorage.getItem('habits')) || [
    "Overnight mag ml", 
    "Inom 20 gallons per day", 
    "Matulog", 
    "Mag-Relapse", 
    "Kaon"
].map(name => ({ name, days: Array(7).fill(false) }));

const save = () => localStorage.setItem('habits', JSON.stringify(habits));

function renderHabits() {
    habitList.innerHTML = habits.map((habit, idx) => {
        const completedCount = habit.days.filter(Boolean).length;
        const progress = Math.round((completedCount / 7) * 100);
        
        // Calculate Streak
        let streak = 0, max = 0;
        habit.days.forEach(d => { d ? streak++ : streak = 0; max = Math.max(max, streak); });

        return `
            <div class="habit">
                <div class="habit-header">
                    <div class="habit-info">
                        <span class="habit-name">${habit.name}</span>
                        <span class="streak-count">🔥 ${max}</span>
                    </div>
                    <button class="${completedCount === 7 ? 'done-btn' : 'delete-btn'}" onclick="deleteHabit(${idx})">
                        ${completedCount === 7 ? 'Done ✔' : 'Delete'}
                    </button>
                </div>
                <div class="days">
                    ${habit.days.map((done, dIdx) => `
                        <div class="day ${done ? 'completed' : ''}" onclick="toggleDay(${idx}, ${dIdx})">
                            ${dayLabels[dIdx][0]}
                        </div>`).join('')}
                </div>
                <div class="progress-container">
                    <span class="progress-text">${progress}%</span>
                    <div class="progress-bar-bg"><div class="progress-bar-fill" style="width: ${progress}%"></div></div>
                </div>
            </div>`;
    }).join('');
}

window.toggleDay = (hIdx, dIdx) => { habits[hIdx].days[dIdx] = !habits[hIdx].days[dIdx]; save(); renderHabits(); };
window.deleteHabit = (idx) => { habits.splice(idx, 1); save(); renderHabits(); };

document.getElementById('addHabitBtn').onclick = addHabit;
habitInput.onkeypress = (e) => e.key === 'Enter' && addHabit();

function addHabit() {
    if (habitInput.value.trim()) {
        habits.push({ name: habitInput.value.trim(), days: Array(7).fill(false) });
        habitInput.value = '';
        save(); renderHabits();
    }
}

renderHabits();