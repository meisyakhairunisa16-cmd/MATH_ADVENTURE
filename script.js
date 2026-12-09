// DATA HADIAH MET ADVENTURE
let totalCoins = Number(localStorage.getItem("metAdventureCoins")) || 0;
let totalStars = Number(localStorage.getItem("metAdventureStars")) || 0;
const worlds = [
    {
        name: "🌳 Algebra Forest",
        description: "Petualangan Bentuk Aljabar",
        questions: [
            {
                question: "Sederhanakan 3x + 5x - 2x!",
                options: ["A. 5x", "B. 6x", "C. 8x", "D. 10x"],
                answer: 1,
                explanation: "3x + 5x - 2x = (3 + 5 - 2)x = 6x."
            }
        ]
    },
    {
        name: "🏰 Number Castle",
        description: "Petualangan Pola Bilangan",
        questions: [
            {
                question: "Perhatikan pola 2, 4, 6, 8, ... Angka berikutnya adalah?",
                options: ["A. 9", "B. 10", "C. 12", "D. 14"],
                answer: 1,
                explanation: "Pola bertambah 2 setiap langkah. Jadi angka berikutnya adalah 10."
            }
        ]
    },
    {
        name: "🏝️ Sequence Island",
        description: "Petualangan Barisan dan Deret Aritmetika",
        questions: [
            {
                question: "Diketahui barisan 2, 5, 8, 11, ... Berapakah bedanya?",
                options: ["A. 2", "B. 3", "C. 4", "D. 5"],
                answer: 1,
                explanation: "Beda diperoleh dari 5 - 2 = 3."
            },
            {
                question: "Diketahui deret 2 + 5 + 8 + 11. Berapakah jumlah empat suku pertama?",
                options: ["A. 24", "B. 25", "C. 26", "D. 27"],
                answer: 2,
                explanation: "Jumlahnya adalah 2 + 5 + 8 + 11 = 26."
            },
            {
                question: "Diketahui deret aritmetika dengan suku pertama 3 dan beda 2. Berapakah jumlah 5 suku pertama?",
                options: ["A. 25", "B. 30", "C. 35", "D. 40"],
                answer: 1,
                explanation: "Lima sukunya adalah 3, 5, 7, 9, 11. Jumlahnya 35. Jawaban yang benar adalah C."
            },
            {
                question: "Rina menabung Rp2.000 pada hari pertama. Setiap hari jumlah tabungannya bertambah Rp1.000. Berapa total uang yang ditabung selama 4 hari?",
                options: [
                    "A. Rp8.000",
                    "B. Rp10.000",
                    "C. Rp12.000",
                    "D. Rp14.000"
                ],
                answer: 2,
                explanation: "Tabungan per hari: Rp2.000, Rp3.000, Rp4.000, Rp5.000. Totalnya Rp14.000. Jawaban yang benar adalah D."
            }
        ]
    },
    {
        name: "📐 Geometry Land",
        description: "Petualangan Geometri",
        questions: [
            {
                question: "Rumus luas persegi adalah?",
                options: ["A. sisi × sisi", "B. 4 × sisi", "C. panjang × lebar", "D. 2 × sisi"],
                answer: 0,
                explanation: "Luas persegi diperoleh dari sisi dikalikan sisi."
            }
        ]
    },
    {
        name: "🌆 Function City",
        description: "Petualangan Relasi dan Fungsi",
        questions: [
            {
                question: "Jika f(x) = 2x + 1, berapakah f(3)?",
                options: ["A. 5", "B. 6", "C. 7", "D. 8"],
                answer: 2,
                explanation: "f(3) = 2(3) + 1 = 7."
            }
        ]
    },
    {
        name: "🔍 Data Mystery",
        description: "Petualangan Statistika",
        questions: [
            {
                question: "Rata-rata dari 4, 6, dan 8 adalah?",
                options: ["A. 5", "B. 6", "C. 7", "D. 8"],
                answer: 1,
                explanation: "(4 + 6 + 8) ÷ 3 = 6."
            }
        ]
    }
];

