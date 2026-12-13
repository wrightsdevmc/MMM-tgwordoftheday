// Reads the word of the day out of the tagalog.com page.
// It goes by the page's visible text, not its CSS class names, so small
// changes to the site's layout do not break it.
const cheerio = require("cheerio")

const BLOCKS = "p,div,li,dt,dd,tr,h1,h2,h3,h4,h5,h6,section,article,header,footer,table"

function pageLines(html) {
  const $ = cheerio.load(html)
  $("script,style,noscript,svg").remove()
  $("br").replaceWith("\n")
  $(BLOCKS).each((_, el) => { $(el).append("\n") })
  return $("body").text()
    .split("\n")
    .map((l) => l.replace(/\s+/g, " ").trim())
    .filter(Boolean)
}

function parseWordOfTheDay(html) {
  const lines = pageLines(html)
  // The page's menu can also say "Word of the Day", so try each such line
  // and keep the first one that is followed by a definition.
  for (let start = 0; start < lines.length; start++) {
    if (!/word of the day/i.test(lines[start])) continue
    const found = readEntry(lines, start)
    if (found) return found
  }
  return null
}

function readEntry(lines, start) {
  // The headword is the first line after the heading. The site can repeat
  // it, or show it again with stress marks, on the next line.
  const word = lines[start + 1]
  if (!word || /word of the day/i.test(word)) return null

  let translation = ""
  let tagalog = ""
  let english = ""
  const end = Math.min(lines.length, start + 15)
  for (let i = start + 2; i < end; i++) {
    const l = lines[i]
    if (!translation && /^\[[^\]]+\]/.test(l)) {
      translation = l
      continue
    }
    const ex = l.match(/^example sentences?:?\s*(.*)$/i)
    if (translation && ex) {
      tagalog = ex[1] || lines[++i] || ""
      english = lines[i + 1] || ""
      if (/^view all/i.test(english)) english = ""
      break
    }
  }
  if (!translation) return null

  return {
    word,
    translation,
    examples: tagalog ? { one: { tagalog, english } } : {},
  }
}

module.exports = { parseWordOfTheDay, pageLines }
