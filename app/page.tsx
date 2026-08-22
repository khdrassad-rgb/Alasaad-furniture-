import { StudioProvider } from "@/context/studio-context"
import { StudioShell } from "@/components/shell/studio-shell"

export default function Page() {
  return (
    <StudioProvider>
      <StudioShell />
    </StudioProvider>
  )
}
