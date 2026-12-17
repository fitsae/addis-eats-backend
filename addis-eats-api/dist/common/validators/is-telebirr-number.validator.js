"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.IsTeleBirrNumber = IsTeleBirrNumber;
const class_validator_1 = require("class-validator");
function IsTeleBirrNumber(options) {
    return function (object, propertyName) {
        (0, class_validator_1.registerDecorator)({
            name: 'isTeleBirrNumber',
            target: object.constructor,
            propertyName: propertyName,
            options,
            validator: {
                validate(value) {
                    return typeof value === 'string' && /^(?:\+251|0)9\d{8}$/.test(value);
                },
                defaultMessage(args) {
                    return `${args.property} must be a TeleBirr number like +251912345678 or 0912345678`;
                },
            },
        });
    };
}
//# sourceMappingURL=is-telebirr-number.validator.js.map