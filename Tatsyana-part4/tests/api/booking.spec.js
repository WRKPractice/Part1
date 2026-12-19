import {test, expect} from '@playwright/test';
import {BookingDataFactory} from '../../testData/BookingDataFactory.js';
import {authData} from '../../testData/authData.js';

test.describe('Booking API', () => {
    test.use({baseURL: 'https://restful-booker.herokuapp.com/'});
    let token;

    test.beforeAll(async ({request}) => {
        const response = await request.post('/auth', {
            data: authData
        });
        expect(response.status()).toBe(200);
        const responseBody = await response.json();
        token = responseBody.token;
        expect(typeof token).toBe('string');
        expect(token.length).toBeGreaterThan(0);
    });

    test('Booking CRUD operations', async ({request}) => {
        let bookingId;
        const bookingData = BookingDataFactory.createBooking();
        const updatedBookingData = BookingDataFactory.createBooking();
        const partialBookingData = BookingDataFactory.createPartialBooking();

        await test.step('Create booking', async () => {
            const response = await request.post('/booking', {
                data: bookingData
            });
            expect(response.status()).toBe(200);
            const responseBody = await response.json();
            bookingId = responseBody.bookingid;
            expect(typeof bookingId).toBe('number');
            expect(responseBody.booking).toEqual(bookingData);
        });
        await test.step('Get booking', async () => {
            const response = await request.get(`/booking/${bookingId}`);
            expect(response.status()).toBe(200);
            const responseBody = await response.json();
            expect(responseBody).toEqual(bookingData);
        });
        await test.step('Full update booking', async () => {
            const response = await request.put(`/booking/${bookingId}`, {
                headers: {
                    Cookie: `token=${token}`
                },
                data: updatedBookingData
            });
            expect(response.status()).toBe(200);
            const responseBody = await response.json();
            expect(responseBody).toEqual(updatedBookingData);
        });
        await test.step('Partial update booking', async () => {
            const response = await request.patch(`/booking/${bookingId}`, {
                headers: {
                    Cookie: `token=${token}`
                },
                data: partialBookingData
            });
            expect(response.status()).toBe(200);
            const responseBody = await response.json();
            const expectedBookingData = {...updatedBookingData, ...partialBookingData};
            expect(responseBody).toEqual(expectedBookingData);
        });
        await test.step('Delete booking', async () => {
            const response = await request.delete(`/booking/${bookingId}`, {
                headers: {
                    Cookie: `token=${token}`
                }
            });
            expect(response.status()).toBe(201);
        });
        await test.step('Verify booking is deleted', async () => {
            const response = await request.get(`/booking/${bookingId}`);
            expect(response.status()).toBe(404);
        });
    });
});