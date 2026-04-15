const _ = require('lodash')

const i = [1,[2,[3,[4]]]]

const f = _.flattenDeep(i)

console.log(f)