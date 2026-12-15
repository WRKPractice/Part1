import { faker } from '@faker-js/faker';
import dayjs from 'dayjs';

export class BookingDataFactory {
    // Полный объект — для Create и Full Update (PUT)
    static generateFullBooking() {
        // Выезд всегда позже заезда: +1–10 дней к checkin,
        // формат YYYY-MM-DD — строгое требование API
        const checkin = dayjs().add(faker.number.int({ min: 0, max: 60 }), 'day');
        const checkout = checkin.add(faker.number.int({ min: 1, max: 10 }), 'day');

        return {
            firstname: faker.person.firstName(),
            lastname: faker.person.lastName(),
            totalprice: faker.number.int({ min: 50, max: 1000 }),
            depositpaid: faker.datatype.boolean(),
            bookingdates: {
                checkin: checkin.format('YYYY-MM-DD'),
                checkout: checkout.format('YYYY-MM-DD'),
            },
            additionalneeds: faker.helpers.arrayElement([
                'Breakfast', 'Lunch', 'Dinner', 'Late checkout', null,
            ]),
        };
    }

    // Частичный объект — для PATCH: только меняемые поля гостя
    static generatePartialUpdate() {
        return {
            firstname: faker.person.firstName(),
            lastname: faker.person.lastName(),
        };
    }
}