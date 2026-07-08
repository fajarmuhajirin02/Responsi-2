var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_JumlahTenagaKesehatanMenurutKecamatandiKotaYogyakarta2025_1 = new ol.format.GeoJSON();
var features_JumlahTenagaKesehatanMenurutKecamatandiKotaYogyakarta2025_1 = format_JumlahTenagaKesehatanMenurutKecamatandiKotaYogyakarta2025_1.readFeatures(json_JumlahTenagaKesehatanMenurutKecamatandiKotaYogyakarta2025_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JumlahTenagaKesehatanMenurutKecamatandiKotaYogyakarta2025_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JumlahTenagaKesehatanMenurutKecamatandiKotaYogyakarta2025_1.addFeatures(features_JumlahTenagaKesehatanMenurutKecamatandiKotaYogyakarta2025_1);
var lyr_JumlahTenagaKesehatanMenurutKecamatandiKotaYogyakarta2025_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JumlahTenagaKesehatanMenurutKecamatandiKotaYogyakarta2025_1, 
                style: style_JumlahTenagaKesehatanMenurutKecamatandiKotaYogyakarta2025_1,
                popuplayertitle: 'Jumlah Tenaga Kesehatan Menurut Kecamatan di Kota Yogyakarta, 2025',
                interactive: true,
    title: 'Jumlah Tenaga Kesehatan Menurut Kecamatan di Kota Yogyakarta, 2025<br />\
    <img src="styles/legend/JumlahTenagaKesehatanMenurutKecamatandiKotaYogyakarta2025_1_0.png" /> 22<br />\
    <img src="styles/legend/JumlahTenagaKesehatanMenurutKecamatandiKotaYogyakarta2025_1_1.png" /> 23<br />\
    <img src="styles/legend/JumlahTenagaKesehatanMenurutKecamatandiKotaYogyakarta2025_1_2.png" /> 26<br />\
    <img src="styles/legend/JumlahTenagaKesehatanMenurutKecamatandiKotaYogyakarta2025_1_3.png" /> 34<br />\
    <img src="styles/legend/JumlahTenagaKesehatanMenurutKecamatandiKotaYogyakarta2025_1_4.png" /> 37<br />\
    <img src="styles/legend/JumlahTenagaKesehatanMenurutKecamatandiKotaYogyakarta2025_1_5.png" /> 41<br />\
    <img src="styles/legend/JumlahTenagaKesehatanMenurutKecamatandiKotaYogyakarta2025_1_6.png" /> 44<br />\
    <img src="styles/legend/JumlahTenagaKesehatanMenurutKecamatandiKotaYogyakarta2025_1_7.png" /> 46<br />\
    <img src="styles/legend/JumlahTenagaKesehatanMenurutKecamatandiKotaYogyakarta2025_1_8.png" /> 53<br />\
    <img src="styles/legend/JumlahTenagaKesehatanMenurutKecamatandiKotaYogyakarta2025_1_9.png" /> 54<br />\
    <img src="styles/legend/JumlahTenagaKesehatanMenurutKecamatandiKotaYogyakarta2025_1_10.png" /> 66<br />\
    <img src="styles/legend/JumlahTenagaKesehatanMenurutKecamatandiKotaYogyakarta2025_1_11.png" /> <br />' });

