const API_URL = 'http://localhost:8080/api';

// uded by every request that needs the user to be logged in
// adds the jwt and throws an error if api says no, which useQuery needs
const fetchWithToken = async (path, options = {}) => {
    const response = await fetch(`${API_URL}${path}`, {
        ...options,
        headers: {
            'Content-Type': 'application/json',
            'Authorization': window.localStorage.getItem('token')
        }
    });
    if (response.status === 204) return null; // delete sends back no content
    const data = await response.json();
    if (!response.ok) throw new Error(data.msg);
    return data;
};

export const getPrescriptions = (status) => {
    const filter = status === 'All' ? '' : `?status=${status}`;
    return fetchWithToken(`/prescriptions${filter}`);
};

export const getPrescription = (id) => fetchWithToken(`/prescriptions/${id}`);

export const addPrescription = (data) =>
    fetchWithToken('/prescriptions', { method: 'POST', body: JSON.stringify(data) });

export const updatePrescription = (id, data) =>
    fetchWithToken(`/prescriptions/${id}`, { method: 'PUT', body: JSON.stringify(data) });

export const deletePrescription = (id) =>
    fetchWithToken(`/prescriptions/${id}`, { method: 'DELETE' });

export const getMedicines = () => fetchWithToken('/medicines');

export const getPrescribers = () => fetchWithToken('/prescribers');

export const login = async (username, password) => {
    const response = await fetch(`${API_URL}/users`, {
        headers: { 'Content-Type': 'application/json' },
        method: 'POST',
        body: JSON.stringify({ username, password })
    });
    return response.json();
};

export const signup = async (username, password) => {
    const response = await fetch(`${API_URL}/users?action=register`, {
        headers: { 'Content-Type': 'application/json' },
        method: 'POST',
        body: JSON.stringify({ username, password })
    });
    return response.json();
};