ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:4326").setExtent([39.126859, -6.766577, 39.213377, -6.726048]);
var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_Goba_1 = new ol.format.GeoJSON();
var features_Goba_1 = format_Goba_1.readFeatures(json_Goba_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_Goba_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Goba_1.addFeatures(features_Goba_1);
var lyr_Goba_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Goba_1, 
                style: style_Goba_1,
                popuplayertitle: 'Goba',
                interactive: true,
                title: '<img src="styles/legend/Goba_1.png" /> Goba'
            });
var format_Roads_2 = new ol.format.GeoJSON();
var features_Roads_2 = format_Roads_2.readFeatures(json_Roads_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_Roads_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Roads_2.addFeatures(features_Roads_2);
var lyr_Roads_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Roads_2, 
                style: style_Roads_2,
                popuplayertitle: 'Roads',
                interactive: true,
    title: 'Roads<br />\
    <img src="styles/legend/Roads_2_0.png" /> footway<br />\
    <img src="styles/legend/Roads_2_1.png" /> path<br />\
    <img src="styles/legend/Roads_2_2.png" /> residential<br />\
    <img src="styles/legend/Roads_2_3.png" /> secondary<br />\
    <img src="styles/legend/Roads_2_4.png" /> service<br />\
    <img src="styles/legend/Roads_2_5.png" /> tertiary<br />\
    <img src="styles/legend/Roads_2_6.png" /> track<br />\
    <img src="styles/legend/Roads_2_7.png" /> unclassified<br />' });

