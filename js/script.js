// ★忘れずに！ js/config.js に APIキーを設定する

// APIキーの情報を読み込む
import { GEMINI_API_KEY } from './config.js';
// @google/genai ライブラリを読み込む
import { GoogleGenAI } from 'https://cdn.jsdelivr.net/npm/@google/genai';

// @google/genai ライブラリを初期化
const genAI = new GoogleGenAI({ apiKey: GEMINI_API_KEY });

// Gemini API呼び出し関数
function callGeminiAPI(message) {
    $('#response').html('変換中...');

    // AIへの命令（プロンプト）を作成
    const prompt = `
        以下の文章を、コテコテの京都弁に変換してください。
        解説や挨拶は一切不要です。変換後の文章のみを出力してください。

        文章：${message}
    `;

    // @google/genai ライブラリを使用して Gemini API を呼び出す
    genAI.models
        .generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
        })
        .then(function (response) {
            const aiResponse = response.text; // AIの回答を取得
            $('#response').html(aiResponse); // AIの回答を表示

            const utter = new SpeechSynthesisUtterance(aiResponse);
            utter.lang = 'ja-JP';
    
            utter.pitch = 1.0;
            utter.rate = 1.0;

        speechSynthesis.speak(utter);
        });
}

// メッセージ送信
$('#send').on('click', function () {
    const userMessage = $('#user-input').val(); // ユーザーメッセージを取得
    if (!userMessage) return; // ユーザーメッセージが空の場合は処理を終了

    $('#user-input').val(''); // ユーザーメッセージをクリア

    // ★ Gemini API を実行する関数 callGeminiAPI を呼び出す
    callGeminiAPI(userMessage);
});
