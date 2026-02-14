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
exports.HealthController = void 0;
const common_1 = require("@nestjs/common");
const jwt_auth_guard_1 = require("../auth/jwt-auth.guard");
const health_service_1 = require("./health.service");
let HealthController = class HealthController {
    healthService;
    constructor(healthService) {
        this.healthService = healthService;
    }
    list(petId, req) {
        return this.healthService.listHealthProfile(petId, req.user.userId);
    }
    createVaccine(petId, req, body) {
        return this.healthService.createVaccine(petId, req.user.userId, body);
    }
    updateVaccine(id, req, body) {
        return this.healthService.updateVaccine(id, req.user.userId, body);
    }
    createDeworming(petId, req, body) {
        return this.healthService.createDeworming(petId, req.user.userId, body);
    }
    updateDeworming(id, req, body) {
        return this.healthService.updateDeworming(id, req.user.userId, body);
    }
    createCheckup(petId, req, body) {
        return this.healthService.createCheckup(petId, req.user.userId, body);
    }
    updateCheckup(id, req, body) {
        return this.healthService.updateCheckup(id, req.user.userId, body);
    }
    listMedications(petId, req) {
        return this.healthService.listMedicationReminders(petId, req.user.userId);
    }
    createMedication(petId, req, body) {
        return this.healthService.createMedicationReminder(petId, req.user.userId, body);
    }
    updateMedication(id, req, body) {
        return this.healthService.updateMedicationReminder(id, req.user.userId, body);
    }
    listPhysiologicalLogs(petId, req, date, startDate, endDate) {
        return this.healthService.listPhysiologicalLogs(petId, req.user.userId, {
            date,
            startDate,
            endDate,
        });
    }
    createPhysiologicalLog(petId, req, body) {
        return this.healthService.createPhysiologicalLog(petId, req.user.userId, body);
    }
    updatePhysiologicalLog(id, req, body) {
        return this.healthService.updatePhysiologicalLog(id, req.user.userId, body);
    }
    deletePhysiologicalLog(id, req) {
        return this.healthService.deletePhysiologicalLog(id, req.user.userId);
    }
    listDocuments(petId, req) {
        return this.healthService.listMedicalDocuments(petId, req.user.userId);
    }
    createDocument(petId, req, body) {
        return this.healthService.createMedicalDocument(petId, req.user.userId, body);
    }
    generateReport(petId, req, days) {
        return this.healthService.generateHealthReport(petId, req.user.userId, days ? Number(days) : 30);
    }
};
exports.HealthController = HealthController;
__decorate([
    (0, common_1.Get)(':petId'),
    __param(0, (0, common_1.Param)('petId')),
    __param(1, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], HealthController.prototype, "list", null);
__decorate([
    (0, common_1.Post)(':petId/vaccines'),
    __param(0, (0, common_1.Param)('petId')),
    __param(1, (0, common_1.Request)()),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object, Object]),
    __metadata("design:returntype", void 0)
], HealthController.prototype, "createVaccine", null);
__decorate([
    (0, common_1.Patch)('vaccines/:id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Request)()),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object, Object]),
    __metadata("design:returntype", void 0)
], HealthController.prototype, "updateVaccine", null);
__decorate([
    (0, common_1.Post)(':petId/dewormings'),
    __param(0, (0, common_1.Param)('petId')),
    __param(1, (0, common_1.Request)()),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object, Object]),
    __metadata("design:returntype", void 0)
], HealthController.prototype, "createDeworming", null);
__decorate([
    (0, common_1.Patch)('dewormings/:id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Request)()),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object, Object]),
    __metadata("design:returntype", void 0)
], HealthController.prototype, "updateDeworming", null);
__decorate([
    (0, common_1.Post)(':petId/checkups'),
    __param(0, (0, common_1.Param)('petId')),
    __param(1, (0, common_1.Request)()),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object, Object]),
    __metadata("design:returntype", void 0)
], HealthController.prototype, "createCheckup", null);
__decorate([
    (0, common_1.Patch)('checkups/:id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Request)()),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object, Object]),
    __metadata("design:returntype", void 0)
], HealthController.prototype, "updateCheckup", null);
__decorate([
    (0, common_1.Get)(':petId/medications'),
    __param(0, (0, common_1.Param)('petId')),
    __param(1, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], HealthController.prototype, "listMedications", null);
__decorate([
    (0, common_1.Post)(':petId/medications'),
    __param(0, (0, common_1.Param)('petId')),
    __param(1, (0, common_1.Request)()),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object, Object]),
    __metadata("design:returntype", void 0)
], HealthController.prototype, "createMedication", null);
__decorate([
    (0, common_1.Patch)('medications/:id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Request)()),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object, Object]),
    __metadata("design:returntype", void 0)
], HealthController.prototype, "updateMedication", null);
__decorate([
    (0, common_1.Get)(':petId/physiological-logs'),
    __param(0, (0, common_1.Param)('petId')),
    __param(1, (0, common_1.Request)()),
    __param(2, (0, common_1.Query)('date')),
    __param(3, (0, common_1.Query)('startDate')),
    __param(4, (0, common_1.Query)('endDate')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object, String, String, String]),
    __metadata("design:returntype", void 0)
], HealthController.prototype, "listPhysiologicalLogs", null);
__decorate([
    (0, common_1.Post)(':petId/physiological-logs'),
    __param(0, (0, common_1.Param)('petId')),
    __param(1, (0, common_1.Request)()),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object, Object]),
    __metadata("design:returntype", void 0)
], HealthController.prototype, "createPhysiologicalLog", null);
__decorate([
    (0, common_1.Patch)('physiological-logs/:id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Request)()),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object, Object]),
    __metadata("design:returntype", void 0)
], HealthController.prototype, "updatePhysiologicalLog", null);
__decorate([
    (0, common_1.Delete)('physiological-logs/:id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], HealthController.prototype, "deletePhysiologicalLog", null);
__decorate([
    (0, common_1.Get)(':petId/documents'),
    __param(0, (0, common_1.Param)('petId')),
    __param(1, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], HealthController.prototype, "listDocuments", null);
__decorate([
    (0, common_1.Post)(':petId/documents'),
    __param(0, (0, common_1.Param)('petId')),
    __param(1, (0, common_1.Request)()),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object, Object]),
    __metadata("design:returntype", void 0)
], HealthController.prototype, "createDocument", null);
__decorate([
    (0, common_1.Get)(':petId/report'),
    __param(0, (0, common_1.Param)('petId')),
    __param(1, (0, common_1.Request)()),
    __param(2, (0, common_1.Query)('days')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object, String]),
    __metadata("design:returntype", void 0)
], HealthController.prototype, "generateReport", null);
exports.HealthController = HealthController = __decorate([
    (0, common_1.Controller)('health'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    __metadata("design:paramtypes", [health_service_1.HealthService])
], HealthController);
//# sourceMappingURL=health.controller.js.map