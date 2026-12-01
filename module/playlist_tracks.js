// 收藏单曲到歌单 从歌单删除歌曲

const createOption = require('../util/option.js')
module.exports = async (query, request) => {
  if (typeof query.tracks !== 'string' || !query.tracks.trim()) {
    throw new TypeError('tracks must be a non-empty comma-separated string')
  }
  if (!query.pid || !['add', 'del'].includes(query.op)) {
    throw new TypeError('pid and op=add|del are required')
  }
  const tracks = query.tracks.split(',').map((id) => id.trim()).filter(Boolean)
  if (tracks.length === 0) throw new TypeError('tracks must contain song IDs')
  const data = {
    op: query.op, // del,add
    pid: query.pid, // 歌单id
    trackIds: JSON.stringify(tracks), // 歌曲id
    imme: 'true',
  }

  try {
    const res = await request(
      `/api/playlist/manipulate/tracks`,
      data,
      createOption(query),
    )
    return {
      status: 200,
      body: {
        ...res,
      },
    }
  } catch (error) {
    if (error.body?.code === 512) {
      return request(
        `/api/playlist/manipulate/tracks`,
        {
          op: query.op, // del,add
          pid: query.pid, // 歌单id
          trackIds: JSON.stringify([...tracks, ...tracks]),
          imme: 'true',
        },
        createOption(query),
      )
    } else {
      return {
        status: 200,
        body: error.body || { code: 500, msg: error.message || 'request failed' },
      }
    }
  }
}
