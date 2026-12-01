// 一起听 更新播放列表

const createOption = require('../util/option.js')
module.exports = (query, request) => {
  const parseIds = (name) => {
    if (typeof query[name] !== 'string' || !query[name].trim()) {
      throw new TypeError(`${name} must be a non-empty comma-separated list`)
    }
    return query[name].split(',').map((id) => id.trim()).filter(Boolean)
  }

  const data = {
    roomId: query.roomId,
    playlistParam: JSON.stringify({
      commandType: query.commandType,
      version: [
        {
          userId: query.userId,
          version: query.version,
        },
      ],
      anchorSongId: '',
      anchorPosition: -1,
      randomList: parseIds('randomList'),
      displayList: parseIds('displayList'),
    }),
  }
  return request(
    `/api/listen/together/sync/list/command/report`,
    data,
    createOption(query),
  )
}
