var wms_layers = [];

var format_JalubiKatastralniUzemi_0 = new ol.format.GeoJSON();
var features_JalubiKatastralniUzemi_0 = format_JalubiKatastralniUzemi_0.readFeatures(json_JalubiKatastralniUzemi_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JalubiKatastralniUzemi_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JalubiKatastralniUzemi_0.addFeatures(features_JalubiKatastralniUzemi_0);
var lyr_JalubiKatastralniUzemi_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JalubiKatastralniUzemi_0, 
                style: style_JalubiKatastralniUzemi_0,
                popuplayertitle: 'JalubiKatastralniUzemi',
                interactive: true,
                title: '<img src="styles/legend/JalubiKatastralniUzemi_0.png" /> JalubiKatastralniUzemi'
            });
var format_VysokeRizikoPyrotechnika_1 = new ol.format.GeoJSON();
var features_VysokeRizikoPyrotechnika_1 = format_VysokeRizikoPyrotechnika_1.readFeatures(json_VysokeRizikoPyrotechnika_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_VysokeRizikoPyrotechnika_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_VysokeRizikoPyrotechnika_1.addFeatures(features_VysokeRizikoPyrotechnika_1);
var lyr_VysokeRizikoPyrotechnika_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_VysokeRizikoPyrotechnika_1, 
                style: style_VysokeRizikoPyrotechnika_1,
                popuplayertitle: 'VysokeRizikoPyrotechnika',
                interactive: true,
                title: '<img src="styles/legend/VysokeRizikoPyrotechnika_1.png" /> VysokeRizikoPyrotechnika'
            });
var group_OhnostrojeOblast = new ol.layer.Group({
                                layers: [lyr_VysokeRizikoPyrotechnika_1,],
                                fold: 'open',
                                title: 'OhnostrojeOblast'});

