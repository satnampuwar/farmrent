export const countySPI = {
    'Adams': 118, 'Alexander': 98, 'Bond': 106, 'Boone': 122, 'Brown': 112, 'Bureau': 132, 'Calhoun': 105, 'Carroll': 120, 'Cass': 125, 'Champaign': 136,
    'Christian': 134, 'Clark': 110, 'Clay': 102, 'Clinton': 108, 'Coles': 128, 'Cook': 124, 'Crawford': 99, 'Cumberland': 114, 'DeKalb': 130, 'DeWitt': 135,
    'Douglas': 133, 'DuPage': 126, 'Edgar': 129, 'Edwards': 96, 'Effingham': 107, 'Fayette': 104, 'Ford': 132, 'Franklin': 94, 'Fulton': 119, 'Gallatin': 95,
    'Greene': 115, 'Grundy': 128, 'Hamilton': 93, 'Hancock': 121, 'Hardin': 90, 'Henderson': 123, 'Henry': 131, 'Iroquois': 127, 'Jackson': 92, 'Jasper': 100,
    'Jefferson': 97, 'Jersey': 111, 'Jo Daviess': 116, 'Johnson': 91, 'Kane': 125, 'Kankakee': 124, 'Kendall': 129, 'Knox': 126, 'Lake': 122, 'LaSalle': 131,
    'Lawrence': 98, 'Lee': 128, 'Livingston': 130, 'Logan': 132, 'McDonough': 118, 'McHenry': 123, 'McLean': 133, 'Macon': 135, 'Macoupin': 113, 'Madison': 109,
    'Marion': 103, 'Marshall': 127, 'Mason': 120, 'Massac': 92, 'Menard': 129, 'Mercer': 124, 'Monroe': 105, 'Montgomery': 110, 'Morgan': 126, 'Moultrie': 134,
    'Ogle': 128, 'Peoria': 125, 'Perry': 94, 'Piatt': 138, 'Pike': 114, 'Pope': 89, 'Pulaski': 93, 'Putnam': 121, 'Randolph': 100, 'Richland': 99,
    'Rock Island': 122, 'St. Clair': 106, 'Saline': 95, 'Sangamon': 135, 'Schuyler': 117, 'Scott': 119, 'Shelby': 116, 'Stark': 130, 'Stephenson': 119, 'Tazewell': 128,
    'Union': 91, 'Vermilion': 131, 'Wabash': 97, 'Warren': 125, 'Washington': 101, 'Wayne': 96, 'White': 94, 'Whiteside': 129, 'Will': 126, 'Williamson': 85,
    'Winnebago': 121, 'Woodford': 132
};

export const generateCountyData = () => {
    const countyData = {};
    for (const [county, spi] of Object.entries(countySPI)) {
        const base2025 = 3.21 * spi - 156;
        countyData[county] = {
            spi: spi,
            rent2024: Math.round(base2025 * 1.019),
            rent2025: Math.round(base2025)
        };
    }
    return countyData;
};

export const getColor = (rent) => {
    return rent > 350 ? '#ff0000' : rent > 300 ? '#ff7f00' : rent > 250 ? '#ffff00' : rent > 200 ? '#00ff00' : '#00ffff';
};

