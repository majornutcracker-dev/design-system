# Android Gradle notes

## Repo-local `GRADLE_USER_HOME` (opt-in by OS username)

[`scripts/android.sh`](../scripts/android.sh) runs for `yarn android` / `yarn dev:react-native:android`.

It sets `GRADLE_USER_HOME=<repo>/gradle-home-local` **only** if the current OS user (`$USER`) is listed in `GRADLE_HOME_LOCAL_USERS` inside that script. Other users keep the default `~/.gradle`.

```bash
# in scripts/android.sh
GRADLE_HOME_LOCAL_USERS="joshuapariona"
# multiple: GRADLE_HOME_LOCAL_USERS="joshuapariona alice bob"
```

`gradle-home-local/` is **gitignored**. Allowed users may delete it anytime; the next Android build recreates it.

This is **not required** for contributors. It exists for machines where `~/.gradle` (or a custom cache layout) breaks Android builds.

Override anytime without editing the list:

```bash
GRADLE_USER_HOME=/path/to/fresh/dir yarn android
```

## Symlinked `~/.gradle/caches` (optional space-saving)

Some developers symlink Gradle caches to an external volume to save space on the system disk, for example:

```bash
mv ~/.gradle/caches /Volumes/SomeDisk/Android/caches
ln -s /Volumes/SomeDisk/Android/caches ~/.gradle/caches
```

**This is optional and can break Android builds.** A known failure mode with React Native / Expo (`@react-native/gradle-plugin`) is:

```text
Unresolved reference 'libs'
```

in `node_modules/@react-native/gradle-plugin/build.gradle.kts` while Gradle configures the included build (version-catalog / Kotlin DSL accessors). Corrupted or flaky transforms under a cache on an external drive (especially via symlink) are a common trigger.

### If you hit that error

1. Add your OS username to `GRADLE_HOME_LOCAL_USERS` in `scripts/android.sh`, or temporarily:

   ```bash
   GRADLE_USER_HOME=/path/to/fresh/dir yarn android
   ```

2. Stop daemons: `cd apps/example-react-native/android && ./gradlew --stop`

3. Do **not** assume Turbo Modules are the cause — the failure is usually Gradle cache / composite plugin setup.

4. Avoid pointing `GRADLE_USER_HOME` or `~/.gradle/caches` at unstable external volumes unless you accept the risk.

Turbo does not pass through `GRADLE_USER_HOME` from the shell for Android; the script above decides whether to set the repo-local home.
