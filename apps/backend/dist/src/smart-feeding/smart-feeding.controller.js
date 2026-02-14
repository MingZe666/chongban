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
exports.SmartFeedingController = void 0;
const common_1 = require("@nestjs/common");
const jwt_auth_guard_1 = require("../auth/jwt-auth.guard");
const smart_feeding_service_1 = require("./smart-feeding.service");
let SmartFeedingController = class SmartFeedingController {
    smartFeedingService;
    constructor(smartFeedingService) {
        this.smartFeedingService = smartFeedingService;
    }
    calculate(petId, req, body) {
        return this.smartFeedingService.calculateDailyCalories(petId, req.user.userId, body);
    }
    listPlans(petId, req) {
        return this.smartFeedingService.listFeedingPlans(petId, req.user.userId);
    }
    createPlan(petId, req, body) {
        return this.smartFeedingService.createFeedingPlan(petId, req.user.userId, body);
    }
    updatePlan(id, req, body) {
        return this.smartFeedingService.updateFeedingPlan(id, req.user.userId, body);
    }
    deletePlan(id, req) {
        return this.smartFeedingService.deleteFeedingPlan(id, req.user.userId);
    }
    listMeals(petId, req, date) {
        return this.smartFeedingService.listMealRecords(petId, req.user.userId, date);
    }
    createMeal(petId, req, body) {
        return this.smartFeedingService.createMealRecord(petId, req.user.userId, body);
    }
    updateMeal(id, req, body) {
        return this.smartFeedingService.updateMealRecord(id, req.user.userId, body);
    }
    deleteMeal(id, req) {
        return this.smartFeedingService.deleteMealRecord(id, req.user.userId);
    }
    getMealSummary(petId, req, date) {
        return this.smartFeedingService.getMealSummary(petId, req.user.userId, date);
    }
    barcode(barcode) {
        return this.smartFeedingService.lookupFoodByBarcode(barcode);
    }
    listWaterIntakes(petId, req, date, startDate, endDate) {
        return this.smartFeedingService.listWaterIntakes(petId, req.user.userId, {
            date,
            startDate,
            endDate,
        });
    }
    createWaterIntake(petId, req, body) {
        return this.smartFeedingService.createWaterIntake(petId, req.user.userId, body);
    }
    deleteWaterIntake(id, req) {
        return this.smartFeedingService.deleteWaterIntake(id, req.user.userId);
    }
    listAllergies(petId, req) {
        return this.smartFeedingService.listAllergies(petId, req.user.userId);
    }
    addAllergy(petId, req, body) {
        return this.smartFeedingService.addAllergy(petId, req.user.userId, body);
    }
};
exports.SmartFeedingController = SmartFeedingController;
__decorate([
    (0, common_1.Post)(':petId/calories/calculate'),
    __param(0, (0, common_1.Param)('petId')),
    __param(1, (0, common_1.Request)()),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object, Object]),
    __metadata("design:returntype", void 0)
], SmartFeedingController.prototype, "calculate", null);
__decorate([
    (0, common_1.Get)(':petId/plans'),
    __param(0, (0, common_1.Param)('petId')),
    __param(1, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], SmartFeedingController.prototype, "listPlans", null);
__decorate([
    (0, common_1.Post)(':petId/plans'),
    __param(0, (0, common_1.Param)('petId')),
    __param(1, (0, common_1.Request)()),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object, Object]),
    __metadata("design:returntype", void 0)
], SmartFeedingController.prototype, "createPlan", null);
__decorate([
    (0, common_1.Patch)('plans/:id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Request)()),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object, Object]),
    __metadata("design:returntype", void 0)
], SmartFeedingController.prototype, "updatePlan", null);
__decorate([
    (0, common_1.Delete)('plans/:id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], SmartFeedingController.prototype, "deletePlan", null);
__decorate([
    (0, common_1.Get)(':petId/meals'),
    __param(0, (0, common_1.Param)('petId')),
    __param(1, (0, common_1.Request)()),
    __param(2, (0, common_1.Query)('date')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object, String]),
    __metadata("design:returntype", void 0)
], SmartFeedingController.prototype, "listMeals", null);
__decorate([
    (0, common_1.Post)(':petId/meals'),
    __param(0, (0, common_1.Param)('petId')),
    __param(1, (0, common_1.Request)()),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object, Object]),
    __metadata("design:returntype", void 0)
], SmartFeedingController.prototype, "createMeal", null);
__decorate([
    (0, common_1.Patch)('meals/:id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Request)()),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object, Object]),
    __metadata("design:returntype", void 0)
], SmartFeedingController.prototype, "updateMeal", null);
__decorate([
    (0, common_1.Delete)('meals/:id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], SmartFeedingController.prototype, "deleteMeal", null);
__decorate([
    (0, common_1.Get)(':petId/meals/summary'),
    __param(0, (0, common_1.Param)('petId')),
    __param(1, (0, common_1.Request)()),
    __param(2, (0, common_1.Query)('date')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object, String]),
    __metadata("design:returntype", void 0)
], SmartFeedingController.prototype, "getMealSummary", null);
__decorate([
    (0, common_1.Get)('foods/barcode/:barcode'),
    __param(0, (0, common_1.Param)('barcode')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], SmartFeedingController.prototype, "barcode", null);
__decorate([
    (0, common_1.Get)(':petId/water-intakes'),
    __param(0, (0, common_1.Param)('petId')),
    __param(1, (0, common_1.Request)()),
    __param(2, (0, common_1.Query)('date')),
    __param(3, (0, common_1.Query)('startDate')),
    __param(4, (0, common_1.Query)('endDate')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object, String, String, String]),
    __metadata("design:returntype", void 0)
], SmartFeedingController.prototype, "listWaterIntakes", null);
__decorate([
    (0, common_1.Post)(':petId/water-intakes'),
    __param(0, (0, common_1.Param)('petId')),
    __param(1, (0, common_1.Request)()),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object, Object]),
    __metadata("design:returntype", void 0)
], SmartFeedingController.prototype, "createWaterIntake", null);
__decorate([
    (0, common_1.Delete)('water-intakes/:id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], SmartFeedingController.prototype, "deleteWaterIntake", null);
__decorate([
    (0, common_1.Get)(':petId/allergies'),
    __param(0, (0, common_1.Param)('petId')),
    __param(1, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], SmartFeedingController.prototype, "listAllergies", null);
__decorate([
    (0, common_1.Post)(':petId/allergies'),
    __param(0, (0, common_1.Param)('petId')),
    __param(1, (0, common_1.Request)()),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object, Object]),
    __metadata("design:returntype", void 0)
], SmartFeedingController.prototype, "addAllergy", null);
exports.SmartFeedingController = SmartFeedingController = __decorate([
    (0, common_1.Controller)('smart-feeding'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    __metadata("design:paramtypes", [smart_feeding_service_1.SmartFeedingService])
], SmartFeedingController);
//# sourceMappingURL=smart-feeding.controller.js.map