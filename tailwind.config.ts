import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      screens: {
        // 既存サイトのメニュー切替ブレイクポイント（900px）
        nav: "900px",
      },
      colors: {
        // 既存 style.css のテーマカラーをそのまま踏襲
        primary: "#404e5a", // ヘッダー・フッターの背景色
        secondary: "#626f78", // bg1 セクションの背景色
        "primary-text": "#e6e7e8", // 上記背景色上の文字色
        body: "#696a6a", // 本文の文字色
        "body-bg": "#fefefe", // 全体の背景色
      },
      fontFamily: {
        // 既存サイトと同じ丸ゴシック系フォントスタック
        sans: [
          '"ヒラギノ丸ゴ Pro"',
          '"Hiragino Maru Gothic Pro"',
          '"メイリオ"',
          "Meiryo",
          "Osaka",
          '"ＭＳ Ｐゴシック"',
          '"MS PGothic"',
          "sans-serif",
        ],
      },
      maxWidth: {
        container: "1800px",
      },
      keyframes: {
        // スライドショーの緩やかなズーム（vegas の kenburns 相当）
        kenburns: {
          "0%": { transform: "scale(1)" },
          "100%": { transform: "scale(1.15)" },
        },
      },
      animation: {
        // linear で等速ズームさせ、表示時間(6s)＋クロスフェード(2s)の
        // 8s いっぱいまで動かし続ける。これにより切替直前に静止せず、
        // ズームインの終盤とフェードアウトが重なって進む。
        kenburns: "kenburns 8s linear both",
      },
    },
  },
  plugins: [],
};

export default config;
