import assert from "node:assert/strict";
import { test } from "node:test";
import { deliverSubmission } from "./deliver";
import { FORM_KINDS } from "./validate";

test("email-only intake requires consent, configuration and a provider acknowledgment", async (t) => {
  const old = globalThis.fetch,
    env = { ...process.env };
  t.after(() => {
    globalThis.fetch = old;
    process.env = env;
  });
  delete process.env.RESEND_API_KEY;
  delete process.env.CONTACT_NOTIFICATION_EMAIL;
  delete process.env.FORM_FROM_EMAIL;
  const payload = {
    kind: "newsletter" as const,
    submittedAt: "2026-12-29T20:00:00Z",
    fields: { email: " Guest@example.com ", updatesConsent: "yes" },
  };
  assert.deepEqual(await deliverSubmission(payload), {
    ok: false,
    code: "not_configured",
  });
  process.env.RESEND_API_KEY = "re_local_mock";
  const calls: { subject: string; html: string; text: string; to: string[] }[] =
    [];
  globalThis.fetch = async (url, init) => {
    assert.equal(String(url), "https://api.resend.com/emails");
    calls.push(JSON.parse(String(init?.body)));
    return Response.json({ id: "test-only" });
  };
  for (const fields of [
    { email: "invalid", updatesConsent: "yes" },
    { email: "guest@example.com", updatesConsent: "no" },
  ])
    assert.equal((await deliverSubmission({ ...payload, fields })).ok, false);
  assert.equal(calls.length, 0);
  for (const kind of FORM_KINDS) {
    const result = await deliverSubmission({
      ...payload,
      kind,
      fields: {
        email: "guest@example.com",
        updatesConsent: "yes",
        applicationReference: "MPF-A1234567",
        businessName: "A & B",
        message: "<script>unsafe</script>",
      },
    });
    assert.ok(result.ok, kind);
  }
  assert.equal(calls.length, FORM_KINDS.length);
  assert.ok(
    calls.every(
      (c) =>
        String(c.to) === "hello@midwestpixelfest.com" &&
        !c.html.includes("<script>"),
    ),
  );
  assert.match(calls[0].text, /I want updates about Midwest Pixel Fest/);
  assert.ok(
    calls.some(
      (c) =>
        c.subject.includes("Vendor Application") &&
        c.text.includes("MPF-A1234567"),
    ),
  );
  for (const response of [
    () => Response.json({}),
    () => Response.json({ message: "no" }, { status: 403 }),
    () => {
      throw Error("offline");
    },
  ]) {
    globalThis.fetch = async () => response();
    assert.deepEqual(await deliverSubmission(payload), {
      ok: false,
      code: "delivery_failed",
    });
  }
});
