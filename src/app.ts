import 'dotenv/config'
import tulind from 'tulind'

console.log(tulind.version)
var close = [4, 5, 6, 6, 6, 5, 5, 5, 6, 4]
tulind.indicators.sma.indicator([close], [3], function (_, results) {
  console.log('Result of sma is:')
  console.log(results[0])
})
