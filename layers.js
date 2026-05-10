var wms_layers = [];

var format_monnier3409934099cadastreparcelles_0 = new ol.format.GeoJSON();
var features_monnier3409934099cadastreparcelles_0 = format_monnier3409934099cadastreparcelles_0.readFeatures(json_monnier3409934099cadastreparcelles_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_monnier3409934099cadastreparcelles_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_monnier3409934099cadastreparcelles_0.addFeatures(features_monnier3409934099cadastreparcelles_0);
var lyr_monnier3409934099cadastreparcelles_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_monnier3409934099cadastreparcelles_0, 
                style: style_monnier3409934099cadastreparcelles_0,
                popuplayertitle: 'monnier34099 — 34099cadastreparcelles',
                interactive: true,
    title: 'monnier34099 — 34099cadastreparcelles<br />\
    <img src="styles/legend/monnier3409934099cadastreparcelles_0_0.png" /> CANTAGRILS SERVICES ET PROMOTION<br />\
    <img src="styles/legend/monnier3409934099cadastreparcelles_0_1.png" /> COMMUNE DE FERRIERES-LES-VERRERIES<br />\
    <img src="styles/legend/monnier3409934099cadastreparcelles_0_2.png" /> DEPARTEMENT DE L HERAULT<br />\
    <img src="styles/legend/monnier3409934099cadastreparcelles_0_3.png" /> GROUPEMENT FONCIER AGRICOLE DU DOMAINE DE POUS<br />\
    <img src="styles/legend/monnier3409934099cadastreparcelles_0_4.png" /> GROUPEMENT FONCIER RURAL DOMAINE DES JASSES<br />\
    <img src="styles/legend/monnier3409934099cadastreparcelles_0_5.png" /> GROUPEMENT FOREST DOMAINE COMBECAUDIERE<br />\
    <img src="styles/legend/monnier3409934099cadastreparcelles_0_6.png" /> GROUPEMENT FORESTIER DU POUS<br />\
    <img src="styles/legend/monnier3409934099cadastreparcelles_0_7.png" /> LAVANDA<br />\
    <img src="styles/legend/monnier3409934099cadastreparcelles_0_8.png" /> LEPICUVIN<br />\
    <img src="styles/legend/monnier3409934099cadastreparcelles_0_9.png" /> LES GARDIES<br />\
    <img src="styles/legend/monnier3409934099cadastreparcelles_0_10.png" /> LES VERRERIES<br />\
    <img src="styles/legend/monnier3409934099cadastreparcelles_0_11.png" /> PROPRIETAIRES DU BND 099 B0014<br />\
    <img src="styles/legend/monnier3409934099cadastreparcelles_0_12.png" /> PROPRIETAIRES DU BND 099 B0229<br />\
    <img src="styles/legend/monnier3409934099cadastreparcelles_0_13.png" /> SC PARTICULIERE DOMAINE DE GORNIES<br />\
    <img src="styles/legend/monnier3409934099cadastreparcelles_0_14.png" /> SCI DE LA LIQUIERE<br />\
    <img src="styles/legend/monnier3409934099cadastreparcelles_0_15.png" /> SCI LA GRAVIERE<br />\
    <img src="styles/legend/monnier3409934099cadastreparcelles_0_16.png" /> SCI NATI<br />\
    <img src="styles/legend/monnier3409934099cadastreparcelles_0_17.png" /> SIVOM A LA CARTE DU PATRIMOINE DE LORTHUS<br />\
    <img src="styles/legend/monnier3409934099cadastreparcelles_0_18.png" /> SOCIETE CIVILE IMMOBILIERE AGGOR<br />\
    <img src="styles/legend/monnier3409934099cadastreparcelles_0_19.png" /> SYNDICAT DU MASSIF DE MONNIER<br />\
    <img src="styles/legend/monnier3409934099cadastreparcelles_0_20.png" /> <br />\
    <img src="styles/legend/monnier3409934099cadastreparcelles_0_21.png" /> STUBBE<br />' });
var group_CADASTRE = new ol.layer.Group({
                                layers: [],
                                fold: 'open',
                                title: 'CADASTRE'});
var group_MONNIER = new ol.layer.Group({
                                layers: [lyr_monnier3409934099cadastreparcelles_0,],
                                fold: 'open',
                                title: 'MONNIER'});
var group_PORTAILURBANISME = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'PORTAIL URBANISME'});
var group_wfs_duzone_urba = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'wfs_du:zone_urba'});
var group_ESPACENATUREL = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'ESPACE NATUREL'});
var group_GEOPORTAIL = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'GEOPORTAIL'});
var group_ALEA = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'ALEA'});
var group_ARTIFICIALISATION = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'ARTIFICIALISATION'});
var group_ENEDIS = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'ENEDIS'});
var group_ADRESSE = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'ADRESSE'});
var group_ELEVATION = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'ELEVATION'});
var group_MESCARTES = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'MES CARTES'});

