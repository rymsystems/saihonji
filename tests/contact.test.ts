import { test } from "node:test";
import assert from "node:assert/strict";
import {
  handleContact,
  validateContact,
  formatJst,
  type EmailMessage,
  type SendEmail,
} from "../lib/contact.ts";

const ENV = {
  RESEND_API_KEY: "re_test_key",
  CONTACT_TO_EMAIL: "naie.saihonzi@gmail.com",
  CONTACT_FROM_EMAIL: "西本寺 <noreply@techf.pro>",
};

const VALID = {
  name: "山田 太郎",
  email: "taro@example.com",
  phone: "0125-00-0000",
  message: "法要の日程について相談したいです。",
  website: "",
};

function setup(opts: {
  env?: Record<string, string | undefined>;
  send?: SendEmail;
} = {}) {
  const sent: EmailMessage[] = [];
  const logs: string[] = [];
  const send: SendEmail =
    opts.send ??
    (async (m) => {
      sent.push(m);
      return { ok: true };
    });
  const deps = {
    env: opts.env ?? ENV,
    createSender: () => async (m: EmailMessage) => {
      return send(m);
    },
    now: () => new Date("2026-11-29T03:05:00Z"), // 日本時間 12:05
    logError: (...args: unknown[]) => logs.push(args.join(" ")),
  };
  return { sent, logs, deps };
}

const post = (body: unknown) =>
  new Request("http://localhost/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: typeof body === "string" ? body : JSON.stringify(body),
  });

test("正常：寺院宛てと自動返信の2通を送り、成功を返す", async () => {
  const { sent, deps, logs } = setup();
  const res = await handleContact(post(VALID), deps);
  assert.equal(res.status, 200);
  assert.deepEqual(await res.json(), { success: true });
  assert.equal(sent.length, 2);
  assert.equal(logs.length, 0);

  const [admin, reply] = sent;
  assert.equal(admin.to, "naie.saihonzi@gmail.com");
  assert.equal(admin.from, "西本寺 <noreply@techf.pro>");
  assert.equal(admin.replyTo, "taro@example.com");
  assert.equal(admin.subject, "【西本寺】ホームページからのお問い合わせ：山田 太郎 様");
  assert.match(
    admin.text,
    /^西本寺ホームページのお問い合わせフォームから、以下の内容が届きました。\nこのメールに返信すると、お問い合わせされた方へ届きます。\n\n■ お名前\n山田 太郎\n/
  );
  assert.match(admin.text, /■ メールアドレス\ntaro@example\.com\n/);
  assert.match(admin.text, /■ お問い合わせ内容\n法要の日程について相談したいです。\n/);
  assert.match(admin.text, /■ 電話番号\n0125-00-0000\n/);
  assert.match(admin.text, /受信日時：2026\/11\/29 12:05\n$/);

  assert.equal(reply.to, "taro@example.com");
  assert.equal(reply.from, "西本寺 <noreply@techf.pro>");
  assert.equal(reply.replyTo, "naie.saihonzi@gmail.com");
  assert.equal(reply.subject, "【西本寺】お問い合わせを受け付けました");
  assert.match(reply.text, /^山田 太郎 様\n/);
  assert.match(reply.text, /このたびは西本寺へお問い合わせいただき、ありがとうございます。/);
  assert.match(reply.text, /内容を確認の上、ご連絡いたします。今しばらくお待ちください。/);
  assert.match(reply.text, /■ お問い合わせ内容\n法要の日程について相談したいです。\n――/);
  assert.match(
    reply.text,
    /\n\n内懐山 西本寺\n北海道空知郡奈井江町\nTEL 0125-65-5581\n$/
  );
});

test("電話番号が未入力なら「（未入力）」と書く", async () => {
  const { sent, deps } = setup();
  await handleContact(post({ ...VALID, phone: "" }), deps);
  assert.match(sent[0].text, /■ 電話番号\n（未入力）\n/);
  assert.match(sent[1].text, /■ 電話番号\n（未入力）\n/);
});

test("必須項目が空なら400、メールは送らない", async () => {
  for (const key of ["name", "email", "message"] as const) {
    const { sent, deps } = setup();
    const res = await handleContact(post({ ...VALID, [key]: "   " }), deps);
    assert.equal(res.status, 400, key);
    assert.equal(sent.length, 0);
  }
  const { deps } = setup();
  const res = await handleContact(post({}), deps);
  assert.equal(res.status, 400);
});

test("JSONとして読めない送信は400", async () => {
  const { sent, deps } = setup();
  const res = await handleContact(post("これはJSONではない"), deps);
  assert.equal(res.status, 400);
  assert.equal(sent.length, 0);
});

test("隠し欄に値があれば、メールを送らず成功を返す", async () => {
  const { sent, deps } = setup();
  const res = await handleContact(post({ ...VALID, website: "http://spam" }), deps);
  assert.equal(res.status, 200);
  assert.deepEqual(await res.json(), { success: true });
  assert.equal(sent.length, 0);
});

