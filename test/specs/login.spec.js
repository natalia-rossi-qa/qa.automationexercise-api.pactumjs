import pactum from 'pactum';
import { expect } from 'chai';
import { loginSuccessSchema, loginFailureSchema } from '../schemas/login.schema.js';
import { generateUser, generateLoginCredentials } from '../data/fixtures.js';
import { initPactum, createUser, deleteUser } from '../helpers/request.helper.js';

/**
 * Login API Test Suite
 * Tests for POST /login endpoint
 */
describe('Login API Suite', () => {
    let testUser;
    let userId;

    before(() => {
        initPactum();
    });

    describe('POST /login - Successful Login', () => {
        
        before(async () => {
            testUser = generateUser();
            const response = await createUser(testUser);
            userId = response.userId;
        });

        after(async () => {
            await deleteUser(userId);
        });

        it('Should login successfully with valid credentials', async () => {
            const credentials = generateLoginCredentials(testUser.email, testUser.password);
 
            const response = await pactum.spec()
                .post('/login')
                .withJson(credentials)
                .expectStatus(200);
 
            expect(response.body).to.have.property('message', 'Login realizado com sucesso');
            expect(response.body).to.have.property('authorization');
            expect(response.body.authorization).to.be.a('string');
            expect(response.body.authorization.length).to.be.greaterThan(0);
        });

        it('Should validate contract for successful login', async () => {
            const credentials = generateLoginCredentials(testUser.email, testUser.password);
 
            const response = await pactum.spec()
                .post('/login')
                .withJson(credentials)
                .expectStatus(200);
 
            const { error } = loginSuccessSchema.validate(response.body);
            expect(error).to.be.undefined;
        });

        it('Should return authorization token in response', async () => {
            const credentials = generateLoginCredentials(testUser.email, testUser.password);
 
            const response = await pactum.spec()
                .post('/login')
                .withJson(credentials)
                .expectStatus(200);
 
            const token = response.body.authorization;
            expect(token).to.match(/^Bearer\s.+/);
        });
    });

    describe('POST /login - Failed Login', () => {

        it('Should fail login with invalid email', async () => {
            const credentials = generateLoginCredentials('invalid@test.com', 'password123');
 
            const response = await pactum.spec()
                .post('/login')
                .withJson(credentials)
                .expectStatus(401);
 
            expect(response.body).to.have.property('message');
            expect(response.body.message).to.contain('Email e/ou senha inválidos');
        });

        it('Should fail login with invalid password', async () => {
            const user = generateUser();
            const createResponse = await createUser(user);
            const userId = createResponse.userId;

            const credentials = generateLoginCredentials(user.email, 'wrongpassword');
 
            const response = await pactum.spec()
                .post('/login')
                .withJson(credentials)
                .expectStatus(401);
 
            expect(response.body).to.have.property('message');
            expect(response.body.message).to.contain('Email e/ou senha inválidos');

            await deleteUser(userId);
        });

        it('Should fail login with empty credentials', async () => {
            const credentials = { email: '', password: '' };
 
            const response = await pactum.spec()
                .post('/login')
                .withJson(credentials)
                .expectStatus(400);
 
            expect(response.body).to.have.property('email');
            expect(response.body).to.have.property('password');
        });

        it('Should validate contract for failed login', async () => {
            const credentials = generateLoginCredentials('invalid@test.com', 'wrongpass');
 
            const response = await pactum.spec()
                .post('/login')
                .withJson(credentials)
                .expectStatus(401);
 
            const { error } = loginFailureSchema.validate(response.body);
            expect(error).to.be.undefined;
        });
    });
});