/**
 * Test Data Fixtures
 * Generates random test data for API tests
 */

/**
 * Generate random string
 * @param {number} length - Length of the string
 * @returns {string} Random string
 */
function generateRandomString(length = 8) {
    const characters = 'abcdefghijklmnopqrstuvwxyz';
    let result = '';
    for (let i = 0; i < length; i++) {
        result += characters.charAt(Math.floor(Math.random() * characters.length));
    }
    return result;
}

/**
 * Generate random number
 * @param {number} min - Minimum value
 * @param {number} max - Maximum value
 * @returns {number} Random number
 */
function generateRandomNumber(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

/**
 * Generate random email
 * @returns {string} Random email
 */
export function generateEmail() {
    const timestamp = Date.now();
    const randomString = generateRandomString(5);
    return `test_${randomString}_${timestamp}@test.com`;
}

/**
 * Generate user data
 * @param {boolean} isAdmin - Whether user is admin
 * @returns {Object} User data object
 */
export function generateUser(isAdmin = false) {
    return {
        nome: `Test User ${generateRandomString(5)}`,
        email: generateEmail(),
        password: 'test123',
        administrador: isAdmin ? 'true' : 'false'
    };
}

/**
 * Generate admin user data
 * @returns {Object} Admin user data object
 */
export function generateAdminUser() {
    return generateUser(true);
}

/**
 * Generate product data
 * @returns {Object} Product data object
 */
export function generateProduct() {
    return {
        nome: `Product ${generateRandomString(8)} ${Date.now()}`,
        preco: generateRandomNumber(10, 1000),
        descricao: `Description for test product ${generateRandomString(10)}`,
        quantidade: generateRandomNumber(1, 100)
    };
}

/**
 * Generate invalid user data
 * @returns {Object} Invalid user data object
 */
export function generateInvalidUser() {
    return {
        nome: '',
        email: 'invalid-email',
        password: '',
        administrador: 'invalid'
    };
}

/**
 * Generate invalid product data
 * @returns {Object} Invalid product data object
 */
export function generateInvalidProduct() {
    return {
        nome: '',
        preco: 'invalid',
        descricao: '',
        quantidade: 'invalid'
    };
}

/**
 * Generate login credentials
 * @param {string} email - Email
 * @param {string} password - Password
 * @returns {Object} Login credentials object
 */
export function generateLoginCredentials(email, password) {
    return {
        email,
        password
    };
}