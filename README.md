# Legacy Account Manager

**[Download Legacy for Windows or Mac](https://codysimonds65.github.io/LegacyAccountManager-Releases/)** · [Installation help](https://codysimonds65.github.io/LegacyAccountManager-Releases/#install)

Play [Sacred Seasons](https://sacredseason1.com/game) in separate account tabs or side by side in a grid. Keep your quest route, XP estimates and Global chat beside the game, or pop the tools out onto a second screen.

## Downloads

| Platform | Release | Download |
| --- | --- | --- |
| Windows x64 | [v0.6.15 · Stable](https://github.com/CodySimonds65/LegacyAccountManager-Releases/releases/tag/v0.6.15) | [Windows downloads](https://github.com/CodySimonds65/LegacyAccountManager-Releases/releases/latest) |
| Mac with Apple silicon | [v0.6.15-beta.1 · Beta](https://github.com/CodySimonds65/LegacyAccountManager-Releases/releases/tag/v0.6.15-beta.1) | [Apple silicon ZIP](https://github.com/CodySimonds65/LegacyAccountManager-Releases/releases/download/v0.6.15-beta.1/LegacyAccountManager-v0.6.15-beta.1-mac-arm64.zip) · [SHA-256](https://github.com/CodySimonds65/LegacyAccountManager-Releases/releases/download/v0.6.15-beta.1/LegacyAccountManager-v0.6.15-beta.1-mac-arm64.zip.sha256) |
| Mac with Intel | [v0.6.15-beta.1 · Beta](https://github.com/CodySimonds65/LegacyAccountManager-Releases/releases/tag/v0.6.15-beta.1) | [Intel ZIP](https://github.com/CodySimonds65/LegacyAccountManager-Releases/releases/download/v0.6.15-beta.1/LegacyAccountManager-v0.6.15-beta.1-mac-x64.zip) · [SHA-256](https://github.com/CodySimonds65/LegacyAccountManager-Releases/releases/download/v0.6.15-beta.1/LegacyAccountManager-v0.6.15-beta.1-mac-x64.zip.sha256) |

**New in v0.6.15** — On Windows, Legacy now fits small and scaled screens instead of opening larger than them, and its window can be made much smaller. On Windows and Mac, quest auto-select skips new quests behind locked doors, Giant Smackdown leads to the right dungeons, and resizing a screen marker right after drawing it is kept.

**Game controls** — Only the focused game plays sound by default. The toolbar speaker remembers the volume for each screen. Drag the title of Leaderboards, EXP per hour or Chat to move it, or hold **Alt** (**Option** on Mac) and drag inside to resize. Your layout carries over to other accounts unless you turn off sharing in Settings.

## Install the Mac beta

1. Choose **Apple menu  → About This Mac**. If **Chip** shows an Apple M-series chip, download the Apple silicon ZIP. If **Processor** shows Intel, download the Intel ZIP.
2. Double-click the ZIP in Finder. Drag **Legacy Account Manager.app** into **Applications**, then open it from there.
3. Choose **Add account**, name your profile and select **Save profile**. Leave the sign-in fields blank to sign in through the game. Select **Launch accounts** and choose **Tabs** or **Grid**.

The beta has an ad hoc signature and has not been notarized by Apple. If [macOS blocks the app](https://support.apple.com/en-us/102445), leave security protections enabled and [report the exact warning](#support). The app may not have created a log yet.

For the arena counter, quest tracking, battle history and Global chat, leave **Settings → Send live game events to tools** enabled. See the [beta testing guide](https://github.com/CodySimonds65/LegacyAccountManager-Releases/releases/download/v0.6.15-beta.1/BETA-TESTING.md) for things to try.

## Install on Windows

- **Standalone EXE** — Download the file ending in `-standalone.exe` and run it from a folder you can write to.
- **Portable ZIP** — Extract the entire file ending in `-win-x64.zip`, then run `LegacyAccountManager.Desktop.exe` from that folder.
- **Checksums** — Compare the output of `Get-FileHash -Algorithm SHA256 <downloaded-file>` in PowerShell with the matching line in the checksums file.

Both Windows editions require the Microsoft Edge WebView2 Runtime. GitHub’s automatic source archives contain distribution documentation. Use the EXE or platform ZIP to install Legacy.

### First launch on Windows

1. Close any older copy of Legacy. Choose **Add account** and name the profile. Leave the username and password blank if you prefer to sign in manually or use Google or Discord.
2. Assign profiles to slots and choose **Launch accounts**. Each profile keeps its own browser session. For manual sign-in, press **Go** when the game finishes loading.
3. **Settings → Send live game events to plugins** is on by default for the arena counter, quest progress, battle history and badge-aware XP estimates. If you turned it off, Legacy keeps that choice.
4. Select **Follow active game** in a tool to make it switch accounts with your game tabs. Turn it off to keep that tool on one account.

## Automatic updates

Starting with v0.6.11, Legacy checks at launch and every 15 minutes by default. Click **What's new** at the top right to read the notes. Choose **Later** to keep playing or **Update & restart** to download and verify the update before Legacy closes your games and restarts. On older versions, use the existing update prompt once to get the new indicator.

- **Windows** checks stable releases only. The Mac beta won't trigger a Windows update prompt.
- **Mac** checks for builds that match your processor, including betas. You can also use **Settings → Check for updates** at any time or turn off **Check for updates automatically**.

## Included tools

**Quest Helper** shows objectives, battle checklists and route markers. Open the in-game Quest Log to refresh a missing objective. **XP Calculator** estimates future gains. **Global chat** shows level announcements and counts unread messages.

**XP Tracker** shows XP per hour and your current arena, floor and room. Rooms start at 1 on each floor. Clear **Show arena counter** to hide the counter for all accounts. Legacy remembers this setting. With live events enabled, each account also shows its seven most recent arena clears, including time from the first battle to exit, XP gained and XP/hour. Choose **Runs** in the game's **EXP per hour** title bar to move the run table to the bottom center.

On Windows, open the wrench menu and select **Plugin hub**. On Mac, select **Plugins** in the top bar. Choose **Install** beside a plugin to add it. Both versions install Badge Hunter by default. You can disable or remove it.

| Plugin | What you can do |
| --- | --- |
| Party Sync | Compare each open account’s map, dungeon floor and battle credit. |
| Badge Hunter | Check requirements and unclaimed rewards. With live events enabled, progress refreshes after arena clears and every 30 seconds. Time to the next tier uses timed clears for that account and arena. Claim rewards in the game. |
| World Atlas | Explore maps and plan arena routes. Turn on **Share BI3 discoveries across accounts** to combine rooms, exits, enemy HP and battle EXP. Turn it off to restore individual maps. |
| Screen Marker | Open **Marks → + New marker** and draw a box, dot or line. Press **Enter** to save or **Esc** to cancel. Toggle each saved marker in the list. |

When World Atlas is visible, **Map Global players** requests player locations through the game. Turn it off for manual lookups. Players with a known region appear there even when their exact room is unknown. Select **Unplaced** for players with no known region. Last-known positions expire after ten minutes.

## Community plugins

Browse the [Plugin Hub](https://github.com/CodySimonds65/FourFoldAccountManager-plugin-hub) or start with the [community plugin template](https://github.com/CodySimonds65/FourFoldAccountManager-plugin-template).

## Support

Choose **Settings → Report a bug** on Windows or Mac. You can send a report directly to the Legacy maintainer without a GitHub or Google account.

1. Describe what you clicked, what you expected, and what happened. Include the time and time zone if relevant.
2. Optionally enable **Include diagnostics**. The preview shows the report ID, platform, version, your description and any diagnostics you chose. Diagnostics include system and app versions, counts and recent events. Leave out passwords, codes, player names, chat and other personal details.
3. Review the preview and choose **Send report** to deliver it to a private Google Drive folder. Keep the report ID for follow-up. If you don't get confirmation, retry without editing the report or choose **Save copy** to keep a local text file.

### Mac diagnostics

If Legacy crashed, reopen it before reporting. **Settings → Save diagnostic report** also saves a local text file without submitting anything. If the app won't start, choose **Show diagnostics folder** in the startup error dialog. Alternatively, press **Shift-Command-G** in Finder and enter `~/Library/Application Support/Legacy Account Manager/Diagnostics/`. Review `events.log` and, if needed, `events.log.1`.

You can also [open a public GitHub issue](https://github.com/CodySimonds65/LegacyAccountManager-Releases/issues/new). Issues and attachments are public. Keep private reports, browser data and profile files out of issues.
