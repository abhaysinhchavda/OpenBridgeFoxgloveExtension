import { ExtensionContext } from "@foxglove/extension";

// Patch customElements.define to prevent duplicate registration errors
import "./openbridge-init";

import { initPanel } from "./mainInterfacePanel";

export function activate(extensionContext: ExtensionContext): void {
  extensionContext.registerPanel({ name: " Main Interface Panel", initPanel });

}
