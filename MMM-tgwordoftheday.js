Module.register("MMM-tgwordoftheday", {
  defaults: {
    updateInterval: 6 * 60 * 60 * 1000, // check for a new word every 6 hours
    retryDelay: 5 * 60 * 1000,          // after a failed fetch, try again in 5 minutes
    showExamples: true,
    showExampleTranslations: true,
  },

  start: function () {
    Log.info(`Starting module: ${this.name}`)
    this.apiData = null
    this.failed = false
    this.getWord()
    setInterval(() => this.getWord(), this.config.updateInterval)
  },

  getWord: function () {
    this.sendSocketNotification("MMM-tgwordoftheday-GET_WORD", null)
  },

  getHeader: function () {
    return "Tagalog Word of the Day"
  },

  getStyles: function () {
    return ["MMM-tgwordoftheday.css"]
  },

  socketNotificationReceived: function (notification, payload) {
    if (notification === "MMM-tgwordoftheday-RETURN_WORD") {
      this.apiData = payload
      this.failed = false
      this.updateDom()
    } else if (notification === "MMM-tgwordoftheday-ERROR") {
      this.failed = !this.apiData
      this.updateDom()
      setTimeout(() => this.getWord(), this.config.retryDelay)
    }
  },

  getDom: function () {
    const wrapper = document.createElement("div")
    wrapper.className = "tgwotd"

    if (!this.apiData) {
      wrapper.textContent = this.failed ? "Word of the day unavailable, retrying" : "Loading..."
      return wrapper
    }

    const word = document.createElement("div")
    word.textContent = this.apiData.word
    word.className = "bright large"
    wrapper.appendChild(word)

    const translation = document.createElement("div")
    translation.textContent = this.apiData.translation
    translation.className = "small"
    wrapper.appendChild(translation)

    if (this.config.showExamples) {
      const list = document.createElement("ol")
      list.className = "small"
      for (const key in this.apiData.examples) {
        const ex = this.apiData.examples[key]
        const item = document.createElement("li")

        const tg = document.createElement("div")
        tg.textContent = ex.tagalog
        item.appendChild(tg)

        if (this.config.showExampleTranslations && ex.english) {
          const en = document.createElement("div")
          en.textContent = ex.english
          en.className = "dimmed"
          item.appendChild(en)
        }
        list.appendChild(item)
      }
      if (list.children.length) wrapper.appendChild(list)
    }

    return wrapper
  },
})
