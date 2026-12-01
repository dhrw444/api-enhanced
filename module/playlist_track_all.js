// 通过传过来的歌单id拿到所有歌曲数据
// 支持传递参数limit来限制获取歌曲的数据数量 例如: /playlist/track/all?id=7044354223&limit=10

const createOption = require('../util/option.js')
module.exports = (query, request) => {
  const data = {
    id: query.id,
    n: 100000,
    s: query.s || 8,
  }
  //不放在data里面避免请求带上无用的数据
  const limit = Number.parseInt(query.limit, 10) || 1000
  const offset = Number.parseInt(query.offset, 10) || 0
  if (limit < 1 || limit > 1000 || offset < 0) {
    throw new RangeError('limit must be 1..1000 and offset must be non-negative')
  }

  return request(`/api/v6/playlist/detail`, data, createOption(query)).then(
    (res) => {
      const trackIds = res.body?.playlist?.trackIds
      if (!Array.isArray(trackIds)) {
        throw new TypeError('playlist response is missing trackIds')
      }
      let idsData = {
        c:
          '[' +
          trackIds
            .slice(offset, offset + limit)
            .map((item) => '{"id":' + item.id + '}')
            .join(',') +
          ']',
      }

      return request(`/api/v3/song/detail`, idsData, createOption(query))
    },
  )
}
