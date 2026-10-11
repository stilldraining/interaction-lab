import { withMotionStudio } from "motion-studio/next"
import type { NextConfig } from "next"

const nextConfig: NextConfig = {}

export default withMotionStudio(nextConfig as Parameters<typeof withMotionStudio>[0])
