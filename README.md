# Megatrends Cards · data

Open data behind [Megatrends Cards](https://megatrends.cards): 30 megatrends in 6 clusters, with the text of every card, its indicator, the data series and the research that backs each figure. English and Spanish.

**Site:** https://megatrends.cards · **What it is:** https://megatrends.cards/en/about/ · **Sources page:** https://megatrends.cards/fuentes/ (sources by cluster and megatrend) · **Changes:** [CHANGELOG.md](CHANGELOG.md)

*Datos abiertos de Megatrends Cards: 30 megatendencias en 6 clústeres, con el texto de cada carta, su indicador, las series de datos y la investigación que respalda cada cifra. En español e inglés. La página de fuentes cambia de idioma con el botón EN / ES.*

## What is here

```
data/
  clusters.yaml           6 clusters (DESTEP): names, descriptions, colours, megatrends
  megatrends/MT01.yaml…   card text in EN and ES (approved 19-12-2026)
  sources/MT01.yaml…      references with role, DOI and the finding each one supports
  indicators.yaml         which data series feeds each card (world series and country map)
  series/                 downloaded series as CSV
scripts/
  validate.py             checks that everything is complete and consistent
  fetch_series.py         downloads the series (World Bank, Our World in Data, NASA, NOAA)
  check_dois.py           checks every DOI against Crossref
  build_site.py           builds the sources page and docs/megatrends.json
reports/                  results of the last download and DOI check
docs/                     the sources page, published at /fuentes/
site/                     the Megatrends Cards site, published at megatrends.cards
paginas/                  builds one static page per megatrend and language (site/es, site/en), and the About page (texts in paginas/acerca/)
contador/                 the site's own usage counter (daily totals, no cookies or identifiers)
entrada/                     the opening line of the home page: texts, generator and tests (writes site/entrada.js)
CHANGELOG.md              every delivery to the public site
```

## How changes reach the site · Protocolo de publicación

1. Corrections are grouped in packages (pending list: Google Sheet «MTC Pendientes»).
2. Each package is made and tested in the draft (a private Claude artifact), on mobile first.
3. After David's review, the files are copied to `site/` in one commit and the change is written in `CHANGELOG.md`.
4. Every push to `main` validates the data and publishes `site/` + the sources page with GitHub Pages.
5. Urgent fixes go out alone, tagged `hotfix`.

*Cada paquete se prueba en el borrador, David lo revisa, se copia a `site/` en un commit y se anota en el CHANGELOG. Cada push a `main` publica el sitio.*

## The framework

| Cluster | Megatrends |
|---|---|
| C01 Planet Earth | MT01 Climate change · MT03 Water · MT04 Food · MT05 Pollution · MT06 Biodiversity |
| C02 Demography | MT07 Ageing · MT08 Gender roles and diversity · MT09 Public health · MT10 Urban development · MT11 Migration |
| C03 Society | MT12 Education and knowledge · MT13 Work · MT14 Virtualization and ubiquity · MT15 Consumption · MT16 Loneliness and new households |
| C04 Technology | MT02 Energy transition · MT17 Artificial intelligence · MT18 Data revolution · MT19 Biotechnology · MT20 Humans and space |
| C05 Economy | MT21 Shift of economic power · MT22 Economic fragility · MT23 Inequality · MT24 Poverty and new horizons · MT25 Trade and fragmentation |
| C06 Politics | MT26 Political power · MT27 International cooperation · MT28 Security and surveillance · MT29 Next-generation warfare · MT30 Trust in institutions |

MT02 keeps its number but sits in Technology, so that every cluster has five megatrends.

## How each reference is labelled

- **Data** quantifies the trend.
- **Measurement** defines or assesses the indicator.
- **Debate** questions its validity.
- **Scenario** is a conditional projection, not a forecast.

A ✓ on the page means the DOI exists in Crossref and its title and year match.

## How it stays up to date

- Every change to `main` is validated and the page is rebuilt.
- On the 3rd of each month a workflow downloads the series again, re-checks the DOIs and opens a pull request. Nothing is published until it is reviewed.
- The figures in the card texts never change by themselves: if a series moves, the card is updated by hand and the date of approval changes.

To run it locally:

```
pip install -r requirements.txt
python scripts/fetch_series.py
python scripts/check_dois.py --write
python scripts/validate.py
python scripts/build_site.py
```

## License

The data and texts are published under [CC BY 4.0](LICENSE). You may share and adapt them, including in workshops and classes, crediting **“Megatrends Cards · Albus Studio”** with a link to the site.

Third-party data series keep their own licences (World Bank: CC BY 4.0; Our World in Data: CC BY 4.0; NASA and NOAA: public domain). The papers listed in `sources/` belong to their authors; only their bibliographic data are published here.
