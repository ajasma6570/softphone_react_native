/**
 * Call related type definitions for Difuse Phone
 */

export type CallDirection = 'incoming' | 'outgoing';
export type CallState = 'ringing' | 'connecting' | 'active' | 'hold' | 'ended';
export type CallQuality = 'Good Quality' | 'Fair Quality' | 'Poor Quality';

export interface Contact {
    id: string;
    name?: string;
    phoneNumber: string;
    avatar?: string;
    initials?: string;
    company?: string;
}

export interface CallInfo {
    id: string;
    contact: Contact;
    direction: CallDirection;
    state: CallState;
    startTime?: Date;
    duration?: number; // in seconds
    quality?: CallQuality;
    isVideoCall?: boolean;
    isMuted?: boolean;
    isOnSpeaker?: boolean;
    isOnHold?: boolean;
}

export interface CallActions {
    onMute: () => void;
    onUnmute: () => void;
    onSpeaker: () => void;
    onKeypad: () => void;
    onHold: () => void;
    onResume: () => void;
    onEndCall: () => void;
    onAnswer: () => void;
    onDecline: () => void;
}

export interface CallScreenProps {
    callInfo: CallInfo;
    actions: CallActions;
}

// For display formatting
export interface CallDisplayProps {
    showFullNumber?: boolean;
    showQuality?: boolean;
    showTimer?: boolean;
    layout?: 'standard' | 'compact';
}