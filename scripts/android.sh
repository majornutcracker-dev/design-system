#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"

# Only these OS usernames get repo-local GRADLE_USER_HOME (gradle-home-local/).
# Everyone else uses the default ~/.gradle. Add names separated by spaces.
GRADLE_HOME_LOCAL_USERS="joshuapariona"

CURRENT_USER="${USER:-$(id -un)}"
USE_LOCAL_GRADLE_HOME=0
for allowed in ${GRADLE_HOME_LOCAL_USERS}; do
  if [[ "${CURRENT_USER}" == "${allowed}" ]]; then
    USE_LOCAL_GRADLE_HOME=1
    break
  fi
done

if [[ "${USE_LOCAL_GRADLE_HOME}" -eq 1 ]]; then
  export GRADLE_USER_HOME="${ROOT}/gradle-home-local"
  mkdir -p "${GRADLE_USER_HOME}"
fi

cd "${ROOT}/apps/example-react-native"
EXPO="${ROOT}/node_modules/.bin/expo"
if [[ ! -x "${EXPO}" ]]; then
  EXPO="$(command -v expo)"
fi
exec "${EXPO}" run:android "$@"
