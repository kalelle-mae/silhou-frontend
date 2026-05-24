/**
 * Utility / helper functions
 */

/**
 * Format a date to a readable string.
 */
export const formatDate = (date: string | Date): string =>
  new Intl.DateTimeFormat('en-US', { dateStyle: 'medium' }).format(new Date(date))

/**
 * Capitalise the first letter of a string.
 */
export const capitalize = (str: string): string =>
  str ? str.charAt(0).toUpperCase() + str.slice(1) : ''

/**
 * Truncate a string to a given length and append ellipsis.
 */
export const truncate = (str: string, maxLength = 100): string =>
  str && str.length > maxLength ? `${str.slice(0, maxLength)}…` : str
