var config = {
    style: 'mapbox://styles/anahergueta/cmkmhrku5002i01sd4qmzd9iv',
    // leave commented to use Mapbox Standard Style
    accessToken: 'pk.eyJ1IjoiYW5haGVyZ3VldGEiLCJhIjoiY21qYTUxZWJkMDE2djNlcjAyNWpnNXZ3ZSJ9.Kir-3Xexu-pp45WhP9QvBA',
    showMarkers: true,
    markerColor: '#3FB1CE',
    //projection: 'equirectangular',
    //Read more about available projections here
    //https://docs.mapbox.com/mapbox-gl-js/example/projections/
    inset: true,
    insetOptions: {
        markerColor: 'orange'
    },
    insetPosition: 'bottom-right',
    theme: 'dark',
    use3dTerrain: false, //set true for enabling 3D maps.
    auto: false,
    title: 'Patrimonio cultural Extremadura',
    subtitle: 'Storymaps de Monumentos Patrimonio de la Humanidad',
    byline: 'Ana Hergueta',
    footer: 'Fuente: Junta de Extremadura, Consejería de Cultura, Turismo y Deporte',
    chapters: [
        {
            id: 'slug-style-id',
            alignment: 'left',
            hidden: false,
            title: 'Ciudad Monumental de Cáceres',
            image: 'https://turismo.caceres.es/sites/default/files/styles/simplecrop__16_9_/public/C%C3%A1ceres%20a%20vista%20de%20p%C3%A1jaro%2036.jpg?itok=3dc63XQt&sc=14dcb59c290cb080baa45e19fc225499',
            description: 'La ciudad medieval de Cáceres es uno de los conjuntos monumentales más importantes del mundo, declarado Patrimonio de la Humanidad por la UNESCO en 1986. Su casco histórico despliega una treintena de edificio declarados Bien de Interés Cultural (BIC) en el trazado casi laberíntico de sus calles medievales. Las grandes edificaciones de Cáceres, sus monumentales casas y palacios se construyeron gracias especialmente a los bienes generados con la conquista de América, pero su grandeza arquitectónica muestra también la importancia de la cutura almohade, en sus murallas del Siglo XIII y el aljube hispano árabe que además está ubicado en un lugar emblemático de la ciudad, el Palacio de las Veletas que alberga el Museo Arqueológico de Cáceres.',
            location: {
                center: [-6.37039, 39.46891],
                zoom: 9,
                pitch: 60,
                bearing: 0
            },
            mapAnimation: 'flyTo',
            rotateAnimation: false,
            callback: '',
            onChapterEnter: [
                // {
                //     layer: 'layer-name',
                //     opacity: 1,
                //     duration: 5000
                // }
            ],
            onChapterExit: [
                // {
                //     layer: 'layer-name',
                //     opacity: 0
                // }
            ]
        },
        {
            id: 'second-identifier',
            alignment: 'right',
            hidden: false,
            title: 'Conjunto Arqueológico de Mérida',
            image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0a/Merida_Roman_Theatre1_edited.jpg/2560px-Merida_Roman_Theatre1_edited.jpg',
            description: 'La capital de Extremadura está salpicada de historia por todos sus rincones, desde que el emperador Octavio Augusto la fundara como retiro de los veteranos soldados que lucharon en las legiones romanas. Mérida es un tesoro romano al descubierto. Y por eso es la única ciudad de España que ostenta la denominación de Conjunto Histórico Arqueológico, además de ser Patrimonio de la Humanidad desde 1993. El Teatro Romano de Mérida es uno de los monumentos extremeños con mayor proyección internacional, sobre todo gracias a su Festival Internacional de Teatro Clásico.',
            location: {
                center: [-6.34428, 38.91580],
                zoom: 8.5,
                pitch: 60,
                bearing: -43.2,
                // flyTo additional controls-
                // These options control the flight curve, making it move
                // slowly and zoom out almost completely before starting
                // to pan.
                //speed: 2, // make the flying slow
                //curve: 1, // change the speed at which it zooms out
            },
            mapAnimation: 'flyTo',
            rotateAnimation: true,
            callback: '',
            onChapterEnter: [],
            onChapterExit: []
        },
        {
            id: 'third-identifier',
            alignment: 'left',
            hidden: false,
            title: 'Real Monasterio de Guadalupe',
            image: 'https://upload.wikimedia.org/wikipedia/commons/5/51/Fachada_del_Real_Monasterio_de_Ntra._Sra._de_Guadalupe%2C_C%C3%A1ceres.jpg',
            description: 'Un crisol de estilos conforma este bello monasterio: gótico, mudéjar, renacentista, barroco y neoclásico; una simbiosis espectacular en medio de un entorno natural único. Su pintoresca fachada mudéjar llama la atención del visitante que atraviesa su Plaza Mayor para adentrarse en un edificio rodeado de historia. Aquí, Colón se encomendó a la Virgen, Patrona de Extremadura y Reina de la Hispanidad. Y el mismo Colón bautizó a dos indígenas del Nuevo Mundo en la histórica fuente de piedra que sigue en pie en la citada plaza.',
            location: {
                center: [-5.2462, 39.45105],
                zoom: 12.52,
                pitch: 8.01,
                bearing: 0.00
            },
            mapAnimation: 'flyTo',
            rotateAnimation: false,
            callback: '',
            onChapterEnter: [],
            onChapterExit: []
        },
      
    ]
};