lyr_OSMStandard_0.setVisible(true);lyr_JumlahTenagaKesehatanMenurutKecamatandiKotaYogyakarta2025_1.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_JumlahTenagaKesehatanMenurutKecamatandiKotaYogyakarta2025_1];
lyr_JumlahTenagaKesehatanMenurutKecamatandiKotaYogyakarta2025_1.set('fieldAliases', {'WADMKC': 'WADMKC', 'Jumlah Tenaga Kesehatan Menurut Kecamatan di Kota Yogyakarta, 2025 — Sheet1_Tenaga Kesehatan - Perawat': 'Perawat', 'Jumlah Tenaga Kesehatan Menurut Kecamatan di Kota Yogyakarta, 2025 — Sheet1_Tenaga Kesehatan - Bidan': 'Bidan', 'Jumlah Tenaga Kesehatan Menurut Kecamatan di Kota Yogyakarta, 2025 — Sheet1_Tenaga Kesehatan - Tenaga Kefarmasian': 'Tenaga Kefarmasian', 'Jumlah Tenaga Kesehatan Menurut Kecamatan di Kota Yogyakarta, 2025 — Sheet1_Tenaga Kesehatan - Tenaga Kesehatan Masyarakat': 'Tenaga Kesehatan Masyarakat', 'Jumlah Tenaga Kesehatan Menurut Kecamatan di Kota Yogyakarta, 2025 — Sheet1_Tenaga Kesehatan - Tenaga Kesehatan Lingkungan': 'Tenaga Kesehatan Lingkungan', 'Jumlah Tenaga Kesehatan Menurut Kecamatan di Kota Yogyakarta, 2025 — Sheet1_Tenaga Kesehatan - Tenaga Gizi': 'Tenaga Gizi', 'Jumlah Tenaga Kesehatan Menurut Kecamatan di Kota Yogyakarta, 2025 — Sheet1_Jumlah Tenaga Medis': 'Jumlah Tenaga Medis', 'Jumlah Tenaga Kesehatan Menurut Kecamatan di Kota Yogyakarta, 2025 — Sheet1_Jumlah Tenaga Kesehatan Psikologi Klinis': 'Tenaga Kesehatan Psikologi Klinis', 'Jumlah Tenaga Kesehatan Menurut Kecamatan di Kota Yogyakarta, 2025 — Sheet1_Jumlah Tenaga Keteknisan Medis': 'Tenaga Keteknisan Medis', 'Jumlah Tenaga Kesehatan Menurut Kecamatan di Kota Yogyakarta, 2025 — Sheet1_Jumlah Tenaga Teknik Biomedika': 'Tenaga Teknik Biomedika', 'Jumlah Tenaga Kesehatan Menurut Kecamatan di Kota Yogyakarta, 2025 — Sheet1_Total Tenaga Kesehatan': 'Total Tenaga Kesehatan', });
lyr_JumlahTenagaKesehatanMenurutKecamatandiKotaYogyakarta2025_1.set('fieldImages', {'WADMKC': 'TextEdit', 'Jumlah Tenaga Kesehatan Menurut Kecamatan di Kota Yogyakarta, 2025 — Sheet1_Tenaga Kesehatan - Perawat': 'TextEdit', 'Jumlah Tenaga Kesehatan Menurut Kecamatan di Kota Yogyakarta, 2025 — Sheet1_Tenaga Kesehatan - Bidan': 'TextEdit', 'Jumlah Tenaga Kesehatan Menurut Kecamatan di Kota Yogyakarta, 2025 — Sheet1_Tenaga Kesehatan - Tenaga Kefarmasian': 'TextEdit', 'Jumlah Tenaga Kesehatan Menurut Kecamatan di Kota Yogyakarta, 2025 — Sheet1_Tenaga Kesehatan - Tenaga Kesehatan Masyarakat': 'TextEdit', 'Jumlah Tenaga Kesehatan Menurut Kecamatan di Kota Yogyakarta, 2025 — Sheet1_Tenaga Kesehatan - Tenaga Kesehatan Lingkungan': 'TextEdit', 'Jumlah Tenaga Kesehatan Menurut Kecamatan di Kota Yogyakarta, 2025 — Sheet1_Tenaga Kesehatan - Tenaga Gizi': 'TextEdit', 'Jumlah Tenaga Kesehatan Menurut Kecamatan di Kota Yogyakarta, 2025 — Sheet1_Jumlah Tenaga Medis': 'TextEdit', 'Jumlah Tenaga Kesehatan Menurut Kecamatan di Kota Yogyakarta, 2025 — Sheet1_Jumlah Tenaga Kesehatan Psikologi Klinis': 'TextEdit', 'Jumlah Tenaga Kesehatan Menurut Kecamatan di Kota Yogyakarta, 2025 — Sheet1_Jumlah Tenaga Keteknisan Medis': 'TextEdit', 'Jumlah Tenaga Kesehatan Menurut Kecamatan di Kota Yogyakarta, 2025 — Sheet1_Jumlah Tenaga Teknik Biomedika': 'TextEdit', 'Jumlah Tenaga Kesehatan Menurut Kecamatan di Kota Yogyakarta, 2025 — Sheet1_Total Tenaga Kesehatan': 'TextEdit', });
lyr_JumlahTenagaKesehatanMenurutKecamatandiKotaYogyakarta2025_1.set('fieldLabels', {'WADMKC': 'no label', 'Jumlah Tenaga Kesehatan Menurut Kecamatan di Kota Yogyakarta, 2025 — Sheet1_Tenaga Kesehatan - Perawat': 'no label', 'Jumlah Tenaga Kesehatan Menurut Kecamatan di Kota Yogyakarta, 2025 — Sheet1_Tenaga Kesehatan - Bidan': 'no label', 'Jumlah Tenaga Kesehatan Menurut Kecamatan di Kota Yogyakarta, 2025 — Sheet1_Tenaga Kesehatan - Tenaga Kefarmasian': 'no label', 'Jumlah Tenaga Kesehatan Menurut Kecamatan di Kota Yogyakarta, 2025 — Sheet1_Tenaga Kesehatan - Tenaga Kesehatan Masyarakat': 'no label', 'Jumlah Tenaga Kesehatan Menurut Kecamatan di Kota Yogyakarta, 2025 — Sheet1_Tenaga Kesehatan - Tenaga Kesehatan Lingkungan': 'no label', 'Jumlah Tenaga Kesehatan Menurut Kecamatan di Kota Yogyakarta, 2025 — Sheet1_Tenaga Kesehatan - Tenaga Gizi': 'no label', 'Jumlah Tenaga Kesehatan Menurut Kecamatan di Kota Yogyakarta, 2025 — Sheet1_Jumlah Tenaga Medis': 'no label', 'Jumlah Tenaga Kesehatan Menurut Kecamatan di Kota Yogyakarta, 2025 — Sheet1_Jumlah Tenaga Kesehatan Psikologi Klinis': 'no label', 'Jumlah Tenaga Kesehatan Menurut Kecamatan di Kota Yogyakarta, 2025 — Sheet1_Jumlah Tenaga Keteknisan Medis': 'no label', 'Jumlah Tenaga Kesehatan Menurut Kecamatan di Kota Yogyakarta, 2025 — Sheet1_Jumlah Tenaga Teknik Biomedika': 'no label', 'Jumlah Tenaga Kesehatan Menurut Kecamatan di Kota Yogyakarta, 2025 — Sheet1_Total Tenaga Kesehatan': 'no label', });
lyr_JumlahTenagaKesehatanMenurutKecamatandiKotaYogyakarta2025_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});