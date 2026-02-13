"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AiSymptomService = void 0;
const common_1 = require("@nestjs/common");
const fs = __importStar(require("fs"));
const path_1 = require("path");
let AiSymptomService = class AiSymptomService {
    kb;
    constructor() {
        const kbPath = (0, path_1.join)(process.cwd(), 'src', 'ai-symptom', 'knowledge-base.json');
        const raw = fs.readFileSync(kbPath, 'utf-8');
        this.kb = JSON.parse(raw);
    }
    getFirstQuestion() {
        const start = this.kb.nodes.find((node) => node.id === 'start');
        if (!start)
            throw new common_1.NotFoundException('Symptom tree start node not found');
        return {
            version: this.kb.version,
            nodeId: start.id,
            question: start.question,
        };
    }
    answer(nodeId, answer) {
        const node = this.kb.nodes.find((item) => item.id === nodeId);
        if (!node)
            throw new common_1.NotFoundException('Node not found');
        const next = answer === 'yes' ? node.yes : node.no;
        const nextNode = this.kb.nodes.find((item) => item.id === next);
        if (nextNode) {
            return {
                done: false,
                nodeId: nextNode.id,
                question: nextNode.question,
            };
        }
        const result = this.kb.results[next];
        if (!result)
            throw new common_1.NotFoundException('Result not found');
        return {
            done: true,
            result,
            disclaimer: '仅供参考，不能替代兽医诊断。',
        };
    }
};
exports.AiSymptomService = AiSymptomService;
exports.AiSymptomService = AiSymptomService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [])
], AiSymptomService);
//# sourceMappingURL=ai-symptom.service.js.map