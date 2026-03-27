import { Dimensions, ImageStyle, PixelRatio, StyleSheet, TextStyle, ViewStyle } from 'react-native';

type StyleProps = ViewStyle | TextStyle;

// 获取屏幕尺寸
const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

// 设计稿基准尺寸
const UI_DESIGN_WIDTH = 780;
const UI_DESIGN_HEIGHT = 1823; // 根据实际设计稿调整，此处假设常见高度

// 需要适配的样式属性列表
const styleKeyList = [
  'width',
  'height',
  'minWidth',
  'minHeight',
  'maxWidth',
  'maxHeight',
  'padding',
  'paddingHorizontal',
  'paddingVertical',
  'paddingLeft',
  'paddingRight',
  'paddingTop',
  'paddingBottom',
  'margin',
  'marginHorizontal',
  'marginVertical',
  'marginLeft',
  'marginRight',
  'marginTop',
  'marginBottom',
  'top',
  'left',
  'right',
  'bottom',
  'borderRadius',
  'borderWidth',
  'fontSize'
];

/**
 * 将设计稿中的 px 值转换为实际 dp 值
 * @param uiElementPx 设计稿中的像素值
 * @param baseWidth 设计稿基准宽度 (默认 750)
 * @returns 实际设备上的 dp 值
 */
export function pxToDp(uiElementPx: number, baseWidth = UI_DESIGN_WIDTH) {
  // 确保使用屏幕的最小边作为基准 (防止横竖屏切换导致问题)
  const minScreenEdge = Math.min(screenWidth, screenHeight);
  // 计算比例因子
  const scaleFactor = minScreenEdge / baseWidth;
  // 转换并四舍五入到最近的像素
  return PixelRatio.roundToNearestPixel(uiElementPx * scaleFactor);
}

/**
 * 获取精确的屏幕信息
 */
export function getScreenInfo() {
  const { width, height, scale, fontScale } = Dimensions.get('window');
  const pixelRatio = PixelRatio.get();
  return {
    dpWidth: width,
    dpHeight: height,
    pixelWidth: width * scale,
    pixelHeight: height * scale,
    pixelRatio,
    scale,
    fontScale,
  };
}

/**
 * 根据设计稿宽度适配宽度
 * @param uiWidth 设计稿宽度
 * @returns 适配后的宽度
 */
export function adaptWidth(uiWidth: number) {
  return pxToDp(uiWidth);
}

/**
 * 根据设计稿高度适配高度
 * @param uiHeight 设计稿高度
 * @returns 适配后的高度
 */
export function adaptHeight(uiHeight: number) {
  // 高度适配通常也基于宽度比例，或者单独基于高度比例，此处保持与 pxToDp 一致逻辑
  return pxToDp(uiHeight);
}

/**
 * 根据设计稿字体大小适配字体大小
 * @param fontSize 设计稿字体大小
 * @returns 适配后的字体大小
 */
export function adaptFontSize(fontSize: number) {
  const screenInfo = getScreenInfo();
  const { fontScale, pixelRatio } = screenInfo;
  // 计算缩放比例，统一使用设计稿基准常量
  const scale = Math.min(screenHeight / UI_DESIGN_HEIGHT, screenWidth / UI_DESIGN_WIDTH);
  // 转换字体大小
  const adaptedSize = fontSize * scale / fontScale / pixelRatio;
  return Math.round(adaptedSize);
}

/**
 * 递归适配样式对象中的每个属性值
 * @param style 样式对象映射
 * @returns 适配后的样式对象映射
 */
export function StyleSheetCreate(style: { [key: string]: StyleProps }) {
  const adaptedStyle: { [key: string]: StyleProps } = {};

  Object.keys(style).forEach((k) => {
    const styleKey = k as string;
    const originalStyle = style[styleKey] as StyleProps;
    const newStyle: Partial<StyleProps> = {};

    Object.keys(originalStyle).forEach((propKey) => {
      const key = propKey as keyof StyleProps;
      const value = originalStyle[key];

      // 如果值是数字且需要适配
      if (typeof value === 'number') {
        if (styleKeyList.includes(key as string)) {
          newStyle[key] = adaptWidth(value) as any;
        } else {
          newStyle[key] = value;
        }
      } else {
        // 其他类型保持不变
        newStyle[key] = value;
      }
    });

    adaptedStyle[styleKey] = newStyle as StyleProps;
  });

  return StyleSheet.create(adaptedStyle);
}