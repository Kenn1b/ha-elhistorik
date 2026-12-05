# Elhistorik för Home Assistant

Ett Lovelace-kort som visar hur mycket el hemmet drar och vad det kostar över tid: per dygn, per månad, per veckodag och per apparat. Datan kommer från en enkel CSV-fil som en automation fyller på med en rad varje natt.

Kortet är tänkt att ligga ensamt i en egen panel i sidomenyn, bakom vanlig HA-inloggning.

![Elhistorik i ljust läge](docs/screenshot-ljust.png)

<details>
<summary>Mörkt läge</summary>

![Elhistorik i mörkt läge](docs/screenshot-morkt.png)

</details>

*Bilderna visar påhittad exempeldata.*

## Vad kortet visar

- **Periodval:** 30 dagar, 90 dagar, 12 månader eller allt.
- **Fyra rutor:** förbrukning, kostnad, snitt per dag och snittpris (kr/kWh), med jämförelse mot perioden före.
- **Förbrukning och kostnad** som staplar per dag med 7-dagarsmedel, eller per månad för längre perioder.
- **Apparater:** hur mycket varje uppmätt apparat drog i perioden och dess andel av hemmets total.
- **Veckodagar:** genomsnittlig förbrukning per veckodag.
- **Tabell:** alla dygn med kostnad, total och varje apparat.

Kortet följer HA:s ljusa och mörka läge och fungerar på mobilen.

## Så fungerar det

```
automation (23:59:30) ──► shell_command.logga_el ──► elforbrukning.csv
                                                           │
el-historik-card ◄── shell_command.el_las (cat) ◄──────────┘
```

CSV-filen kan ligga var som helst som HA kommer åt, till exempel en nätverksdelning monterad under Inställningar → System → Lagring (den hamnar då under `/share/<namn>`). Kortet läser filen genom ett shell-kommando i stället för via `/local/`, så historiken aldrig blir åtkomlig utan inloggning.

### CSV-formatet

Semikolonseparerad, en rad per dygn, med rubrikrad:

```
datum;kwh;kostnad;tvatt;tork;disk;truenas;kaffe;airfryer;panel_hall;panel_sovrum;qi
2026-12-04;14.237;31.902;0.812;1.345;0.903;1.104;0.121;0.0;0.096;0.088;0.054
```

`kwh` och `kostnad` gäller hela hemmet. Efter dem kommer en kolumn per apparat. Tomma fält är tillåtna, och om samma datum förekommer två gånger gäller den sista raden.

## Installation

### 1. Shell-kommandon

Lägg till i `configuration.yaml` och ändra sökvägen till där filen ska ligga:

```yaml
shell_command:
  logga_el: >-
    sh -c 'f=/share/dokument/elforbrukning.csv;
    [ -s "$f" ] || echo "datum;kwh;kostnad;tvatt;tork;disk;truenas;kaffe;airfryer;panel_hall;panel_sovrum;qi" > "$f";
    echo "{{ rad }}" >> "$f"'
  el_las: cat /share/dokument/elforbrukning.csv
```

Ladda om under Verktyg → YAML → Shell-kommandon.

### 2. Automationen

[`automation.yaml`](automation.yaml) skriver nattens rad. Den hämtar gårdagens förbrukning och kostnad ur [Tibber](https://www.home-assistant.io/integrations/tibber/)-integrationens statistik och apparaternas dygnsvärden från dagliga [utility_meter](https://www.home-assistant.io/integrations/utility_meter/)-sensorer (attributet `last_period`).

Byt ut `DITT_HEM_ID` och sensornamnen mot dina egna, och klistra in den i automationsredigeraren via **Redigera i YAML**. Har du en annan elleverantör räcker det att `rad` blir `datum;kwh;kostnad;...` på något annat sätt.

Om Tibber inte hunnit skicka hela dygnet lämnas `kwh` och `kostnad` tomma, och du får en notis i HA i stället för felaktiga siffror.

### 3. Kortet

**Via Marketplace (HACS):** öppna Inställningar → Marketplace (HACS på äldre Home Assistant) → ⋮ → **Anpassade repositories**, lägg till `https://github.com/Kenn1b/ha-elhistorik` med kategorin **Dashboard** och installera **Elhistorik**. Resursen läggs till automatiskt.

**Manuellt:** lägg `el-historik-card.js` i `/config/www/el/` och lägg till resursen under Inställningar → Kontrollpaneler → ⋮ → Resurser: `/local/el/el-historik-card.js`, typ JavaScript-modul.

Skapa sedan en ny kontrollpanel, till exempel "Elhistorik", och lägg kortet i en vy av typen **Panel**:

```yaml
views:
  - title: Elhistorik
    path: historik
    type: panel
    cards:
      - type: custom:el-historik-card
```

## Konfiguration

Alla inställningar är valfria.

| Nyckel | Standard | Beskrivning |
| --- | --- | --- |
| `devices` | tvätt, tork, disk, TrueNAS, kaffe, airfryer, panel hall, panel sovrum, Qi | Apparatkolumnerna i CSV-filen, i samma ordning som i filen. |
| `shell_command` | `el_las` | Shell-kommandot som skriver ut CSV-filen. |
| `theme` | följer HA | `light` eller `dark` för att låsa färgläget. |

Varje apparat anges med kolumnnamn, visningsnamn och ett kort namn till tabellen:

```yaml
type: custom:el-historik-card
devices:
  - column: tvatt
    name: Tvättmaskin
    short: Tvätt
  - column: elbil
    name: Elbilsladdare
    short: Bil
```

Kolumnerna efter `kwh` och `kostnad` läses i den ordning `devices` anger, så listan måste stämma med filen.

## Släkting

[ha-elkollen](https://github.com/Kenn1b/ha-elkollen) är ett enklare kort som läser direkt ur HA:s statistik och visar dygnet, vart elen tog vägen och en månadsprognos, utan någon CSV-fil.
