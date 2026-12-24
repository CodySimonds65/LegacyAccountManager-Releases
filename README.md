# Legacy Account Manager

Play [Sacred Seasons](https://sacredseason1.com/game) in separate account tabs or side by side in a grid. Keep your quest route, XP estimates and Global chat beside the game, or pop the tools out onto a second screen.

## Downloads

| Platform | Release | Download |
| --- | --- | --- |
| Windows x64 | [v0.6.1 · Stable](https://github.com/CodySimonds65/LegacyAccountManager-Releases/releases/tag/v0.6.1) | [Windows downloads](https://github.com/CodySimonds65/LegacyAccountManager-Releases/releases/latest) |
| Mac with Apple silicon | [v0.6.2-beta.2 · Beta](https://github.com/CodySimonds65/LegacyAccountManager-Releases/releases/tag/v0.6.2-beta.2) | [Apple silicon ZIP](https://github.com/CodySimonds65/LegacyAccountManager-Releases/releases/download/v0.6.2-beta.2/LegacyAccountManager-v0.6.2-beta.2-mac-arm64.zip) · [SHA-256](https://github.com/CodySimonds65/LegacyAccountManager-Releases/releases/download/v0.6.2-beta.2/LegacyAccountManager-v0.6.2-beta.2-mac-arm64.zip.sha256) |
| Mac with Intel | [v0.6.2-beta.2 · Beta](https://github.com/CodySimonds65/LegacyAccountManager-Releases/releases/tag/v0.6.2-beta.2) | [Intel ZIP](https://github.com/CodySimonds65/LegacyAccountManager-Releases/releases/download/v0.6.2-beta.2/LegacyAccountManager-v0.6.2-beta.2-mac-x64.zip) · [SHA-256](https://github.com/CodySimonds65/LegacyAccountManager-Releases/releases/download/v0.6.2-beta.2/LegacyAccountManager-v0.6.2-beta.2-mac-x64.zip.sha256) |

## Install the Mac beta

1. Choose **Apple menu  → About This Mac**. If **Chip** shows an Apple M-series chip, download the Apple silicon ZIP. If **Processor** shows Intel, download the Intel ZIP.
2. Double-click the ZIP in Finder. Drag **Legacy Account Manager.app** into **Applications**, then open it from there.
3. Choose **Add account**, name your profile and select **Save profile**. Leave the sign-in fields blank to sign in through the game. Select **Launch accounts** and choose **Tabs** or **Grid**.

The beta has an ad hoc signature and has not been notarized by Apple. If [macOS blocks the app](https://support.apple.com/en-us/102445), leave security protections enabled and [report the exact warning](#send-mac-diagnostics). The app may not have created a log yet.

For quest tracking, battle history and Global chat, leave **Settings → Send live game events to tools** enabled. See the [beta testing guide](https://github.com/CodySimonds65/LegacyAccountManager-Releases/releases/download/v0.6.2-beta.2/BETA-TESTING.md) for things to try.

## Install on Windows

- **Standalone EXE** — Download the file ending in `-standalone.exe` and run it from a folder you can write to.
- **Portable ZIP** — Extract the entire file ending in `-win-x64.zip`, then run `LegacyAccountManager.Desktop.exe` from that folder.
- **Checksums** — Compare the output of `Get-FileHash -Algorithm SHA256 <downloaded-file>` in PowerShell with the matching line in the checksums file.

Both Windows editions require the Microsoft Edge WebView2 Runtime. GitHub’s automatic source archives contain the files in this distribution repository.

### First launch on Windows

1. Close any older copy of Legacy. Choose **Add account** and name the profile. Leave the username and password blank if you prefer to sign in manually or use Google or Discord.
2. Assign profiles to slots and choose **Launch accounts**. Each profile keeps its own browser session. For manual sign-in, press **Go** when the game finishes loading.
3. **Settings → Send live game events to plugins** is on by default for quest progress, battle history and badge-aware XP estimates. If you turned it off, Legacy keeps that choice.
4. Select **Follow active game** in a tool to make it switch accounts with your game tabs. Turn it off to keep that tool on one account.

## Automatic updates

Legacy checks for updates at startup by default. When a compatible update is available, Legacy asks before downloading it and restarting. Restarting closes open games.

- **Windows** checks stable releases only. The Mac beta won't trigger a Windows update prompt.
- **Mac** checks for builds that match your processor, including betas. Choose **Install and restart** or **Later**. You can also use **Settings → Check for updates** at any time or turn off **Check for updates at startup**.

## Included tools

**Quest Helper** shows objectives, battle checklists and route markers. Open the in-game Quest Log to refresh a missing objective. **XP Tracker** measures earned XP and **XP Calculator** estimates future gains. **Global chat** shows level announcements and counts unread messages.

On Windows, open the wrench menu and select **Plugin hub**. On Mac, select **Plugins** in the top bar. Choose **Install** beside a plugin to add it. The Mac beta installs Badge Hunter by default.

| Plugin | What you can do |
| --- | --- |
| Party Sync | Compare each open account’s map, dungeon floor and battle credit. |
| Badge Hunter | Check badge requirements, unclaimed rewards and progress toward the next tier. Claim rewards in the game. |
| World Atlas | Explore maps and dungeons, look up quest contacts and show directions in the game. Pop out the map to keep it visible. |

When World Atlas is visible, **Map Global players** requests player locations through the game. Turn it off for manual lookups. Unknown players stay off the map and last-known positions expire after ten minutes.

## Community plugins

Browse the [Plugin Hub](https://github.com/CodySimonds65/FourFoldAccountManager-plugin-hub) or start with the [community plugin template](https://github.com/CodySimonds65/FourFoldAccountManager-plugin-template).

## Support

[Report a problem](https://github.com/CodySimonds65/LegacyAccountManager-Releases/issues/new) with your Legacy version, operating system version, steps to reproduce it, what you expected and what happened.

### Send Mac diagnostics

**GitHub issues and [file attachments](https://docs.github.com/en/get-started/writing-on-github/working-with-advanced-formatting/attaching-files) are public.** Legacy saves reports locally and never uploads them automatically. Review the file before sharing. Remove account details and private messages from screenshots. Never share passwords, sign-in codes, profile files or browser data.

1. Note when the problem happened, including your time zone. If Legacy crashed, reopen it.
2. Select **Settings → Save diagnostic report** and save `Legacy-Mac-diagnostics.txt`. The report includes app and system versions, graphics status and recent app events.
3. Open the file in TextEdit and review it. [Open a GitHub issue](https://github.com/CodySimonds65/LegacyAccountManager-Releases/issues/new), mention whether your Mac uses Apple silicon or Intel, and describe the problem. Drag the reviewed text file into the issue description, wait for the upload to finish, then submit the issue. If you're unsure what to share, submit the issue without a file.

**If Legacy won't open**, choose **Show diagnostics folder** in the startup error dialog. Alternatively, press **Shift-Command-G** in Finder and enter `~/Library/Application Support/Legacy Account Manager/Diagnostics/`. Open `events.log` and, if needed, the older `events.log.1` in TextEdit. Copy only the relevant lines around the time of the problem into your issue after reviewing them.
