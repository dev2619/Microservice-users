"use strict";
var __esDecorate = (this && this.__esDecorate) || function (ctor, descriptorIn, decorators, contextIn, initializers, extraInitializers) {
    function accept(f) { if (f !== void 0 && typeof f !== "function") throw new TypeError("Function expected"); return f; }
    var kind = contextIn.kind, key = kind === "getter" ? "get" : kind === "setter" ? "set" : "value";
    var target = !descriptorIn && ctor ? contextIn["static"] ? ctor : ctor.prototype : null;
    var descriptor = descriptorIn || (target ? Object.getOwnPropertyDescriptor(target, contextIn.name) : {});
    var _, done = false;
    for (var i = decorators.length - 1; i >= 0; i--) {
        var context = {};
        for (var p in contextIn) context[p] = p === "access" ? {} : contextIn[p];
        for (var p in contextIn.access) context.access[p] = contextIn.access[p];
        context.addInitializer = function (f) { if (done) throw new TypeError("Cannot add initializers after decoration has completed"); extraInitializers.push(accept(f || null)); };
        var result = (0, decorators[i])(kind === "accessor" ? { get: descriptor.get, set: descriptor.set } : descriptor[key], context);
        if (kind === "accessor") {
            if (result === void 0) continue;
            if (result === null || typeof result !== "object") throw new TypeError("Object expected");
            if (_ = accept(result.get)) descriptor.get = _;
            if (_ = accept(result.set)) descriptor.set = _;
            if (_ = accept(result.init)) initializers.unshift(_);
        }
        else if (_ = accept(result)) {
            if (kind === "field") initializers.unshift(_);
            else descriptor[key] = _;
        }
    }
    if (target) Object.defineProperty(target, contextIn.name, descriptor);
    done = true;
};
var __runInitializers = (this && this.__runInitializers) || function (thisArg, initializers, value) {
    var useValue = arguments.length > 2;
    for (var i = 0; i < initializers.length; i++) {
        value = useValue ? initializers[i].call(thisArg, value) : initializers[i].call(thisArg);
    }
    return useValue ? value : void 0;
};
var __setFunctionName = (this && this.__setFunctionName) || function (f, name, prefix) {
    if (typeof name === "symbol") name = name.description ? "[".concat(name.description, "]") : "";
    return Object.defineProperty(f, "name", { configurable: true, value: prefix ? "".concat(prefix, " ", name) : name });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserModule = void 0;
var common_1 = require("@nestjs/common");
var typeorm_1 = require("@nestjs/typeorm");
var jwt_1 = require("@nestjs/jwt");
var passport_1 = require("@nestjs/passport");
var dotenv_1 = require("dotenv");
// Entidades y Repositorios
var user_entity_1 = require("../../domain/entities/user.entity");
var user_repository_1 = require("../../infrastructure/repositories/user.repository");
// Servicios y Controladores
var user_service_1 = require("../../application/services/user.service");
var user_controller_1 = require("../controllers/user.controller");
// Estrategias de Autenticación
var jwt_strategy_1 = require("../strategies/jwt.strategy");
(0, dotenv_1.config)();
var UserModule = function () {
    var _classDecorators = [(0, common_1.Module)({
            imports: [
                // Importa la entidad User para que TypeORM la reconozca
                typeorm_1.TypeOrmModule.forFeature([user_entity_1.User]),
                // Configuración de Passport para la estrategia JWT
                passport_1.PassportModule.register({ defaultStrategy: 'jwt' }),
                // Configuración del módulo JWT
                jwt_1.JwtModule.register({
                    secret: process.env.JWT_SECRET,
                    signOptions: { expiresIn: '1h' }, // El token expira en 1 hora
                }),
            ],
            // Controladores que pertenecen a este módulo
            controllers: [user_controller_1.UserController],
            // Proveedores de servicios y repositorios
            providers: [
                user_service_1.UserService,
                jwt_strategy_1.JwtStrategy, // La estrategia JWT para validar tokens
                {
                    // Aquí está la clave:
                    // Cuando alguien pida 'IUserRepository' (el token),
                    // NestJS le entregará una instancia de 'UserRepository' (la clase concreta).
                    provide: 'IUserRepository',
                    useClass: user_repository_1.UserRepository,
                },
            ],
            // Exporta PassportModule para que otros módulos puedan usarlo si es necesario
            exports: [passport_1.PassportModule],
        })];
    var _classDescriptor;
    var _classExtraInitializers = [];
    var _classThis;
    var UserModule = _classThis = /** @class */ (function () {
        function UserModule_1() {
        }
        return UserModule_1;
    }());
    __setFunctionName(_classThis, "UserModule");
    (function () {
        var _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(null) : void 0;
        __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
        UserModule = _classThis = _classDescriptor.value;
        if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        __runInitializers(_classThis, _classExtraInitializers);
    })();
    return UserModule = _classThis;
}();
exports.UserModule = UserModule;
