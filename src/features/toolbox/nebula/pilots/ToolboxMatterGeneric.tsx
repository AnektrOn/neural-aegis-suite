import type { ToolboxNebulaPilotProps } from "./toolboxNebulaPilotTypes";
import { ToolboxMatterBespoke } from "./ToolboxMatterBespoke";

/** Fallback — same compact tray as bespoke pilots. */
export function ToolboxMatterGeneric(props: ToolboxNebulaPilotProps) {
  return <ToolboxMatterBespoke {...props} />;
}