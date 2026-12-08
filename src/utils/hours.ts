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
/**
 * This function converts the time into minutes
 * @param time
 * @returns The time in minutes
 * */
export const toMinutes = (time: string) => {
    const [hours, minutes] = time.split(':').map(Number);
    return hours * 60 + minutes;
};

/**
 * This function returns the open status of restaurant
 * @param hours - the store hours
 * @returns {boolean} - Returns true/false based on the current time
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

/**
 * This function converts the Date into a user-readable date format.
 * @param date
 * @returns {Object} an object which contains the date in a readable format.
 */
export const formatDate = (date: string) =>
    new Date(date).toLocaleDateString('en-US', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
    });
