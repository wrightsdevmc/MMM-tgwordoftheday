# MMM-tgwordoftheday

A module for [MagicMirror²](https://github.com/MagicMirrorOrg/MagicMirror) that shows the Tagalog word of the day from [tagalog.com](https://www.tagalog.com/word-of-the-day/): the word, its English meaning, and an example sentence with its translation. No account is needed.

Based on [MMM-eswordoftheday](https://github.com/daniel-windsor/MMM-eswordoftheday) by Daniel Windsor.

## Installation

In a terminal, go to your MagicMirror's `modules` folder and run:

```
git clone https://github.com/wrightsdevmc/MMM-tgwordoftheday.git
cd MMM-tgwordoftheday
npm install
```

Then add the module to `config/config.js`.

## Using the module

```javascript
modules: [
  {
    module: "MMM-tgwordoftheday",
    position: "bottom_left",
  },
]
```

## Config

| Option | What it does | Default | Accepted values |
|---|---|---|---|
| `showExamples` | Show the example sentence | `true` | `true` / `false` |
| `showExampleTranslations` | Also show the English translation of the example | `true` | `true` / `false` |
| `updateInterval` | How often to check for a new word, in milliseconds | `21600000` (6 hours) | number |
| `retryDelay` | How long to wait after a failed fetch before trying again, in milliseconds | `300000` (5 minutes) | number |

## Tests

```
npm test
```