const home = document.getElementById("home");
const worldsSection = document.getElementById("worlds");
const gameSection = document.getElementById("game");
const worldList = document.getElementById("worldList");
const questionText = document.getElementById("question");
const answerOptions = document.getElementById("answerOptions");
const feedback = document.getElementById("feedback");
const levelTitle = document.getElementById("levelTitle");
const nextButton = document.getElementById("nextButton");

let currentWorld;
let currentQuestion = 0;
let score = 0;
let answered = false;

const scoreDisplay = document.createElement("p");
scoreDisplay.id = "scoreDisplay";
gameSection.insertBefore(scoreDisplay, questionText);

// Karakter pemandu MET ADVENTURE
const guide = document.createElement("div");
guide.className = "guide-character";

guide.innerHTML = `
    <div class="guide-avatar">🧙‍♂️</div>
    <div class="guide-message">
        <h3>Halo, Petualang!</h3>
        <p>Aku Mety, pemandu petualanganmu.
        Pilih dunia dan mari taklukkan tantangan matematika!</p>
    </div>
`;

worldsSection.insertBefore(guide, worldList);

document.getElementById("startButton").addEventListener("click", () => {
    home.hidden = true;
    worldsSection.hidden = false;
    gameSection.hidden = true;
    showWorlds();
});

function showWorlds() {
    worldList.innerHTML = "";

    worlds.forEach((world, index) => {
        const card = document.createElement("div");
        card.className = "world-card";

        const title = document.createElement("h3");
        title.textContent = world.name;

        const description = document.createElement("p");
        description.textContent = world.description;

        const button = document.createElement("button");
        button.textContent = "Masuk Dunia";
        button.addEventListener("click", () => startWorld(index));

        card.append(title, description, button);
        worldList.appendChild(card);
    });
}


function startWorld(index) {
    if (index === 2) {
        worldsSection.hidden = true;
        gameSection.hidden = true;
        document.getElementById("sequenceLevels").hidden = false;
        showSequenceLevels();
        return;
    }

    currentWorld = worlds[index];
    currentQuestion = 0;
    score = 0;

    worldsSection.hidden = true;
    gameSection.hidden = false;

    levelTitle.textContent = currentWorld.name;
    showQuestion();
}

const sequenceChallenges = [
    "🌱 LEVEL 1 — Gerbang Pola",
    "🌉 LEVEL 2 — Jembatan Deret",
    "💎 LEVEL 3 — Gua Harta",
    "👑 BOSS CHALLENGE — Raja Deret"
];


function showSequenceLevels() {
    const levelList = document.getElementById("levelList");
    levelList.innerHTML = "";

    sequenceChallenges.forEach((level, index) => {
        const card = document.createElement("div");
        card.className = "world-card";

        const title = document.createElement("h3");
        title.textContent = level;

        const button = document.createElement("button");
        button.textContent = "Masuk Level";

        button.addEventListener("click", () => {
            startSequenceLevel(index);
        });

        card.append(title, button);
        levelList.appendChild(card);
    });
}

