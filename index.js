(function () {
    const api = window.SubwayBuilderAPI;
    const LOG = '[Istanbul Mod]';
    if (!api) { console.error(LOG, 'SubwayBuilderAPI not found!'); return; }

    const t = api.utils.i18n.create({
        en: {
            description: 'Build the metro Istanbul deserves, from Istanbul Airport to Gebze, spanning both continents.',
            notification: 'Welcome to Istanbul!\n\nIf the map is blank, make sure run_mac-linux.sh (or run_windows.bat) is running from the mod folder. Keep the terminal window open, then restart the game.\n\nPress Ctrl + Shift + R (Cmd + Option + R on Mac) from the main menu to load mods.\n\nEnjoy!'
        },
        fr: {
            description: 'Construisez le metro qu\'Istanbul merite, de l\'aeroport IST a Gebze, sur les deux continents.',
            notification: 'Bienvenue a Istanbul !\n\nSi la carte est vide, verifiez que run_mac-linux.sh (ou run_windows.bat) tourne depuis le dossier du mod. Gardez le terminal ouvert, puis redemarrez le jeu.\n\nUtilisez Ctrl + Shift + R (Cmd + Option + R sur Mac) depuis le menu principal.\n\nBon jeu !'
        }
    });

    api.registerCity({
        name: 'Istanbul',
        code: 'IST',
        description: t('description'),
        population: 15500000,
        initialViewState: { zoom: 10, latitude: 41.0082, longitude: 28.9784, bearing: 0 }
    });

    api.cities.registerTab({ id: 'turkey-ist', label: 'Turkiye', cityCodes: ['IST'] });

    api.map.setTileURLOverride({
        cityCode: 'IST',
        tilesUrl: 'http://127.0.0.1:8080/IST/{z}/{x}/{y}.mvt',
        foundationTilesUrl: 'http://127.0.0.1:8080/IST_foundations/{z}/{x}/{y}.mvt',
        maxZoom: 15
    });

    api.cities.setCityDataFiles('IST', {
        buildingsIndex: '/data/IST/buildings_index.bin.gz',
        demandData: '/data/IST/demand_data.json.gz',
        roads: '/data/IST/roads.geojson.gz',
        runwaysTaxiways: '/data/IST/runways_taxiways.geojson.gz',
        oceanDepthIndex: '/data/IST/ocean_depth_index.json.gz',
        oceanDepthContours: '/data/IST/ocean_depth_index_contours.json.gz'
    });

    api.map.setLayerOverride({
        layerId: 'parks-large',
        sourceLayer: 'landuse',
        filter: ['in', ['get', 'kind'], ['literal',
            ['park','garden','nature_reserve','grass','cemetery','golf_course',
             'forest','wood','meadow','village_green','recreation_ground','pitch','zoo','allotments']]]
    });

    api.map.setLayerOverride({
        layerId: 'airports',
        sourceLayer: 'landuse',
        filter: ['==', ['get', 'kind'], 'aerodrome']
    });

    api.hooks.onCityLoad(function(cityCode) {
        if (cityCode === 'IST') api.ui.showNotification(t('notification'), 'info');
    });

    console.log(LOG, 'Istanbul mod loaded successfully!');
})();
