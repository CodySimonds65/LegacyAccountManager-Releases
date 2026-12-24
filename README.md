# Legacy Account Manager

Play [Sacred Seasons](https://sacredseason1.com/game) in separate account tabs or side by side in a grid. Keep your quest route, XP estimates and Global chat beside the game, or pop the tools out onto a second screen.

## Downloads

[Browse releases](https://github.com/CodySimonds65/LegacyAccountManager-Releases/releases) for version notes and Windows x64 downloads. If the list is empty, no build is available yet.

- **Standalone EXE** — Download the file ending in `-standalone.exe` and run it from a folder you can write to.
- **Portable ZIP** — Extract the entire file ending in `-win-x64.zip`, then run `LegacyAccountManager.Desktop.exe` from that folder.
- **Checksums** — Compare the output of `Get-FileHash -Algorithm SHA256 <downloaded-file>` in PowerShell with the matching line in the checksums file.

Both editions require the Microsoft Edge WebView2 Runtime. GitHub’s automatic source archives contain the files in this distribution repository.

## First launch

1. Close any older copy of Legacy. Choose **Add account** and name the profile. Leave the username and password blank if you prefer to sign in manually or use Google or Discord.
2. Assign profiles to slots and choose **Launch accounts**. Each profile keeps its own browser session. For manual sign-in, press **Go** when the game finishes loading.
3. **Settings → Send live game events to plugins** is on by default for quest progress, battle history and badge-aware XP estimates. If you turned it off, Legacy keeps that choice.
4. Select **Follow active game** in a tool to make it switch accounts with your game tabs. Turn it off to keep that tool on one account.

## Included tools

**Quest Helper** shows objectives, battle checklists and route markers. Open the in-game Quest Log to refresh a missing objective. **XP Tracker** measures earned XP and **XP Calculator** estimates future gains. **Global chat** shows level announcements and counts unread messages.

Open the wrench menu and select **Plugin hub**. Choose **Install** beside any of these included plugins. They work with the regular hub and have their own install state, separate from the private preview hub.

| Plugin | What you can do |
| --- | --- |
| Party Sync | Compare each open account’s map, dungeon floor and battle credit. |
| Badge Hunter | Check badge requirements, unclaimed rewards and progress toward the next tier. Claim rewards in the game. |
| World Atlas | Explore maps and dungeons, look up quest contacts and show directions in the game. Pop out the map to keep it visible. |

When World Atlas is visible, **Map Global players** requests player locations through the game. Turn it off for manual lookups. Unknown players stay off the map and last-known positions expire after ten minutes.

## Community plugins

Browse the [Plugin Hub](https://github.com/CodySimonds65/FourFoldAccountManager-plugin-hub) or start with the [community plugin template](https://github.com/CodySimonds65/FourFoldAccountManager-plugin-template).

## Support

[Report a problem](https://github.com/CodySimonds65/LegacyAccountManager-Releases/issues) with the application version, Windows version and steps to reproduce it. Remove account details and private messages from screenshots. Never share passwords or sign-in codes.