function startSequenceLevel(index) {
    const levels = [
        {
            name: "🌱 LEVEL 1 — Gerbang Pola",
            questions: [
                {
                    question: "Apa yang dimaksud dengan barisan aritmetika?",
                    options: [
                        "A. Barisan dengan selisih antarsuku tetap",
                        "B. Barisan dengan hasil kali tetap",
                        "C. Barisan dengan angka acak",
                        "D. Barisan dengan jumlah selalu sama"
                    ],
                    answer: 0,
                    explanation: "Barisan aritmetika memiliki selisih tetap antara dua suku berurutan."
                },
                {
                    question: "Barisan 3, 6, 9, 12, ... memiliki beda berapa?",
                    options: ["A. 2", "B. 3", "C. 4", "D. 5"],
                    answer: 1,
                    explanation: "Beda = 6 - 3 = 3."
                },
                {
                    question: "Penjumlahan suku-suku barisan aritmetika disebut ...",
                    options: [
                        "A. Deret aritmetika",
                        "B. Barisan geometri",
                        "C. Persamaan linear",
                        "D. Pola persegi"
                    ],
                    answer: 0,
                    explanation: "Deret aritmetika adalah penjumlahan suku-suku barisan aritmetika."
                },
                {
                    question: "Suku pertama 5 dan beda 4. Berapakah suku keempat?",
                    options: ["A. 13", "B. 17", "C. 20", "D. 21"],
                    answer: 1,
                    explanation: "5, 9, 13, 17. Jadi suku keempat adalah 17."
                },
                {
                    question: "Barisan 2, 5, 8, 11, ... suku kelimanya adalah ...",
                    options: ["A. 11", "B. 12", "C. 13", "D. 14"],
                    answer: 3,
                    explanation: "Setiap suku bertambah 3. Suku kelima adalah 14."
                }
            ]
        },
        {
            name: "🌉 LEVEL 2 — Jembatan Deret",
            questions: [
                {
                    question: "Hitung jumlah 3 + 5 + 7 + 9!",
                    options: ["A. 22", "B. 24", "C. 26", "D. 28"],
                    answer: 1,
                    explanation: "3 + 5 + 7 + 9 = 24."
                },
                {
                    question: "Jumlah 5 suku pertama dari 2 + 4 + 6 + 8 + ... adalah ...",
                    options: ["A. 20", "B. 25", "C. 30", "D. 35"],
                    answer: 2,
                    explanation: "2 + 4 + 6 + 8 + 10 = 30."
                },
                {
                    question: "Deret 1 + 3 + 5 + 7 memiliki jumlah ...",
                    options: ["A. 14", "B. 15", "C. 16", "D. 17"],
                    answer: 2,
                    explanation: "1 + 3 + 5 + 7 = 16."
                },
                {
                    question: "Diketahui deret 4 + 7 + 10 + 13. Jumlah seluruh sukunya adalah ...",
                    options: ["A. 30", "B. 32", "C. 34", "D. 36"],
                    answer: 2,
                    explanation: "4 + 7 + 10 + 13 = 34."
                },
                {
                    question: "Jika suatu deret memiliki suku 6, 9, 12, 15, berapakah jumlahnya?",
                    options: ["A. 40", "B. 42", "C. 44", "D. 46"],
                    answer: 1,
                   explanation: "6 + 9 + 12 + 15 = 42."
                }
            ]
        },
        {
            name: "💎 LEVEL 3 — Gua Harta",
            questions: [
                {
                    question: "Rumus jumlah n suku pertama deret aritmetika adalah ...",
                    options: [
                        "A. Sn = n/2 (a + Un)",
                        "B. Sn = a + (n - 1)b",
                        "C. Sn = n × b",
                        "D. Sn = a × n"
                    ],
                    answer: 0,
                    explanation: "Rumus jumlah n suku pertama adalah Sn = n/2 (a + Un)."
                },
                {
                    question: "Dalam rumus Sn = n/2 (a + Un), huruf n menyatakan ...",
                    options: [
                        "A. Beda",
                        "B. Suku pertama",
                        "C. Banyak suku",
                        "D. Jumlah beda"
                    ],
                    answer: 2,
                    explanation: "n menyatakan banyaknya suku yang dijumlahkan."
                },
                {
                    question: "Diketahui deret 2 + 5 + 8 + 11. Berapakah jumlahnya?",
                    options: ["A. 24", "B. 25", "C. 26", "D. 27"],
                    answer: 2,
                    explanation: "2 + 5 + 8 + 11 = 26."
                },
                {
                    question: "Deret memiliki a = 4, beda = 2, dan 5 suku. Jumlahnya adalah ...",
                    options: ["A. 30", "B. 35", "C. 40", "D. 45"],
                    answer: 2,
                    explanation: "4 + 6 + 8 + 10 + 12 = 40."
                },
                {
                    question: "Diketahui a = 3, beda = 4, dan n = 6. Jumlah 6 suku pertama adalah ...",
                    options: ["A. 68", "B. 72", "C. 75", "D. 78"],
                    answer: 3,
                    explanation: "S6 = 6/2 × (2(3) + 5(4)) = 78."
                }
            ]
        },
        {
            name: "👑 BOSS CHALLENGE — Raja Deret",
            questions: [
                {
                    question: "Diketahui deret 5 + 8 + 11 + 14 + ... Berapakah jumlah 10 suku pertama?",
                    options: ["A. 175", "B. 180", "C. 185", "D. 190"],
                    answer: 2,
                    explanation: "S10 = 10/2 × (2(5) + 9(3)) = 185."
                },
                {
                    question: "Sebuah gedung memiliki 5 baris kursi. Baris pertama berisi 10 kursi. Setiap baris berikutnya bertambah 3 kursi. Berapa jumlah seluruh kursi?",
                    options: ["A. 75", "B. 80", "C. 85", "D. 90"],
                    answer: 1,
                    explanation: "10 + 13 + 16 + 19 + 22 = 80 kursi."
                },
                {
                    question: "Diketahui a = 7, b = 2, dan n = 8. Berapakah jumlah 8 suku pertama?",
                    options: ["A. 104", "B. 112", "C. 120", "D. 128"],
                    answer: 1,
                    explanation: "S8 = 8/2 × (2(7) + 7(2)) = 112."
                },
                {
                    question: "Deret 4 + 9 + 14 + 19 + 24 memiliki jumlah ...",
                    options: ["A. 65", "B. 70", "C. 75", "D. 80"],
                    answer: 1,
                    explanation: "4 + 9 + 14 + 19 + 24 = 70."
                },
                {
                    question: "Jumlah 6 suku pertama suatu deret adalah 81. Jika a = 6, berapakah suku keenamnya?",
                    options: ["A. 19", "B. 20", "C. 21", "D. 22"],
                    answer: 2,
                    explanation: "81 = 3(6 + U6), sehingga U6 = 21."
                }
            ]
        }
    ];


    if (!levels[index]) {
        alert("Level ini belum tersedia.");
        return;
    }

    currentWorld = {
        name: levels[index].name,
        isSequenceLevel: true,
        questions: levels[index].questions
    };

    currentQuestion = 0;
    score = 0;

    document.getElementById("sequenceLevels").hidden = true;
    gameSection.hidden = false;

    levelTitle.textContent = currentWorld.name;
    showQuestion();
}

