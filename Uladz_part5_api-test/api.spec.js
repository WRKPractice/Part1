import { test, expect } from '@playwright/test';
import { BookingDataFactory } from './BookingDataFactory.js';

test.describe('API - E2E Booking lifecycle @api', () => {

    let authToken;
    let bookingId;

    test.beforeAll(async ({ request }) => {
        // Токен получаем один раз. Нюанс API: для PUT/PATCH/DELETE он
        // передаётся не через Bearer, а в Cookie-заголовке `token=<value>`
        const authResponse = await request.post('/auth', {
            data: {
                username: 'admin',
                password: 'password123',
            },
        });
        expect(authResponse.status()).toBe(200);

        const authBody = await authResponse.json();
        expect(authBody).toHaveProperty('token');
        authToken = authBody.token;
    });

    test('Booking lifecycle: Create -> Read -> Update -> Partial Update -> Delete -> Verify 404', async ({ request }) => {
        // Все данные генерируются BookingDataFactory (Faker + dayjs),
        // захардкоженных payload'ов в тесте нет
        const bookingData = BookingDataFactory.generateFullBooking();
        const updatedData = BookingDataFactory.generateFullBooking();
        const partialData = BookingDataFactory.generatePartialUpdate();

        const createResponse = await request.post('/booking', {
            data: bookingData,
        });
        expect(createResponse.status()).toBe(200);

        const createBody = await createResponse.json();
        expect(createBody).toHaveProperty('bookingid');
        expect(createBody.booking).toMatchObject(bookingData);
        bookingId = createBody.bookingid;

        const readResponse = await request.get(`/booking/${bookingId}`);
        expect(readResponse.status()).toBe(200);

        const readBody = await readResponse.json();
        // Данные при создании должны совпадать с отправленными
        expect(readBody).toMatchObject(bookingData);

        const putResponse = await request.put(`/booking/${bookingId}`, {
            headers: { Cookie: `token=${authToken}` },
            data: updatedData,
        });
        expect(putResponse.status()).toBe(200);

        const putBody = await putResponse.json();
        expect(putBody).toMatchObject(updatedData);

        const patchResponse = await request.patch(`/booking/${bookingId}`, {
            headers: { Cookie: `token=${authToken}` },
            data: partialData,
        });
        expect(patchResponse.status()).toBe(200);

        const patchBody = await patchResponse.json();
        // PATCH изменил только имя и фамилию
        expect(patchBody.firstname).toBe(partialData.firstname);
        expect(patchBody.lastname).toBe(partialData.lastname);
        // Остальные поля (цена, даты) из шага PUT не затронуты
        expect(patchBody.totalprice).toBe(updatedData.totalprice);
        expect(patchBody.bookingdates).toEqual(updatedData.bookingdates);

        const deleteResponse = await request.delete(`/booking/${bookingId}`, {
            headers: { Cookie: `token=${authToken}` },
        });
        // По документации Restful-Booker успешное удаление возвращает 201
        expect(deleteResponse.status()).toBe(201);

        // Negative test: удалённое бронирование должно отдавать 404
        const getAfterDelete = await request.get(`/booking/${bookingId}`);
        expect(getAfterDelete.status()).toBe(404);
    });
});