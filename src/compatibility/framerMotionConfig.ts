/**
 * Compatibility module for @react-three/drei/core/framerMotionConfig imports
 * This provides the necessary configuration for Framer Motion to work with React Three Fiber
 */
import { MotionConfig } from "framer-motion";

// Basic framer motion config compatible with React Three Fiber
export const framerMotionConfig = {
  transformPagePoint: (point: { x: number; y: number }) => point,
  transition: {
    type: "spring",
    duration: 0.7,
    bounce: 0.2
  }
};

export default framerMotionConfig;
