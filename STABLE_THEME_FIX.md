# Stable Theme Fix

The interface is now locked to the Dark Industrial color palette.

Changes made:
- Removed restoration of old `nb-theme` values from browser localStorage.
- Removed theme-switching commands from the Ctrl/Cmd+K command palette.
- Disabled theme switching from the built-in terminal command.
- Added a small guard that immediately restores `data-theme="dark"` if legacy code tries to change it.
- Removed the dead commented theme-toggle markup from the base template.

Normal status colors, lab visualization colors, and animations remain available; only whole-site theme switching has been disabled.
