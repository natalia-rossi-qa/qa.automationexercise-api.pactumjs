import pactum from 'pactum';

/**
 * Request Helper
 * Contains reusable request functions
 */

// Base URL for API
export const BASE_URL = 'https://serverest.dev';

/**
 * Initialize PactumJS
 */
export function initPactum() {
    pactum.request.setBaseUrl(BASE_URL);
}

/**
 * Create a user
 * @param {Object} userData - User data
 * @returns {Promise<Object>} Response with user ID
 */
export async function createUser(userData) {
    const response = await pactum.spec()
        .post('/usuarios')
        .withJson(userData)
        .expectStatus(201);
    
    return {
        userId: response.body._id,
        ...response.body
    };
}

/**
 * Create an admin user
 * @param {Object} userData - User data (must have administrador: 'true')
 * @returns {Promise<Object>} Response with user ID and token
 */
export async function createAdminUser(userData) {
    const createResponse = await createUser(userData);

    const loginResponse = await pactum.spec()
        .post('/login')
        .withJson({
            email: userData.email,
            password: userData.password
        })
        .expectStatus(200);
    
    return {
        userId: createResponse.userId,
        token: loginResponse.body.authorization,
        email: userData.email,
        password: userData.password
    };
}

/**
 * Delete a user
 * @param {string} userId - User ID to delete
 * @returns {Promise<Object>} Response
 */
export async function deleteUser(userId) {
    try {
        const response = await pactum.spec()
            .delete(`/usuarios/${userId}`)
            .expectStatus(200);
        return response.body;
    } catch (error) {
        return null;
    }
}

/**
 * Create a product (requires admin token)
 * @param {Object} productData - Product data
 * @param {string} token - Admin authorization token
 * @returns {Promise<Object>} Response with product ID
 */
export async function createProduct(productData, token) {
    const response = await pactum.spec()
        .post('/produtos')
        .withHeaders('Authorization', token)
        .withJson(productData)
        .expectStatus(201);
    
    return {
        productId: response.body._id,
        ...response.body
    };
}

/**
 * Delete a product (requires admin token)
 * @param {string} productId - Product ID to delete
 * @param {string} token - Admin authorization token
 * @returns {Promise<Object>} Response
 */
export async function deleteProduct(productId, token) {
    try {
        const response = await pactum.spec()
            .delete(`/produtos/${productId}`)
            .withHeaders('Authorization', token)
            .expectStatus(200);
        return response.body;
    } catch (error) {
        return null;
    }
}

/**
 * Login with credentials
 * @param {string} email - User email
 * @param {string} password - User password
 * @returns {Promise<Object>} Response with token
 */
export async function login(email, password) {
    const response = await pactum.spec()
        .post('/login')
        .withJson({ email, password })
        .expectStatus(200);
    
    return {
        token: response.body.authorization,
        message: response.body.message
    };
}

/**
 * Get all users
 * @returns {Promise<Array>} Array of users
 */
export async function getAllUsers() {
    const response = await pactum.spec()
        .get('/usuarios')
        .expectStatus(200);
    
    return response.body.usuarios;
}

/**
 * Get all products
 * @returns {Promise<Array>} Array of products
 */
export async function getAllProducts() {
    const response = await pactum.spec()
        .get('/produtos')
        .expectStatus(200);
    
    return response.body.produtos;
}