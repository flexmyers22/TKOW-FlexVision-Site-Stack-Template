# Flex-Vision OS — Rev G review handoff

Candidate website log: 1.02. Proposed application architecture and offline synthetic demonstration, not production integration. This public source-only extract from the private engineering-library package deliberately omits binary artifacts, original attachments, private Library IDs, historical ZIPs, and project credentials. The 33-page PDF and complete 65-file ZIP remain in the authorized Library.

Start with [PRD](docs/PRD_RevG.md), [research report](docs/FlexVision_Master_OS_Research_Report_RevG.md), [IDE prompt](docs/IDE_UPLOAD_PROMPT_RevG.txt), and [acceptance matrix](registry/acceptance_matrix.csv). The original six SVGs and definitions are included in icons/ and registry/.

From repository root, run:

```sh
python -m unittest discover -s docs/os/RevG/simulation -v
python docs/os/RevG/simulation/os_demo.py --out runs/demo-revg
```

Use a new output directory. The Python standard-library-only demo makes synthetic queue, binary metadata and virtual switch/movement records. No live server, login, password change, database write, shell automation, or physical actuation. The example password audit has no credential or token. Do not execute unreviewed source files or run the read-only inventory outside the authorized database console. Existing production application files are unchanged. Five local unit tests passed; application build, authenticated provider integration, RLS, and deployment remain pending.
