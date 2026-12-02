# Cursor IDE MAVS local verification sequence

Run in a terminal opened at the actual MAVS checkout. These commands inspect local state and do not install dependencies or modify source.

```sh
git rev-parse --show-toplevel
git remote -v
git rev-parse HEAD
git status --short
rg -n "UpdateMavsVehicle" .
```

1. Record the checkout path, remote, commit SHA, and clean/dirty state.
2. Review the matching API declaration, Python binding, and documented usages. Record the exact call signature, parameter units, return value, source path, and commit. A no-match means only that the current checkout search returned no match.
3. Follow this pinned checkout's own build and Python setup instructions. Record the chosen interpreter, package version, and documented import smoke test. Do not assume or install an environment first.
4. Run the smallest documented vehicle update using the source-verified signature. Capture expected and observed state, errors/logs, and evidence.
5. Run fixed camera tracing, route navigation, dry baseline, snow, and ice cases against the same revision. Record vehicle/sensor/terrain inputs, seed if supported, expected and observed metrics, and evidence.
6. Do not infer method arguments, friction coefficients, simulator defaults, package names, or build commands. Mark Verified only after source, revision, observed result, and evidence are recorded.
