/**
 * 将数组按指定数量拆分为多个子数组
 * @param array 原始数组
 * @param chunkSize 每个子数组的大小
 * @returns 拆分后的数组
 */
export function chunkArray<T>(array: T[], chunkSize: number): T[][] {
  if (chunkSize <= 0) {
    throw new Error("chunkSize 必须大于 0");
  }

  const result: T[][] = [];
  for (let i = 0; i < array.length; i += chunkSize) {
    result.push(array.slice(i, i + chunkSize));
  }

  return result;
}
// 金字塔函数
export function getPyramidPosition(index: number) {
    if (index < 0) {
        throw new Error("索引必须为非负整数");
    }
    
    let layer = 0;
    let elementsInCurrentLayer = 1;
    let totalElements = 0;
    
    // 计算所在的层
    while (totalElements + elementsInCurrentLayer <= index) {
        totalElements += elementsInCurrentLayer;
        layer += 1;
        elementsInCurrentLayer += 1;
    }
    
    // 计算在该层中的位置
    const positionInLayer = index - totalElements;
    
    return {
        layer: layer,
        position: positionInLayer
    };
}