function showSequenceLevels() {
    const levelList = document.getElementById("levelList");
    levelList.innerHTML = "";

    sequenceChallenges.forEach((level, index) => {
        const card = document.createElement("div");
        card.className = "world-card";

        const title = document.createElement("h3");
        title.textContent = level;

        const button = document.createElement("button");
        button.textContent = "Masuk Level";

        button.addEventListener("click", () => {
    startSequenceLevel(index);
});

        card.append(title, button);
        levelList.appendChild(card);
    });
}

document.getElementById("backToWorlds").addEventListener("click", () => {
    document.getElementById("sequenceLevels").hidden = true;
    worldsSection.hidden = false;
});


function showQuestion() {
    answered = false;

    const question = currentWorld.questions[currentQuestion];

    scoreDisplay.textContent =
        `Soal ${currentQuestion + 1} dari ${currentWorld.questions.length} | Skor: ${score}`;

    questionText.textContent = question.question;
    answerOptions.innerHTML = "";
    feedback.textContent = "";
    nextButton.hidden = true;

    question.options.forEach((option, index) => {
        const button = document.createElement("button");
        button.className = "answer-button";
        button.textContent = option;

        button.addEventListener("click", () => {
            checkAnswer(index);
        });

        answerOptions.appendChild(button);
    });
}

function checkAnswer(selectedIndex) {
    if (answered) return;
    answered = true;

    const question = currentWorld.questions[currentQuestion];
    const buttons = answerOptions.querySelectorAll("button");

    buttons.forEach(button => {
        button.disabled = true;
    });

    if (selectedIndex === question.answer) {
        score += 10;
        feedback.textContent = "🎉 Benar! Hebat! +10 poin";
    } else {
        feedback.textContent =
            "Belum tepat. " + question.explanation;
    }

    if (selectedIndex === question.answer) {
        feedback.textContent += " " + question.explanation;
    }

    nextButton.hidden = false;
    nextButton.textContent =
        currentQuestion === currentWorld.questions.length - 1
            ? "Selesaikan Petualangan"
            : "Soal Berikutnya";
}

