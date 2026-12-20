// Run with: npm test
import assert from "node:assert/strict";
import { test } from "node:test";
import { csvToProducts, isHiddenNote } from "./catalog.ts";

// Column order differs from the real sheet on purpose (columns are matched by name),
// and the ملاحظات header has spaces around it like the sheet's "حالة الصورة ".
const CSV = [
  "#,اسم الصنف, ملاحظات ,رقم الصنف,الموديل,حالة الصورة ",
  "1,طارة كاربون C205,مخفي,VA2J0154,C Class,بحاجة تأكيد",
  "2,طارة ديجيتال C206,  مخفي مؤقتاً لحد ما توصل الصور ,VA2J0160,C Class,غلط",
  "3,ضوء امامي C205,بحاجة صورة أوضح,LI2J0001,C Class,صحيحة",
  "4,طبون امامي E212,,BG2J0020,E Class,",
].join("\n");

test('a row with "مخفي" in ملاحظات is excluded', () => {
  const { products } = csvToProducts(CSV);
  const codes = products.map((p) => p.code);
  assert.ok(!codes.includes("VA2J0154"));
  assert.ok(!codes.includes("VA2J0160"), "extra text around مخفي still hides");
});

test("rows with other notes or empty notes are kept", () => {
  const { products } = csvToProducts(CSV);
  assert.deepEqual(
    products.map((p) => p.code),
    ["LI2J0001", "BG2J0020"],
  );
});

test("a sheet without a ملاحظات column keeps every row", () => {
  const { products } = csvToProducts("رقم الصنف,اسم الصنف,الموديل\nA1,طارة,C Class\nA2,مخفي,C Class");
  assert.equal(products.length, 2);
});

test('a row whose حالة الصورة is exactly "محذوف" (trimmed) is excluded', () => {
  const csv = [
    "رقم الصنف,اسم الصنف,الموديل,حالة الصورة ",
    "A1,طارة,C Class,محذوف",
    "A2,طارة,C Class,  محذوف  ",
    "A3,طارة,C Class,محذوف مؤقتاً",
    "A4,طارة,C Class,غلط",
    "A5,طارة,C Class,",
  ].join("\n");
  assert.deepEqual(
    csvToProducts(csv).products.map((p) => p.code),
    ["A3", "A4", "A5"],
  );
});

test("isHiddenNote matches the word, not other notes", () => {
  for (const v of ["مخفي", " مخفي ", "مخفى", "مخفية", "مخفي - صورة غلط"]) assert.ok(isHiddenNote(v), v);
  for (const v of ["", "بحاجة تأكيد", "صحيحة", "غير واضح"]) assert.ok(!isHiddenNote(v), v);
});
