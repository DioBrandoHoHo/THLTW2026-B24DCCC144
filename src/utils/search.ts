export const searchVanBang = (list: any[], filters: any) => {
  const filled = Object.values(filters).filter(v => v);

  if (filled.length < 2) {
    alert('Nhập ít nhất 2 điều kiện');
    return [];
  }

  return list.filter(v =>
    (!filters.msv || v.msv.includes(filters.msv)) &&
    (!filters.hoTen || v.hoTen.includes(filters.hoTen)) &&
    (!filters.soHieu || v.soHieu.includes(filters.soHieu))
  );
};