"use client";

// お問い合わせフォーム（自前フォーム → /api/contact で Resend 送信）
// 仕様：docs/contact-form-spec.md
import { useState } from "react";

type FormData = {
  name: string;
  email: string;
  phone: string;
  message: string;
  website: string; // ボット対策の隠し欄
};

type FormErrors = Partial<Record<keyof FormData, string>>;

const INPUT_ERROR_MESSAGE = "入力内容をご確認ください。";
const SEND_FAILED_MESSAGE =
  "送信に失敗しました。お手数ですが、お電話（0125-65-5581）にてご連絡ください。";
const THANKS_MESSAGE =
  "お問い合わせありがとうございます。内容を確認の上、ご連絡いたします。";

export default function ContactForm() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    message: "",
    website: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const validate = (): boolean => {
    const newErrors: FormErrors = {};
    if (!formData.name.trim()) newErrors.name = "お名前を入力してください";
    if (!formData.email.trim()) {
      newErrors.email = "メールアドレスを入力してください";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      newErrors.email = "有効なメールアドレスを入力してください";
    }
    if (formData.phone && !/^[0-9+\-() ]*$/.test(formData.phone.trim())) {
      newErrors.phone = "有効な電話番号を入力してください";
    }
    if (!formData.message.trim()) {
      newErrors.message = "お問い合わせ内容を入力してください";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setSubmitError("");
    if (!validate()) return;
    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        setSubmitted(true);
      } else if (res.status === 400) {
        setSubmitError(INPUT_ERROR_MESSAGE);
      } else {
        setSubmitError(SEND_FAILED_MESSAGE);
      }
    } catch {
      setSubmitError(SEND_FAILED_MESSAGE);
    } finally {
      setSubmitting(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormData]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  // 入力欄：横幅いっぱい。文字はスマホで約19px／PCで16px（iPhoneで勝手に拡大されない大きさ）
  const inputClass =
    "block w-full border border-[#c9cbcc] bg-white px-[0.8em] py-[0.6em] text-[0.85rem] nav:text-base leading-normal text-body rounded focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary";
  const labelClass = "block mb-[0.3em] text-[0.85rem] nav:text-base";
  const errorClass = "mt-[0.3em] text-[0.75rem] nav:text-sm text-[#c0392b]";
  const requiredMark = (
    <span className="ml-[0.5em] text-[0.7rem] nav:text-xs text-[#c0392b]">
      必須
    </span>
  );

  if (submitted) {
    return (
      <div className="mx-auto mt-[2em] max-w-2xl border border-[#dcdcdc] bg-white px-[1.5em] py-[2em] text-center">
        <p role="status">{THANKS_MESSAGE}</p>
      </div>
    );
  }

  return (
    <div className="mx-auto mt-[2em] max-w-2xl">
      <form onSubmit={handleSubmit} noValidate>
        {/* ボット対策の隠し欄（人には見えない） */}
        <div aria-hidden="true" style={{ display: "none" }}>
          <label>
            website
            <input
              type="text"
              name="website"
              value={formData.website}
              onChange={handleChange}
              tabIndex={-1}
              autoComplete="off"
            />
          </label>
        </div>

        <div className="mb-[1.2em]">
          <label htmlFor="contact-name" className={labelClass}>
            お名前{requiredMark}
          </label>
          <input
            id="contact-name"
            type="text"
            name="name"
            autoComplete="name"
            value={formData.name}
            onChange={handleChange}
            className={inputClass}
            placeholder="山田 太郎"
            aria-invalid={!!errors.name}
          />
          {errors.name && <p className={errorClass}>{errors.name}</p>}
        </div>

        <div className="mb-[1.2em]">
          <label htmlFor="contact-email" className={labelClass}>
            メールアドレス{requiredMark}
          </label>
          <input
            id="contact-email"
            type="email"
            name="email"
            autoComplete="email"
            inputMode="email"
            value={formData.email}
            onChange={handleChange}
            className={inputClass}
            placeholder="example@email.com"
            aria-invalid={!!errors.email}
          />
          {errors.email && <p className={errorClass}>{errors.email}</p>}
        </div>

        <div className="mb-[1.2em]">
          <label htmlFor="contact-phone" className={labelClass}>
            電話番号
            <span className="ml-[0.5em] text-[0.7rem] nav:text-xs opacity-70">
              任意
            </span>
          </label>
          <input
            id="contact-phone"
            type="tel"
            name="phone"
            autoComplete="tel"
            value={formData.phone}
            onChange={handleChange}
            className={inputClass}
            placeholder="0125-00-0000"
            aria-invalid={!!errors.phone}
          />
          {errors.phone && <p className={errorClass}>{errors.phone}</p>}
        </div>

        <div className="mb-[1.5em]">
          <label htmlFor="contact-message" className={labelClass}>
            お問い合わせ内容{requiredMark}
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={6}
            value={formData.message}
            onChange={handleChange}
            className={inputClass}
            placeholder="ご質問・ご相談をご記入ください"
            aria-invalid={!!errors.message}
          />
          {errors.message && <p className={errorClass}>{errors.message}</p>}
        </div>

        {submitError && (
          <p className={`${errorClass} mb-[1em]`} role="alert">
            {submitError}
          </p>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="block w-full bg-primary py-[0.8em] text-[0.85rem] nav:text-base tracking-[0.1em] text-primary-text rounded transition-opacity hover:opacity-80 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {submitting ? "送信中..." : "送信する"}
        </button>
      </form>
    </div>
  );
}
