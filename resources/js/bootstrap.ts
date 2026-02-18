import { router } from '@inertiajs/react';
import axios from 'axios';
window.axios = axios;

window.axios.defaults.headers.common['X-Requested-With'] = 'XMLHttpRequest';

// Requêtes
axios.interceptors.request.use(
  (config) => {
    // Exemple : header global
    config.headers['X-Requested-With'] = 'XMLHttpRequest'
    return config
  },
  (error) => Promise.reject(error)
)


// Réponses
axios.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status

    switch (status) {
      case 401:
        router.visit('/recrutementsuperieur/connexion')
        break

      case 419:
        router.visit('/recrutementsuperieur/connexion') // session expirée
        break

        case 423:
        router.visit('/recrutementsuperieur/connexion') // LockScreen
        break
    }

    return Promise.reject(error)
  }
)
