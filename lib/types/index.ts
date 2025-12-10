/**
 * Re-exports de todos os tipos do sistema Arcana Hub
 * @module types
 * 
 * @example
 * import { User, Campaign, Character } from '@/lib/types'
 */

// User & Auth
export type {
    Profile,
    User,
    ProfileFormData,
    AuthState,
} from './user.types'

// Campaign
export type {
    CampaignStatus,
    Campaign,
    CampaignPlayer,
    CampaignWithDetails,
    CreateCampaignData,
    CampaignDeclaration,
    CampaignSecret,
} from './campaign.types'

// Character
export type {
    Element,
    ElementPoints,
    Advantage,
    Disadvantage,
    Character,
    PublicCharacter,
    CharacterAdvantage,
    CharacterDisadvantage,
    CreateCharacterData,
    CharacterFormData,
} from './character.types'

// Game Mechanics
export type {
    TarotDeckType,
    TarotCard,
    SceneTarot,
    TarotDisplay,
    StateIntensity,
    StateCategory,
    GameState,
    ActiveState,
    GamePlayer,
    Scene,
    Turn,
    TestResult,
    CombatResult,
    ProgressLevel,
} from './game.types'

export { PROGRESS_LEVELS } from './game.types'

// UI
export type {
    Screen,
    ModalState,
    ModalsState,
    NotificationType,
    Notification,
    LoadingState,
    UIState,
    Toast,
    ConfirmDialogOptions,
} from './ui.types'
