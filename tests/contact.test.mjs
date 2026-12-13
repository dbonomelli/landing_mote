import { test } from "node:test";
import assert from "node:assert/strict";
import { buildInstagramContact, buildMapUrls } from "../lib/contact.ts";
import {
  getBusinessConfig,
  cupSizes,
  formatPrice,
} from "../config/business.ts";

test("Instagram normalizes profile URLs and handles consistently", () => {
  for (const input of [
    "https://www.instagram.com/donde.latianena/",
    "https://instagram.com/Donde.LaTiaNena?igsh=abc",
    " @donde.latianena ",
    "donde.latianena",
  ]) {
    assert.deepEqual(buildInstagramContact(input), {
      url: "https://www.instagram.com/donde.latianena/",
      handle: "@donde.latianena",
    });
  }
});

test("missing or malformed Instagram values never send visitors to an untrusted URL", () => {
  for (const value of [
    "",
    " ",
    "https://example.com/donde.latianena",
    "https://www.instagram.com/",
    "https://www.instagram.com/p/abc123/",
    "javascript:alert(1)",
    ".badhandle",
    "bad..handle",
    "a".repeat(31),
  ]) {
    assert.equal(buildInstagramContact(value), null);
  }
});

test("map embed and directions use the same exact supplied destination", () => {
  const query = "-33.5014011,-70.7642668";
  const urls = buildMapUrls(query);
  assert.equal(new URL(urls.embed).searchParams.get("q"), query);
  assert.equal(new URL(urls.directions).searchParams.get("destination"), query);
});

test("runtime config defaults to the business Instagram and supports runtime overrides", () => {
  const previousInstagram = process.env.INSTAGRAM_URL;
  const previousMap = process.env.MAP_QUERY;
  try {
    process.env.INSTAGRAM_URL = "";
    process.env.MAP_QUERY = "";
    const defaults = getBusinessConfig();
    assert.deepEqual(defaults.instagram, {
      url: "https://www.instagram.com/donde.latianena/",
      handle: "@donde.latianena",
    });
    assert.equal(defaults.isContactEnabled, true);
    assert.equal(defaults.mapQuery, "-33.5014011,-70.7642668");

    process.env.INSTAGRAM_URL = "@otro.perfil";
    process.env.MAP_QUERY = "Plaza Arica, Chile";
    const overridden = getBusinessConfig();
    assert.deepEqual(overridden.instagram, {
      url: "https://www.instagram.com/otro.perfil/",
      handle: "@otro.perfil",
    });
    assert.equal(overridden.isContactEnabled, true);
    assert.equal(
      new URL(overridden.map.embed).searchParams.get("q"),
      "Plaza Arica, Chile",
    );

    process.env.INSTAGRAM_URL = "https://example.com/not-instagram";
    const invalid = getBusinessConfig();
    assert.equal(invalid.instagram, null);
    assert.equal(invalid.isContactEnabled, false);
  } finally {
    if (previousInstagram === undefined) delete process.env.INSTAGRAM_URL;
    else process.env.INSTAGRAM_URL = previousInstagram;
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