lyr_JalubiKatastralniUzemi_0.setVisible(true);lyr_VysokeRizikoPyrotechnika_1.setVisible(true);
var layersList = [lyr_JalubiKatastralniUzemi_0,group_OhnostrojeOblast];
lyr_JalubiKatastralniUzemi_0.set('fieldAliases', {'ID': 'ID', 'ID_2': 'ID_2', 'TYPPPD_KOD': 'TYPPPD_KOD', 'KATUZE_KOD': 'KATUZE_KOD', });
lyr_VysokeRizikoPyrotechnika_1.set('fieldAliases', {'fid': 'fid', 'objectid': 'objectid', 'Kód stavebního objektu': 'Kód stavebního objektu', 'Příznak nesprávnosti': 'Příznak nesprávnosti', 'Seznam čísel domovních': 'Seznam čísel domovních', 'Identifikační parcela': 'Identifikační parcela', 'Typ stavebního objektu': 'Typ stavebního objektu', 'Způsob využití': 'Způsob využití', 'Nadřazená část obce': 'Nadřazená část obce', 'Nadřazený MOMC': 'Nadřazený MOMC', 'Začátek platnosti': 'Začátek platnosti', 'Konec platnosti': 'Konec platnosti', 'ID transakce v RÚIAN': 'ID transakce v RÚIAN', 'ID návrhu změny v ISÚI': 'ID návrhu změny v ISÚI', 'ID budovy v ISKN': 'ID budovy v ISKN', 'Datum dokončení stavebního objektu': 'Datum dokončení stavebního objektu', 'Druh svislé nosné konstrukce': 'Druh svislé nosné konstrukce', 'Obestavěný prostor v m3': 'Obestavěný prostor v m3', 'Počet bytů u stavebního objektu s byty': 'Počet bytů u stavebního objektu s byty', 'Počet nadzemních a podzemních podlaží': 'Počet nadzemních a podzemních podlaží', 'Podlahová plocha v m2': 'Podlahová plocha v m2', 'Připojení na kanalizační síť': 'Připojení na kanalizační síť', 'Připojení na rozvod plynu': 'Připojení na rozvod plynu', 'Připojení na vodovod': 'Připojení na vodovod', 'Vybavení výtahem': 'Vybavení výtahem', 'Zastavěná plocha v m2': 'Zastavěná plocha v m2', 'Způsob vytápění': 'Způsob vytápění', 'Zdroj geometrie': 'Zdroj geometrie', 'st_area(shape)': 'st_area(shape)', 'st_length(shape)': 'st_length(shape)', 'index_rizika': 'index_rizika', 'risk_budovy': 'risk_budovy', 'OBJECTID_2': 'OBJECTID_2', 'Shape_Leng': 'Shape_Leng', 'TYP': 'TYP', 'fid_2': 'fid_2', 'objectid_3': 'objectid_3', 'Jednoznač': 'Jednoznač', 'Příznak': 'Příznak', 'Kmenové p': 'Kmenové p', 'Poddělen�': 'Poddělen�', 'Výměra p': 'Výměra p', 'Způsob vy': 'Způsob vy', 'Rozlišen�': 'Rozlišen�', 'Kód druhu': 'Kód druhu', 'Nadřazen�': 'Nadřazen�', 'Začátek': 'Začátek', 'Konec plat': 'Konec plat', 'ID transak': 'ID transak', 'ID řízen': 'ID řízen', 'Číslo pa': 'Číslo pa', 'Zdroj geom': 'Zdroj geom', 'st_area(sh': 'st_area(sh', 'st_length(': 'st_length(', 'fid_3': 'fid_3', 'objectid_4': 'objectid_4', 'Jednoznač_2': 'Jednoznač_2', 'Příznak_2': 'Příznak_2', 'Kmenové p_2': 'Kmenové p_2', 'Poddělen�_2': 'Poddělen�_2', 'Výměra p_2': 'Výměra p_2', 'Způsob vy_2': 'Způsob vy_2', 'Rozlišen�_2': 'Rozlišen�_2', 'Kód druhu_2': 'Kód druhu_2', 'Nadřazen�_2': 'Nadřazen�_2', 'Začátek_2': 'Začátek_2', 'Konec plat_2': 'Konec plat_2', 'ID transak_2': 'ID transak_2', 'ID řízen_2': 'ID řízen_2', 'Číslo pa_2': 'Číslo pa_2', 'Zdroj geom_2': 'Zdroj geom_2', 'st_area(sh_2': 'st_area(sh_2', 'st_length(_2': 'st_length(_2', });
lyr_JalubiKatastralniUzemi_0.set('fieldImages', {'ID': '', 'ID_2': '', 'TYPPPD_KOD': '', 'KATUZE_KOD': '', });
lyr_VysokeRizikoPyrotechnika_1.set('fieldImages', {'fid': '', 'objectid': '', 'Kód stavebního objektu': '', 'Příznak nesprávnosti': '', 'Seznam čísel domovních': '', 'Identifikační parcela': '', 'Typ stavebního objektu': '', 'Způsob využití': '', 'Nadřazená část obce': '', 'Nadřazený MOMC': '', 'Začátek platnosti': '', 'Konec platnosti': '', 'ID transakce v RÚIAN': '', 'ID návrhu změny v ISÚI': '', 'ID budovy v ISKN': '', 'Datum dokončení stavebního objektu': '', 'Druh svislé nosné konstrukce': '', 'Obestavěný prostor v m3': '', 'Počet bytů u stavebního objektu s byty': '', 'Počet nadzemních a podzemních podlaží': '', 'Podlahová plocha v m2': '', 'Připojení na kanalizační síť': '', 'Připojení na rozvod plynu': '', 'Připojení na vodovod': '', 'Vybavení výtahem': '', 'Zastavěná plocha v m2': '', 'Způsob vytápění': '', 'Zdroj geometrie': '', 'st_area(shape)': '', 'st_length(shape)': '', 'index_rizika': '', 'risk_budovy': '', 'OBJECTID_2': '', 'Shape_Leng': '', 'TYP': '', 'fid_2': '', 'objectid_3': '', 'Jednoznač': '', 'Příznak': '', 'Kmenové p': '', 'Poddělen�': '', 'Výměra p': '', 'Způsob vy': '', 'Rozlišen�': '', 'Kód druhu': '', 'Nadřazen�': '', 'Začátek': '', 'Konec plat': '', 'ID transak': '', 'ID řízen': '', 'Číslo pa': '', 'Zdroj geom': '', 'st_area(sh': '', 'st_length(': '', 'fid_3': '', 'objectid_4': '', 'Jednoznač_2': '', 'Příznak_2': '', 'Kmenové p_2': '', 'Poddělen�_2': '', 'Výměra p_2': '', 'Způsob vy_2': '', 'Rozlišen�_2': '', 'Kód druhu_2': '', 'Nadřazen�_2': '', 'Začátek_2': '', 'Konec plat_2': '', 'ID transak_2': '', 'ID řízen_2': '', 'Číslo pa_2': '', 'Zdroj geom_2': '', 'st_area(sh_2': '', 'st_length(_2': '', });
lyr_JalubiKatastralniUzemi_0.set('fieldLabels', {'ID': 'no label', 'ID_2': 'no label', 'TYPPPD_KOD': 'no label', 'KATUZE_KOD': 'no label', });
lyr_VysokeRizikoPyrotechnika_1.set('fieldLabels', {'fid': 'no label', 'objectid': 'no label', 'Kód stavebního objektu': 'no label', 'Příznak nesprávnosti': 'no label', 'Seznam čísel domovních': 'no label', 'Identifikační parcela': 'no label', 'Typ stavebního objektu': 'no label', 'Způsob využití': 'no label', 'Nadřazená část obce': 'no label', 'Nadřazený MOMC': 'no label', 'Začátek platnosti': 'no label', 'Konec platnosti': 'no label', 'ID transakce v RÚIAN': 'no label', 'ID návrhu změny v ISÚI': 'no label', 'ID budovy v ISKN': 'no label', 'Datum dokončení stavebního objektu': 'no label', 'Druh svislé nosné konstrukce': 'no label', 'Obestavěný prostor v m3': 'no label', 'Počet bytů u stavebního objektu s byty': 'no label', 'Počet nadzemních a podzemních podlaží': 'no label', 'Podlahová plocha v m2': 'no label', 'Připojení na kanalizační síť': 'no label', 'Připojení na rozvod plynu': 'no label', 'Připojení na vodovod': 'no label', 'Vybavení výtahem': 'no label', 'Zastavěná plocha v m2': 'no label', 'Způsob vytápění': 'no label', 'Zdroj geometrie': 'no label', 'st_area(shape)': 'no label', 'st_length(shape)': 'no label', 'index_rizika': 'no label', 'risk_budovy': 'no label', 'OBJECTID_2': 'no label', 'Shape_Leng': 'no label', 'TYP': 'no label', 'fid_2': 'no label', 'objectid_3': 'no label', 'Jednoznač': 'no label', 'Příznak': 'no label', 'Kmenové p': 'no label', 'Poddělen�': 'no label', 'Výměra p': 'no label', 'Způsob vy': 'no label', 'Rozlišen�': 'no label', 'Kód druhu': 'no label', 'Nadřazen�': 'no label', 'Začátek': 'no label', 'Konec plat': 'no label', 'ID transak': 'no label', 'ID řízen': 'no label', 'Číslo pa': 'no label', 'Zdroj geom': 'no label', 'st_area(sh': 'no label', 'st_length(': 'no label', 'fid_3': 'no label', 'objectid_4': 'no label', 'Jednoznač_2': 'no label', 'Příznak_2': 'no label', 'Kmenové p_2': 'no label', 'Poddělen�_2': 'no label', 'Výměra p_2': 'no label', 'Způsob vy_2': 'no label', 'Rozlišen�_2': 'no label', 'Kód druhu_2': 'no label', 'Nadřazen�_2': 'no label', 'Začátek_2': 'no label', 'Konec plat_2': 'no label', 'ID transak_2': 'no label', 'ID řízen_2': 'no label', 'Číslo pa_2': 'no label', 'Zdroj geom_2': 'no label', 'st_area(sh_2': 'no label', 'st_length(_2': 'no label', });
lyr_VysokeRizikoPyrotechnika_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});