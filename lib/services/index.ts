/**
 * Re-exports de todos os serviços
 * @module services
 * 
 * @example
 * import { authService, campaignService } from '@/lib/services'
 * // ou
 * import * as authService from '@/lib/services/authService'
 */

// Auth
export * as authService from './authService'
export {
    signUp,
    signIn,
    signOut,
    getSession,
    getCurrentUser,
    updateProfile,
    onAuthStateChange,
} from './authService'

// Campaign
export * as campaignService from './campaignService'
export {
    createCampaign,
    listUserCampaigns,
    getCampaign,
    joinCampaign,
    leaveCampaign,
    updateCampaignStatus,
    getCampaignPlayers,
} from './campaignService'

// Character
export * as characterService from './characterService'
export {
    createCharacter,
    getMyCharacter,
    getCampaignCharacters,
    updateCharacter,
    addAdvantage,
    removeAdvantage,
    addDisadvantage,
    removeDisadvantage,
    listAdvantages,
    listDisadvantages,
    updateProgress,
    assignSecret,
} from './characterService'

// Storage
export * as storageService from './storageService'
export {
    uploadAvatar,
    uploadCharacterImage,
    deleteAvatar,
    deleteCharacterImage,
    validateImageFile,
} from './storageService'
