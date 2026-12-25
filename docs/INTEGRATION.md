# Host integration contract

| Field | Value |
| --- | --- |
| Saver ID | `thin-film-drift` |
| Repository | `jeremykenedy/thin-film-drift` |
| Package | `com.jeremykenedy.thinfilmdrift` |
| Dream | `com.jeremykenedy.thinfilmdrift/.FilmDreamService` |
| Settings | `com.jeremykenedy.thinfilmdrift/.SettingsActivity` |
| APK | `thin-film-drift.apk` |
| Checksum | `thin-film-drift.apk.sha256` |
| Preview | `res/drawable-nodpi/screensaver_preview.jpg` |
| Schema | `content://com.jeremykenedy.thinfilmdrift.settings/schema` |
| Values | `content://com.jeremykenedy.thinfilmdrift.settings/settings` |

Use [the 1.0.0 release](https://github.com/jeremykenedy/thin-film-drift/releases/tag/v1.0.0) and verify the APK against its checksum. The signing certificate SHA256 is `7e0563f900487b6c55e1c6a819fee2dfaf1c3888e737912f763641f9f4b65250`.

Query the provider for accepted values, then write one key at a time. Settings apply when the next preview or dream begins.

```sh
adb -s YOUR_TV_IP:5555 shell content query --uri content://com.jeremykenedy.thinfilmdrift.settings/schema
adb -s YOUR_TV_IP:5555 shell content update --uri content://com.jeremykenedy.thinfilmdrift.settings/settings --bind key:s:palette --bind value:s:polar
```

The provider exposes only visual preferences. Fire TV UI discovers the installed DreamService independently of its download catalog. For a new catalog pin, check the exact release size and digest, regenerate the preview from the reviewed scene, and verify selection, preview and Back on TV. The Toolkit registry uses the same ID, component and APK name.

The preview activity is `com.jeremykenedy.thinfilmdrift/.PreviewActivity`. API 23 is the minimum. The Apache-2.0 release APK has 54181 bytes. Its SHA-256 digest is `88e01dede32f6963f6528121d8f042b71b8881cc96aa2ec2de0fd142d2769bd5`.
