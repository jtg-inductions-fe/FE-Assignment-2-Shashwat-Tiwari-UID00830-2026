/**
 * This file contains the store hours defaults and functions
 */

import { StoreHours } from '@/state/types/restaurantSlice.types';

/**
 * Default starting hours of a newly added Restaurant
 */
export const DEFAULT_HOURS: StoreHours = {
    openHours: '09:00',
    closeHours: '22:00',
};

/**
 * This function takes input as a time string and creates a new date object to return the 12 hour formatted time
 */

const formatTime = (time: string) => {
    const [hours, minutes] = time.split(':').map(Number);
    return new Date(2000, 0, 1, hours, minutes).toLocaleTimeString('en-US', {
        hour: 'numeric',
        minute: '2-digit',
        hour12: true,
    });
};
/**
 * This function converts the time into minutes
 */
export const toMinutes = (time: string) => {
    const [hours, minutes] = time.split(':').map(Number);
    return hours * 60 + minutes;
};

/**
 * This function returns the open status of restaurant
 */
export const isOpen = (hours: StoreHours) => {
    const now = new Date();
    const currentTime = now.getHours() * 60 + now.getMinutes();
    const openTime = toMinutes(hours.openHours);
    const closeTime = toMinutes(hours.closeHours);
    return currentTime >= openTime && currentTime < closeTime;
};

/**
 * Tells whether the restaurant is open right now or not.
 */

export const getOpenStatus = (hours: StoreHours) => {
    const open = isOpen(hours);
    return {
        isOpen,
        label: open
            ? `Open now - closes ${formatTime(hours.closeHours)}`
            : `Closed now - opens ${formatTime(hours.openHours)}`,
    };
};

/**
 * This function converts the Date into a user-readable date format.
 */
export const formatDate = (date: string) =>
    new Date(date).toLocaleDateString('en-US', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
    });