lyr_monnier3409934099cadastreparcelles_0.setVisible(true);
var layersList = [group_MONNIER];
lyr_monnier3409934099cadastreparcelles_0.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'commune': 'commune', 'prefixe': 'prefixe', 'section': 'section', 'numero': 'numero', 'contenance': 'contenance', 'arpente': 'arpente', 'created': 'created', 'updated': 'updated', '34099parcellesdespersonnesmorales_id': '34099parcellesdespersonnesmorales_id', '34099parcellesdespersonnesmorales__infos_commune.code_region': '34099parcellesdespersonnesmorales__infos_commune.code_region', '34099parcellesdespersonnesmorales_departement': '34099parcellesdespersonnesmorales_departement', '34099parcellesdespersonnesmorales__infos_commune.nom_region': '34099parcellesdespersonnesmorales__infos_commune.nom_region', '34099parcellesdespersonnesmorales_nature_culture': '34099parcellesdespersonnesmorales_nature_culture', '34099parcellesdespersonnesmorales_groupe_personne': '34099parcellesdespersonnesmorales_groupe_personne', '34099parcellesdespersonnesmorales_code_droit': '34099parcellesdespersonnesmorales_code_droit', '34099parcellesdespersonnesmorales_code_commune': '34099parcellesdespersonnesmorales_code_commune', '34099parcellesdespersonnesmorales_numero_majic': '34099parcellesdespersonnesmorales_numero_majic', '34099parcellesdespersonnesmorales_denomination': '34099parcellesdespersonnesmorales_denomination', '34099parcellesdespersonnesmorales_nom_commune': '34099parcellesdespersonnesmorales_nom_commune', '34099parcellesdespersonnesmorales__parcelle_coords.coord': '34099parcellesdespersonnesmorales__parcelle_coords.coord', '34099parcellesdespersonnesmorales__infos_commune.code_commune': '34099parcellesdespersonnesmorales__infos_commune.code_commune', '34099parcellesdespersonnesmorales_SUF': '34099parcellesdespersonnesmorales_SUF', '34099parcellesdespersonnesmorales_code_forme_juridique': '34099parcellesdespersonnesmorales_code_forme_juridique', '34099parcellesdespersonnesmorales_forme_juridique_abregee': '34099parcellesdespersonnesmorales_forme_juridique_abregee', '34099parcellesdespersonnesmorales__i': '34099parcellesdespersonnesmorales__i', '34099parcellesdespersonnesmorales_code_voie_rivoli': '34099parcellesdespersonnesmorales_code_voie_rivoli', '34099parcellesdespersonnesmorales__infos_commune.nom_epci': '34099parcellesdespersonnesmorales__infos_commune.nom_epci', '34099parcellesdespersonnesmorales_code_voie_majic': '34099parcellesdespersonnesmorales_code_voie_majic', '34099parcellesdespersonnesmorales__rand': '34099parcellesdespersonnesmorales__rand', '34099parcellesdespersonnesmorales_adresse': '34099parcellesdespersonnesmorales_adresse', '34099parcellesdespersonnesmorales_contenance_suf': '34099parcellesdespersonnesmorales_contenance_suf', '34099parcellesdespersonnesmorales_numero_siren': '34099parcellesdespersonnesmorales_numero_siren', '34099parcellesdespersonnesmorales__infos_commune.nom_commune': '34099parcellesdespersonnesmorales__infos_commune.nom_commune', '34099parcellesdespersonnesmorales_contenance_parcelle': '34099parcellesdespersonnesmorales_contenance_parcelle', '34099parcellesdespersonnesmorales__infos_commune.code_epci': '34099parcellesdespersonnesmorales__infos_commune.code_epci', '34099parcellesdespersonnesmorales__infos_commune.nom_departement': '34099parcellesdespersonnesmorales__infos_commune.nom_departement', '34099parcellesdespersonnesmorales__id': '34099parcellesdespersonnesmorales__id', });
lyr_monnier3409934099cadastreparcelles_0.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'commune': 'TextEdit', 'prefixe': 'TextEdit', 'section': 'TextEdit', 'numero': 'TextEdit', 'contenance': 'Range', 'arpente': 'CheckBox', 'created': 'DateTime', 'updated': 'DateTime', '34099parcellesdespersonnesmorales_id': 'TextEdit', '34099parcellesdespersonnesmorales__infos_commune.code_region': 'TextEdit', '34099parcellesdespersonnesmorales_departement': 'TextEdit', '34099parcellesdespersonnesmorales__infos_commune.nom_region': 'TextEdit', '34099parcellesdespersonnesmorales_nature_culture': 'TextEdit', '34099parcellesdespersonnesmorales_groupe_personne': 'Range', '34099parcellesdespersonnesmorales_code_droit': 'TextEdit', '34099parcellesdespersonnesmorales_code_commune': 'TextEdit', '34099parcellesdespersonnesmorales_numero_majic': 'TextEdit', '34099parcellesdespersonnesmorales_denomination': 'TextEdit', '34099parcellesdespersonnesmorales_nom_commune': 'TextEdit', '34099parcellesdespersonnesmorales__parcelle_coords.coord': 'TextEdit', '34099parcellesdespersonnesmorales__infos_commune.code_commune': 'TextEdit', '34099parcellesdespersonnesmorales_SUF': 'KeyValue', '34099parcellesdespersonnesmorales_code_forme_juridique': 'TextEdit', '34099parcellesdespersonnesmorales_forme_juridique_abregee': 'TextEdit', '34099parcellesdespersonnesmorales__i': 'Range', '34099parcellesdespersonnesmorales_code_voie_rivoli': 'TextEdit', '34099parcellesdespersonnesmorales__infos_commune.nom_epci': 'TextEdit', '34099parcellesdespersonnesmorales_code_voie_majic': 'Range', '34099parcellesdespersonnesmorales__rand': 'Range', '34099parcellesdespersonnesmorales_adresse': 'TextEdit', '34099parcellesdespersonnesmorales_contenance_suf': 'List', '34099parcellesdespersonnesmorales_numero_siren': 'TextEdit', '34099parcellesdespersonnesmorales__infos_commune.nom_commune': 'TextEdit', '34099parcellesdespersonnesmorales_contenance_parcelle': 'Range', '34099parcellesdespersonnesmorales__infos_commune.code_epci': 'TextEdit', '34099parcellesdespersonnesmorales__infos_commune.nom_departement': 'TextEdit', '34099parcellesdespersonnesmorales__id': 'TextEdit', });
lyr_monnier3409934099cadastreparcelles_0.set('fieldLabels', {'fid': 'no label', 'id': 'no label', 'commune': 'no label', 'prefixe': 'no label', 'section': 'no label', 'numero': 'no label', 'contenance': 'no label', 'arpente': 'no label', 'created': 'no label', 'updated': 'no label', '34099parcellesdespersonnesmorales_id': 'no label', '34099parcellesdespersonnesmorales__infos_commune.code_region': 'no label', '34099parcellesdespersonnesmorales_departement': 'no label', '34099parcellesdespersonnesmorales__infos_commune.nom_region': 'no label', '34099parcellesdespersonnesmorales_nature_culture': 'no label', '34099parcellesdespersonnesmorales_groupe_personne': 'no label', '34099parcellesdespersonnesmorales_code_droit': 'no label', '34099parcellesdespersonnesmorales_code_commune': 'no label', '34099parcellesdespersonnesmorales_numero_majic': 'no label', '34099parcellesdespersonnesmorales_denomination': 'no label', '34099parcellesdespersonnesmorales_nom_commune': 'no label', '34099parcellesdespersonnesmorales__parcelle_coords.coord': 'no label', '34099parcellesdespersonnesmorales__infos_commune.code_commune': 'no label', '34099parcellesdespersonnesmorales_SUF': 'no label', '34099parcellesdespersonnesmorales_code_forme_juridique': 'no label', '34099parcellesdespersonnesmorales_forme_juridique_abregee': 'no label', '34099parcellesdespersonnesmorales__i': 'no label', '34099parcellesdespersonnesmorales_code_voie_rivoli': 'no label', '34099parcellesdespersonnesmorales__infos_commune.nom_epci': 'no label', '34099parcellesdespersonnesmorales_code_voie_majic': 'no label', '34099parcellesdespersonnesmorales__rand': 'no label', '34099parcellesdespersonnesmorales_adresse': 'no label', '34099parcellesdespersonnesmorales_contenance_suf': 'no label', '34099parcellesdespersonnesmorales_numero_siren': 'no label', '34099parcellesdespersonnesmorales__infos_commune.nom_commune': 'no label', '34099parcellesdespersonnesmorales_contenance_parcelle': 'no label', '34099parcellesdespersonnesmorales__infos_commune.code_epci': 'no label', '34099parcellesdespersonnesmorales__infos_commune.nom_departement': 'no label', '34099parcellesdespersonnesmorales__id': 'no label', });
lyr_monnier3409934099cadastreparcelles_0.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});