import { test } from "node:test";
import assert from "node:assert/strict";
import { buildMapUrls, buildWhatsAppUrl } from "../lib/contact.ts";
import {
  getBusinessConfig,
  cupSizes,
  formatPrice,
} from "../config/business.ts";

test("WhatsApp normalizes international formatting and safely encodes Spanish text", () => {
  const message = "¡Hola! ¿Tienen mote & huesillo?";
  const url = new URL(buildWhatsAppUrl(" +56 (9) 1234-5678 ", message));
  assert.equal(url.origin, "https://wa.me");
  assert.equal(url.pathname, "/56912345678");
  assert.equal(url.searchParams.get("text"), message);
});

test("missing or malformed numbers never send visitors to an incorrect WhatsApp recipient", () => {
  for (const phone of [
    "",
    " ",
    "123",
    "abc56912345678",
    "https://example.com",
    "012345678",
    "1".repeat(16),
  ]) {
    assert.equal(buildWhatsAppUrl(phone, "Hola"), null);
  }
});

test("map embed and directions use the same exact supplied destination", () => {
  const query = "-33.5014011,-70.7642668";
  const urls = buildMapUrls(query);
  assert.equal(new URL(urls.embed).searchParams.get("q"), query);
  assert.equal(new URL(urls.directions).searchParams.get("destination"), query);
});

test("runtime config can activate WhatsApp and update the map without rebuilding", () => {
  const previousPhone = process.env.WHATSAPP_PHONE;
  const previousMap = process.env.MAP_QUERY;
  try {
    process.env.WHATSAPP_PHONE = "";
    process.env.MAP_QUERY = "";
    assert.equal(getBusinessConfig().whatsappUrl, null);
    assert.equal(getBusinessConfig().isContactEnabled, false);
    assert.equal(getBusinessConfig().mapQuery, "-33.5014011,-70.7642668");
    process.env.WHATSAPP_PHONE = "56912345678";
    assert.equal(getBusinessConfig().isContactEnabled, false);
    process.env.MAP_QUERY = "Plaza Arica, Chile";
    assert.match(
      getBusinessConfig().whatsappUrl,
      /^https:\/\/wa.me\/56912345678\?text=/,
    );
    assert.equal(
      new URL(getBusinessConfig().map.embed).searchParams.get("q"),
      "Plaza Arica, Chile",
    );
  } finally {
    if (previousPhone === undefined) delete process.env.WHATSAPP_PHONE;
    else process.env.WHATSAPP_PHONE = previousPhone;
    if (previousMap === undefined) delete process.env.MAP_QUERY;
    else process.env.MAP_QUERY = previousMap;
  }
});

test("the three requested cup prices are formatted as Chilean pesos", () => {
  assert.deepEqual(
    cupSizes.map((cup) => cup.price),
    [2000, 2500, 3500],
  );
  assert.equal(formatPrice(2000), "$2.000");
  assert.equal(formatPrice(2500), "$2.500");
  assert.equal(formatPrice(3500), "$3.500");
});