nextButton.addEventListener("click", () => {
    if (currentQuestion < currentWorld.questions.length - 1) {
        currentQuestion++;
        showQuestion();
    } else {
        showResult();
    }
});

function showResult() {
    levelTitle.textContent = "🏆 Petualangan Selesai!";
    questionText.textContent =
        `Kamu menyelesaikan ${currentWorld.name}. Skor akhir: ${score} poin!`;

    scoreDisplay.textContent = "Hasil Petualanganmu";
    answerOptions.innerHTML = "";
    feedback.textContent = "Terus berlatih dan jelajahi dunia lainnya!";

// SISTEM HADIAH PETUALANGAN
const rewardPanel = document.createElement("div");
rewardPanel.className = "reward-panel";

const earnedCoins = Math.floor(score / 10);
const earnedStars = score >= 40 ? 3 : score >= 20 ? 2 : 1;
// Simpan hadiah siswa
totalCoins += earnedCoins;
totalStars += earnedStars;

localStorage.setItem("metAdventureCoins", totalCoins);
localStorage.setItem("metAdventureStars", totalStars);
let titleReward = "🌱 Petualang Pemula";

if (score >= 40) {
    titleReward = "👑 Master Matematika";
} else if (score >= 30) {
    titleReward = "🏆 Petualang Hebat";
}

rewardPanel.innerHTML = `
    <h2>🎉 HADIAH PETUALANGAN!</h2>
    <div class="reward-stars">${"⭐".repeat(earnedStars)}</div>
    <h3>🪙 ${earnedCoins} Koin diperoleh!</h3>
    <p>Gelar: <strong>${titleReward}</strong></p>
    <p>💰 Total Koin: ${totalCoins}</p>
<p>⭐ Total Bintang: ${totalStars}</p>
`;

const oldReward = document.querySelector(".reward-panel");
if (oldReward) oldReward.remove();

gameSection.appendChild(rewardPanel);

    nextButton.hidden = false;
    nextButton.textContent = "Kembali ke Peta";

    nextButton.onclick = () => {
    nextButton.onclick = null;
    gameSection.hidden = true;

    if (currentWorld.isSequenceLevel) {
        document.getElementById("sequenceLevels").hidden = false;
        showSequenceLevels();
    } else {
        worldsSection.hidden = false;
        showWorlds();
    }
        };
}

// ===== KONEKSI METY AI =====

async function askMety() {
  const input = document.getElementById("mety-question");
  const messages = document.getElementById("mety-messages");

  const question = input.value.trim();

  if (!question) {
    return;
  }

  messages.innerHTML +=
    `<p><b>Kamu:</b> ${question.replace(/</g, "&lt;").replace(/>/g, "&gt;")}</p>`;

  input.value = "";

  const loading = document.createElement("p");
  loading.textContent = "Mety sedang berpikir...";
  messages.appendChild(loading);

  try {
    const response = await fetch(
      "https://snowy-disk-1a6c.meisyakhairunisa16.workers.dev/",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          question: question
        })
      }
    );

    const data = await response.json();

    loading.textContent = "Mety: " + data.answer;
  } catch (error) {
    loading.textContent =
      "Mety: Maaf, koneksiku sedang bermasalah. Coba lagi, ya!";
  }

  messages.scrollTop = messages.scrollHeight;
}

// Bisa mengirim pertanyaan dengan tombol Enter
document.addEventListener("DOMContentLoaded", function () {
  const input = document.getElementById("mety-question");

  if (input) {
    input.addEventListener("keydown", function (event) {
      if (event.key === "Enter") {
        askMety();
      }
    });
  }
});

function toggleMety() {
  const character = document.getElementById("mety-character");
  const chat = document.getElementById("mety-chat");

  if (chat.style.display === "none") {
    chat.style.display = "block";
    character.style.display = "none";
  } else {
    chat.style.display = "none";
    character.style.display = "block";
  }
}
