import { request } from 'umi';

export async function getVanBang() {
  return request('/api/vanbang');
}