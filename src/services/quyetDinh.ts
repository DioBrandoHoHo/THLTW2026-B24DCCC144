import { request } from 'umi';

export async function getQuyetDinh() {
  return request('/api/quyetdinh');
}