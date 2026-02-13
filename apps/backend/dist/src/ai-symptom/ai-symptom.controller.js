"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AiSymptomController = void 0;
const common_1 = require("@nestjs/common");
const ai_symptom_service_1 = require("./ai-symptom.service");
let AiSymptomController = class AiSymptomController {
    aiSymptomService;
    constructor(aiSymptomService) {
        this.aiSymptomService = aiSymptomService;
    }
    start() {
        return this.aiSymptomService.getFirstQuestion();
    }
    answer(body) {
        return this.aiSymptomService.answer(body.nodeId, body.answer);
    }
};
exports.AiSymptomController = AiSymptomController;
__decorate([
    (0, common_1.Get)('start'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], AiSymptomController.prototype, "start", null);
__decorate([
    (0, common_1.Post)('answer'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], AiSymptomController.prototype, "answer", null);
exports.AiSymptomController = AiSymptomController = __decorate([
    (0, common_1.Controller)('ai-symptom'),
    __metadata("design:paramtypes", [ai_symptom_service_1.AiSymptomService])
], AiSymptomController);
//# sourceMappingURL=ai-symptom.controller.js.map