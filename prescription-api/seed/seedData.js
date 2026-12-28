// sample data taken from my nosql databases proj, all datta is made up

export const medicines = [
    {
        _id: '6716a2000000000000000001',
        name: 'Panadol',
        generic_name: 'Paracetamol',
        strength: '500mg',
        form: 'Tablet',
        med_type: ['Analgesic', 'Antipyretic'],
        script_only: false,
        price: 3.49
    },
    {
        _id: '6716a2000000000000000002',
        name: 'Nurofen',
        generic_name: 'Ibuprofen',
        strength: '200mg',
        form: 'Tablet',
        med_type: ['Analgesic', 'Anti-inflammatory'],
        script_only: false,
        price: 4.99
    },
    {
        _id: '6716a2000000000000000003',
        name: 'Amoxil',
        generic_name: 'Amoxicillin',
        strength: '500mg',
        form: 'Capsule',
        med_type: ['Antibiotic', 'Anti-infective'],
        script_only: true,
        price: 8.95
    },
    {
        _id: '6716a2000000000000000004',
        name: 'Lipitor',
        generic_name: 'Atorvastatin',
        strength: '20mg',
        form: 'Tablet',
        med_type: ['Cardiovascular', 'Statin'],
        script_only: true,
        price: 14.5
    },
    {
        _id: '6716a2000000000000000005',
        name: 'Ventolin Evohaler',
        generic_name: 'Salbutamol',
        strength: '100mcg',
        form: 'Inhaler',
        med_type: ['Respiratory', 'Bronchodilator'],
        script_only: true,
        price: 6.2
    },
    {
        _id: '6716a2000000000000000006',
        name: 'Glucophage',
        generic_name: 'Metformin',
        strength: '500mg',
        form: 'Tablet',
        med_type: ['Diabetes', 'Antidiabetic'],
        script_only: true,
        price: 7.8
    },
    {
        _id: '6716a2000000000000000007',
        name: 'Zirtek',
        generic_name: 'Cetirizine',
        strength: '10mg',
        form: 'Tablet',
        med_type: ['Antihistamine', 'Allergy'],
        script_only: false,
        price: 6.99
    },
    {
        _id: '6716a2000000000000000008',
        name: 'Losec',
        generic_name: 'Omeprazole',
        strength: '20mg',
        form: 'Capsule',
        med_type: ['Gastrointestinal', 'Proton Pump Inhibitor'],
        script_only: true,
        price: 11.25
    },
    {
        _id: '6716a2000000000000000009',
        name: 'Lexapro',
        generic_name: 'Escitalopram',
        strength: '10mg',
        form: 'Tablet',
        med_type: ['Antidepressant', 'SSRI'],
        script_only: true,
        price: 13.4
    },
    {
        _id: '6716a2000000000000000010',
        name: 'Difflam',
        generic_name: 'Benzydamine',
        strength: '0.15%',
        form: 'Oral Rinse',
        med_type: ['Throat', 'Anti-inflammatory'],
        script_only: false,
        price: 9.49
    }
];

export const prescribers = [
    {
        _id: '6716a4000000000000000001',
        name: 'Dr Ciarán Walsh',
        imc_num: '412345',
        practice_name: 'Riverside Family Practice',
        practice_address: 'The Quay, Waterford, X91 R2T4',
        contact: '051-876543'
    },
    {
        _id: '6716a4000000000000000002',
        name: 'Dr Sinéad Moran',
        imc_num: '398761',
        practice_name: 'Riverside Family Practice',
        practice_address: 'The Quay, Waterford, X91 R2T4',
        contact: '051-876543'
    },
    {
        _id: '6716a4000000000000000003',
        name: 'Dr Brian Hennessy',
        imc_num: '425190',
        practice_name: 'Nore Valley Medical Centre',
        practice_address: 'Parliament Street, Kilkenny, R95 H3X2',
        contact: '056-7712345'
    },
    {
        _id: '6716a4000000000000000004',
        name: 'Dr Orla Nolan',
        imc_num: '407733',
        practice_name: 'Slaney Medical Clinic',
        practice_address: 'Main Street, Enniscorthy, Wexford, Y21 K8N2',
        contact: '053-9234567'
    }
];