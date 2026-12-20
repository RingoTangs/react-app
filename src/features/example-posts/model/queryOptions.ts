import { queryOptions } from '@tanstack/react-query'
import { getPosts } from '../api/getPosts'
import { postQueryKeys } from './queryKeys'

export const postsQueryOptions = () => {
  return queryOptions({
    queryKey: postQueryKeys.preview(),
    queryFn: getPosts,
    // 示例使用本地数据，离线时也允许执行查询。
    networkMode: 'always',
    refetchOnReconnect: false,
  })
}
