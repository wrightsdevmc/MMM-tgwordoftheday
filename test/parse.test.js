// The sample pages below follow the layout of the tagalog.com word of the
// day page as it reads in a browser. They are made up for the test.
const test = require("node:test")
const assert = require("node:assert")
const { parseWordOfTheDay } = require("../parse")

const PAGE = `<html><body>
<nav><a href="/">Home</a><a href="/word-of-the-day/">Word of the Day</a></nav>
<div class="wotd">
  <h2>Tagalog Word of the Day</h2>
  <div class="word"><a href="/dictionary/kawawa">kawawa</a></div>
  <div class="def"><span>[adjective]</span> poor; pitiful; poor thing; pitiable; deserving pity</div>
  <div class="ex"><b>Example Sentence:</b><br>
    <span>Ang kawawang batà ay nadapâ.</span><br>
    <span>The poor (pitiable) child stumbled.</span></div>
  <a href="/sentences">View all 4 example sentences »</a>
</div>
<div class="list"><div>tapang</div><div>[noun] courage</div></div>
<script>var x = "Word of the Day";</script>
</body></html>`

test("reads the word, its meaning and the example", () => {
  assert.deepStrictEqual(parseWordOfTheDay(PAGE), {
    word: "kawawa",
    translation: "[adjective] poor; pitiful; poor thing; pitiable; deserving pity",
    examples: {
      one: {
        tagalog: "Ang kawawang batà ay nadapâ.",
        english: "The poor (pitiable) child stumbled.",
      },
    },
  })
})

test("example on the same line as its label", () => {
  const page = `<body><h1>Tagalog Word of the Day</h1><p>íisá</p><p>[adverb] only one</p>
    <p>Example Sentence: Iisá lang ang kailangan ko.</p><p>I only need one.</p></body>`
  const r = parseWordOfTheDay(page)
  assert.strictEqual(r.word, "íisá")
  assert.strictEqual(r.examples.one.tagalog, "Iisá lang ang kailangan ko.")
  assert.strictEqual(r.examples.one.english, "I only need one.")
})

test("a word with no example sentence", () => {
  const page = `<body><h2>Word of the Day</h2><p>tuhod</p><p>[noun] knee</p></body>`
  assert.deepStrictEqual(parseWordOfTheDay(page),
    { word: "tuhod", translation: "[noun] knee", examples: {} })
})

test("returns null when the page has no word of the day", () => {
  assert.strictEqual(parseWordOfTheDay("<body><h1>Sorry, you have been blocked</h1></body>"), null)
})
