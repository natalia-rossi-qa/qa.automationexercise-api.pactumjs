import pactum from 'pactum';
import { expect } from 'chai';
import { 
    productCreationSuccessSchema, 
    productsListSchema, 
    productByIdSchema,
    productUpdateSuccessSchema,
    productDeletionSuccessSchema
} from '../schemas/product.schema.js';
import { generateProduct, generateAdminUser } from '../data/fixtures.js';
import { initPactum, createAdminUser, deleteUser, deleteProduct } from '../helpers/request.helper.js';

/**
 * Products API Test Suite
 * Tests for /produtos endpoints
 */
describe('Products API Suite', () => {
    let adminToken;
    let adminUserId;
    let createdProductId;

    before(async () => {
        initPactum();

        const adminData = generateAdminUser();
        const admin = await createAdminUser(adminData);
        adminToken = admin.token;
        adminUserId = admin.userId;
    });

    after(async () => {
        await deleteUser(adminUserId);
    });

    afterEach(async () => {
        if (createdProductId) {
            await deleteProduct(createdProductId, adminToken);
            createdProductId = null;
        }
    });

    describe('POST /produtos - Create Product', () => {

        it('Should create a new product successfully', async () => {
            const productData = generateProduct();
 
            const response = await pactum.spec()
                .post('/produtos')
                .withHeaders('Authorization', adminToken)
                .withJson(productData)
                .expectStatus(201);
 
            expect(response.body).to.have.property('message', 'Cadastro realizado com sucesso');
            expect(response.body).to.have.property('_id');
            expect(response.body._id).to.be.a('string');
            
            createdProductId = response.body._id;
        });

        it('Should validate contract for successful product creation', async () => {
            const productData = generateProduct();
 
            const response = await pactum.spec()
                .post('/produtos')
                .withHeaders('Authorization', adminToken)
                .withJson(productData)
                .expectStatus(201);
 
            const { error } = productCreationSuccessSchema.validate(response.body);
            expect(error).to.be.undefined;
            
            createdProductId = response.body._id;
        });

        it('Should fail to create product without authorization', async () => {
            const productData = generateProduct();
 
            const response = await pactum.spec()
                .post('/produtos')
                .withJson(productData)
                .expectStatus(401);
 
            expect(response.body).to.have.property('message', 'Token de acesso ausente, inválido, expirado ou usuário do token não existe mais');
        });

        it('Should fail to create product with invalid data', async () => {
            const invalidProductData = {
                nome: '',
                preco: 'invalid',
                descricao: '',
                quantidade: 'invalid'
            };
 
            const response = await pactum.spec()
                .post('/produtos')
                .withHeaders('Authorization', adminToken)
                .withJson(invalidProductData)
                .expectStatus(400);
 
            expect(response.body).to.be.an('object');
        });
    });

    describe('GET /produtos - List Products', () => {

        it('Should list all products', async () => { 
            const response = await pactum.spec()
                .get('/produtos')
                .expectStatus(200);
 
            expect(response.body).to.have.property('quantidade');
            expect(response.body).to.have.property('produtos');
            expect(response.body.produtos).to.be.an('array');
        });

        it('Should validate contract for products list', async () => { 
            const response = await pactum.spec()
                .get('/produtos')
                .expectStatus(200);
 
            const { error } = productsListSchema.validate(response.body);
            expect(error).to.be.undefined;
        });

        it('Should filter products by name', async () => {
            const productData = generateProduct();
            const response = await pactum.spec()
                .post('/produtos')
                .withHeaders('Authorization', adminToken)
                .withJson(productData)
                .expectStatus(201);
            
            createdProductId = response.body._id;
 
            const getResponse = await pactum.spec()
                .get('/produtos')
                .withQueryParams('nome', productData.nome)
                .expectStatus(200);
 
            expect(getResponse.body.produtos).to.be.an('array');
            if (getResponse.body.produtos.length > 0) {
                expect(getResponse.body.produtos[0].nome).to.equal(productData.nome);
            }
        });

        it('Should filter products by price', async () => {
            const productData = generateProduct();
            const response = await pactum.spec()
                .post('/produtos')
                .withHeaders('Authorization', adminToken)
                .withJson(productData)
                .expectStatus(201);
            
            createdProductId = response.body._id;
 
            const getResponse = await pactum.spec()
                .get('/produtos')
                .withQueryParams('preco', productData.preco)
                .expectStatus(200);
 
            expect(getResponse.body.produtos).to.be.an('array');
        });
    });

    describe('GET /produtos/{_id} - Get Product by ID', () => {

        it('Should get product by ID', async () => {
            const productData = generateProduct();
            const createResponse = await pactum.spec()
                .post('/produtos')
                .withHeaders('Authorization', adminToken)
                .withJson(productData)
                .expectStatus(201);
            
            createdProductId = createResponse.body._id;
 
            const response = await pactum.spec()
                .get(`/produtos/${createdProductId}`)
                .expectStatus(200);
 
            expect(response.body).to.have.property('nome', productData.nome);
            expect(response.body).to.have.property('preco', productData.preco);
            expect(response.body).to.have.property('_id', createdProductId);
            
            const { error } = productByIdSchema.validate(response.body);
            expect(error).to.be.undefined;
        });

        it('Should fail to get product with invalid ID', async () => { 
            const response = await pactum.spec()
                .get('/produtos/invalidId123')
                .expectStatus(400);     
 
            expect(response.body).to.be.an('object');

            const hasError = response.body.message || 
                             response.body.error || 
                             response.body.id ||
                             Object.keys(response.body).length > 0;
            expect(hasError).to.exist;
        });

        it('Should verify product details match', async () => {
            const productData = generateProduct();
            const createResponse = await pactum.spec()
                .post('/produtos')
                .withHeaders('Authorization', adminToken)
                .withJson(productData)
                .expectStatus(201);
            
            createdProductId = createResponse.body._id;
 
            const response = await pactum.spec()
                .get(`/produtos/${createdProductId}`)
                .expectStatus(200);
 
            expect(response.body.nome).to.equal(productData.nome);
            expect(response.body.preco).to.equal(productData.preco);
            expect(response.body.descricao).to.equal(productData.descricao);
            expect(response.body.quantidade).to.equal(productData.quantidade);
        });
    });

    describe('PUT /produtos/{_id} - Update Product', () => {

        it('Should update product successfully', async () => {
            const productData = generateProduct();
            const createResponse = await pactum.spec()
                .post('/produtos')
                .withHeaders('Authorization', adminToken)
                .withJson(productData)
                .expectStatus(201);
            
            createdProductId = createResponse.body._id;

            const updatedData = {
                ...productData,
                nome: 'Updated Product Name',
                preco: 999
            };
 
            const response = await pactum.spec()
                .put(`/produtos/${createdProductId}`)
                .withHeaders('Authorization', adminToken)
                .withJson(updatedData)
                .expectStatus(200);
 
            expect(response.body).to.have.property('message', 'Registro alterado com sucesso');
            
            const { error } = productUpdateSuccessSchema.validate(response.body);
            expect(error).to.be.undefined;
        });

        it('Should verify product was updated', async () => {
            const productData = generateProduct();
            const createResponse = await pactum.spec()
                .post('/produtos')
                .withHeaders('Authorization', adminToken)
                .withJson(productData)
                .expectStatus(201);
            
            createdProductId = createResponse.body._id;

            const updatedData = {
                ...productData,
                nome: 'Verified Updated Product',
                quantidade: 50
            };
 
            await pactum.spec()
                .put(`/produtos/${createdProductId}`)
                .withHeaders('Authorization', adminToken)
                .withJson(updatedData)
                .expectStatus(200);

            const getResponse = await pactum.spec()
                .get(`/produtos/${createdProductId}`)
                .expectStatus(200);
 
            expect(getResponse.body.nome).to.equal('Verified Updated Product');
            expect(getResponse.body.quantidade).to.equal(50);
        });

        it('Should fail to update product without authorization', async () => {
            const productData = generateProduct();
            const createResponse = await pactum.spec()
                .post('/produtos')
                .withHeaders('Authorization', adminToken)
                .withJson(productData)
                .expectStatus(201);
            
            createdProductId = createResponse.body._id;
 
            const response = await pactum.spec()
                .put(`/produtos/${createdProductId}`)
                .withJson(productData)
                .expectStatus(401);
 
            expect(response.body).to.have.property('message');
        });
    });

    describe('DELETE /produtos/{_id} - Delete Product', () => {

        it('Should delete product successfully', async () => {
            const productData = generateProduct();
            const createResponse = await pactum.spec()
                .post('/produtos')
                .withHeaders('Authorization', adminToken)
                .withJson(productData)
                .expectStatus(201);
            
            const productId = createResponse.body._id;
 
            const response = await pactum.spec()
                .delete(`/produtos/${productId}`)
                .withHeaders('Authorization', adminToken)
                .expectStatus(200);
 
            expect(response.body).to.have.property('message');
            expect(response.body.message).to.contain('excluído');
            
            const { error } = productDeletionSuccessSchema.validate(response.body);
            expect(error).to.be.undefined;
            
            createdProductId = null;
        });

        it('Should verify product no longer exists after deletion', async () => {
            const productData = generateProduct();
            const createResponse = await pactum.spec()
                .post('/produtos')
                .withHeaders('Authorization', adminToken)
                .withJson(productData)
                .expectStatus(201);
            
            const productId = createResponse.body._id;

            await pactum.spec()
                .delete(`/produtos/${productId}`)
                .withHeaders('Authorization', adminToken)
                .expectStatus(200);
            const getResponse = await pactum.spec()
                .get(`/produtos/${productId}`)
                .expectStatus(400);
 
            expect(getResponse.body).to.have.property('message', 'Produto não encontrado');
            
            createdProductId = null;
        });

        it('Should fail to delete product without authorization', async () => {
            const productData = generateProduct();
            const createResponse = await pactum.spec()
                .post('/produtos')
                .withHeaders('Authorization', adminToken)
                .withJson(productData)
                .expectStatus(201);
            
            createdProductId = createResponse.body._id;
 
            const response = await pactum.spec()
                .delete(`/produtos/${createdProductId}`)
                .expectStatus(401);
 
            expect(response.body).to.have.property('message');
        });
    });
});