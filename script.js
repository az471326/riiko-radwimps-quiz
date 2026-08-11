const questions = [
    {
        text: "「頭きたよ　頭悪いけど」",
        answer: "radwimps",
　　　　song: "'I'Novel"
    },
    {
        text: "「これで死んだら骨拾ってね」",
        answer: "rikko",
        imageWrong: "rikko01.png",
        imageCorrect:"rikko06.png"
    },
    {
        text: "「あー言えばこー言うやつぁもう知ったこっちゃないからいいや」",
        answer: "radwimps",
        song:"AADAAKOODAA"
    },
    {
        text: "「0点も大歓迎よ」",
        answer: "radwimps",
        song:"パーフェクトベイビー"
    },
    {
        text: "「0点じゃないだけまだいいよ」",
        answer: "rikko",
        imageWrong:"rikko02.png",
        imageCorrect:"rikko07.png"
    },
    {
        text: "「だからーあれよあれSEXよ」",
        answer: "rikko",
        imageWrong: "rikko03.png",
        imageCorrect:"rikko09.png"
    },
    {
        text: "「さぁ来世のおいらに期待大」",
        answer: "radwimps",
        song:"おしゃかしゃま"
    },
    {
        text: "「好きって言ってください　ほい好き」",
        answer: "rikko",
        imageWrong: "rikko04.png",
        imageCorrect:"rikko08.png"
    },
    {
        text: "「こいつブッダかと思ったくらい」",
        answer: "rikko",
        imageWrong: "rikko05.png",
        imageCorrect:"rikko10.png"
    },
    {
        text: "「就職試験の合格通知　面白い人間の不合格通知」",
        answer: "radwimps",
        song:"会心の一撃"
    }
];

let questionOrder = [];
let currentQuestion = 0;
let score = 0;
let answered = false;


// 問題をランダムにする
function shuffleQuestions() {
    questionOrder = [];

    for (let i = 0; i < questions.length; i++) {
        questionOrder.push(i);
    }

    for (let i = questionOrder.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));

        [questionOrder[i], questionOrder[j]] =
            [questionOrder[j], questionOrder[i]];
    }
}


// 問題を表示する
function showQuestion() {

    const question =
        questions[questionOrder[currentQuestion]];

    document.getElementById("questionTitle").textContent =
        "このセリフはどっち？";

    document.getElementById("question").textContent =
        question.text;

    document.getElementById("questionNumber").textContent =
        "第" + (currentQuestion + 1) +
        "問 / " + questions.length + "問";

    document.getElementById("result").textContent = "";

    document.getElementById("extra").innerHTML = "";

    document.getElementById("nextButton").disabled = true;

    answered = false;
}


// 回答する
function answer(choice) {

    if (answered) {
        return;
    }

    answered = true;

    const question =
        questions[questionOrder[currentQuestion]];


    // 正解・不正解
    if (choice === question.answer) {

        document.getElementById("result").textContent =
            "🎉 正解！";

        score++;

        document.getElementById("score").textContent =
            "正解数：" + score +
            " / " + questions.length;

    } else {

        document.getElementById("result").textContent =
            "❌ 不正解！";
    }


    // RADWIMPSの場合
    if (question.answer === "radwimps") {

        document.getElementById("extra").textContent =
            "曲名：" + question.song;
    }


    // りっこ28の場合
    else if (question.answer === "rikko") {

        let imageFile;

        if (choice === "rikko") {
            imageFile = question.imageCorrect;
        } else {
            imageFile = question.imageWrong;
        }

        document.getElementById("extra").innerHTML =
            '<img src="images/' +
            imageFile +
            '" width="300">';
    }


    document.getElementById("nextButton").disabled = false;
}


// 次の問題
function nextQuestion() {

    currentQuestion++;

    if (currentQuestion >= questions.length) {

        document.getElementById("question").textContent =
            "ゲーム終了！";

        document.getElementById("result").textContent =
            "あなたの結果は " +
            score +
            " / " +
            questions.length +
            " 問正解！";

        document.getElementById("questionNumber").textContent =
            "ゲーム終了";

        document.getElementById("nextButton").style.display =
            "none";

        return;
    }

    showQuestion();
}


// ゲーム開始
shuffleQuestions();
showQuestion();