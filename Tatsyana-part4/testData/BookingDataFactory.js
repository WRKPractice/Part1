import {faker} from '@faker-js/faker';
import dayjs from 'dayjs';

export class BookingDataFactory {
    static createBooking() {
        const checkin = dayjs().add(faker.number.int({min: 1, max: 30}), 'day');
        const checkout = checkin.add(faker.number.int({ min: 1, max: 14 }), 'day');
        return {
            firstname: faker.person.firstName(),
            lastname: faker.person.lastName(),
            totalprice: faker.number.int({min: 100, max: 1000}),
            depositpaid: faker.datatype.boolean(),
            bookingdates: {
                checkin: checkin.format('YYYY-MM-DD'),
                checkout: checkout.format('YYYY-MM-DD')
            },
            additionalneeds: faker.helpers.arrayElement(['Breakfast', 'Dinner', 'Sea view', 'Airport transfer'])
        };
    }
    static createPartialBooking() {
        return {
            firstname: faker.person.firstName(),
            lastname: faker.person.lastName()
        };
    }
}