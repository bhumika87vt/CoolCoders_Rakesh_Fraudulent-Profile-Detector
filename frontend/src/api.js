const API_URL = 'http://localhost:5000/api';

// Enhanced API functions with error handling
export async function signup(username, email, password) {
    try {
        const res = await fetch(`${API_URL}/signup`, {
            method: 'POST',
            headers: { 
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            credentials: 'include',
            body: JSON.stringify({ username, email, password })
        });
        
        if (!res.ok) {
            throw new Error(`HTTP error! status: ${res.status}`);
        }
        
        return await res.json();
    } catch (error) {
        console.error('Signup error:', error);
        return { 
            message: 'Network error. Please try again.', 
            success: false 
        };
    }
}

export async function login(username, password) {
    try {
        const res = await fetch(`${API_URL}/login`, {
            method: 'POST',
            headers: { 
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            credentials: 'include',
            body: JSON.stringify({ username, password })
        });
        
        if (!res.ok) {
            throw new Error(`HTTP error! status: ${res.status}`);
        }
        
        return await res.json();
    } catch (error) {
        console.error('Login error:', error);
        return { 
            message: 'Network error. Please try again.', 
            success: false 
        };
    }
}

export async function fetchProfileInfo(username) {
    try {
        const res = await fetch(`${API_URL}/profilecheck`, {
            method: 'POST',
            headers: { 
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            credentials: 'include',
            body: JSON.stringify({ username })
        });
        
        if (!res.ok) {
            throw new Error(`HTTP error! status: ${res.status}`);
        }
        
        return await res.json();
    } catch (error) {
        console.error('Profile check error:', error);
        return { 
            error: 'Network error. Please try again.',
            success: false 
        };
    }
}

export async function checkAuthStatus() {
    try {
        const res = await fetch(`${API_URL}/user`, {
            method: 'GET',
            credentials: 'include'
        });
        
        if (!res.ok) {
            throw new Error(`HTTP error! status: ${res.status}`);
        }
        
        return await res.json();
    } catch (error) {
        console.error('Auth check error:', error);
        return { logged_in: false };
    }
}

export async function logout() {
    try {
        const res = await fetch(`${API_URL}/logout`, {
            method: 'POST',
            credentials: 'include'
        });
        
        return await res.json();
    } catch (error) {
        console.error('Logout error:', error);
        return { message: 'Logout failed' };
    }
}