const AuthClient = {
    async login(email, password) {
        try {
            const res = await fetch('/api/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password })
            });
            const data = await res.json();
            if (res.ok) {
                localStorage.setItem('token', data.token);
                localStorage.setItem('user', JSON.stringify(data.user));
                
                // Compatibility with legacy AdminSystem
                const session = {
                    user: data.user,
                    timestamp: Date.now()
                };
                localStorage.setItem('admin_session', JSON.stringify(session));
                
                return { success: true, user: data.user };
            }
            return { success: false, error: data.error };
        } catch (e) {
            console.error('Login error:', e);
            return { success: false, error: 'Network error' };
        }
    },

    async register(name, email, password) {
        try {
            const res = await fetch('/api/auth/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name, email, password })
            });
            const data = await res.json();
            if (res.ok) {
                localStorage.setItem('token', data.token);
                localStorage.setItem('user', JSON.stringify(data.user));
                return { success: true, user: data.user };
            }
            return { success: false, error: data.error };
        } catch (e) {
            console.error('Register error:', e);
            return { success: false, error: 'Network error' };
        }
    },

    logout() {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        localStorage.removeItem('admin_session');
        window.location.reload();
    },

    getCurrentUser() {
        const userStr = localStorage.getItem('user');
        return userStr ? JSON.parse(userStr) : null;
    },
    
    getToken() {
        return localStorage.getItem('token');
    },

    isAuthenticated() {
        return !!this.getToken();
    },

    async updateProfile(data) {
        const token = this.getToken();
        if (!token) return { success: false, error: 'Not authenticated' };

        try {
            const res = await fetch('/api/auth/me', {
                method: 'PUT',
                headers: { 
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify(data)
            });
            const resData = await res.json();
            if (res.ok) {
                localStorage.setItem('user', JSON.stringify(resData));
                return { success: true, user: resData };
            }
            return { success: false, error: resData.error };
        } catch (e) {
            return { success: false, error: 'Network error' };
        }
    },

    async forgotPassword(email) {
        try {
            const res = await fetch('/api/auth/forgot-password', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email })
            });
            return await res.json();
        } catch (e) {
            return { error: 'Network error' };
        }
    },

    async resetPassword(token, newPassword) {
        try {
            const res = await fetch('/api/auth/reset-password', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ token, newPassword })
            });
            return await res.json();
        } catch (e) {
            return { error: 'Network error' };
        }
    },

    async getProfile() {
        const token = this.getToken();
        if (!token) return null;

        try {
            const res = await fetch('/api/auth/me', {
                headers: { 'Authorization': `Bearer ${token}` }
            });
            if (res.ok) return await res.json();
            return null;
        } catch (e) {
            return null;
        }
    },

    // --- User Management (Admin) ---

    async listUsers() {
        const token = this.getToken();
        if (!token) throw new Error('Not authenticated');

        const res = await fetch('/api/users', {
            headers: { 'Authorization': `Bearer ${token}` }
        });
        if (!res.ok) throw new Error('Failed to fetch users');
        return await res.json();
    },

    async getUser(id) {
        const token = this.getToken();
        if (!token) throw new Error('Not authenticated');

        const res = await fetch(`/api/users/${id}`, {
            headers: { 'Authorization': `Bearer ${token}` }
        });
        if (!res.ok) throw new Error('Failed to fetch user');
        return await res.json();
    },

    async createUser(data) {
        const token = this.getToken();
        if (!token) throw new Error('Not authenticated');

        const res = await fetch('/api/users', {
            method: 'POST',
            headers: { 
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify(data)
        });
        const resData = await res.json();
        if (!res.ok) throw new Error(resData.error || 'Failed to create user');
        return resData;
    },

    async updateUser(id, data) {
        const token = this.getToken();
        if (!token) throw new Error('Not authenticated');

        const res = await fetch(`/api/users/${id}`, {
            method: 'PUT',
            headers: { 
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify(data)
        });
        const resData = await res.json();
        if (!res.ok) throw new Error(resData.error || 'Failed to update user');
        return resData;
    },

    async deleteUser(id) {
        const token = this.getToken();
        if (!token) throw new Error('Not authenticated');

        const res = await fetch(`/api/users/${id}`, {
            method: 'DELETE',
            headers: { 'Authorization': `Bearer ${token}` }
        });
        if (!res.ok) throw new Error('Failed to delete user');
        return true;
    }
};

window.AuthClient = AuthClient;