test("環境変数が無ければ500、ログに変数名だけ出す", async () => {
  const { sent, deps, logs } = setup({
    env: { ...ENV, RESEND_API_KEY: undefined },
  });
  const res = await handleContact(post(VALID), deps);
  assert.equal(res.status, 500);
  assert.equal(sent.length, 0);
  assert.equal(logs.length, 1);
  assert.match(logs[0], /RESEND_API_KEY/);
  assert.doesNotMatch(logs[0], /naie\.saihonzi|noreply|re_test_key/);
});

test("寺院宛ての送信失敗は500（自動返信は送らない）", async () => {
  const calls: EmailMessage[] = [];
  const { deps, logs } = setup({
    send: async (m) => {
      calls.push(m);
      return { ok: false, errorType: "validation_error" };
    },
  });
  const res = await handleContact(post(VALID), deps);
  assert.equal(res.status, 500);
  assert.equal(calls.length, 1);
  assert.match(logs[0], /寺院宛て.*validation_error/);
});

test("送信処理が例外を投げても500を返す", async () => {
  const { deps } = setup({
    send: async () => {
      throw new TypeError("network down");
    },
  });
  const res = await handleContact(post(VALID), deps);
  assert.equal(res.status, 500);
});

test("自動返信だけ失敗しても成功を返し、ログに残す", async () => {
  let n = 0;
  const { deps, logs } = setup({
    send: async () => (++n === 1 ? { ok: true } : { ok: false, errorType: "rate_limit" }),
  });
  const res = await handleContact(post(VALID), deps);
  assert.equal(res.status, 200);
  assert.equal(logs.length, 1);
  assert.match(logs[0], /自動返信.*rate_limit/);
});

test("ログに個人情報（入力内容）を出さない", async () => {
  const { deps, logs } = setup({
    send: async () => ({ ok: false, errorType: "x" }),
  });
  await handleContact(post(VALID), deps);
  for (const line of logs) {
    assert.doesNotMatch(line, /山田|taro@example\.com|0125-00|相談/);
  }
});

test("入力チェックの細かいルール", () => {
  const ok = (o: object) => validateContact({ ...VALID, ...o }).kind;
  assert.equal(ok({}), "ok");
  assert.equal(ok({ name: "あ".repeat(100) }), "ok");
  assert.equal(ok({ name: "あ".repeat(101) }), "invalid");
  assert.equal(ok({ name: "  前後空白  " }), "ok");
  assert.equal(ok({ email: "not-an-email" }), "invalid");
  assert.equal(ok({ email: "a@b.c" + "d".repeat(250) }), "invalid");
  assert.equal(ok({ phone: undefined }), "ok");
  assert.equal(ok({ phone: "+81 (90) 1234-5678" }), "ok");
  assert.equal(ok({ phone: "090-abcd" }), "invalid");
  assert.equal(ok({ phone: "1".repeat(31) }), "invalid");
  assert.equal(ok({ message: "あ".repeat(5000) }), "ok");
  assert.equal(ok({ message: "あ".repeat(5001) }), "invalid");
  assert.equal(ok({ name: 123 }), "invalid");
  assert.equal(validateContact(null).kind, "invalid");
  assert.equal(validateContact([]).kind, "invalid");
  // 前後の空白は取り除いて使う
  const r = validateContact({ ...VALID, name: "  山田  " });
  assert.equal(r.kind === "ok" && r.data.name, "山田");
});

test("件名に改行を入れられない", async () => {
  const { sent, deps } = setup();
  await handleContact(post({ ...VALID, name: "山田\r\nBcc: x@y.z" }), deps);
  assert.doesNotMatch(sent[0].subject, /[\r\n]/);
});

test("日本時間の書式", () => {
  assert.equal(formatJst(new Date("2026-12-31T15:00:00Z")), "2027/01/01 00:00");
  assert.equal(formatJst(new Date("2026-01-05T14:59:00Z")), "2026/01/05 23:59");
});

test("メール本文が仕様書（4-2・4-3）の文面と完全に一致する", async () => {
  const { sent, deps } = setup();
  await handleContact(post({ ...VALID, phone: "" }), deps);
  assert.equal(
    sent[0].text,
    `西本寺ホームページのお問い合わせフォームから、以下の内容が届きました。
このメールに返信すると、お問い合わせされた方へ届きます。

■ お名前
山田 太郎

■ メールアドレス
taro@example.com

■ 電話番号
（未入力）

■ お問い合わせ内容
法要の日程について相談したいです。

---
受信日時：2026/11/29 12:05
`
  );
  assert.equal(
    sent[1].text,
    `山田 太郎 様

このたびは西本寺へお問い合わせいただき、ありがとうございます。
以下の内容でお問い合わせを受け付けました。
内容を確認の上、ご連絡いたします。今しばらくお待ちください。

※本メールは送信専用アドレスから自動でお送りしています。

――――――――――――――――
■ お名前
山田 太郎

■ メールアドレス
taro@example.com

■ 電話番号
（未入力）

■ お問い合わせ内容
法要の日程について相談したいです。
――――――――――――――――

内懐山 西本寺
北海道空知郡奈井江町
TEL 0125-65-5581
`
  );
});
