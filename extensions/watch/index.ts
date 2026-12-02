import type { ExtensionAPI } from "@earendil-works/pi-coding-agent";
import { truncateToWidth, visibleWidth } from "@earendil-works/pi-tui";
import { registerReporting } from "../../src/reporting.ts";

import { registerConfigurationGuidance } from "../../src/configuration-guidance.ts";

export default function (pi: ExtensionAPI) {
  registerConfigurationGuidance(pi, import.meta.url);
  registerReporting(pi, { truncate: truncateToWidth, measure: visibleWidth });
}
