mapboxgl.accessToken = "pk.eyJ1IjoiZHVuY2FuLXdhbjA0IiwiYSI6ImNta2U4Y3c1MTA0ZjczZW9mMXpqc2VidmoifQ.RxHABogPiEWD0gDBm5pA8w";

const map = new mapboxgl.Map({
    container: "my-map",
    style: "mapbox://styles/duncan-wan04/cmkyj9fcm008s01s721ln8zkb",
    center: [-79.39, 43.66],
    zoom: 12,
});


map.on('load', () => {

// Add a data source containing GeoJSON data
    map.addSource('uoft-data', {
        type: 'geojson',
        data: {
            "type": "FeatureCollection",
            "features": [
                {
                    "type": "Feature",
                    "properties": {
                    "name": "Sidney Smith Hall"
                    },
                    "geometry": {
                    "coordinates": [
                    -79.39865237301687,
                    43.662343395037766
                    ],
                    "type": "Point"
                    }
                }
            ]
        }
    });

    // Visualize data layer on map
    map.addLayer({
        'id': 'uoft-pnt',
        'type': 'circle',
        'source': 'uoft-data',
        'paint': {
            'circle-radius': 6,
            'circle-color': '#B42222'
        }

    });
});