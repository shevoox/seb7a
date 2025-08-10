const dhikrList = [
    "سبحان الله",
    "الحمد لله",
    "الله أكبر",
    "لا إله إلا الله",
    "أستغفر الله",
    "اللهم صل وسلم على نبينا محمد",
    "لا حول ولا قوة إلا بالله",
    "سبحان الله وبحمده",
    "سبحان الله العظيم",
    "رضيت بالله ربا وبالإسلام دينا وبمحمد نبيا",
    "اللهم اغفر لي ولوالدي",
    "اللهم ارزقني الجنة وأعذني من النار",
    "اللهم اشف مرضانا ومرضى المسلمين"
];

let count = parseInt(localStorage.getItem('count')) || 0;
let dhikrIndex = parseInt(localStorage.getItem('dhikrIndex')) || 0;
let locked = false;

const countEl = document.getElementById('count');
const dhikrEl = document.getElementById('dhikrText');
const circleEl = document.getElementById('circle');
const tapArea = document.getElementById('tapArea');

countEl.textContent = count;
dhikrEl.textContent = dhikrList[dhikrIndex];

tapArea.addEventListener('click', () => {
    if (!locked) {
        count++;
        circleEl.classList.add('pulse');
        setTimeout(() => circleEl.classList.remove('pulse'), 150);

        if (count > 33) {
            count = 1;
            dhikrIndex = (dhikrIndex + 1) % dhikrList.length;
            dhikrEl.textContent = dhikrList[dhikrIndex];
        }
        updateStorage();
        countEl.textContent = count;
    }
});

function resetCounter() {
    count = 0;
    updateStorage();
    countEl.textContent = count;
}

function toggleLock() {
    locked = !locked;
    alert(locked ? "✅ تم قفل العداد" : "🔓 تم فتح العداد");
}

function changeDhikr() {
    dhikrIndex = (dhikrIndex + 1) % dhikrList.length;
    dhikrEl.textContent = dhikrList[dhikrIndex];
    count = 0;
    updateStorage();
    countEl.textContent = count;
}

function updateStorage() {
    localStorage.setItem('count', count);
    localStorage.setItem('dhikrIndex', dhikrIndex);
}