import { checkAuthAction } from '@/auth/actions/check-auth.action';
import { loginAction } from '@/auth/actions/login.action';
import { registerAction } from '@/auth/actions/register.action';
import type { User } from '@/interfaces/user.interface';
import { create } from 'zustand'

type AuthStatus = 'authenticated' | 'not-authenticated' | 'checking';

type AuthState = {
    // Properties, lectura para obtener como se escuentra el estado
    user: User | null,
    token: string | null,
    authStatus: AuthStatus,

    // Getters, valores computados
    isAdmin: () => boolean;

    // Actions, modificacion al state
    register: (email: string, password: string, fullName: string) => Promise<boolean>;
    login: (email: string, password: string) => Promise<boolean>;
    logout: () => void;
    checkAuthStatus: () => Promise<boolean>;
};

export const useAuthStore = create<AuthState>()((set, get) => ({
    // Store
    //? Primer store
    user: null,
    token: null,
    authStatus: 'checking',

    // Getters
    isAdmin: () => {
        return !!get().user?.roles.includes('admin');
    },

    // Actions
    login: async(email: string, password: string) => {
        // console.log({email, password});
        try {
            const data = await loginAction(email, password);
            localStorage.setItem('token', data.token);
            set({user: data.user, token: data.token, authStatus: 'authenticated'});
            return true;
        } catch (error) {
            localStorage.removeItem('token');
            set({user: null, token: null, authStatus: 'not-authenticated'});
            return false;
        }
    },
    register: async(email: string, password: string, fullName: string) => {
        try {
            const data = await registerAction(email, password, fullName);
            console.log({email, password, fullName});
            localStorage.setItem('token', data.token);
            set({user: data.user, token: data.token, authStatus: 'authenticated'});
            return true;
        } catch (error) {
            localStorage.removeItem('token');
            set({user: null, token: null, authStatus: 'not-authenticated'});
            return false;
        }
    },
    logout: () => {
        localStorage.removeItem('token');
        set({user: null, token: null, authStatus: 'not-authenticated'});
    },
    checkAuthStatus: async() => {
        try {
            const { user, token } = await checkAuthAction();
            set({
                user,
                token,
                authStatus: 'authenticated',
            });
            return true;
        } catch (error) {
            console.log(error);
            set({
                user: undefined,
                token: undefined,
                authStatus: 'not-authenticated',
            });
            return false;
        }
    }
}));
