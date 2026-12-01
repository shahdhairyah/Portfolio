# DESIGN.md — Shah Dhairya Portfolio Design System

## 1. Selected Direction: Obsidian Digital Lab (Direction B)
- **Visual North Star**: Precision-engineered dark/light editorial architecture with interactive 3D WebGL spatial depth, restrained electric cyan accents, and crisp `1px` structural hairlines.
- **Typography**:
  - **Display**: `Syne` (700–800, tight tracking `-0.02em`)
  - **Body**: `Inter` (400–600)
  - **Technical / Metadata**: `JetBrains Mono` (400–500)

## 2. Color Tokens (`src/index.css`)
| Token | Dark Mode (Default) | Light Mode | Role |
| --- | --- | --- | --- |
| `--bg` | `#06080f` | `#f8fafc` | Primary canvas |
| `--surface` | `#0d111c` | `#ffffff` | Elevated cards & panels |
| `--surface-2` | `#151b2b` | `#f1f5f9` | Interactive/hover surface |
| `--ink` | `#f2f5fa` | `#0f172a` | Primary text |
| `--ink-muted` | `#94a3b8` | `#475569` | Secondary text |
| `--gold` | `#06b6d4` | `#0284c7` | Primary accent (Electric Cyan / Sky) |
| `--gold-bright` | `#22d3ee` | `#06b6d4` | Highlight / hover accent |
| `--hairline-soft` | `rgba(242,245,250,0.08)` | `rgba(15,23,42,0.1)` | Structural borders |

## 3. 3D & Motion Principles
- **3D Centerpiece**: `ArchitecturalScene3D` (`three`) with `hero` and `ambient` variants, pointer-reactive parallax, `prefers-reduced-motion` support, and WebGL fallback.
- **Easing**: `cubic-bezier(0.16, 1, 0.3, 1)` for entrance reveals and layout transitions.
