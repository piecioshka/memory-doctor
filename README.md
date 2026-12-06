# memory-doctor 🩺

![Memory doctor](docs/banner.png)

🔨 Watch the JavaScript heap of your browser live, with device details at a glance.

**Open it:** https://piecioshka.github.io/memory-doctor/

## Features 🎉

- 📊 Used, allocated and maximum heap size in binary units _(MiB, GiB)_
- 📈 Chart of the last 2 minutes, refreshed every second
- ⏸️ Pause and resume the updates _(button or <kbd>P</kbd>)_
- 💻 Device details: browser, platform, CPU threads, device memory and User-Agent
- 🌗 Light and dark theme
- 🇬🇧 English and Polish 🇵🇱
- ⌨️ Keyboard shortcuts _(press <kbd>?</kbd>)_
- 🪶 No framework, under 10 KB gzipped

> [!NOTE]
>
> Heap size comes from `performance.memory`, which only Chromium-based browsers (Chrome, Edge, Opera, Brave) provide. Chrome rounds the values and refreshes them rarely. Start it with `--enable-precise-memory-info` to see exact values every second ([how](#exact-values-in-chrome-)).

## Exact values in Chrome 🎯

Chrome reads the flag only when it starts, so a window of an already running Chrome ignores it. The commands below open a separate Chrome profile, so you do not have to quit the one you use.

**macOS** (Terminal):

```bash
open -na "Google Chrome" --args --enable-precise-memory-info --user-data-dir="$TMPDIR/memory-doctor-chrome" https://piecioshka.github.io/memory-doctor/
```

**Windows** (PowerShell):

```powershell
Start-Process chrome -ArgumentList '--enable-precise-memory-info', "--user-data-dir=$env:TEMP\memory-doctor-chrome", 'https://piecioshka.github.io/memory-doctor/'
```

**Linux** (terminal, use `chromium` instead of `google-chrome` if that is your browser):

```bash
google-chrome --enable-precise-memory-info --user-data-dir=/tmp/memory-doctor-chrome https://piecioshka.github.io/memory-doctor/
```

The chart should now move every second.

## Screenshots 📸

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/screenshots/heap-dark.png" />
  <img src="docs/screenshots/heap-light.png" alt="Memory doctor showing the JavaScript heap and device details" />
</picture>

## License 📄

[The MIT License](https://piecioshka.mit-license.org) @ 2018
