# Storage Automation — ECAD Chip Building Zone

**Zone:** `Z-ECAD-010` ECAD and PCB assembly cell  
**Controls status:** Proposed  
**Guide revision:** B · 26 November 2026

## Purpose

Organize product files with templates and terminal automation, then copy a release package between computer storage locations or to a USB-connected device. Power, processors, memory chips, filesystems, and USB interfaces are treated as separate layers.

## Documents in this folder

| File | Role |
|---|---|
| `FlexVision_Storage_Automation_and_USB_Data_Flow_Research_2026-11-26_RevB.md` | Engineering guide: templates, terminal automation, package layout, USB power/data distinction, transfer record, risks, and SA-001…SA-010 validation matrix |

## Proposed package layout

```text
<DESTINATION_ROOT>/
  <PRODUCT_ID>/
    <REVISION>/
      CAD/
      Manufacturing/
      Firmware/
      BOM/
      Drawings/
      Test_Evidence/
      manifest.json
      transfer_log.csv
```

## Transfer states

`Proposed` → `Pending` → `Validated` → `Copied` → `Verified` → `Released`

Use `Failed` for errors. Do not mark `Verified` only because a command returned without an error.

## Unresolved for implementation

Target OS, terminal, template engine, approved source/destination paths, USB device model and data mode, hash/overwrite policy, and release owner remain **Unknown** or **Proposed** until filled for a real run.