lyr_OpenStreetMap_0.setVisible(true);lyr_Goba_1.setVisible(true);lyr_Roads_2.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_Goba_1,lyr_Roads_2];
lyr_Goba_1.set('fieldAliases', {'GID_3': 'GID_3', 'GID_0': 'GID_0', 'COUNTRY': 'COUNTRY', 'GID_1': 'GID_1', 'NAME_1': 'NAME_1', 'NL_NAME_1': 'NL_NAME_1', 'GID_2': 'GID_2', 'NAME_2': 'NAME_2', 'NL_NAME_2': 'NL_NAME_2', 'NAME_3': 'NAME_3', 'VARNAME_3': 'VARNAME_3', 'NL_NAME_3': 'NL_NAME_3', 'TYPE_3': 'TYPE_3', 'ENGTYPE_3': 'ENGTYPE_3', 'CC_3': 'CC_3', 'HASC_3': 'HASC_3', });
lyr_Roads_2.set('fieldAliases', {'full_id': 'full_id', 'osm_id': 'osm_id', 'osm_type': 'osm_type', 'highway': 'highway', 'tunnel': 'tunnel', 'covered': 'covered', 'par': 'par', 'sidewalk': 'sidewalk', 'unclassifi': 'unclassifi', 'cutting': 'cutting', 'motorcar': 'motorcar', 'hgv': 'hgv', 'bus': 'bus', 'junction': 'junction', 'boundary': 'boundary', 'admin_leve': 'admin_leve', 'foot': 'foot', 'service': 'service', 'alt_name': 'alt_name', 'access': 'access', 'segregated': 'segregated', 'maxspeed_t': 'maxspeed_t', 'residentia': 'residentia', 'traffic_ca': 'traffic_ca', 'lane_marki': 'lane_marki', 'maxweight_': 'maxweight_', 'layer': 'layer', 'bridge': 'bridge', 'noname': 'noname', 'width': 'width', 'oneway': 'oneway', 'motorcycle': 'motorcycle', 'hand_cart': 'hand_cart', 'cycle_rick': 'cycle_rick', 'bicycle': 'bicycle', 'accessibil': 'accessibil', 'name': 'name', 'maxspeed': 'maxspeed', 'lanes': 'lanes', 'surface': 'surface', 'smoothness': 'smoothness', });
lyr_Goba_1.set('fieldImages', {'GID_3': 'TextEdit', 'GID_0': 'TextEdit', 'COUNTRY': 'TextEdit', 'GID_1': 'TextEdit', 'NAME_1': 'TextEdit', 'NL_NAME_1': 'TextEdit', 'GID_2': 'TextEdit', 'NAME_2': 'TextEdit', 'NL_NAME_2': 'TextEdit', 'NAME_3': 'TextEdit', 'VARNAME_3': 'TextEdit', 'NL_NAME_3': 'TextEdit', 'TYPE_3': 'TextEdit', 'ENGTYPE_3': 'TextEdit', 'CC_3': 'TextEdit', 'HASC_3': 'TextEdit', });
lyr_Roads_2.set('fieldImages', {'full_id': 'TextEdit', 'osm_id': 'TextEdit', 'osm_type': 'TextEdit', 'highway': 'TextEdit', 'tunnel': 'TextEdit', 'covered': 'TextEdit', 'par': 'TextEdit', 'sidewalk': 'TextEdit', 'unclassifi': 'TextEdit', 'cutting': 'TextEdit', 'motorcar': 'TextEdit', 'hgv': 'TextEdit', 'bus': 'TextEdit', 'junction': 'TextEdit', 'boundary': 'TextEdit', 'admin_leve': 'TextEdit', 'foot': 'TextEdit', 'service': 'TextEdit', 'alt_name': 'TextEdit', 'access': 'TextEdit', 'segregated': 'TextEdit', 'maxspeed_t': 'TextEdit', 'residentia': 'TextEdit', 'traffic_ca': 'TextEdit', 'lane_marki': 'TextEdit', 'maxweight_': 'TextEdit', 'layer': 'TextEdit', 'bridge': 'TextEdit', 'noname': 'TextEdit', 'width': 'TextEdit', 'oneway': 'TextEdit', 'motorcycle': 'TextEdit', 'hand_cart': 'TextEdit', 'cycle_rick': 'TextEdit', 'bicycle': 'TextEdit', 'accessibil': 'TextEdit', 'name': 'TextEdit', 'maxspeed': 'TextEdit', 'lanes': 'TextEdit', 'surface': 'TextEdit', 'smoothness': 'TextEdit', });
lyr_Goba_1.set('fieldLabels', {'GID_3': 'no label', 'GID_0': 'no label', 'COUNTRY': 'no label', 'GID_1': 'no label', 'NAME_1': 'no label', 'NL_NAME_1': 'no label', 'GID_2': 'no label', 'NAME_2': 'no label', 'NL_NAME_2': 'no label', 'NAME_3': 'no label', 'VARNAME_3': 'no label', 'NL_NAME_3': 'no label', 'TYPE_3': 'no label', 'ENGTYPE_3': 'no label', 'CC_3': 'no label', 'HASC_3': 'no label', });
lyr_Roads_2.set('fieldLabels', {'full_id': 'no label', 'osm_id': 'no label', 'osm_type': 'no label', 'highway': 'no label', 'tunnel': 'no label', 'covered': 'no label', 'par': 'no label', 'sidewalk': 'no label', 'unclassifi': 'no label', 'cutting': 'no label', 'motorcar': 'no label', 'hgv': 'no label', 'bus': 'no label', 'junction': 'no label', 'boundary': 'no label', 'admin_leve': 'no label', 'foot': 'no label', 'service': 'no label', 'alt_name': 'no label', 'access': 'no label', 'segregated': 'no label', 'maxspeed_t': 'no label', 'residentia': 'no label', 'traffic_ca': 'no label', 'lane_marki': 'no label', 'maxweight_': 'no label', 'layer': 'no label', 'bridge': 'no label', 'noname': 'no label', 'width': 'no label', 'oneway': 'no label', 'motorcycle': 'no label', 'hand_cart': 'no label', 'cycle_rick': 'no label', 'bicycle': 'no label', 'accessibil': 'no label', 'name': 'inline label - always visible', 'maxspeed': 'no label', 'lanes': 'no label', 'surface': 'no label', 'smoothness': 'no label', });
lyr_Roads_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});