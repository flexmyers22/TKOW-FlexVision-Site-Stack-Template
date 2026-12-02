# Building BMS bridge (Proposed)

Links the **n8n BMS Digital Plan Rev B** Building Management System entity to this twin’s electrical topology.

| Plan ID | Twin meaning | Viewer zone | Notes |
|---------|--------------|-------------|-------|
| `BBMS-001` | Building Management System | `BBMS` exterior yard behind XFMR | Supervisory / telemetry — not in `topology.json` yet as a power asset |
| `BMS-001` | Battery Management System | `BESS` exterior yard behind XFMR | Existing under `BESS-001` |
| `CTRL-001` | Site controller | `BBMS` exterior yard | Supervisory dispatch |

Viewer register: `toluene-facility-viewer/docs/n8n-bms-digital-plan/data/electrical-connections-register.json`

Do not merge BBMS and BMS entity types. Both yards are outside the facility behind the transformer.
