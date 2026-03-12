class NoDiscount {
  apply(total) { return total; }
}

class PercentageDiscount {
  constructor(percent) { this.percent = percent; }
  apply(total) { return total * (1 - this.percent / 100); }
}

module.exports = { NoDiscount, PercentageDiscount };