"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ImageTarget = exports.IMAGE_TARGET_KEY = void 0;
const common_1 = require("@nestjs/common");
exports.IMAGE_TARGET_KEY = 'imageTarget';
const ImageTarget = (kind) => (0, common_1.SetMetadata)(exports.IMAGE_TARGET_KEY, kind);
exports.ImageTarget = ImageTarget;
//# sourceMappingURL=image-target.decorator.js.map