import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import { generateCountyData, getColor } from '../data/countyData';

const MapSection = () => {
    const mapRef = useRef(null);
    const mapInstanceRef = useRef(null);

    useEffect(() => {
        if (!mapRef.current) return;

        // Initialize map
        const map = L.map(mapRef.current).setView([40.0, -89.0], 7);
        mapInstanceRef.current = map;

        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '© OpenStreetMap contributors'
        }).addTo(map);

        const countyData = generateCountyData();

        // Fetch and add GeoJSON
        fetch('https://gist.githubusercontent.com/sdwfrost/d1c73f91dd9d175998ed166eb216994a/raw/counties.geojson')
            .then(response => response.json())
            .then(geojson => {
                L.geoJSON(geojson, {
                    filter: feature => feature.properties.STATE === '17',
                    style: feature => {
                        const rent = countyData[feature.properties.NAME]?.rent2024 || 0;
                        return {
                            fillColor: getColor(rent),
                            weight: 2,
                            color: 'white',
                            fillOpacity: 0.7
                        };
                    },
                    onEachFeature: (feature, layer) => {
                        const data = countyData[feature.properties.NAME] || {
                            spi: 'N/A',
                            rent2024: 'N/A',
                            rent2025: 'N/A'
                        };
                        layer.bindPopup(
                            `<b>${feature.properties.NAME} County</b><br>` +
                            `SPI: ${data.spi}<br>` +
                            `2024: $${data.rent2024}/acre<br>` +
                            `2025 Proj: $${data.rent2025}/acre`
                        );
                    }
                }).addTo(map);
            })
            .catch(error => {
                console.error('Error loading map data:', error);
            });

        return () => {
            if (mapInstanceRef.current) {
                mapInstanceRef.current.remove();
            }
        };
    }, []);

    return (
        <section id="map" className="py-5 section">
            <div className="container">
                <h2 className="text-center mb-4">Map Out Your Future: Illinois at a Glance</h2>
                <div ref={mapRef} className="map-container"></div>
            </div>
        </section>
    );
};

export default MapSection;

