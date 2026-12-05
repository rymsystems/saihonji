// お問い合わせフォームのサーバー側処理（入力チェック・メール文面づくり・送信の流れ）
// 仕様：docs/contact-form-spec.md
// 実際のメール送信は外から渡す（route.ts で Resend を渡す／テストでは偽物を渡す）

export type ContactInput = {
  name: string;
  email: string;
  phone: string;
  message: string;
};

export type EmailMessage = {
  from: string;
  to: string;
  replyTo: string;
  subject: string;
  text: string;
};

/** メールを1通送る。失敗時は例外を投げるか { ok: false } を返す */
export type SendEmail = (
  message: EmailMessage
) => Promise<{ ok: true } | { ok: false; errorType: string }>;

export type ContactConfig = {
  toEmail: string;
  fromEmail: string;
};

export const REQUIRED_ENV_VARS = [
  "RESEND_API_KEY",
  "CONTACT_TO_EMAIL",
  "CONTACT_FROM_EMAIL",
] as const;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^[0-9+\-() ]*$/;

/** 文字数（絵文字なども1文字として数える） */
const charLength = (s: string) => Array.from(s).length;

export type ValidationResult =
  | { kind: "ok"; data: ContactInput }
  | { kind: "bot" }
  | { kind: "invalid" };

/** 受け取ったデータの入力チェック（仕様 4-1） */
export function validateContact(body: unknown): ValidationResult {
  if (typeof body !== "object" || body === null || Array.isArray(body)) {
    return { kind: "invalid" };
  }
  const b = body as Record<string, unknown>;

  // 隠し欄に何か入っていたらボットとみなす（見かけ上は成功を返す）
  if (b.website !== undefined && b.website !== null && b.website !== "") {
    return { kind: "bot" };
  }

  const { name, email, phone, message } = b;
  if (typeof name !== "string" || typeof email !== "string") {
    return { kind: "invalid" };
  }
  if (typeof message !== "string") return { kind: "invalid" };
  if (phone !== undefined && phone !== null && typeof phone !== "string") {
    return { kind: "invalid" };
  }

  const data: ContactInput = {
    name: name.trim(),
    email: email.trim(),
    phone: typeof phone === "string" ? phone.trim() : "",
    message: message.trim(),
  };

  if (charLength(data.name) < 1 || charLength(data.name) > 100) {
    return { kind: "invalid" };
  }
  if (charLength(data.email) > 254 || !EMAIL_PATTERN.test(data.email)) {
    return { kind: "invalid" };
  }
  if (charLength(data.phone) > 30 || !PHONE_PATTERN.test(data.phone)) {
    return { kind: "invalid" };
  }
  if (charLength(data.message) < 1 || charLength(data.message) > 5000) {
    return { kind: "invalid" };
  }

  return { kind: "ok", data };
}

/** 日本時間で YYYY/MM/DD HH:mm */
export function formatJst(date: Date): string {
  const parts = new Intl.DateTimeFormat("ja-JP", {
    timeZone: "Asia/Tokyo",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).formatToParts(date);
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  const hour = get("hour") === "24" ? "00" : get("hour");
  return `${get("year")}/${get("month")}/${get("day")} ${hour}:${get("minute")}`;
}

/** 件名に改行が入らないようにする */
const singleLine = (s: string) => s.replace(/[\r\n]+/g, " ");

const phoneText = (phone: string) => (phone ? phone : "（未入力）");

/** 寺院宛て通知メール（仕様 4-2） */
export function buildAdminEmail(
  input: ContactInput,
  config: ContactConfig,
  receivedAt: Date
): EmailMessage {
  const text = `西本寺ホームページのお問い合わせフォームから、以下の内容が届きました。
このメールに返信すると、お問い合わせされた方へ届きます。

■ お名前
${input.name}

■ メールアドレス
${input.email}

■ 電話番号
${phoneText(input.phone)}

■ お問い合わせ内容
${input.message}

---
受信日時：${formatJst(receivedAt)}
`;
  return {
    from: config.fromEmail,
    to: config.toEmail,
    replyTo: input.email,
    subject: `【西本寺】ホームページからのお問い合わせ：${singleLine(input.name)} 様`,
    text,
  };
}

/** お客様宛て自動返信メール（仕様 4-3） */
export function buildAutoReplyEmail(
  input: ContactInput,
  config: ContactConfig
): EmailMessage {
  const text = `${input.name} 様

このたびは西本寺へお問い合わせいただき、ありがとうございます。
以下の内容でお問い合わせを受け付けました。
内容を確認の上、ご連絡いたします。今しばらくお待ちください。

※本メールは送信専用アドレスから自動でお送りしています。

――――――――――――――――
■ お名前
${input.name}

■ メールアドレス
${input.email}

■ 電話番号
${phoneText(input.phone)}

■ お問い合わせ内容
${input.message}
――――――――――――――――

内懐山 西本寺
北海道空知郡奈井江町
TEL 0125-65-5581
`;
  return {
    from: config.fromEmail,
    to: input.email,
    replyTo: config.toEmail,
    subject: "【西本寺】お問い合わせを受け付けました",
    text,
  };
}

const json = (body: unknown, status = 200) => Response.json(body, { status });

const errorTypeOf = (err: unknown) =>
  err instanceof Error ? err.name : typeof err;

async function trySend(
  send: SendEmail,
  message: EmailMessage
): Promise<{ ok: true } | { ok: false; errorType: string }> {
  try {
    return await send(message);
  } catch (err) {
    return { ok: false, errorType: errorTypeOf(err) };
  }
}

export type HandleContactDeps = {
  env: Record<string, string | undefined>;
  /** 環境変数がそろっているときだけ呼ばれ、送信関数を返す */
  createSender: (apiKey: string) => SendEmail;
  now?: () => Date;
  logError?: (...args: unknown[]) => void;
};

/** POST /api/contact の本体 */
export async function handleContact(
  request: Request,
  deps: HandleContactDeps
): Promise<Response> {
  const logError = deps.logError ?? console.error;

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return json({ success: false, error: "invalid_input" }, 400);
  }

  const result = validateContact(body);
  if (result.kind === "bot") {
    return json({ success: true });
  }
  if (result.kind === "invalid") {
    return json({ success: false, error: "invalid_input" }, 400);
  }

  const missing = REQUIRED_ENV_VARS.filter((key) => !deps.env[key]);
  if (missing.length > 0) {
    logError(`[contact] 環境変数が未設定です: ${missing.join(", ")}`);
    return json({ success: false, error: "server_error" }, 500);
  }

  const config: ContactConfig = {
    toEmail: deps.env.CONTACT_TO_EMAIL!,
    fromEmail: deps.env.CONTACT_FROM_EMAIL!,
  };
  const send = deps.createSender(deps.env.RESEND_API_KEY!);
  const now = deps.now ?? (() => new Date());

  const adminResult = await trySend(
    send,
    buildAdminEmail(result.data, config, now())
  );
  if (!adminResult.ok) {
    logError(`[contact] 寺院宛てメールの送信に失敗: ${adminResult.errorType}`);
    return json({ success: false, error: "send_failed" }, 500);
  }

  const replyResult = await trySend(
    send,
    buildAutoReplyEmail(result.data, config)
  );
  if (!replyResult.ok) {
    logError(`[contact] 自動返信メールの送信に失敗: ${replyResult.errorType}`);
  }

  return json({ success: true });
}
