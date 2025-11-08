
// ReactNativeResponsive.js
import { useWindowDimensions, PixelRatio } from "react-native";

// 🔹 Base screen dimensions (iPhone X as reference)
const BASE_WIDTH = 375;
const BASE_HEIGHT = 812;

export const useResponsive = () => {
  const { width, height } = useWindowDimensions();

  // 🔹 Width Percentage
  const wp = (percentage) => {
    const value = (percentage * width) / 100;
    return Math.round(PixelRatio.roundToNearestPixel(value));
  };

  // 🔹 Height Percentage
  const hp = (percentage) => {
    const value = (percentage * height) / 100;
    return Math.round(PixelRatio.roundToNearestPixel(value));
  };

  // 🔹 Responsive Font
  const RF = (size) => {
    const scale = width / BASE_WIDTH;
    const newSize = size * scale;
    return Math.round(PixelRatio.roundToNearestPixel(newSize));
  };

  // 🔹 Responsive Padding (based on width)
  const padding = (value) => wp((value / BASE_WIDTH) * 100);

  // 🔹 Responsive Margin (based on width)
  const margin = (value) => wp((value / BASE_WIDTH) * 100);

  // 🔹 Responsive Radius (corner radius)
  const radius = (value) => RF(value);

  // 🔹 Responsive Icon size
  const iconSize = (value) => RF(value);

  // 🔹 Responsive Line Height (for text)
  const lineHeight = (value) => RF(value);

  return {
    SCREEN_WIDTH: width,
    SCREEN_HEIGHT: height,
    wp,
    hp,
    RF,
    padding,
    margin,
    radius,
    iconSize,
    lineHeight,
  };
};
