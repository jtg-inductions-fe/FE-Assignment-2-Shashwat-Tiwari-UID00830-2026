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
 * @param time - the inputted time in string format
 * @returns {object} - A date object contained the 12 hour formatted time
 */

const formatTime = (time: string) => {
    const [hours, minutes] = time.split(':').map(Number);
    return new Date(2000, 0, 1, hours, minutes).toLocaleTimeString('en-US', {
        hour: 'numeric',
        minute: '2-digit',
        hour12: true,
    });
};

export const isOpen = (hours: StoreHours) => {
    const now = new Date();
    const time = now.toTimeString().slice(0, 5);
    return time >= hours.openHours && time < hours.closeHours;
};

/**
 * Tells whether the restaurant is open right now or not.
 * @param hours - the opening and closing hours of the store
 * @param now - current time
 * @returns {object} an object which contains details about the opening of restaurant.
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
