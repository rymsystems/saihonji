"use client";

// お問い合わせフォーム（Googleフォームの埋め込み）
// 埋め込みURL・サイズ（width=100% / height=977）は既存 contact.html のまま変更しない。
export default function ContactForm() {
  return (
    <div className="w-full">
      <iframe
        src="https://docs.google.com/forms/d/e/1FAIpQLSdWTIwbJLsSI3IyKtdsJED4CmDbuc-Csyak18Y-Pm2c5QYq6A/viewform?embedded=true"
        width="100%"
        height={977}
        frameBorder={0}
        marginHeight={0}
        marginWidth={0}
        title="お問い合わせフォーム"
        className="w-full"
      >
        読み込んでいます…
      </iframe>
    </div>
  );
}
