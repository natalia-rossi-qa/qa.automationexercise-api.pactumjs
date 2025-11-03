import pactum from 'pactum';
import { expect } from 'chai';
import { 
    userCreationSuccessSchema, 
    usersListSchema, 
    userByIdSchema,
    userUpdateSuccessSchema,
    userDeletionSuccessSchema,
    duplicateEmailSchema
} from '../schemas/user.schema.js';
import { generateUser } from '../data/fixtures.js';
import { initPactum, createUser, deleteUser } from '../helpers/request.helper.js';

/**
 * Users API Test Suite
 * Tests for /usuarios endpoints
 */
describe('Users API Suite', () => {
    let createdUserId;

    before(() => {
        initPactum();
    });

    afterEach(async () => {
        if (createdUserId) {
            await deleteUser(createdUserId);
            createdUserId = null;
        }
    });

    describe('POST /usuarios - Create User', () => {

        it('Should create a new user successfully', async () => {
            const userData = generateUser();

            const response = await pactum.spec()
                .post('/usuarios')
                .withJson(userData)
                .expectStatus(201);

            expect(response.body).to.have.property('message', 'Cadastro realizado com sucesso');
            expect(response.body).to.have.property('_id');
            expect(response.body._id).to.be.a('string');
            
            createdUserId = response.body._id;
        });

        it('Should validate contract for successful user creation', async () => {
            const userData = generateUser();

            const response = await pactum.spec()
                .post('/usuarios')
                .withJson(userData)
                .expectStatus(201);

            const { error } = userCreationSuccessSchema.validate(response.body);
            expect(error).to.be.undefined;
            
            createdUserId = response.body._id;
        });

        it('Should create an admin user', async () => {
            const userData = generateUser(true);

            const response = await pactum.spec()
                .post('/usuarios')
                .withJson(userData)
                .expectStatus(201);

            expect(response.body).to.have.property('_id');
            
            createdUserId = response.body._id;
        });

        it('Should fail to create user with duplicate email', async () => {
            const userData = generateUser();
            const createResponse = await createUser(userData);
            createdUserId = createResponse.userId;

            const response = await pactum.spec()
                .post('/usuarios')
                .withJson(userData)
                .expectStatus(400);

            expect(response.body).to.have.property('message', 'Este email já está sendo usado');
            
            const { error } = duplicateEmailSchema.validate(response.body);
            expect(error).to.be.undefined;
        });

        it('Should fail to create user with invalid data', async () => {
            const invalidUserData = {
                nome: '',
                email: 'invalid-email',
                password: '',
                administrador: 'invalid'
            };

            const response = await pactum.spec()
                .post('/usuarios')
                .withJson(invalidUserData)
                .expectStatus(400);

            expect(response.body).to.be.an('object');
        });
    });

    describe('GET /usuarios - List Users', () => {

        it('Should list all users', async () => {
            const response = await pactum.spec()
                .get('/usuarios')
                .expectStatus(200);

            expect(response.body).to.have.property('quantidade');
            expect(response.body).to.have.property('usuarios');
            expect(response.body.usuarios).to.be.an('array');
        });

        it('Should validate contract for users list', async () => {
            const response = await pactum.spec()
                .get('/usuarios')
                .expectStatus(200);

            const { error } = usersListSchema.validate(response.body);
            expect(error).to.be.undefined;
        });

        it('Should filter users by name', async () => {
            const userData = generateUser();
            const createResponse = await createUser(userData);
            createdUserId = createResponse.userId;

            const response = await pactum.spec()
                .get('/usuarios')
                .withQueryParams('nome', userData.nome)
                .expectStatus(200);

            expect(response.body.usuarios).to.be.an('array');
            if (response.body.usuarios.length > 0) {
                expect(response.body.usuarios[0].nome).to.equal(userData.nome);
            }
        });
    });

    describe('GET /usuarios/{_id} - Get User by ID', () => {

        it('Should get user by ID', async () => {
            const userData = generateUser();
            const createResponse = await createUser(userData);
            createdUserId = createResponse.userId;

            const response = await pactum.spec()
                .get(`/usuarios/${createdUserId}`)
                .expectStatus(200);

            expect(response.body).to.have.property('nome', userData.nome);
            expect(response.body).to.have.property('email', userData.email);
            expect(response.body).to.have.property('_id', createdUserId);
            
            const { error } = userByIdSchema.validate(response.body);
            expect(error).to.be.undefined;
        });

        it('Should fail to get user with invalid ID', async () => {
            const response = await pactum.spec()
                .get('/usuarios/invalidId123')
                .expectStatus(400);

            expect(response.body).to.be.an('object');
            const hasError = response.body.message || 
                             response.body.error || 
                             response.body.id ||
                             Object.keys(response.body).length > 0;
            expect(hasError).to.exist;
        });
    });

    describe('PUT /usuarios/{_id} - Update User', () => {

        it('Should update user successfully', async () => {
            const userData = generateUser();
            const createResponse = await createUser(userData);
            createdUserId = createResponse.userId;

            const updatedData = {
                ...userData,
                nome: 'Updated Name'
            };

            const response = await pactum.spec()
                .put(`/usuarios/${createdUserId}`)
                .withJson(updatedData)
                .expectStatus(200);

            expect(response.body).to.have.property('message', 'Registro alterado com sucesso');
            
            const { error } = userUpdateSuccessSchema.validate(response.body);
            expect(error).to.be.undefined;
        });

        it('Should verify user was updated', async () => {
            const userData = generateUser();
            const createResponse = await createUser(userData);
            createdUserId = createResponse.userId;

            const updatedData = {
                ...userData,
                nome: 'Verified Updated Name'
            };

            await pactum.spec()
                .put(`/usuarios/${createdUserId}`)
                .withJson(updatedData)
                .expectStatus(200);

            const getResponse = await pactum.spec()
                .get(`/usuarios/${createdUserId}`)
                .expectStatus(200);

            expect(getResponse.body.nome).to.equal('Verified Updated Name');
        });
    });

    describe('DELETE /usuarios/{_id} - Delete User', () => {

        it('Should delete user successfully', async () => {
            // Arrange
            const userData = generateUser();
            const createResponse = await createUser(userData);
            const userId = createResponse.userId;

            const response = await pactum.spec()
                .delete(`/usuarios/${userId}`)
                .expectStatus(200);

            expect(response.body).to.have.property('message');
            expect(response.body.message).to.contain('excluído');
            
            const { error } = userDeletionSuccessSchema.validate(response.body);
            expect(error).to.be.undefined;
            
            createdUserId = null; // No need to cleanup
        });

        it('Should verify user no longer exists after deletion', async () => {
            const userData = generateUser();
            const createResponse = await createUser(userData);
            const userId = createResponse.userId;

            await pactum.spec()
                .delete(`/usuarios/${userId}`)
                .expectStatus(200);

            const getResponse = await pactum.spec()
                .get(`/usuarios/${userId}`)
                .expectStatus(400);

            expect(getResponse.body).to.have.property('message', 'Usuário não encontrado');
            
            createdUserId = null;
        });

        it('Should fail to delete non-existent user', async () => {
            // Act
            const response = await pactum.spec()
                .delete('/usuarios/nonExistentId123')
                .expectStatus(200);

            expect(response.body).to.have.property('message');
        });
    });
});