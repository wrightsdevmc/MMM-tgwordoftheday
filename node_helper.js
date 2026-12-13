const NodeHelper = require("node_helper")
const axios = require("axios")
const { parseWordOfTheDay } = require("./parse")

const URL = "https://www.tagalog.com/word-of-the-day/"

module.exports = NodeHelper.create({
  socketNotificationReceived: function (notification) {
    if (notification !== "MMM-tgwordoftheday-GET_WORD") return

    axios.get(URL, { headers: { "User-Agent": "MagicMirror MMM-tgwordoftheday" } })
      .then(({ data }) => {
        const word = parseWordOfTheDay(data)
        if (!word) throw new Error("could not find the word of the day on the page")
        this.sendSocketNotification("MMM-tgwordoftheday-RETURN_WORD", word)
      })
      .catch((err) => {
        console.error("MMM-tgwordoftheday:", err.message)
        this.sendSocketNotification("MMM-tgwordoftheday-ERROR", err.message)
      })
  },
})
