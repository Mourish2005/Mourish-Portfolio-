/**
 * Compatibility module for framer-motion-3d imports
 * This re-exports the motion namespace from framer-motion to allow
 * legacy imports of "framer-motion-3d" to work properly
 */
import { motion } from "framer-motion";

export { motion };
export default { motion };
